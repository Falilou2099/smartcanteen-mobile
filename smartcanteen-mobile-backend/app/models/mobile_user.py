from datetime import datetime

from sqlalchemy import DateTime, ForeignKey, Integer, JSON, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.security import new_ulid
from app.database import Base
from app.models.base import TimestampMixin


class MobileUser(TimestampMixin, Base):
    __tablename__ = "mobile_users"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    ulid: Mapped[str] = mapped_column(String(26), unique=True, nullable=False, default=new_ulid)
    site_id: Mapped[int] = mapped_column(
        ForeignKey("canteen_sites.id", ondelete="CASCADE"),
        nullable=False,
    )
    email: Mapped[str] = mapped_column(String(255), unique=True, nullable=False)
    full_name: Mapped[str] = mapped_column(String(255), nullable=False)
    hashed_password: Mapped[str] = mapped_column(String(255), nullable=False)
    status: Mapped[str] = mapped_column(String(20), nullable=False, default="active")
    diet_preference: Mapped[str | None] = mapped_column(String(50), nullable=True)
    allergies: Mapped[list[str]] = mapped_column(JSON, nullable=False, default=list)
    last_login_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)

    site: Mapped["CanteenSite"] = relationship("CanteenSite", back_populates="mobile_users")
    refresh_tokens: Mapped[list["MobileRefreshToken"]] = relationship(
        "MobileRefreshToken",
        back_populates="mobile_user",
        cascade="all, delete-orphan",
    )
    reservations: Mapped[list["Reservation"]] = relationship(
        "Reservation",
        back_populates="mobile_user",
        cascade="all, delete-orphan",
    )

