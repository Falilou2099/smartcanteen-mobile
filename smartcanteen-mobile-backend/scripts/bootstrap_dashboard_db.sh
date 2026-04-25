#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
CONTAINER_NAME="${CONTAINER_NAME:-smartcanteen-db}"
DB_NAME="${DB_NAME:-smartcanteen}"
DB_USER="${DB_USER:-root}"
DB_PASSWORD="${DB_PASSWORD:-rootpassword_change_me}"

if ! docker ps -a --format '{{.Names}}' | grep -qx "${CONTAINER_NAME}"; then
  echo "Container ${CONTAINER_NAME} introuvable."
  exit 1
fi

if [[ "$(docker inspect -f '{{.State.Running}}' "${CONTAINER_NAME}")" != "true" ]]; then
  echo "Demarrage du conteneur ${CONTAINER_NAME}..."
  docker start "${CONTAINER_NAME}" >/dev/null
fi

echo "Attente MariaDB..."
until docker exec "${CONTAINER_NAME}" mariadb-admin ping -u"${DB_USER}" -p"${DB_PASSWORD}" --silent >/dev/null 2>&1; do
  sleep 1
done

for sql_file in \
  "${ROOT_DIR}/sql/001_mobile_core.sql" \
  "${ROOT_DIR}/sql/002_mobile_catalog.sql" \
  "${ROOT_DIR}/sql/003_mobile_reservations.sql"
do
  echo "Application $(basename "${sql_file}") sur ${DB_NAME}..."
  docker exec -i "${CONTAINER_NAME}" mariadb -u"${DB_USER}" -p"${DB_PASSWORD}" "${DB_NAME}" < "${sql_file}"
done

echo "Bootstrap termine sur ${CONTAINER_NAME}/${DB_NAME}."

