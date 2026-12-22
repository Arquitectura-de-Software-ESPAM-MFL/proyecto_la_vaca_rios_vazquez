export type GoalCurrency = 'USD'; 
export type GoalStatus = 'open' | 'draft' | 'closed' | 'cancelled';

export class Goal {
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