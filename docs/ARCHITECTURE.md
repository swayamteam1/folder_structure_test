# System Architecture: YOUR_APP_NAME

## Overview

TypeScript monorepo with PNPM workspaces:

- `apps/frontend` — React + Vite + Tailwind client
- `apps/backend` — Express API (also deployable to Cloudflare Workers via `worker.mjs`)
- `packages/*` — shared libraries

```
Client Browser
      │
      ├─ HTTP :5173 ──► apps/frontend
      │
      └─ HTTP :5000 ──► apps/backend ── pg Pool ──► PostgreSQL (YOUR_DB_NAME)
```

## Backend pattern

Use controller → service → repository when you add domain modules. Out of the box the API exposes only `GET /api/health`.

## Frontend pattern

Single home route confirming the starter is running. Add features under `apps/frontend/src/features/` as needed.
