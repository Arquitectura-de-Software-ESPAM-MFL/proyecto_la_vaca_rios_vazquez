import type { FriendshipStatus } from '../entities/friendship.entity.js';

/**
 * Input payload for accepting or rejecting an existing friendship request.
 */
export class UpdateFriendRequestDto {
  status: Extract<FriendshipStatus, 'accepted' | 'rejected'>;
}
