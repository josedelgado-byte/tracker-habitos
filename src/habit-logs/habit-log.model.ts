export interface HabitLog {
  id: number;
  habitId: number;
  logDate: string;
  completedCount: number;
}

export interface CreateHabitLogInput {
  habitId: number;
  logDate: string;
  completedCount: number;
}