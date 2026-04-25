import pytest


@pytest.mark.asyncio
async def test_mobile_registration_login_refresh_and_profile_flow(client):
    admin_headers = {"X-Admin-Token": "test-admin-token"}

    create_canteen = await client.post(
        "/api/admin/canteens",
        headers=admin_headers,
        json={
            "organization_name": "Campus Group",
            "organization_slug": "campus-group",
            "canteen_name": "Crous Centre",
            "canteen_slug": "crous-centre",
            "timezone": "Europe/Paris",
            "reservation_cutoff_minutes": 90,
        },
    )

    assert create_canteen.status_code == 201
    canteen = create_canteen.json()
    canteen_code = canteen["canteen_code"]

    register = await client.post(
        "/api/mobile/auth/register",
        json={
            "email": "lea@example.com",
            "full_name": "Lea Diallo",
            "password": "ChangeMe123!",
            "canteen_code": canteen_code,
        },
    )

    assert register.status_code == 201
    payload = register.json()
    assert payload["user"]["email"] == "lea@example.com"
    assert payload["user"]["site_ulid"] == canteen["site"]["ulid"]
    assert payload["token_type"] == "bearer"
    assert payload["access_token"]
    assert payload["refresh_token"]

    duplicate = await client.post(
        "/api/mobile/auth/register",
        json={
            "email": "lea@example.com",
            "full_name": "Lea Diallo",
            "password": "ChangeMe123!",
            "canteen_code": canteen_code,
        },
    )

    assert duplicate.status_code == 409
    assert duplicate.json()["error"]["code"] == "EMAIL_ALREADY_REGISTERED"

    login = await client.post(
        "/api/mobile/auth/login",
        json={"email": "lea@example.com", "password": "ChangeMe123!"},
    )

    assert login.status_code == 200
    login_payload = login.json()
    access_token = login_payload["access_token"]
    refresh_token = login_payload["refresh_token"]

    me = await client.get(
        "/api/mobile/auth/me",
        headers={"Authorization": f"Bearer {access_token}"},
    )
    assert me.status_code == 200
    assert me.json()["diet_preference"] is None

    patch_profile = await client.patch(
        "/api/mobile/profile",
        headers={"Authorization": f"Bearer {access_token}"},
        json={
            "full_name": "Lea D.",
            "diet_preference": "vegetarian",
            "allergies": ["gluten", "nuts"],
        },
    )

    assert patch_profile.status_code == 200
    assert patch_profile.json()["full_name"] == "Lea D."
    assert patch_profile.json()["allergies"] == ["gluten", "nuts"]

    refresh = await client.post(
        "/api/mobile/auth/refresh",
        json={"refresh_token": refresh_token},
    )

    assert refresh.status_code == 200
    refreshed_payload = refresh.json()
    assert refreshed_payload["refresh_token"] != refresh_token

    logout = await client.post(
        "/api/mobile/auth/logout",
        headers={"Authorization": f"Bearer {refreshed_payload['access_token']}"},
    )

    assert logout.status_code == 204

    rejected_refresh = await client.post(
        "/api/mobile/auth/refresh",
        json={"refresh_token": refreshed_payload["refresh_token"]},
    )

    assert rejected_refresh.status_code == 401
    assert rejected_refresh.json()["error"]["code"] == "TOKEN_EXPIRED"


@pytest.mark.asyncio
async def test_registration_requires_valid_canteen_code(client):
    response = await client.post(
        "/api/mobile/auth/register",
        json={
            "email": "invalid@example.com",
            "full_name": "Invalid User",
            "password": "ChangeMe123!",
            "canteen_code": "UNKNOWN-CODE",
        },
    )

    assert response.status_code == 404
    assert response.json()["error"]["code"] == "CANTEEN_NOT_FOUND"

