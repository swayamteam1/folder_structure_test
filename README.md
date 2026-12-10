# YOUR_APP_NAME

Full-stack TypeScript monorepo: PostgreSQL, Express, React (Vite + Tailwind), and Node.js.

## Tech Stack

- **Frontend**: [apps/frontend](apps/frontend) — React 18+, Vite, Tailwind CSS
- **Backend**: [apps/backend](apps/backend) — Express, PostgreSQL (`pg`), Cloudflare Workers via `worker.mjs`
- **Shared packages**: `@packages/shared`, `@packages/validation`, ESLint & Prettier configs
- **Infrastructure**: [infra/docker](infra/docker) — Docker Compose (PostgreSQL 16, API, client)

## Repository Structure

```text
├── apps/
│   ├── frontend/               # React + Vite + Tailwind client
│   └── backend/                # Express API + Cloudflare worker entry
├── packages/                   # Shared TypeScript libraries
├── infra/                      # Docker & Cloudflare notes
├── scripts/                    # Seed, cleanup, generators
└── docs/                       # Architecture & deployment guides
```

## Getting Started

### Prerequisites
- Node.js v18+
- pnpm v9+
- PostgreSQL (local or Docker)

### Setup
```bash
pnpm install
cp .env.example .env
# Edit .env: set YOUR_DB_NAME / secrets as needed

docker compose -f infra/docker/docker-compose.yml up -d postgres

pnpm run db:seed   # stub — add your schema when ready
pnpm run dev
```

- Client: `http://localhost:5173` — shows **Your app is working**
- API health: `http://localhost:5000/api/health`

Replace `YOUR_APP_NAME` / `YOUR_DB_NAME` placeholders across the repo when you name the project.
