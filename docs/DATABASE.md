# PostgreSQL Database Documentation

## Connection

The backend uses `pg.Pool` with `DATABASE_URL` from the root `.env` (see `.env.example`).

Default local database name placeholder: `YOUR_DB_NAME`.

## Schema & seeding

No seed scripts ship with this starter. Add your own migrations/seed flow when you introduce domain tables.
