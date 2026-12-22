import { Injectable } from '@nestjs/common';
import { FriendsRepository } from './repositories/friends.repository.js';

/**
 * Business logic layer for managing friendships and friend requests.
 */
@Injectable()
export class FriendsService {
  constructor(private readonly friendsRepository: FriendsRepository) {}
}
