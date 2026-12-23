import type { AuthProvider, UserRole } from '../entities/user.entity.js';

/**
 * Input payload for updating an existing user account.
 */
export class UpdateUserDto {
  firstName?: string;
  lastName?: string;
  identificationNumber?: string | null;
  email?: string;
  phone?: string | null;
  password?: string;
  photoUrl?: string | null;
  role?: UserRole;
  authProvider?: AuthProvider;
  emailVerified?: boolean;
  isBlocked?: boolean;
}
