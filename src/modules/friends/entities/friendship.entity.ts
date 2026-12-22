export type FriendshipStatus = 'pending' | 'accepted' | 'rejected';

/**
 * Domain entity representing a friendship request or relationship between two users.
 */
export class Friendship {
  id: string;
  senderId: string;
  receiverId: string;
  status: FriendshipStatus;
  requestedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}
