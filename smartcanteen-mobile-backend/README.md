# SmartCanteen Mobile Backend

Backend autonome FastAPI pour l'app mobile SmartCanteen.

## Contenu

- Authentification mobile `email + mot de passe + canteen_code`
- Profils mobiles avec allergies et régime alimentaire
- Gestion multi-tenant minimale `organization -> canteen_site`
- Créneaux de service, options de menu et réservations
- API admin bootstrap protégée par `X-Admin-Token`
- Contrat OpenAPI exportable pour handoff à David

## Quickstart

Le backend mobile utilise la base MariaDB existante du dashboard SmartCanteen.

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements-dev.txt
cp .env.example .env
./scripts/bootstrap_dashboard_db.sh
pytest -q
python scripts/export_openapi.py
./scripts/run_local.sh
```

## Variables d'environnement

- `DATABASE_URL`: base MariaDB du dashboard `smartcanteen` exposée par `smartcanteen-db`.
- `SECRET_KEY`: clé JWT commune au backend mobile.
- `ADMIN_API_TOKEN`: token de bootstrap pour les endpoints admin du repo autonome.
- `CORS_ORIGINS`: origines autorisées.

## Base du dashboard

Le script [bootstrap_dashboard_db.sh](/home/falilou/Documents/New%20project/smartcanteen-mobile-backend/scripts/bootstrap_dashboard_db.sh) démarre `smartcanteen-db` si besoin puis applique les scripts SQL mobile dans la base `smartcanteen` déjà utilisée par le dashboard. Les tables existantes du dashboard ne sont pas modifiées.

## Routes principales

- `POST /api/mobile/auth/register`
- `POST /api/mobile/auth/login`
- `POST /api/mobile/auth/refresh`
- `POST /api/mobile/auth/logout`
- `GET /api/mobile/auth/me`
- `PATCH /api/mobile/profile`
- `GET /api/mobile/home`
- `GET /api/mobile/slots`
- `GET /api/mobile/slots/{slot_ulid}/menu`
- `GET /api/mobile/reservations`
- `POST /api/mobile/reservations`
- `POST /api/mobile/reservations/{reservation_ulid}/cancel`
- `POST /api/admin/canteens`
- `POST /api/admin/canteens/{canteen_ulid}/regenerate-code`
- `POST /api/admin/slots`
- `PATCH /api/admin/slots/{slot_ulid}`
- `POST /api/admin/menu-options`
- `PATCH /api/admin/menu-options/{menu_ulid}`
- `GET /api/admin/reservations`

## Notes d'intégration

Ce repo est autonome pour le dev et la recette, mais il est pensé pour être fusionné dans le backend SaaS de David. La stratégie de merge détaillée est dans [docs/integration-for-david.md](/home/falilou/Documents/New%20project/smartcanteen-mobile-backend/docs/integration-for-david.md).
