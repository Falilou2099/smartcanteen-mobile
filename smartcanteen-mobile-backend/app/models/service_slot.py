from datetime import date, datetime

from sqlalchemy import Boolean, Date, DateTime, ForeignKey, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.security import new_ulid
from app.database import Base
from app.models.base import TimestampMixin


class ServiceSlot(TimestampMixin, Base):
    __tablename__ = "service_slots"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    ulid: Mapped[str] = mapped_column(String(26), unique=True, nullable=False, default=new_ulid)
    site_id: Mapped[int] = mapped_column(
        ForeignKey("canteen_sites.id", ondelete="CASCADE"),
        nullable=False,
    )
    service_date: Mapped[date] = mapped_column(Date, nullable=False)
    meal_period: Mapped[str] = mapped_column(String(20), nullable=False)
    starts_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False)
    ends_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False)
    cutoff_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False)
    capacity: Mapped[int] = mapped_column(Integer, nullable=False)
    is_open: Mapped[bool] = mapped_column(Boolean, nullable=False, default=True)
    notes: Mapped[str | None] = mapped_column(Text, nullable=True)

    site: Mapped["CanteenSite"] = relationship("CanteenSite", back_populates="service_slots")
    menu_options: Mapped[list["MenuOption"]] = relationship(
        "MenuOption",
        back_populates="slot",
        cascade="all, delete-orphan",
    )
    reservations: Mapped[list["Reservation"]] = relationship(
        "Reservation",
        back_populates="slot",
        cascade="all, delete-orphan",
    )

