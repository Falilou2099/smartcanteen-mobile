from typing import Annotated

from fastapi import Depends, HTTPException, status
from fastapi.security import APIKeyHeader

from app.config import get_settings

settings = get_settings()
admin_token_header = APIKeyHeader(name="X-Admin-Token", auto_error=False)


async def require_admin_token(
    api_token: Annotated[str | None, Depends(admin_token_header)],
) -> str:
    if api_token != settings.admin_api_token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail={"code": "INVALID_ADMIN_TOKEN", "message": "A valid admin token is required."},
        )
    return api_token

