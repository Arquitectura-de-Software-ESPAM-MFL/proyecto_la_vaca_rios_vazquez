import type { GoalCurrency, GoalStatus } from '../entities/goal.entity.js';

export class GoalResponseDto {
  id: string;
  userId: string;
  name: string;
  description: string | null;
  imageUrl: string | null;
  targetAmount: number;
  currency: GoalCurrency;
  deadline: Date;
  status: GoalStatus;
  createdAt: Date;
  updatedAt: Date;
}