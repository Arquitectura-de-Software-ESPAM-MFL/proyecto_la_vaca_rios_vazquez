import type { MigrationInterface, QueryRunner } from 'typeorm';

/**
 * Creates the initial `users` table and its supporting enum types.
 */
export class CreateUsersTable1766427000000 implements MigrationInterface {
  public readonly name = 'CreateUsersTable1766427000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE EXTENSION IF NOT EXISTS "pgcrypto";`);
    await queryRunner.query(
      `CREATE TYPE "user_role" AS ENUM ('user', 'admin');`,
    );
    await queryRunner.query(
      `CREATE TYPE "auth_provider" AS ENUM ('local', 'google', 'apple');`,
    );
    await queryRunner.query(`
      CREATE TABLE "users" (
        "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        "first_name" VARCHAR(100) NOT NULL,
        "last_name" VARCHAR(100) NOT NULL,
        "identification_number" VARCHAR(30) UNIQUE,
        "email" VARCHAR(255) NOT NULL UNIQUE,
        "phone" VARCHAR(20),
        "password_hash" VARCHAR(255),
        "photo_url" TEXT,
        "role" "user_role" NOT NULL DEFAULT 'user',
        "auth_provider" "auth_provider" NOT NULL DEFAULT 'local',
        "email_verified" BOOLEAN NOT NULL DEFAULT false,
        "is_blocked" BOOLEAN NOT NULL DEFAULT false,
        "created_at" TIMESTAMPTZ NOT NULL DEFAULT now(),
        "updated_at" TIMESTAMPTZ NOT NULL DEFAULT now()
      );
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "users";`);
    await queryRunner.query(`DROP TYPE IF EXISTS "auth_provider";`);
    await queryRunner.query(`DROP TYPE IF EXISTS "user_role";`);
  }
}
