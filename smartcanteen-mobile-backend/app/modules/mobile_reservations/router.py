from typing import Annotated

from fastapi import APIRouter, Depends, Query, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.dependencies.mobile_auth import get_current_mobile_user
from app.models.mobile_user import MobileUser
from app.schemas import ReservationCreateRequest, ReservationRead
from app.serializers import serialize_reservation
from app.services.reservation_service import (
    cancel_reservation,
    create_reservation,
    get_reservation_by_ulid,
    list_user_reservations,
)

router = APIRouter(prefix="/mobile", tags=["Mobile Reservations"])


@router.get("/reservations", response_model=list[ReservationRead])
async def get_reservations(
    current_user: Annotated[MobileUser, Depends(get_current_mobile_user)],
    db: Annotated[AsyncSession, Depends(get_db)],
    status_filter: Annotated[str, Query(alias="status")] = "upcoming",
):
    reservations = await list_user_reservations(db, mobile_user=current_user, status_filter=status_filter)
    return [serialize_reservation(item) for item in reservations]


@router.post("/reservations", response_model=ReservationRead, status_code=status.HTTP_201_CREATED)
async def create_mobile_reservation(
    body: ReservationCreateRequest,
    current_user: Annotated[MobileUser, Depends(get_current_mobile_user)],
    db: Annotated[AsyncSession, Depends(get_db)],
):
    reservation = await create_reservation(
        db,
        mobile_user=current_user,
        service_slot_ulid=body.service_slot_ulid,
        menu_option_ulid=body.menu_option_ulid,
        note=body.note,
    )
    return serialize_reservation(reservation)


@router.post("/reservations/{reservation_ulid}/cancel", response_model=ReservationRead)
async def cancel_mobile_reservation(
    reservation_ulid: str,
    current_user: Annotated[MobileUser, Depends(get_current_mobile_user)],
    db: Annotated[AsyncSession, Depends(get_db)],
):
    reservation = await get_reservation_by_ulid(db, reservation_ulid)
    if reservation is None or reservation.mobile_user_id != current_user.id:
        from fastapi import HTTPException

        raise HTTPException(status_code=404, detail={"code": "RESERVATION_NOT_FOUND", "message": "Reservation not found."})
    updated = await cancel_reservation(db, reservation=reservation)
    return serialize_reservation(updated)

