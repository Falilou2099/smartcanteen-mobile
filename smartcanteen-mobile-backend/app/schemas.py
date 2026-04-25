from datetime import date, datetime
from typing import Literal

from pydantic import BaseModel, EmailStr, Field


class ErrorDetail(BaseModel):
    code: str
    message: str
    details: list[dict[str, str]] | None = None


class OrganizationRead(BaseModel):
    ulid: str
    name: str
    slug: str
    status: str
    created_at: datetime
    updated_at: datetime


class CanteenSiteRead(BaseModel):
    ulid: str
    organization_ulid: str
    name: str
    slug: str
    timezone: str
    reservation_cutoff_minutes: int
    is_active: bool
    created_at: datetime
    updated_at: datetime


class MobileUserRead(BaseModel):
    ulid: str
    site_ulid: str
    email: EmailStr
    full_name: str
    status: str
    diet_preference: str | None
    allergies: list[str]
    created_at: datetime
    updated_at: datetime
    last_login_at: datetime | None


class MobileTokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    user: MobileUserRead


class MobileRegisterRequest(BaseModel):
    email: EmailStr
    full_name: str = Field(min_length=1, max_length=255)
    password: str = Field(min_length=8, max_length=255)
    canteen_code: str = Field(min_length=4, max_length=50)


class MobileLoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=1, max_length=255)


class RefreshRequest(BaseModel):
    refresh_token: str


class MobileProfileUpdateRequest(BaseModel):
    full_name: str | None = Field(default=None, min_length=1, max_length=255)
    diet_preference: str | None = Field(default=None, max_length=50)
    allergies: list[str] | None = None


class ServiceSlotRead(BaseModel):
    ulid: str
    site_ulid: str
    service_date: date
    meal_period: str
    starts_at: datetime
    ends_at: datetime
    cutoff_at: datetime
    capacity: int
    is_open: bool
    notes: str | None
    remaining_capacity: int | None = None
    has_reservation: bool = False
    created_at: datetime
    updated_at: datetime


class MenuOptionRead(BaseModel):
    ulid: str
    slot_ulid: str
    name: str
    description: str | None
    is_vegetarian: bool
    is_vegan: bool
    allergens: list[str]
    sort_order: int
    is_active: bool
    created_at: datetime
    updated_at: datetime


class ReservationRead(BaseModel):
    ulid: str
    status: str
    note: str | None
    cancelled_at: datetime | None
    cancellation_reason: str | None
    created_at: datetime
    updated_at: datetime
    slot: ServiceSlotRead
    menu_option: MenuOptionRead


class ReservationCreateRequest(BaseModel):
    service_slot_ulid: str
    menu_option_ulid: str
    note: str | None = Field(default=None, max_length=500)


class HomeResponse(BaseModel):
    site: CanteenSiteRead
    next_reservation: ReservationRead | None
    upcoming_slots: list[ServiceSlotRead]


class SlotMenuResponse(BaseModel):
    slot: ServiceSlotRead
    menu_options: list[MenuOptionRead]


class AdminCanteenCreateRequest(BaseModel):
    organization_name: str = Field(min_length=1, max_length=255)
    organization_slug: str = Field(min_length=1, max_length=100)
    canteen_name: str = Field(min_length=1, max_length=255)
    canteen_slug: str = Field(min_length=1, max_length=100)
    timezone: str = Field(default="Europe/Paris", min_length=1, max_length=50)
    reservation_cutoff_minutes: int = Field(default=60, ge=0, le=1440)
    canteen_code: str | None = Field(default=None, min_length=4, max_length=50)


class AdminCanteenCreateResponse(BaseModel):
    organization: OrganizationRead
    site: CanteenSiteRead
    canteen_code: str


class AdminSlotCreateRequest(BaseModel):
    site_ulid: str
    service_date: date
    meal_period: Literal["breakfast", "lunch", "dinner"]
    starts_at: datetime
    ends_at: datetime
    cutoff_at: datetime | None = None
    capacity: int = Field(ge=1, le=5000)
    is_open: bool = True
    notes: str | None = Field(default=None, max_length=500)


class AdminSlotUpdateRequest(BaseModel):
    meal_period: Literal["breakfast", "lunch", "dinner"] | None = None
    starts_at: datetime | None = None
    ends_at: datetime | None = None
    cutoff_at: datetime | None = None
    capacity: int | None = Field(default=None, ge=1, le=5000)
    is_open: bool | None = None
    notes: str | None = Field(default=None, max_length=500)


class AdminMenuOptionCreateRequest(BaseModel):
    slot_ulid: str
    name: str = Field(min_length=1, max_length=255)
    description: str | None = Field(default=None, max_length=1000)
    is_vegetarian: bool = False
    is_vegan: bool = False
    allergens: list[str] = Field(default_factory=list)
    sort_order: int = Field(default=1, ge=1, le=100)


class AdminMenuOptionUpdateRequest(BaseModel):
    name: str | None = Field(default=None, min_length=1, max_length=255)
    description: str | None = Field(default=None, max_length=1000)
    is_vegetarian: bool | None = None
    is_vegan: bool | None = None
    allergens: list[str] | None = None
    sort_order: int | None = Field(default=None, ge=1, le=100)
    is_active: bool | None = None


class AdminReservationRead(BaseModel):
    ulid: str
    status: str
    note: str | None
    cancelled_at: datetime | None
    cancellation_reason: str | None
    created_at: datetime
    updated_at: datetime
    user_ulid: str
    user_email: EmailStr
    user_full_name: str
    slot: ServiceSlotRead
    menu_option: MenuOptionRead

