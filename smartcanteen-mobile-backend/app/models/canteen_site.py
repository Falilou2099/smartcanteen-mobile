from sqlalchemy import Boolean, ForeignKey, Integer, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.security import new_ulid
from app.database import Base
from app.models.base import TimestampMixin


class CanteenSite(TimestampMixin, Base):
    __tablename__ = "canteen_sites"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    ulid: Mapped[str] = mapped_column(String(26), unique=True, nullable=False, default=new_ulid)
    organization_id: Mapped[int] = mapped_column(
        ForeignKey("organizations.id", ondelete="CASCADE"),
        nullable=False,
    )
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    slug: Mapped[str] = mapped_column(String(100), unique=True, nullable=False)
    timezone: Mapped[str] = mapped_column(String(50), nullable=False, default="Europe/Paris")
    reservation_cutoff_minutes: Mapped[int] = mapped_column(Integer, nullable=False, default=60)
    canteen_code_hash: Mapped[str] = mapped_column(String(64), unique=True, nullable=False)
    is_active: Mapped[bool] = mapped_column(Boolean, nullable=False, default=True)

    organization: Mapped["Organization"] = relationship("Organization", back_populates="canteen_sites")
    mobile_users: Mapped[list["MobileUser"]] = relationship(
        "MobileUser",
        back_populates="site",
        cascade="all, delete-orphan",
    )
    service_slots: Mapped[list["ServiceSlot"]] = relationship(
        "ServiceSlot",
        back_populates="site",
        cascade="all, delete-orphan",
    )

