import { DataSource } from 'typeorm';

try {
  process.loadEnvFile();
} catch {
  // Environment variables may already be provided by the runtime.
}

/**
 * Reads a required environment variable or throws a descriptive error.
 */
function requireEnv(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

/**
 * TypeORM DataSource used by the CLI for running and reverting migrations.
 */
export const AppDataSource = new DataSource({
  type: 'postgres',
  host: requireEnv('DB_HOST'),
  port: Number(requireEnv('DB_PORT')),
  username: requireEnv('DB_USER'),
  password: requireEnv('DB_PASSWORD'),
  database: requireEnv('DB_NAME'),
  synchronize: false,
  entities: [`${import.meta.dirname}/../modules/**/*.entity{.ts,.js}`],
  migrations: [`${import.meta.dirname}/migrations/*{.ts,.js}`],
});
