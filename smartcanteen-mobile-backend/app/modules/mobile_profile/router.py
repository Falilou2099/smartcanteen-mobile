from typing import Annotated

from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.dependencies.mobile_auth import get_current_mobile_user
from app.models.mobile_user import MobileUser
from app.schemas import MobileProfileUpdateRequest, MobileUserRead
from app.serializers import serialize_mobile_user

router = APIRouter(prefix="/mobile", tags=["Mobile Profile"])


@router.patch("/profile", response_model=MobileUserRead)
async def update_profile(
    body: MobileProfileUpdateRequest,
    current_user: Annotated[MobileUser, Depends(get_current_mobile_user)],
    db: Annotated[AsyncSession, Depends(get_db)],
):
    data = body.model_dump(exclude_unset=True)
    if "full_name" in data and data["full_name"] is not None:
        current_user.full_name = data["full_name"].strip()
    if "diet_preference" in data:
        current_user.diet_preference = data["diet_preference"]
    if "allergies" in data and data["allergies"] is not None:
        current_user.allergies = data["allergies"]
    await db.flush()
    await db.refresh(current_user)
    return serialize_mobile_user(current_user)

