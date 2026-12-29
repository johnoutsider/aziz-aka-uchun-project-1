#!/bin/sh
# Serverda har 2 daqiqada ishlaydi: GitHub'dagi main yangilangan bo'lsa, saytni qayta yig'ib ishga tushiradi.
set -e
cd "$(dirname "$0")/.."
exec 9>/tmp/tmarkaz-update.lock
flock -n 9 || exit 0
git fetch -q origin main
[ "$(git rev-parse HEAD)" = "$(git rev-parse origin/main)" ] && exit 0
echo "$(date -Is) yangilanmoqda: $(git rev-parse --short HEAD) -> $(git rev-parse --short origin/main)"
git reset -q --hard origin/main
docker compose -f docker-compose.prod.yml --env-file .env.prod up -d --build
docker image prune -f >/dev/null
echo "$(date -Is) tayyor"
