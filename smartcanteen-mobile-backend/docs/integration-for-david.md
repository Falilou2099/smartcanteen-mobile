# Guide d'intégration pour David

## Objectif

Ce repo livre un backend mobile autonome, mais sa structure est pensée pour être fusionnée dans le backend SaaS principal.

## Ce qui est autonome ici

- domaine mobile séparé des comptes staff
- auth mobile JWT + refresh
- multi-tenant minimal `organizations -> canteen_sites`
- logique de créneaux, menus, réservations
- admin bootstrap via `X-Admin-Token`

## Ce que David devra brancher dans son backend principal

### 1. Base de données

Appliquer les SQL dans l’ordre:

1. `sql/001_mobile_core.sql`
2. `sql/002_mobile_catalog.sql`
3. `sql/003_mobile_reservations.sql`

La cible attendue est MariaDB/MySQL, cohérente avec le backend staff existant.

### 2. Variables d’environnement

Ajouter au backend principal:

- `DATABASE_URL`
- `SECRET_KEY`
- `ACCESS_TOKEN_EXPIRE_MINUTES`
- `REFRESH_TOKEN_EXPIRE_DAYS`
- `CORS_ORIGINS`

`ADMIN_API_TOKEN` ne sert que pour le repo autonome de bootstrap.

### 3. Fusion de code

David peut récupérer ces zones en priorité:

- `app/modules/mobile_auth`
- `app/modules/mobile_profile`
- `app/modules/mobile_catalog`
- `app/modules/mobile_reservations`
- `app/modules/admin_mobile`
- `app/services/*`
- `app/models/*`
- `app/schemas.py`
- `app/serializers.py`

### 4. Remplacement recommandé du bootstrap admin

Dans ce repo autonome, les routes admin utilisent `X-Admin-Token`.

Après fusion dans le backend SaaS principal, remplacer:

- `Depends(require_admin_token)`

par la dépendance staff existante de David, typiquement quelque chose du style:

- `Depends(require_role("admin"))`

L’intérêt est d’éviter d’introduire ici un faux domaine de comptes staff alors que David en a déjà un.

### 5. Compatibilité auth

L’auth mobile est séparée de l’auth dashboard:

- staff: comptes existants `users`
- mobile: nouveaux comptes `mobile_users`

Le JWT mobile ajoute:

- `sub`
- `account_kind=mobile`
- `site_ulid`
- `jti`
- `exp`

Cela permet de garder des middlewares distincts sans casser l’auth du dashboard.

### 6. Front mobile

L’app mobile doit consommer uniquement les routes `/api/mobile/*`.

Le stockage côté app doit conserver:

- `access_token`
- `refresh_token`
- `user`

Le refresh doit appeler `/api/mobile/auth/refresh`.

### 7. Service de prédiction

Le backend mobile n’appelle pas directement le service de prédiction.

Recommandation:

- garder le moteur de prédiction comme service séparé
- exposer côté backend SaaS des agrégats ou jobs internes
- ne jamais bloquer auth/réservation mobile sur une dépendance synchrone à la prédiction

## Vérification attendue après fusion

David doit pouvoir:

1. appliquer les migrations SQL
2. démarrer l’API
3. ouvrir `/docs`
4. créer une cantine
5. inscrire un compte mobile avec `canteen_code`
6. créer un créneau et des menus
7. réserver puis annuler depuis le flux mobile

