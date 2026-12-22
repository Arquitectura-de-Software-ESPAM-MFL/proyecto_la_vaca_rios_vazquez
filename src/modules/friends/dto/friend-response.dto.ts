import type { FriendshipStatus } from '../entities/friendship.entity.js';

/**
 * Public response representation of a friendship record.
 */
export class FriendResponseDto {
  id: string;
  senderId: string;
  receiverId: string;
  status: FriendshipStatus;
  requestedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}
