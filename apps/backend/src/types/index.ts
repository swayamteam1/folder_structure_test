export interface DatabaseConfig {
  connectionString: string;
  maxPool: number;
  idleTimeoutMillis: number;
  connectionTimeoutMillis: number;
}
