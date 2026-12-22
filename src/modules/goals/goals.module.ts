import { Module } from '@nestjs/common';
import { GoalsController } from './goals.controller.js';
import { GoalsRepository } from './repositories/goals.repository.js';
import { GoalsService } from './goals.service.js';

@Module({
  controllers: [GoalsController],
  providers: [GoalsService, GoalsRepository],
  exports: [GoalsService],
})
export class GoalsModule {}