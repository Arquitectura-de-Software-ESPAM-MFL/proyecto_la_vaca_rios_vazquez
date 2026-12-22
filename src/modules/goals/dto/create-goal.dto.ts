import type { GoalCurrency } from "../entities/goal.entity.js";

export class createGoalDto {
    name: string;
    description: string;
    imageUrl?: string;
    targetAmount: number;
    currency: GoalCurrency;
    deadLine: Date;
}