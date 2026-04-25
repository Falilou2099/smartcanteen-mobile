from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
    )

    app_name: str = "SmartCanteen Mobile Backend"
    database_url: str = "mysql+aiomysql://smartcanteen:smartcanteen_change_me@localhost:3306/smartcanteen"
    secret_key: str = "change-me-for-production"
    access_token_expire_minutes: int = 15
    refresh_token_expire_days: int = 30
    admin_api_token: str = "dev-admin-token"
    cors_origins: str = "http://localhost:3000,http://localhost:19006"

    @property
    def cors_origin_list(self) -> list[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()
