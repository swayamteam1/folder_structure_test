# Cloudflare Deployment Guide

### Cloudflare Pages (Frontend Client)
Build output directory: `apps/frontend/dist`
Build command: `pnpm --filter @apps/frontend build`

### Cloudflare Workers
Deploy the edge proxy or scheduled worker:
```bash
cd apps/worker
wrangler deploy
```
