#!/bin/sh

set -e

TIMESTAMP=$(date +%Y%m%d_%H%M%S)
BACKUP_FILE="/backups/backup_${TIMESTAMP}.sql.gz"

echo "[BACKUP] Starting backup at $TIMESTAMP"

pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB" | gzip > "$BACKUP_FILE"

echo "[BACKUP] Saved to $BACKUP_FILE"