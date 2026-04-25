from datetime import date
from typing import Annotated

from fastapi import APIRouter, Depends, Query, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.dependencies.admin import require_admin_token
from app.schemas import (
    AdminCanteenCreateRequest,
    AdminCanteenCreateResponse,
    AdminMenuOptionCreateRequest,
    AdminMenuOptionUpdateRequest,
    AdminReservationRead,
    AdminSlotCreateRequest,
    AdminSlotUpdateRequest,
    CanteenSiteRead,
    MenuOptionRead,
    ServiceSlotRead,
)
from app.serializers import (
    serialize_admin_reservation,
    serialize_menu_option,
    serialize_organization,
    serialize_site,
    serialize_slot,
)
from app.services.admin_service import (
    create_canteen_site,
    create_menu_option,
    create_slot,
    get_menu_option_by_ulid,
    get_site_by_ulid,
    get_slot_by_ulid,
    list_admin_reservations,
    regenerate_canteen_code,
    update_menu_option,
    update_slot,
)

router = APIRouter(prefix="/admin", tags=["Admin Mobile"])


@router.post("/canteens", response_model=AdminCanteenCreateResponse, status_code=status.HTTP_201_CREATED)
async def create_canteen(
    body: AdminCanteenCreateRequest,
    _admin: Annotated[str, Depends(require_admin_token)],
    db: Annotated[AsyncSession, Depends(get_db)],
):
    organization, site, plain_code = await create_canteen_site(db, **body.model_dump())
    return AdminCanteenCreateResponse(
        organization=serialize_organization(organization),
        site=serialize_site(site),
        canteen_code=plain_code,
    )


@router.post("/canteens/{canteen_ulid}/regenerate-code")
async def regenerate_code(
    canteen_ulid: str,
    _admin: Annotated[str, Depends(require_admin_token)],
    db: Annotated[AsyncSession, Depends(get_db)],
):
    site = await get_site_by_ulid(db, canteen_ulid)
    if site is None:
        from fastapi import HTTPException

        raise HTTPException(status_code=404, detail={"code": "CANTEEN_NOT_FOUND", "message": "Canteen not found."})
    plain_code = await regenerate_canteen_code(db, site=site)
    return {"site": serialize_site(site).model_dump(), "canteen_code": plain_code}


@router.post("/slots", response_model=ServiceSlotRead, status_code=status.HTTP_201_CREATED)
async def create_service_slot(
    body: AdminSlotCreateRequest,
    _admin: Annotated[str, Depends(require_admin_token)],
    db: Annotated[AsyncSession, Depends(get_db)],
):
    site = await get_site_by_ulid(db, body.site_ulid)
    if site is None:
        from fastapi import HTTPException

        raise HTTPException(status_code=404, detail={"code": "CANTEEN_NOT_FOUND", "message": "Canteen not found."})
    slot = await create_slot(db, site=site, **body.model_dump(exclude={"site_ulid"}))
    return serialize_slot(slot)


@router.patch("/slots/{slot_ulid}", response_model=ServiceSlotRead)
async def patch_service_slot(
    slot_ulid: str,
    body: AdminSlotUpdateRequest,
    _admin: Annotated[str, Depends(require_admin_token)],
    db: Annotated[AsyncSession, Depends(get_db)],
):
    slot = await get_slot_by_ulid(db, slot_ulid)
    if slot is None:
        from fastapi import HTTPException

        raise HTTPException(status_code=404, detail={"code": "SLOT_NOT_FOUND", "message": "Service slot not found."})
    updated = await update_slot(db, slot=slot, data=body.model_dump(exclude_none=True))
    return serialize_slot(updated)


@router.post("/menu-options", response_model=MenuOptionRead, status_code=status.HTTP_201_CREATED)
async def create_menu(
    body: AdminMenuOptionCreateRequest,
    _admin: Annotated[str, Depends(require_admin_token)],
    db: Annotated[AsyncSession, Depends(get_db)],
):
    slot = await get_slot_by_ulid(db, body.slot_ulid)
    if slot is None:
        from fastapi import HTTPException

        raise HTTPException(status_code=404, detail={"code": "SLOT_NOT_FOUND", "message": "Service slot not found."})
    menu_option = await create_menu_option(db, slot=slot, **body.model_dump(exclude={"slot_ulid"}))
    return serialize_menu_option(menu_option)


@router.patch("/menu-options/{menu_ulid}", response_model=MenuOptionRead)
async def patch_menu(
    menu_ulid: str,
    body: AdminMenuOptionUpdateRequest,
    _admin: Annotated[str, Depends(require_admin_token)],
    db: Annotated[AsyncSession, Depends(get_db)],
):
    menu_option = await get_menu_option_by_ulid(db, menu_ulid)
    if menu_option is None:
        from fastapi import HTTPException

        raise HTTPException(status_code=404, detail={"code": "MENU_OPTION_NOT_FOUND", "message": "Menu option not found."})
    updated = await update_menu_option(db, menu_option=menu_option, data=body.model_dump(exclude_none=True))
    return serialize_menu_option(updated)


@router.get("/reservations", response_model=list[AdminReservationRead])
async def get_admin_reservations(
    _admin: Annotated[str, Depends(require_admin_token)],
    db: Annotated[AsyncSession, Depends(get_db)],
    site_ulid: str | None = None,
    status_filter: Annotated[str | None, Query(alias="status")] = None,
    date_from: date | None = None,
    date_to: date | None = None,
):
    reservations = await list_admin_reservations(
        db,
        site_ulid=site_ulid,
        status=status_filter,
        date_from=date_from,
        date_to=date_to,
    )
    return [serialize_admin_reservation(item) for item in reservations]

