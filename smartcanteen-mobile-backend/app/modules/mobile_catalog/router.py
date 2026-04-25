from datetime import date, timedelta
from typing import Annotated

from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.dependencies.mobile_auth import get_current_mobile_user
from app.models.mobile_user import MobileUser
from app.schemas import HomeResponse, ServiceSlotRead, SlotMenuResponse
from app.serializers import serialize_menu_option, serialize_reservation, serialize_site, serialize_slot
from app.services.catalog_service import (
    get_confirmed_counts_for_slots,
    get_slot_menu_for_site,
    get_user_reservation_lookup,
    list_slots_for_site,
)
from app.services.reservation_service import get_next_reservation

router = APIRouter(prefix="/mobile", tags=["Mobile Catalog"])


@router.get("/home", response_model=HomeResponse)
async def get_home(
    current_user: Annotated[MobileUser, Depends(get_current_mobile_user)],
    db: Annotated[AsyncSession, Depends(get_db)],
):
    today = date.today()
    upcoming_slots = await list_slots_for_site(
        db,
        site_id=current_user.site_id,
        date_from=today,
        date_to=today + timedelta(days=7),
    )
    slot_ids = [slot.id for slot in upcoming_slots]
    counts = await get_confirmed_counts_for_slots(db, slot_ids)
    user_lookup = await get_user_reservation_lookup(db, mobile_user_id=current_user.id, slot_ids=slot_ids)
    next_reservation = await get_next_reservation(db, mobile_user=current_user)
    return HomeResponse(
        site=serialize_site(current_user.site),
        next_reservation=serialize_reservation(next_reservation) if next_reservation else None,
        upcoming_slots=[
            serialize_slot(
                slot,
                remaining_capacity=max(slot.capacity - counts.get(slot.id, 0), 0),
                has_reservation=slot.id in user_lookup,
            )
            for slot in upcoming_slots[:3]
        ],
    )


@router.get("/slots", response_model=list[ServiceSlotRead])
async def get_slots(
    current_user: Annotated[MobileUser, Depends(get_current_mobile_user)],
    db: Annotated[AsyncSession, Depends(get_db)],
    from_: Annotated[date | None, Query(alias="from")] = None,
    to: date | None = None,
):
    date_from = from_ or date.today()
    date_to = to or date_from
    slots = await list_slots_for_site(db, site_id=current_user.site_id, date_from=date_from, date_to=date_to)
    slot_ids = [slot.id for slot in slots]
    counts = await get_confirmed_counts_for_slots(db, slot_ids)
    user_lookup = await get_user_reservation_lookup(db, mobile_user_id=current_user.id, slot_ids=slot_ids)
    return [
        serialize_slot(
            slot,
            remaining_capacity=max(slot.capacity - counts.get(slot.id, 0), 0),
            has_reservation=slot.id in user_lookup,
        )
        for slot in slots
    ]


@router.get("/slots/{slot_ulid}/menu", response_model=SlotMenuResponse)
async def get_slot_menu(
    slot_ulid: str,
    current_user: Annotated[MobileUser, Depends(get_current_mobile_user)],
    db: Annotated[AsyncSession, Depends(get_db)],
):
    slot, menu_options = await get_slot_menu_for_site(db, site_id=current_user.site_id, slot_ulid=slot_ulid)
    counts = await get_confirmed_counts_for_slots(db, [slot.id])
    return SlotMenuResponse(
        slot=serialize_slot(slot, remaining_capacity=max(slot.capacity - counts.get(slot.id, 0), 0)),
        menu_options=[serialize_menu_option(item) for item in menu_options],
    )
