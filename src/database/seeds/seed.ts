import { randomBytes, scryptSync } from 'node:crypto';
import { AppDataSource } from '../data-source.js';

/**
 * Hashes a plain-text password using Node's native scrypt with a random salt.
 */
function hashPassword(password: string): string {
  const salt = randomBytes(16).toString('hex');
  const derivedKey = scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derivedKey}`;
}

/**
 * Inserts initial test data into the database idempotently.
 */
async function runSeed(): Promise<void> {
  await AppDataSource.initialize();

  try {
    const email = 'correo@correo.com';
    const passwordHash = hashPassword('12345678');

    await AppDataSource.query(
      `
      INSERT INTO "users" (
        "first_name",
        "last_name",
        "email",
        "password_hash",
        "role",
        "auth_provider",
        "email_verified",
        "is_blocked"
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      ON CONFLICT ("email") DO NOTHING;
      `,
      ['Geovanny', 'Prueba', email, passwordHash, 'user', 'local', true, false],
    );

    console.log(`Seed completed: ensured test user "${email}" exists.`);
  } finally {
    await AppDataSource.destroy();
  }
}

runSeed().catch((error: unknown) => {
  console.error('Seed failed:', error);
  process.exitCode = 1;
});
