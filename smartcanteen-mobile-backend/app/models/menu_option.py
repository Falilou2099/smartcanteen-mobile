from sqlalchemy import Boolean, ForeignKey, Integer, JSON, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.security import new_ulid
from app.database import Base
from app.models.base import TimestampMixin


class MenuOption(TimestampMixin, Base):
    __tablename__ = "menu_options"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    ulid: Mapped[str] = mapped_column(String(26), unique=True, nullable=False, default=new_ulid)
    slot_id: Mapped[int] = mapped_column(
        ForeignKey("service_slots.id", ondelete="CASCADE"),
        nullable=False,
    )
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    description: Mapped[str | None] = mapped_column(Text, nullable=True)
    is_vegetarian: Mapped[bool] = mapped_column(Boolean, nullable=False, default=False)
    is_vegan: Mapped[bool] = mapped_column(Boolean, nullable=False, default=False)
    allergens: Mapped[list[str]] = mapped_column(JSON, nullable=False, default=list)
    sort_order: Mapped[int] = mapped_column(Integer, nullable=False, default=1)
    is_active: Mapped[bool] = mapped_column(Boolean, nullable=False, default=True)

    slot: Mapped["ServiceSlot"] = relationship("ServiceSlot", back_populates="menu_options")
    reservations: Mapped[list["Reservation"]] = relationship("Reservation", back_populates="menu_option")

