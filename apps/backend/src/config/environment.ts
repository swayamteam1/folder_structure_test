import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';

/**
 * Walk upward from this file (up to 6 parents) to find the monorepo root `.env`.
 * Works from repo root, `apps/backend`, or compiled `dist/server.js`.
 */
function loadRootEnv(): void {
  let currentDir = __dirname;

  for (let i = 0; i < 6; i += 1) {
    const candidate = path.join(currentDir, '.env');
    if (fs.existsSync(candidate)) {
      dotenv.config({ path: candidate });
      return;
    }
    currentDir = path.dirname(currentDir);
  }

  // Fallback: default dotenv lookup (cwd) if no root .env was found
  dotenv.config();
}

loadRootEnv();

export const config = {
  env: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT || '5000', 10),
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  jwt: {
    secret: process.env.JWT_SECRET || 'fallback_secret_key_change_me',
    expiresIn: process.env.JWT_EXPIRES_IN || '7d'
  },
  db: {
    connectionString: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/pern_monorepo_dev',
    maxPool: parseInt(process.env.PG_MAX_POOL || '20', 10),
    idleTimeoutMillis: parseInt(process.env.PG_IDLE_TIMEOUT || '30000', 10),
    connectionTimeoutMillis: parseInt(process.env.PG_CONNECTION_TIMEOUT || '5000', 10)
  }
};

export default config;
