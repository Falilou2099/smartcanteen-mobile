from datetime import timedelta

from fastapi import HTTPException, status
from sqlalchemy import and_, select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.core.security import generate_canteen_code, hash_canteen_code
from app.models.canteen_site import CanteenSite
from app.models.menu_option import MenuOption
from app.models.mobile_user import MobileUser
from app.models.organization import Organization
from app.models.reservation import Reservation
from app.models.service_slot import ServiceSlot


async def get_organization_by_slug(db: AsyncSession, slug: str) -> Organization | None:
    result = await db.execute(select(Organization).where(Organization.slug == slug.strip()))
    return result.scalar_one_or_none()


async def get_site_by_ulid(db: AsyncSession, site_ulid: str) -> CanteenSite | None:
    stmt = (
        select(CanteenSite)
        .options(selectinload(CanteenSite.organization))
        .where(CanteenSite.ulid == site_ulid)
    )
    result = await db.execute(stmt)
    return result.scalar_one_or_none()


async def get_site_by_code(db: AsyncSession, canteen_code: str) -> CanteenSite | None:
    stmt = (
        select(CanteenSite)
        .options(selectinload(CanteenSite.organization))
        .where(
            CanteenSite.canteen_code_hash == hash_canteen_code(canteen_code),
            CanteenSite.is_active.is_(True),
        )
    )
    result = await db.execute(stmt)
    return result.scalar_one_or_none()


async def create_canteen_site(
    db: AsyncSession,
    *,
    organization_name: str,
    organization_slug: str,
    canteen_name: str,
    canteen_slug: str,
    timezone: str,
    reservation_cutoff_minutes: int,
    canteen_code: str | None = None,
) -> tuple[Organization, CanteenSite, str]:
    existing_site = await db.execute(select(CanteenSite).where(CanteenSite.slug == canteen_slug.strip()))
    if existing_site.scalar_one_or_none() is not None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail={"code": "CANTEEN_SLUG_EXISTS", "message": "This canteen slug is already used."},
        )

    organization = await get_organization_by_slug(db, organization_slug)
    if organization is None:
        organization = Organization(
            name=organization_name.strip(),
            slug=organization_slug.strip(),
            status="active",
        )
        db.add(organization)
        await db.flush()

    plain_code = (canteen_code or generate_canteen_code()).strip().upper()
    site = CanteenSite(
        organization_id=organization.id,
        name=canteen_name.strip(),
        slug=canteen_slug.strip(),
        timezone=timezone.strip(),
        reservation_cutoff_minutes=reservation_cutoff_minutes,
        canteen_code_hash=hash_canteen_code(plain_code),
        is_active=True,
    )
    db.add(site)
    await db.flush()
    await db.refresh(organization)
    await db.refresh(site)
    site.organization = organization
    return organization, site, plain_code


async def regenerate_canteen_code(db: AsyncSession, *, site: CanteenSite) -> str:
    plain_code = generate_canteen_code()
    site.canteen_code_hash = hash_canteen_code(plain_code)
    await db.flush()
    return plain_code


async def get_slot_by_ulid(db: AsyncSession, slot_ulid: str) -> ServiceSlot | None:
    stmt = (
        select(ServiceSlot)
        .options(selectinload(ServiceSlot.site).selectinload(CanteenSite.organization))
        .where(ServiceSlot.ulid == slot_ulid)
    )
    result = await db.execute(stmt)
    return result.scalar_one_or_none()


async def create_slot(
    db: AsyncSession,
    *,
    site: CanteenSite,
    service_date,
    meal_period: str,
    starts_at,
    ends_at,
    cutoff_at,
    capacity: int,
    is_open: bool,
    notes: str | None,
) -> ServiceSlot:
    resolved_cutoff = cutoff_at or (starts_at - timedelta(minutes=site.reservation_cutoff_minutes))
    slot = ServiceSlot(
        site_id=site.id,
        service_date=service_date,
        meal_period=meal_period,
        starts_at=starts_at,
        ends_at=ends_at,
        cutoff_at=resolved_cutoff,
        capacity=capacity,
        is_open=is_open,
        notes=notes,
    )
    db.add(slot)
    await db.flush()
    await db.refresh(slot)
    slot.site = site
    return slot


async def update_slot(db: AsyncSession, *, slot: ServiceSlot, data: dict) -> ServiceSlot:
    for key, value in data.items():
        setattr(slot, key, value)
    await db.flush()
    await db.refresh(slot)
    return slot


async def get_menu_option_by_ulid(db: AsyncSession, menu_ulid: str) -> MenuOption | None:
    stmt = (
        select(MenuOption)
        .options(
            selectinload(MenuOption.slot)
            .selectinload(ServiceSlot.site)
            .selectinload(CanteenSite.organization)
        )
        .where(MenuOption.ulid == menu_ulid)
    )
    result = await db.execute(stmt)
    return result.scalar_one_or_none()


async def create_menu_option(
    db: AsyncSession,
    *,
    slot: ServiceSlot,
    name: str,
    description: str | None,
    is_vegetarian: bool,
    is_vegan: bool,
    allergens: list[str],
    sort_order: int,
) -> MenuOption:
    menu_option = MenuOption(
        slot_id=slot.id,
        name=name.strip(),
        description=description.strip() if description else None,
        is_vegetarian=is_vegetarian,
        is_vegan=is_vegan,
        allergens=allergens,
        sort_order=sort_order,
        is_active=True,
    )
    db.add(menu_option)
    await db.flush()
    await db.refresh(menu_option)
    menu_option.slot = slot
    return menu_option


async def update_menu_option(db: AsyncSession, *, menu_option: MenuOption, data: dict) -> MenuOption:
    for key, value in data.items():
        setattr(menu_option, key, value)
    await db.flush()
    await db.refresh(menu_option)
    return menu_option


async def list_admin_reservations(
    db: AsyncSession,
    *,
    site_ulid: str | None = None,
    status: str | None = None,
    date_from=None,
    date_to=None,
) -> list[Reservation]:
    stmt = (
        select(Reservation)
        .join(Reservation.slot)
        .join(Reservation.mobile_user)
        .options(
            selectinload(Reservation.slot)
            .selectinload(ServiceSlot.site)
            .selectinload(CanteenSite.organization),
            selectinload(Reservation.menu_option).selectinload(MenuOption.slot),
            selectinload(Reservation.mobile_user)
            .selectinload(MobileUser.site)
            .selectinload(CanteenSite.organization),
        )
    )

    filters = []
    if site_ulid:
        filters.append(ServiceSlot.site.has(CanteenSite.ulid == site_ulid))
    if status:
        filters.append(Reservation.status == status)
    if date_from:
        filters.append(ServiceSlot.service_date >= date_from)
    if date_to:
        filters.append(ServiceSlot.service_date <= date_to)
    if filters:
        stmt = stmt.where(and_(*filters))

    stmt = stmt.order_by(ServiceSlot.starts_at.desc(), Reservation.created_at.desc())
    result = await db.execute(stmt)
    return list(result.scalars().unique().all())
