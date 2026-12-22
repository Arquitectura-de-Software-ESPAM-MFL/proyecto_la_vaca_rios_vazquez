import { Injectable } from '@nestjs/common';
import { GoalsRepository } from './repositories/goals.repository.js';

@Injectable()
export class GoalsService {
  constructor(private readonly goalsRepository: GoalsRepository) {}
}