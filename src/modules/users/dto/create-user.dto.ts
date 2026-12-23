import type { AuthProvider, UserRole } from '../entities/user.entity.js';

/**
 * Input payload for creating a new user account.
 */
export class CreateUserDto {
  firstName: string;
  lastName: string;
  identificationNumber: string | null;
  email: string;
  phone: string | null;
  password: string;
  photoUrl: string | null;
  role: UserRole;
  authProvider: AuthProvider;
}
