echo "[RESTORE] Starting..."

docker stop database
docker start database

echo "[RESTORE] Recreating containers..."
docker compose up -d database backup

echo "[RESTORE] Waiting DB..."
until docker exec database pg_isready -U transcendence; do
  sleep 1
done

echo "[RESTORE] Using backup..."
BACKUP=$(docker exec backup ls -t /backups | head -1)

docker exec backup sh -c "gunzip -c /backups/$BACKUP" \
| docker exec -i database psql -U transcendence -d transcendence

echo "[RESTORE] DB restored, stabilizing..."
sleep 3

echo "[RESTORE] Restart backend..."
docker compose restart backend

echo "[RESTORE] Done."