# PostgreSQL Database Documentation

## Connection

The backend uses `pg.Pool` with `DATABASE_URL` from the root `.env` (see `.env.example`).

Default local database name placeholder: `YOUR_DB_NAME`.

## Schema & seeding

- Seed stub: `scripts/seed.ts` (`pnpm run db:seed`)
- No sample tables ship with the starter. Add your `CREATE TABLE` / seed data there when ready.
