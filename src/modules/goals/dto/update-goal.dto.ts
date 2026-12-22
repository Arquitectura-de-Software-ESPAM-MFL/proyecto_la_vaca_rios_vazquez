import type { GoalCurrency, GoalStatus } from '../entities/goal.entity.js';

export class UpdateGoalDto {
  name?: string;
  description?: string;
  imageUrl?: string;
  targetAmount?: number;
  currency?: GoalCurrency;
  deadline?: Date;
  status?: GoalStatus;
}