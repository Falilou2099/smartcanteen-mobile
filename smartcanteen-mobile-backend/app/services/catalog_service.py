from collections import defaultdict

from fastapi import HTTPException, status
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.models.canteen_site import CanteenSite
from app.models.menu_option import MenuOption
from app.models.reservation import Reservation
from app.models.service_slot import ServiceSlot
from app.services.admin_service import get_slot_by_ulid


async def list_slots_for_site(db: AsyncSession, *, site_id: int, date_from, date_to) -> list[ServiceSlot]:
    stmt = (
        select(ServiceSlot)
        .options(selectinload(ServiceSlot.site).selectinload(CanteenSite.organization))
        .where(
            ServiceSlot.site_id == site_id,
            ServiceSlot.service_date >= date_from,
            ServiceSlot.service_date <= date_to,
        )
        .order_by(ServiceSlot.starts_at.asc())
    )
    result = await db.execute(stmt)
    return list(result.scalars().all())


async def get_confirmed_counts_for_slots(db: AsyncSession, slot_ids: list[int]) -> dict[int, int]:
    if not slot_ids:
        return {}

    stmt = (
        select(Reservation.slot_id, func.count(Reservation.id))
        .where(Reservation.slot_id.in_(slot_ids), Reservation.status == "confirmed")
        .group_by(Reservation.slot_id)
    )
    result = await db.execute(stmt)
    return {slot_id: count for slot_id, count in result.all()}


async def get_user_reservation_lookup(db: AsyncSession, *, mobile_user_id: int, slot_ids: list[int]) -> dict[int, str]:
    if not slot_ids:
        return {}

    stmt = select(Reservation.slot_id, Reservation.ulid).where(
        Reservation.mobile_user_id == mobile_user_id,
        Reservation.slot_id.in_(slot_ids),
        Reservation.status == "confirmed",
    )
    result = await db.execute(stmt)
    return {slot_id: reservation_ulid for slot_id, reservation_ulid in result.all()}


async def get_slot_menu_for_site(
    db: AsyncSession,
    *,
    site_id: int,
    slot_ulid: str,
) -> tuple[ServiceSlot, list[MenuOption]]:
    slot = await get_slot_by_ulid(db, slot_ulid)
    if slot is None or slot.site_id != site_id:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail={"code": "SLOT_NOT_FOUND", "message": "Service slot not found."},
        )

    stmt = (
        select(MenuOption)
        .options(
            selectinload(MenuOption.slot)
            .selectinload(ServiceSlot.site)
            .selectinload(CanteenSite.organization)
        )
        .where(MenuOption.slot_id == slot.id, MenuOption.is_active.is_(True))
        .order_by(MenuOption.sort_order.asc(), MenuOption.created_at.asc())
    )
    result = await db.execute(stmt)
    menu_options = list(result.scalars().all())
    return slot, menu_options

