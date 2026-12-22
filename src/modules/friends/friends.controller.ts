import { Controller } from '@nestjs/common';
import { FriendsService } from './friends.service.js';

/**
 * HTTP endpoints for friend requests and friendships.
 */
@Controller('friends')
export class FriendsController {
  constructor(private readonly friendsService: FriendsService) {}
}
