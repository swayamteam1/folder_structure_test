# Cloudflare Deployment Guide

### Cloudflare Pages (Frontend Client)
Build output directory: `apps/frontend/dist`
Build command: `pnpm --filter @apps/frontend build`

### Cloudflare Workers (Backend)
Deploy the Express API via the Cloudflare Node adapter (`apps/backend/worker.mjs`):
```bash
cd apps/backend
pnpm run worker:deploy
```
