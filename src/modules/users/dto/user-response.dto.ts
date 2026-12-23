import type { UserRole } from '../entities/user.entity.js';

/**
 * Public response representation of a user record.
 */
export class UserResponseDto {
  id: string;
  firstName: string;
  lastName: string;
  identificationNumber: string | null;
  email: string;
  phone: string | null;
  photoUrl: string | null;
  role: UserRole;
  emailVerified: boolean;
  isBlocked: boolean;
  createdAt: Date;
  updatedAt: Date;
}
