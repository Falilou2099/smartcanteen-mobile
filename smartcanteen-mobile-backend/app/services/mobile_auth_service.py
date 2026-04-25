from datetime import timedelta

from fastapi import HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.core.security import (
    generate_refresh_token,
    hash_password,
    hash_token,
    utcnow,
    verify_password,
)
from app.models.canteen_site import CanteenSite
from app.models.mobile_refresh_token import MobileRefreshToken
from app.models.mobile_user import MobileUser


def normalize_email(email: str) -> str:
    return email.lower().strip()


async def get_mobile_user_by_email(db: AsyncSession, email: str) -> MobileUser | None:
    stmt = (
        select(MobileUser)
        .options(selectinload(MobileUser.site).selectinload(CanteenSite.organization))
        .where(MobileUser.email == normalize_email(email))
    )
    result = await db.execute(stmt)
    return result.scalar_one_or_none()


async def get_mobile_user_by_ulid(db: AsyncSession, user_ulid: str) -> MobileUser | None:
    stmt = (
        select(MobileUser)
        .options(selectinload(MobileUser.site).selectinload(CanteenSite.organization))
        .where(MobileUser.ulid == user_ulid)
    )
    result = await db.execute(stmt)
    return result.scalar_one_or_none()


async def get_mobile_user_by_id(db: AsyncSession, user_id: int) -> MobileUser | None:
    stmt = (
        select(MobileUser)
        .options(selectinload(MobileUser.site).selectinload(CanteenSite.organization))
        .where(MobileUser.id == user_id)
    )
    result = await db.execute(stmt)
    return result.scalar_one_or_none()


async def register_mobile_user(
    db: AsyncSession,
    *,
    site: CanteenSite,
    email: str,
    full_name: str,
    password: str,
) -> MobileUser:
    existing = await get_mobile_user_by_email(db, email)
    if existing is not None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail={"code": "EMAIL_ALREADY_REGISTERED", "message": "This email is already registered."},
        )

    user = MobileUser(
        site_id=site.id,
        email=normalize_email(email),
        full_name=full_name.strip(),
        hashed_password=hash_password(password),
        status="active",
        allergies=[],
    )
    db.add(user)
    await db.flush()
    await db.refresh(user)
    user.site = site
    return user


async def authenticate_mobile_user(
    db: AsyncSession,
    *,
    email: str,
    password: str,
) -> MobileUser:
    user = await get_mobile_user_by_email(db, email)
    if user is None or not verify_password(password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail={"code": "INVALID_CREDENTIALS", "message": "Email or password is incorrect."},
        )

    if user.status != "active":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail={"code": "ACCOUNT_SUSPENDED", "message": "This account is suspended."},
        )

    user.last_login_at = utcnow()
    await db.flush()
    return user


async def issue_mobile_refresh_token(
    db: AsyncSession,
    *,
    user: MobileUser,
    expires_in_days: int,
    user_agent: str | None = None,
    ip_address: str | None = None,
) -> str:
    raw_token = generate_refresh_token()
    token_record = MobileRefreshToken(
        mobile_user_id=user.id,
        token_hash=hash_token(raw_token),
        expires_at=utcnow() + timedelta(days=expires_in_days),
        revoked=False,
        user_agent=user_agent,
        ip_address=ip_address,
        created_at=utcnow(),
    )
    db.add(token_record)
    await db.flush()
    return raw_token


async def validate_mobile_refresh_token(db: AsyncSession, raw_token: str) -> MobileRefreshToken | None:
    stmt = (
        select(MobileRefreshToken)
        .where(
            MobileRefreshToken.token_hash == hash_token(raw_token),
            MobileRefreshToken.revoked.is_(False),
            MobileRefreshToken.expires_at > utcnow(),
        )
    )
    result = await db.execute(stmt)
    return result.scalar_one_or_none()


async def revoke_all_mobile_tokens(db: AsyncSession, mobile_user_id: int) -> int:
    stmt = select(MobileRefreshToken).where(
        MobileRefreshToken.mobile_user_id == mobile_user_id,
        MobileRefreshToken.revoked.is_(False),
    )
    result = await db.execute(stmt)
    tokens = result.scalars().all()
    for token in tokens:
        token.revoked = True
    await db.flush()
    return len(tokens)
