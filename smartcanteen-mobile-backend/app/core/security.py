import hashlib
import secrets
import uuid
from datetime import datetime, timedelta, timezone

import bcrypt
import ulid as ulid_lib
from jose import jwt

from app.config import get_settings

settings = get_settings()
ALGORITHM = "HS256"
ACCOUNT_KIND_MOBILE = "mobile"


def utcnow() -> datetime:
    return datetime.now(timezone.utc)


def ensure_utc(value: datetime) -> datetime:
    if value.tzinfo is None:
        return value.replace(tzinfo=timezone.utc)
    return value.astimezone(timezone.utc)


def new_ulid() -> str:
    return str(ulid_lib.new())


def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt(rounds=12)).decode("utf-8")


def verify_password(plain: str, hashed: str) -> bool:
    return bcrypt.checkpw(plain.encode("utf-8"), hashed.encode("utf-8"))


def create_mobile_access_token(user_ulid: str, site_ulid: str) -> str:
    now = utcnow()
    payload = {
        "sub": user_ulid,
        "account_kind": ACCOUNT_KIND_MOBILE,
        "site_ulid": site_ulid,
        "jti": uuid.uuid4().hex,
        "iat": now,
        "exp": now + timedelta(minutes=settings.access_token_expire_minutes),
    }
    return jwt.encode(payload, settings.secret_key, algorithm=ALGORITHM)


def decode_access_token(token: str) -> dict:
    return jwt.decode(token, settings.secret_key, algorithms=[ALGORITHM])


def generate_refresh_token() -> str:
    return secrets.token_urlsafe(64)


def hash_token(token: str) -> str:
    return hashlib.sha256(token.encode("utf-8")).hexdigest()


def generate_canteen_code() -> str:
    return f"CNT-{secrets.token_hex(4).upper()}"


def hash_canteen_code(code: str) -> str:
    return hashlib.sha256(code.strip().upper().encode("utf-8")).hexdigest()
