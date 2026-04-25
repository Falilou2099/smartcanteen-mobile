from fastapi import HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.core.security import ensure_utc, utcnow
from app.models.canteen_site import CanteenSite
from app.models.menu_option import MenuOption
from app.models.mobile_user import MobileUser
from app.models.reservation import Reservation
from app.models.service_slot import ServiceSlot
from app.services.admin_service import get_menu_option_by_ulid, get_slot_by_ulid


async def get_reservation_by_ulid(db: AsyncSession, reservation_ulid: str) -> Reservation | None:
    stmt = (
        select(Reservation)
        .options(
            selectinload(Reservation.slot)
            .selectinload(ServiceSlot.site)
            .selectinload(CanteenSite.organization),
            selectinload(Reservation.menu_option).selectinload(MenuOption.slot),
            selectinload(Reservation.mobile_user)
            .selectinload(MobileUser.site)
            .selectinload(CanteenSite.organization),
        )
        .where(Reservation.ulid == reservation_ulid)
    )
    result = await db.execute(stmt)
    return result.scalar_one_or_none()


async def count_confirmed_reservations(db: AsyncSession, *, slot_id: int) -> int:
    stmt = select(Reservation).where(
        Reservation.slot_id == slot_id,
        Reservation.status == "confirmed",
    )
    result = await db.execute(stmt)
    return len(result.scalars().all())


async def create_reservation(
    db: AsyncSession,
    *,
    mobile_user: MobileUser,
    service_slot_ulid: str,
    menu_option_ulid: str,
    note: str | None,
) -> Reservation:
    slot = await get_slot_by_ulid(db, service_slot_ulid)
    if slot is None or slot.site_id != mobile_user.site_id:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail={"code": "SLOT_NOT_FOUND", "message": "Service slot not found."},
        )

    menu_option = await get_menu_option_by_ulid(db, menu_option_ulid)
    if menu_option is None or menu_option.slot_id != slot.id:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail={"code": "MENU_OPTION_NOT_FOUND", "message": "Menu option not found for this slot."},
        )

    now = utcnow()
    if not slot.is_open or ensure_utc(slot.cutoff_at) <= now:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail={"code": "RESERVATION_CLOSED", "message": "Reservations are closed for this slot."},
        )

    existing_stmt = select(Reservation).where(
        Reservation.mobile_user_id == mobile_user.id,
        Reservation.slot_id == slot.id,
    )
    existing = (await db.execute(existing_stmt)).scalar_one_or_none()
    if existing is not None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail={"code": "RESERVATION_ALREADY_EXISTS", "message": "A reservation already exists for this slot."},
        )

    confirmed_count = await count_confirmed_reservations(db, slot_id=slot.id)
    if confirmed_count >= slot.capacity:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail={"code": "SLOT_FULL", "message": "No seats are left for this slot."},
        )

    reservation = Reservation(
        mobile_user_id=mobile_user.id,
        slot_id=slot.id,
        menu_option_id=menu_option.id,
        status="confirmed",
        note=note.strip() if note else None,
    )
    db.add(reservation)
    await db.flush()
    await db.refresh(reservation)
    reservation.slot = slot
    reservation.menu_option = menu_option
    reservation.mobile_user = mobile_user
    return reservation


async def cancel_reservation(db: AsyncSession, *, reservation: Reservation) -> Reservation:
    if reservation.status == "cancelled":
        return reservation

    if ensure_utc(reservation.slot.cutoff_at) <= utcnow():
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail={"code": "RESERVATION_CLOSED", "message": "The reservation can no longer be cancelled."},
        )

    reservation.status = "cancelled"
    reservation.cancelled_at = utcnow()
    reservation.cancellation_reason = "user_cancelled"
    await db.flush()
    await db.refresh(reservation)
    return reservation


async def list_user_reservations(
    db: AsyncSession,
    *,
    mobile_user: MobileUser,
    status_filter: str,
) -> list[Reservation]:
    stmt = (
        select(Reservation)
        .join(Reservation.slot)
        .options(
            selectinload(Reservation.slot)
            .selectinload(ServiceSlot.site)
            .selectinload(CanteenSite.organization),
            selectinload(Reservation.menu_option).selectinload(MenuOption.slot),
        )
        .where(Reservation.mobile_user_id == mobile_user.id)
    )

    now = utcnow()
    if status_filter == "upcoming":
        stmt = stmt.where(Reservation.status == "confirmed", ServiceSlot.ends_at >= now)
    elif status_filter == "past":
        stmt = stmt.where(Reservation.status == "confirmed", ServiceSlot.ends_at < now)
    elif status_filter == "cancelled":
        stmt = stmt.where(Reservation.status == "cancelled")
    else:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail={"code": "INVALID_STATUS_FILTER", "message": "Unknown reservation status filter."},
        )

    stmt = stmt.order_by(ServiceSlot.starts_at.asc(), Reservation.created_at.desc())
    result = await db.execute(stmt)
    return list(result.scalars().unique().all())


async def get_next_reservation(db: AsyncSession, *, mobile_user: MobileUser) -> Reservation | None:
    stmt = (
        select(Reservation)
        .join(Reservation.slot)
        .options(
            selectinload(Reservation.slot)
            .selectinload(ServiceSlot.site)
            .selectinload(CanteenSite.organization),
            selectinload(Reservation.menu_option).selectinload(MenuOption.slot),
        )
        .where(
            Reservation.mobile_user_id == mobile_user.id,
            Reservation.status == "confirmed",
            ServiceSlot.starts_at >= utcnow(),
        )
        .order_by(ServiceSlot.starts_at.asc())
    )
    result = await db.execute(stmt)
    return result.scalar_one_or_none()
