/**
 * Database seed stub for YOUR_APP_NAME.
 * Add CREATE TABLE / INSERT statements for your domain here.
 *
 * Usage: pnpm run db:seed
 */
import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config({ path: './.env' });

const pool = new Pool({
  connectionString:
    process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/YOUR_DB_NAME'
});

async function runSeed() {
  const client = await pool.connect();
  try {
    console.log(`[${process.env.NODE_ENV || 'development'}] Seed stub for YOUR_APP_NAME`);
    console.log('No sample tables are created. Add your schema in scripts/seed.ts.');
    await client.query('SELECT 1');
    console.log('Database connection OK.');
  } finally {
    client.release();
    await pool.end();
  }
}

runSeed().catch((err) => {
  console.error('Seed failed:', err.message);
  process.exit(1);
});
