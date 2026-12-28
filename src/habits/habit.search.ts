import { searchByText } from '../shared/algorithms/search.ts';
import type { Habit } from './habit.model.ts';

/**
 * Filtra hábitos por texto (título o categoría) mientras el usuario escribe.
 */
export function filterHabitsByQuery(habits: readonly Habit[], query: string): Habit[] {
  return searchByText(habits, query, (habit) => `${habit.title} ${habit.category}`);
}