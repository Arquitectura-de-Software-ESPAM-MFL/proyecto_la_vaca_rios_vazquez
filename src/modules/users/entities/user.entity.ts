export type UserRole = 'user' | 'admin';
export type AuthProvider = 'local' | 'google' | 'apple';

/**
 * Domain entity representing a user account in the system.
 */
export class User {
  id: string;
  firstName: string;
  lastName: string;
  identificationNumber: string | null;
  email: string;
  phone: string | null;
  passwordHash: string | null;
  photoUrl: string | null;
  role: UserRole;
  authProvider: AuthProvider;
  emailVerified: boolean;
  isBlocked: boolean;
  createdAt: Date;
  updatedAt: Date;
}
