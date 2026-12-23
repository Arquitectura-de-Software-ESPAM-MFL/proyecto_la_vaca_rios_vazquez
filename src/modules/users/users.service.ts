import { Injectable } from '@nestjs/common';
import { UsersRepository } from './repositories/users.repository.js';

/**
 * Business logic layer for managing users.
 */
@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}
}
