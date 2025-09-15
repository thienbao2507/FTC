#!/bin/sh
set -e

echo "Waiting for Postgres at $DB_HOST:$DB_PORT..."
until nc -z "$DB_HOST" "$DB_PORT"; do
  sleep 0.5
done
echo "Postgres is up."

# Tự migrate mỗi lần container lên
python manage.py migrate --noinput || true
python manage.py collectstatic --noinput || true

exec python manage.py runserver 0.0.0.0:8000
