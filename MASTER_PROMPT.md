# Swayam Solutions — Enterprise Full-Stack Monorepo Master Prompt

> **How to use**: Copy this entire prompt, fill in the **[PROJECT CUSTOMIZATION DETAILS]** section at the top, and paste it into your AI assistant. It will autonomously align and configure the monorepo from scratch to production standards.

---

```markdown
You are an expert full-stack principal architect and senior engineer. I need you to completely transition, standardize, and implement a full-stack TypeScript monorepo (`apps/frontend`, `apps/backend`, `packages/*`, and `infra/docker`) for our enterprise project according to the exact technical mandates below.

================================================================================
[PROJECT CUSTOMIZATION DETAILS]
================================================================================
- Project Name: [YOUR_PROJECT_NAME]
- Short Name / Code: [YOUR_SHORT_CODE]


- Local DB Password: [YOUR_LOCAL_DB_PASSWORD, e.g. Root@123]
- Client Port: 5173
- Server Port: 5000
- Developer Branding: Developed by Swayam Solutions
- Logo Path: apps/frontend/public/logo.svg
================================================================================

Please strictly follow these mandatory architectural standards:

--------------------------------------------------------------------------------
1. SINGLE ROOT .ENV (SINGLE SOURCE OF TRUTH)
--------------------------------------------------------------------------------
- All applications (`apps/frontend`, `apps/backend`, and Docker) MUST read exclusively from a single root `.env` file.
- `apps/frontend/vite.config.ts`: Must configure `envDir: path.resolve(__dirname, '../../')` so `VITE_` variables load even when running `pnpm run dev` directly from `apps/frontend`.
- `apps/backend/src/config/environment.ts`: Must implement a dynamic upward directory crawler (scanning up to 6 parent directories from `__dirname`) so root `.env` is reliably found whether running from monorepo root, `cd apps/backend`, or compiled `dist/server.js`.
- Root `.env` and `.env.example` must contain:
  ```env
  NODE_ENV=development
  PORT=5000
  CLIENT_PORT=5173
  API_URL=http://localhost:5000/api
  CLIENT_URL=http://localhost:5173
  VITE_API_URL=http://localhost:5000/api
  DATABASE_URL=postgresql://postgres:[PASSWORD]@localhost:5432/YOUR_DB_NAME
  # DATABASE_URL=postgresql://user:pass@ep-cool-pool-123.neon.tech/YOUR_DB_NAME?sslmode=require
  PG_MAX_POOL=20
  PG_IDLE_TIMEOUT=30000
  PG_CONNECTION_TIMEOUT=5000
  JWT_SECRET=super_secret_jwt_key_change_in_production
  JWT_EXPIRES_IN=7d
  ```

--------------------------------------------------------------------------------
2. DATABASE AUTO-DETECTION & LOCAL/PRODUCTION TOGGLE
--------------------------------------------------------------------------------
- Switching between Local and Remote/Production (Neon, Supabase, RDS) must be done by simply commenting/uncommenting the single `DATABASE_URL` line in root `.env`.
- `database.ts` must parse the connection string hostname:
  - If `localhost`, `127.0.0.1`, or `postgres`: Set `ssl: false` and print a clean local banner in the console:
    `[DB] 🟢 Environment: LOCAL PostgreSQL Connection (Host: localhost:5432 | Database: [DB_NAME])`
  - If remote domain (Neon, Supabase, Cloud): Automatically enable `ssl: { rejectUnauthorized: false }` to prevent SSL handshake errors on serverless poolers, and print:
    `[DB] 🚀 Environment: PRODUCTION / REMOTE DATABASE Connection (Host: [HOST] | Database: [DB_NAME])`

--------------------------------------------------------------------------------
3. CANONICAL `schema.sql` & SAFE STARTUP AUTO-MIGRATION
--------------------------------------------------------------------------------
- Create a canonical declarative SQL schema file at `apps/backend/src/db/schema.sql` containing all tables, constraints, foreign keys, and indexes for the project's domain.
- `apps/backend/src/db/autoMigrate.ts` must execute on server boot before listening:
  - Uses strictly idempotent DDL (`CREATE TABLE IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`) so restarts or schema additions never crash existing tables.
  - STRICT SEEDING RULE: Master data and default administrative accounts must ONLY be auto-seeded when `NODE_ENV === 'development'`. When running in `production` or `staging`, auto-seeding must be completely skipped and logged:
    `[DB] ℹ️ Auto-seeding skipped for environment: "production". (Seeding runs strictly in development)`

--------------------------------------------------------------------------------
4. DUAL DEVELOPER WORKFLOW (ROOT OR SUBFOLDER EXECUTION)
--------------------------------------------------------------------------------
Ensure the app runs seamlessly through both approaches without configuration drift:
- Option A (Monorepo root): `pnpm dev`, `pnpm dev:frontend`, `pnpm dev:backend`
- Option B (Subdirectories):
  - Terminal 1: `cd apps/frontend && pnpm run dev` (http://localhost:5173)
  - Terminal 2: `cd apps/backend && pnpm run dev` (http://localhost:5000)

--------------------------------------------------------------------------------
5. BACKEND DOMAIN IMPLEMENTATION & CLEANUP
--------------------------------------------------------------------------------
- Remove any old demo or boilerplate modules from previous starters.
- Implement domain modules cleanly using the Controller-Service-Repository pattern inside `apps/backend/src/modules/`:
  - Mount under both `/api/v1/*` and `/api/*`.
  - Wire shared packages: `@packages/shared` and `@packages/validation` as `"workspace:*"` dependencies.
  - Implement JWT authentication and Role-Based Access Control (`Administrator`, `Analyst`, `Viewer` or project roles).
  - Include 1-click CSV raw data export endpoint in reports.

--------------------------------------------------------------------------------
6. COMPANY DESIGN SYSTEM & UI STANDARDISATION
--------------------------------------------------------------------------------
Apply the standard Swayam Solutions design tokens in `apps/frontend/src/styles/globals.css`:
```css
:root {
  --primary:#003c52;
  --primary-dark:#1a2a5e;
  --primary-light:#03704e;
  --accent:#fead06;
  --accent-dark:#fead06;
  --bg:#ffffff;
  --bg-alt:#f7f9fc;
  --gray-light:#eef3f8;
  --border:#dbe5ef;
  --text:#1d1d1d;
  --text-muted:#5b6577;
  --gradient-primary:linear-gradient(135deg,var(--primary) 0%,var(--primary-light) 100%);
  --gradient-accent:linear-gradient(135deg,var(--accent) 0%,var(--accent-dark) 100%);
  --gradient-hero:linear-gradient(135deg,#003c52 0%, #03704e 100%);
  --radius-sm:10px;
  --radius-md:16px;
  --radius-lg:24px;
  --shadow-sm:0 2px 10px rgba(37,56,124,0.06);
  --shadow-md:0 10px 30px rgba(37,56,124,0.10);
  --shadow-lg:0 25px 60px rgba(37,56,124,0.16);
  --container:1240px;
  --transition:0.35s cubic-bezier(.4,0,.2,1);
}
[data-theme="dark"], html.dark {
  --primary:#38bdf8;
  --primary-dark:#0284c7;
  --primary-light:#34d399;
  --accent:#fead06;
  --accent-dark:#f59e0b;
  --bg:#090d16;
  --bg-alt:#0f172a;
  --gray-light:#1e293b;
  --border:#243247;
  --text:#f8fafc;
  --text-muted:#94a3b8;
}
```
- Typography: Headings in `Plus Jakarta Sans`, Body in `Inter`.
- Mandatory Dark Mode / Light Mode: Include `ThemeContext` with `ThemeToggle` button in the header/login, persisted via `localStorage`.
- Strict Mobile Responsiveness: Mobile-first capture form, responsive cards/tables, and a thumb-friendly bottom navigation bar for mobile devices.
- No AI-slop appearance: Clean, purposeful, highly polished enterprise aesthetics with minimal unnecessary prose.

--------------------------------------------------------------------------------
7. EXACT LOGIN PAGE & PRIVACY POLICY SPECIFICATIONS
--------------------------------------------------------------------------------
- Logo: Replace generic logos with `/logo.svg` from `apps/frontend/public/logo.svg`.
- Form Card:
  - Top amber border (`border-t-4 border-[#fead06]`).
  - Title: "Sign In to Your Workspace". Subtitle: "Access your [project] portal".
  - Strictly **NO Organization ID field**; require **only Email/User ID and Password**.
  - Password input must include an eye icon button to toggle show/hide password.
  - Sign In CTA button styled with `--gradient-accent` / `#fead06` with hover lift.
- Below Card:
  - Branding: `[logo.svg] Developed by Swayam Solutions`
  - Clickable "Privacy Policy" link.
- Privacy Policy Modal:
  - Displays with "Back" button at top right.
  - Must contain the exact disclaimer:
    "This software uses cloud services and AI/LLM technologies to process your inputs. Data may be transmitted to external systems for computation. Please avoid submitting sensitive, confidential, or regulated information. The Company and its developers make no guarantees regarding confidentiality, security, accuracy, retention and conclusions of any data processed through AI or cloud components. By using this software, you acknowledge and accept full responsibility for all data you enter, upload, or generate, and agree that the Company is not liable for any loss, misuse, disclosure, or reliance on AI-generated outputs."
  - Modal footer includes: `[logo.svg] Developed by Swayam Solutions`.
- Right Column Hero:
  - Create a custom vector graphic/SVG illustration aligned with the project domain on the right column (hidden on small mobile screens).

--------------------------------------------------------------------------------
8. CLOUDFLARE WORKER & DOCKER UPDATES
--------------------------------------------------------------------------------
- Backend Cloudflare deploy lives in `apps/backend`: `worker.mjs` (cloudflare:node `httpServerHandler`) and `wrangler.jsonc` with `nodejs_compat`. Do not maintain a separate `apps/worker` package.
- Update `infra/docker/docker-compose.yml`, `apps/backend/Dockerfile`, and `apps/frontend/Dockerfile` to read directly from root `.env` and mount `schema.sql` into `/docker-entrypoint-initdb.d/init.sql`.

--------------------------------------------------------------------------------
9. CONTEXT PRESERVATION (`memory.md`)
--------------------------------------------------------------------------------
- Create/update `memory.md` in the project root containing concise summaries of the project identity, architecture, database setup, domain modules, design tokens, and developer commands.
- Verify that `pnpm build` completes with exit code 0 across the entire monorepo before finishing.
```
