import { mergeSort, type Compare } from '../shared/algorithms/sort.ts';
import type { Habit } from './habit.model.ts';

export type HabitSortField = 'title' | 'category' | 'dailyTarget' | 'createdAt' | 'active';
export type SortDirection = 'asc' | 'desc';

export interface SortCriterion {
  field: HabitSortField;
  direction: SortDirection;
}

function compareSingleField(a: Habit, b: Habit, criterion: SortCriterion): number {
  const dir = criterion.direction === 'asc' ? 1 : -1;

  switch (criterion.field) {
    case 'dailyTarget':
      return (a.dailyTarget - b.dailyTarget) * dir;
    case 'active':
      return ((a.active ? 1 : 0) - (b.active ? 1 : 0)) * dir;
    case 'createdAt':
      return a.createdAt.localeCompare(b.createdAt) * dir;
    case 'category':
      return a.category.localeCompare(b.category, 'es', { sensitivity: 'base' }) * dir;
    case 'title':
    default:
      return a.title.localeCompare(b.title, 'es', { sensitivity: 'base' }) * dir;
  }
}

/**
 * Ordena una lista de hábitos aplicando hasta 3 criterios en cascada
 * mediante nuestro `mergeSort` estable.
 */
export function sortHabitsByThreeCriteria(
  habits: readonly Habit[],
  criteria: readonly [SortCriterion, SortCriterion, SortCriterion]
): Habit[] {
  const compare: Compare<Habit> = (a, b) => {
    for (const criterion of criteria) {
      const diff = compareSingleField(a, b, criterion);
      if (diff !== 0) {
        return diff;
      }
    }
    return a.id - b.id;
  };

  return mergeSort(habits, compare);
}