# Contrat API Mobile

## Auth mobile

### `POST /api/mobile/auth/register`

Crée un compte mobile actif à partir de `email`, `full_name`, `password`, `canteen_code`.

Réponse `201`:

```json
{
  "access_token": "jwt",
  "refresh_token": "opaque-token",
  "token_type": "bearer",
  "user": {
    "ulid": "01...",
    "site_ulid": "01...",
    "email": "lea@example.com",
    "full_name": "Lea Diallo",
    "status": "active",
    "diet_preference": null,
    "allergies": []
  }
}
```

### `POST /api/mobile/auth/login`

Connexion mobile standard `email + password`.

### `POST /api/mobile/auth/refresh`

Rotation du refresh token.

### `POST /api/mobile/auth/logout`

Révoque tous les refresh tokens du compte courant.

### `GET /api/mobile/auth/me`

Retourne le profil mobile courant.

## Profil mobile

### `PATCH /api/mobile/profile`

Met à jour `full_name`, `diet_preference`, `allergies`.

## Catalogue mobile

### `GET /api/mobile/home`

Retourne:

- la cantine rattachée au compte
- la prochaine réservation confirmée si elle existe
- les prochains créneaux disponibles

### `GET /api/mobile/slots?from=YYYY-MM-DD&to=YYYY-MM-DD`

Retourne les créneaux du site courant avec:

- `remaining_capacity`
- `has_reservation`

### `GET /api/mobile/slots/{slot_ulid}/menu`

Retourne le créneau et les options de menu actives.

## Réservations

### `GET /api/mobile/reservations?status=upcoming|past|cancelled`

Retourne les réservations du compte mobile courant.

### `POST /api/mobile/reservations`

Body:

```json
{
  "service_slot_ulid": "01...",
  "menu_option_ulid": "01...",
  "note": "Sans sauce piquante"
}
```

Règles métier:

- même site que l’utilisateur
- même slot que l’option de menu
- créneau ouvert
- cutoff non dépassé
- capacité non atteinte
- une seule réservation par utilisateur et par créneau

### `POST /api/mobile/reservations/{reservation_ulid}/cancel`

Annule une réservation confirmée si le cutoff n’est pas dépassé.

## Admin bootstrap

Les routes admin de ce repo autonome utilisent `X-Admin-Token`.

### `POST /api/admin/canteens`

Crée l’organisation si nécessaire, puis la cantine, et retourne le `canteen_code` en clair une seule fois.

### `POST /api/admin/canteens/{canteen_ulid}/regenerate-code`

Régénère et retourne le nouveau code de rattachement.

### `POST /api/admin/slots`

Crée un créneau de service.

### `PATCH /api/admin/slots/{slot_ulid}`

Met à jour ouverture, capacité, horaires, cutoff, notes.

### `POST /api/admin/menu-options`

Crée une option de menu pour un créneau.

### `PATCH /api/admin/menu-options/{menu_ulid}`

Met à jour une option de menu.

### `GET /api/admin/reservations`

Liste les réservations avec filtres `site_ulid`, `status`, `date_from`, `date_to`.

## Erreurs

Toutes les erreurs métier suivent l’enveloppe:

```json
{
  "error": {
    "code": "RESERVATION_CLOSED",
    "message": "Reservations are closed for this slot."
  }
}
```

