from app.models.canteen_site import CanteenSite
from app.models.menu_option import MenuOption
from app.models.mobile_user import MobileUser
from app.models.organization import Organization
from app.models.reservation import Reservation
from app.models.service_slot import ServiceSlot
from app.schemas import (
    AdminReservationRead,
    CanteenSiteRead,
    MenuOptionRead,
    MobileUserRead,
    OrganizationRead,
    ReservationRead,
    ServiceSlotRead,
)


def serialize_organization(organization: Organization) -> OrganizationRead:
    return OrganizationRead(
        ulid=organization.ulid,
        name=organization.name,
        slug=organization.slug,
        status=organization.status,
        created_at=organization.created_at,
        updated_at=organization.updated_at,
    )


def serialize_site(site: CanteenSite) -> CanteenSiteRead:
    return CanteenSiteRead(
        ulid=site.ulid,
        organization_ulid=site.organization.ulid,
        name=site.name,
        slug=site.slug,
        timezone=site.timezone,
        reservation_cutoff_minutes=site.reservation_cutoff_minutes,
        is_active=site.is_active,
        created_at=site.created_at,
        updated_at=site.updated_at,
    )


def serialize_mobile_user(user: MobileUser) -> MobileUserRead:
    return MobileUserRead(
        ulid=user.ulid,
        site_ulid=user.site.ulid,
        email=user.email,
        full_name=user.full_name,
        status=user.status,
        diet_preference=user.diet_preference,
        allergies=user.allergies or [],
        created_at=user.created_at,
        updated_at=user.updated_at,
        last_login_at=user.last_login_at,
    )


def serialize_slot(
    slot: ServiceSlot,
    *,
    remaining_capacity: int | None = None,
    has_reservation: bool = False,
) -> ServiceSlotRead:
    return ServiceSlotRead(
        ulid=slot.ulid,
        site_ulid=slot.site.ulid,
        service_date=slot.service_date,
        meal_period=slot.meal_period,
        starts_at=slot.starts_at,
        ends_at=slot.ends_at,
        cutoff_at=slot.cutoff_at,
        capacity=slot.capacity,
        is_open=slot.is_open,
        notes=slot.notes,
        remaining_capacity=remaining_capacity,
        has_reservation=has_reservation,
        created_at=slot.created_at,
        updated_at=slot.updated_at,
    )


def serialize_menu_option(menu_option: MenuOption) -> MenuOptionRead:
    return MenuOptionRead(
        ulid=menu_option.ulid,
        slot_ulid=menu_option.slot.ulid,
        name=menu_option.name,
        description=menu_option.description,
        is_vegetarian=menu_option.is_vegetarian,
        is_vegan=menu_option.is_vegan,
        allergens=menu_option.allergens or [],
        sort_order=menu_option.sort_order,
        is_active=menu_option.is_active,
        created_at=menu_option.created_at,
        updated_at=menu_option.updated_at,
    )


def serialize_reservation(reservation: Reservation) -> ReservationRead:
    return ReservationRead(
        ulid=reservation.ulid,
        status=reservation.status,
        note=reservation.note,
        cancelled_at=reservation.cancelled_at,
        cancellation_reason=reservation.cancellation_reason,
        created_at=reservation.created_at,
        updated_at=reservation.updated_at,
        slot=serialize_slot(reservation.slot),
        menu_option=serialize_menu_option(reservation.menu_option),
    )


def serialize_admin_reservation(reservation: Reservation) -> AdminReservationRead:
    return AdminReservationRead(
        ulid=reservation.ulid,
        status=reservation.status,
        note=reservation.note,
        cancelled_at=reservation.cancelled_at,
        cancellation_reason=reservation.cancellation_reason,
        created_at=reservation.created_at,
        updated_at=reservation.updated_at,
        user_ulid=reservation.mobile_user.ulid,
        user_email=reservation.mobile_user.email,
        user_full_name=reservation.mobile_user.full_name,
        slot=serialize_slot(reservation.slot),
        menu_option=serialize_menu_option(reservation.menu_option),
    )

