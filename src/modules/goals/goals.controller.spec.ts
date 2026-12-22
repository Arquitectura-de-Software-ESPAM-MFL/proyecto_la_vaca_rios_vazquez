import { Test, type TestingModule } from '@nestjs/testing';
import { GoalsController } from './goals.controller.js';
import { GoalsService } from './goals.service.js';
import { GoalsRepository } from './repositories/goals.repository.js';

describe('GoalsController', () => {
  let controller: GoalsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [GoalsController],
      providers: [GoalsService, GoalsRepository],
    }).compile();

    controller = module.get<GoalsController>(GoalsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
