export interface Habit {
  id: number;
  userId: number;
  title: string;
  category: string;
  dailyTarget: number;
  active: boolean;
  createdAt: string;
}

export interface CreateHabitInput {
  userId: number;
  title: string;
  category: string;
  dailyTarget?: number;
}

export interface UpdateHabitInput {
  title?: string;
  category?: string;
  dailyTarget?: number;
  active?: boolean;
}