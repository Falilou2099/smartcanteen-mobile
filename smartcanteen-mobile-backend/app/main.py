import logging
import sys

from fastapi import FastAPI, HTTPException, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from sqlalchemy.exc import SQLAlchemyError

from app.config import get_settings
from app.modules.admin_mobile.router import router as admin_mobile_router
from app.modules.mobile_auth.router import router as mobile_auth_router
from app.modules.mobile_catalog.router import router as mobile_catalog_router
from app.modules.mobile_profile.router import router as mobile_profile_router
from app.modules.mobile_reservations.router import router as mobile_reservations_router

settings = get_settings()

logging.basicConfig(
    level=logging.INFO,
    format='{"time":"%(asctime)s","level":"%(levelname)s","logger":"%(name)s","message":"%(message)s"}',
    handlers=[logging.StreamHandler(sys.stdout)],
)


def create_app() -> FastAPI:
    app = FastAPI(
        title=settings.app_name,
        description="Standalone mobile backend for SmartCanteen reservations and authentication.",
        version="1.0.0",
        docs_url="/docs",
        redoc_url="/redoc",
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origin_list,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    app.include_router(mobile_auth_router, prefix="/api")
    app.include_router(mobile_profile_router, prefix="/api")
    app.include_router(mobile_catalog_router, prefix="/api")
    app.include_router(mobile_reservations_router, prefix="/api")
    app.include_router(admin_mobile_router, prefix="/api")

    @app.get("/api/health", tags=["Health"])
    async def health():
        return {"status": "ok", "app": settings.app_name}

    @app.exception_handler(HTTPException)
    async def http_exception_handler(_request: Request, exc: HTTPException):
        detail = exc.detail
        if isinstance(detail, dict):
            return JSONResponse(status_code=exc.status_code, content={"error": detail})
        return JSONResponse(
            status_code=exc.status_code,
            content={"error": {"code": "HTTP_ERROR", "message": str(detail)}},
        )

    @app.exception_handler(RequestValidationError)
    async def validation_exception_handler(_request: Request, exc: RequestValidationError):
        return JSONResponse(
            status_code=422,
            content={
                "error": {
                    "code": "VALIDATION_ERROR",
                    "message": "Request payload validation failed.",
                    "details": [
                        {"field": ".".join(str(piece) for piece in item["loc"]), "message": item["msg"]}
                        for item in exc.errors()
                    ],
                }
            },
        )

    @app.exception_handler(SQLAlchemyError)
    async def sqlalchemy_exception_handler(_request: Request, exc: SQLAlchemyError):
        return JSONResponse(
            status_code=500,
            content={"error": {"code": "DATABASE_ERROR", "message": f"Database error: {exc}"}},
        )

    @app.exception_handler(Exception)
    async def global_exception_handler(_request: Request, exc: Exception):
        return JSONResponse(
            status_code=500,
            content={"error": {"code": "INTERNAL_ERROR", "message": f"Unexpected error: {exc}"}},
        )

    return app


app = create_app()
