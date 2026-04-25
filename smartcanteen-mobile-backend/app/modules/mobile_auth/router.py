from typing import Annotated

from fastapi import APIRouter, Depends, Request, Response, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.config import get_settings
from app.core.security import create_mobile_access_token
from app.database import get_db
from app.dependencies.mobile_auth import get_current_mobile_user
from app.models.mobile_user import MobileUser
from app.schemas import (
    MobileLoginRequest,
    MobileRegisterRequest,
    MobileUserRead,
    MobileTokenResponse,
    RefreshRequest,
)
from app.serializers import serialize_mobile_user
from app.services.admin_service import get_site_by_code
from app.services.mobile_auth_service import (
    authenticate_mobile_user,
    get_mobile_user_by_id,
    get_mobile_user_by_ulid,
    issue_mobile_refresh_token,
    register_mobile_user,
    revoke_all_mobile_tokens,
    validate_mobile_refresh_token,
)

settings = get_settings()
router = APIRouter(prefix="/mobile/auth", tags=["Mobile Auth"])


def get_client_ip(request: Request) -> str | None:
    if request.client is None:
        return None
    return request.client.host


@router.post("/register", response_model=MobileTokenResponse, status_code=status.HTTP_201_CREATED)
async def register(
    body: MobileRegisterRequest,
    request: Request,
    db: Annotated[AsyncSession, Depends(get_db)],
):
    site = await get_site_by_code(db, body.canteen_code)
    if site is None:
        from fastapi import HTTPException

        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail={"code": "CANTEEN_NOT_FOUND", "message": "The supplied canteen code is invalid."},
        )

    user = await register_mobile_user(
        db,
        site=site,
        email=body.email,
        full_name=body.full_name,
        password=body.password,
    )
    access_token = create_mobile_access_token(user.ulid, site.ulid)
    refresh_token = await issue_mobile_refresh_token(
        db,
        user=user,
        expires_in_days=settings.refresh_token_expire_days,
        user_agent=request.headers.get("user-agent"),
        ip_address=get_client_ip(request),
    )
    return MobileTokenResponse(
        access_token=access_token,
        refresh_token=refresh_token,
        user=serialize_mobile_user(user),
    )


@router.post("/login", response_model=MobileTokenResponse)
async def login(
    body: MobileLoginRequest,
    request: Request,
    db: Annotated[AsyncSession, Depends(get_db)],
):
    user = await authenticate_mobile_user(db, email=body.email, password=body.password)
    access_token = create_mobile_access_token(user.ulid, user.site.ulid)
    refresh_token = await issue_mobile_refresh_token(
        db,
        user=user,
        expires_in_days=settings.refresh_token_expire_days,
        user_agent=request.headers.get("user-agent"),
        ip_address=get_client_ip(request),
    )
    return MobileTokenResponse(
        access_token=access_token,
        refresh_token=refresh_token,
        user=serialize_mobile_user(user),
    )


@router.post("/refresh", response_model=MobileTokenResponse)
async def refresh(
    body: RefreshRequest,
    request: Request,
    db: Annotated[AsyncSession, Depends(get_db)],
):
    token_record = await validate_mobile_refresh_token(db, body.refresh_token)
    if token_record is None:
        from fastapi import HTTPException

        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail={"code": "TOKEN_EXPIRED", "message": "Refresh token is invalid or expired."},
        )

    token_record.revoked = True
    user = await get_mobile_user_by_id(db, token_record.mobile_user_id)
    access_token = create_mobile_access_token(user.ulid, user.site.ulid)
    refresh_token = await issue_mobile_refresh_token(
        db,
        user=user,
        expires_in_days=settings.refresh_token_expire_days,
        user_agent=request.headers.get("user-agent"),
        ip_address=get_client_ip(request),
    )
    return MobileTokenResponse(
        access_token=access_token,
        refresh_token=refresh_token,
        user=serialize_mobile_user(user),
    )


@router.post("/logout", status_code=status.HTTP_204_NO_CONTENT)
async def logout(
    current_user: Annotated[MobileUser, Depends(get_current_mobile_user)],
    db: Annotated[AsyncSession, Depends(get_db)],
):
    await revoke_all_mobile_tokens(db, current_user.id)
    return Response(status_code=status.HTTP_204_NO_CONTENT)


@router.get("/me", response_model=MobileUserRead)
async def me(current_user: Annotated[MobileUser, Depends(get_current_mobile_user)]):
    return serialize_mobile_user(current_user)
