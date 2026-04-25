from datetime import datetime, timedelta, timezone

import pytest


@pytest.mark.asyncio
async def test_user_can_reserve_then_cancel_before_cutoff(client):
    admin_headers = {"X-Admin-Token": "test-admin-token"}

    canteen = (
        await client.post(
            "/api/admin/canteens",
            headers=admin_headers,
            json={
                "organization_name": "Campus Group",
                "organization_slug": "campus-group",
                "canteen_name": "Crous Nord",
                "canteen_slug": "crous-nord",
                "timezone": "Europe/Paris",
                "reservation_cutoff_minutes": 60,
            },
        )
    ).json()

    register = await client.post(
        "/api/mobile/auth/register",
        json={
            "email": "mariam@example.com",
            "full_name": "Mariam Ndiaye",
            "password": "ChangeMe123!",
            "canteen_code": canteen["canteen_code"],
        },
    )
    token = register.json()["access_token"]
    site_ulid = canteen["site"]["ulid"]

    starts_at = datetime.now(timezone.utc) + timedelta(days=1, hours=1)
    ends_at = starts_at + timedelta(hours=1)

    slot = await client.post(
        "/api/admin/slots",
        headers=admin_headers,
        json={
            "site_ulid": site_ulid,
            "service_date": starts_at.date().isoformat(),
            "meal_period": "lunch",
            "starts_at": starts_at.isoformat(),
            "ends_at": ends_at.isoformat(),
            "capacity": 2,
        },
    )

    assert slot.status_code == 201
    slot_payload = slot.json()

    menu = await client.post(
        "/api/admin/menu-options",
        headers=admin_headers,
        json={
            "slot_ulid": slot_payload["ulid"],
            "name": "Bowl Falafel",
            "description": "Falafel, riz, légumes rôtis",
            "is_vegetarian": True,
            "is_vegan": True,
            "allergens": ["sesame"],
            "sort_order": 1,
        },
    )

    assert menu.status_code == 201
    menu_payload = menu.json()

    slots = await client.get(
        f"/api/mobile/slots?from={starts_at.date().isoformat()}&to={starts_at.date().isoformat()}",
        headers={"Authorization": f"Bearer {token}"},
    )
    assert slots.status_code == 200
    assert slots.json()[0]["remaining_capacity"] == 2

    reservation = await client.post(
        "/api/mobile/reservations",
        headers={"Authorization": f"Bearer {token}"},
        json={
            "service_slot_ulid": slot_payload["ulid"],
            "menu_option_ulid": menu_payload["ulid"],
            "note": "Sans sauce piquante",
        },
    )

    assert reservation.status_code == 201
    reservation_payload = reservation.json()
    assert reservation_payload["status"] == "confirmed"

    duplicate = await client.post(
        "/api/mobile/reservations",
        headers={"Authorization": f"Bearer {token}"},
        json={
            "service_slot_ulid": slot_payload["ulid"],
            "menu_option_ulid": menu_payload["ulid"],
        },
    )

    assert duplicate.status_code == 409
    assert duplicate.json()["error"]["code"] == "RESERVATION_ALREADY_EXISTS"

    reservations = await client.get(
        "/api/mobile/reservations?status=upcoming",
        headers={"Authorization": f"Bearer {token}"},
    )
    assert reservations.status_code == 200
    assert len(reservations.json()) == 1

    home = await client.get(
        "/api/mobile/home",
        headers={"Authorization": f"Bearer {token}"},
    )
    assert home.status_code == 200
    assert home.json()["next_reservation"]["ulid"] == reservation_payload["ulid"]

    cancel = await client.post(
        f"/api/mobile/reservations/{reservation_payload['ulid']}/cancel",
        headers={"Authorization": f"Bearer {token}"},
    )

    assert cancel.status_code == 200
    assert cancel.json()["status"] == "cancelled"


@pytest.mark.asyncio
async def test_user_cannot_reserve_after_cutoff(client):
    admin_headers = {"X-Admin-Token": "test-admin-token"}

    canteen = (
        await client.post(
            "/api/admin/canteens",
            headers=admin_headers,
            json={
                "organization_name": "Campus Group",
                "organization_slug": "campus-group-2",
                "canteen_name": "Crous Sud",
                "canteen_slug": "crous-sud",
                "timezone": "Europe/Paris",
                "reservation_cutoff_minutes": 30,
            },
        )
    ).json()

    register = await client.post(
        "/api/mobile/auth/register",
        json={
            "email": "ousmane@example.com",
            "full_name": "Ousmane Fall",
            "password": "ChangeMe123!",
            "canteen_code": canteen["canteen_code"],
        },
    )
    token = register.json()["access_token"]

    starts_at = datetime.now(timezone.utc) + timedelta(minutes=20)
    ends_at = starts_at + timedelta(hours=1)
    cutoff_at = datetime.now(timezone.utc) - timedelta(minutes=1)

    slot = await client.post(
        "/api/admin/slots",
        headers=admin_headers,
        json={
            "site_ulid": canteen["site"]["ulid"],
            "service_date": starts_at.date().isoformat(),
            "meal_period": "dinner",
            "starts_at": starts_at.isoformat(),
            "ends_at": ends_at.isoformat(),
            "cutoff_at": cutoff_at.isoformat(),
            "capacity": 3,
        },
    )
    menu = await client.post(
        "/api/admin/menu-options",
        headers=admin_headers,
        json={
            "slot_ulid": slot.json()["ulid"],
            "name": "Poulet Yassa",
            "description": "Poulet mariné, riz blanc",
            "is_vegetarian": False,
            "is_vegan": False,
            "allergens": ["mustard"],
            "sort_order": 1,
        },
    )

    response = await client.post(
        "/api/mobile/reservations",
        headers={"Authorization": f"Bearer {token}"},
        json={
            "service_slot_ulid": slot.json()["ulid"],
            "menu_option_ulid": menu.json()["ulid"],
        },
    )

    assert response.status_code == 409
    assert response.json()["error"]["code"] == "RESERVATION_CLOSED"
