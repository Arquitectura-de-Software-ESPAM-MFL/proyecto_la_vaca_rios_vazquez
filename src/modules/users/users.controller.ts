import { Controller } from '@nestjs/common';
import { UsersService } from './users.service.js';

/**
 * HTTP endpoints for user management.
 */
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}
}
