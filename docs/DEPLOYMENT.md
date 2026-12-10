# Deployment Guide

## Local development via Docker Compose

```bash
docker compose -f infra/docker/docker-compose.yml up --build
```

- Client: `http://localhost:5173`
- Server: `http://localhost:5000`

## Production Docker

```bash
docker compose -f infra/docker/docker-compose.prod.yml up -d
```

## Cloudflare Workers (Backend API)

```bash
cd apps/backend
pnpm run worker:deploy
```

Local Workers preview:

```bash
pnpm run worker:dev
# or from monorepo root:
pnpm run dev:worker
```
