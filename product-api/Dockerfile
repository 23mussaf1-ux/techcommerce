# -------- Builder --------
FROM python:3.12-slim AS builder
WORKDIR /app
ENV PIP_NO_CACHE_DIR=1 \
    PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1
RUN apt-get update && apt-get install -y --no-install-recommends build-essential && rm -rf /var/lib/apt/lists/*
COPY requirements.txt ./
RUN --mount=type=cache,target=/root/.cache/pip pip install --prefix=/install -r requirements.txt
COPY . .

# -------- Runtime --------
FROM python:3.12-slim
WORKDIR /app
ENV PORT=5000 \
    PYTHONUNBUFFERED=1
RUN useradd -u 10001 -m appuser
COPY --from=builder /install /usr/local
COPY --from=builder /app /app
USER appuser
EXPOSE 5000
CMD ["gunicorn", "-w", "3", "-k", "gthread", "--threads", "2", "-b", "0.0.0.0:5000", "app:app"]

