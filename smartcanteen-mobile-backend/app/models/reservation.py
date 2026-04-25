from datetime import datetime

from sqlalchemy import DateTime, ForeignKey, Integer, String, Text, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.security import new_ulid
from app.database import Base
from app.models.base import TimestampMixin


class Reservation(TimestampMixin, Base):
    __tablename__ = "reservations"
    __table_args__ = (
        UniqueConstraint("mobile_user_id", "slot_id", name="uq_reservations_user_slot"),
    )

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    ulid: Mapped[str] = mapped_column(String(26), unique=True, nullable=False, default=new_ulid)
    mobile_user_id: Mapped[int] = mapped_column(
        ForeignKey("mobile_users.id", ondelete="CASCADE"),
        nullable=False,
    )
    slot_id: Mapped[int] = mapped_column(
        ForeignKey("service_slots.id", ondelete="CASCADE"),
        nullable=False,
    )
    menu_option_id: Mapped[int] = mapped_column(
        ForeignKey("menu_options.id", ondelete="CASCADE"),
        nullable=False,
    )
    status: Mapped[str] = mapped_column(String(20), nullable=False, default="confirmed")
    note: Mapped[str | None] = mapped_column(Text, nullable=True)
    cancelled_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    cancellation_reason: Mapped[str | None] = mapped_column(String(100), nullable=True)

    mobile_user: Mapped["MobileUser"] = relationship("MobileUser", back_populates="reservations")
    slot: Mapped["ServiceSlot"] = relationship("ServiceSlot", back_populates="reservations")
    menu_option: Mapped["MenuOption"] = relationship("MenuOption", back_populates="reservations")
