from sqlalchemy import Integer, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.security import new_ulid
from app.database import Base
from app.models.base import TimestampMixin


class Organization(TimestampMixin, Base):
    __tablename__ = "organizations"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    ulid: Mapped[str] = mapped_column(String(26), unique=True, nullable=False, default=new_ulid)
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    slug: Mapped[str] = mapped_column(String(100), unique=True, nullable=False)
    status: Mapped[str] = mapped_column(String(20), nullable=False, default="active")

    canteen_sites: Mapped[list["CanteenSite"]] = relationship(
        "CanteenSite",
        back_populates="organization",
        cascade="all, delete-orphan",
    )

