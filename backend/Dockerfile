FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential netcat-traditional libpq-dev && \
    rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Cài deps trước để cache layer
COPY backend/requirements.txt /tmp/requirements.txt
RUN pip install --upgrade pip && pip install -r /tmp/requirements.txt

# Copy code (sau khi bạn tạo project ở Bước 2, volume vẫn override)
COPY backend /app

# Entrypoint
COPY infra/entrypoint.sh /entrypoint.sh
RUN sed -i 's/\r$//' /entrypoint.sh && chmod +x /entrypoint.sh

CMD ["/entrypoint.sh"]
