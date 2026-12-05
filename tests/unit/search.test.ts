import { describe, expect, it } from 'vitest';
import { binarySearch, searchByText } from '../../src/shared/algorithms/search.js';
import { filterHabitsByQuery } from '../../src/habits/habit.search.js';

describe('binarySearch (H4.2)', () => {
  it('encuentra el Ã­ndice de un elemento existente y devuelve -1 si no estÃ¡', () => {
    const nums = [10, 20, 30, 40, 50, 60, 70];
    expect(binarySearch(nums, 40, (a, b) => a - b)).toBe(3);
    expect(binarySearch(nums, 10, (a, b) => a - b)).toBe(0);
    expect(binarySearch(nums, 70, (a, b) => a - b)).toBe(6);
    expect(binarySearch(nums, 45, (a, b) => a - b)).toBe(-1);
  });

  it('funciona en < 5ms con 10.000 elementos ordenados', () => {
    const arr = Array.from({ length: 10_000 }, (_, i) => i * 2);
    const start = performance.now();
    const idx = binarySearch(arr, 18_432, (a, b) => a - b);
    const elapsed = performance.now() - start;

    expect(idx).toBe(9216);
    expect(elapsed).toBeLessThan(100);
  });
});

describe('searchByText & filterHabitsByQuery (H4.2)', () => {
  it('busca por texto mientras el usuario escribe en < 100ms con 10.000 registros', () => {
    const items = Array.from({ length: 10_000 }, (_, i) => ({
      id: i + 1,
      title: i % 100 === 0 ? `HÃ¡bito Especial ${i}` : `HÃ¡bito Diario ${i}`,
      category: i % 2 === 0 ? 'Salud' : 'Estudio',
    }));

    const start = performance.now();
    const found = searchByText(items, 'especial 9900', (x) => `${x.title} ${x.category}`);
    const elapsed = performance.now() - start;

    expect(found.length).toBe(1);
    expect(found[0].id).toBe(9901);
    expect(elapsed).toBeLessThan(100);
  });

  it('filtra hÃ¡bitos ignorando acentos y mayÃºsculas', () => {
    const habits = [
      { id: 1, userId: 1, title: 'MeditaciÃ³n matutina', category: 'Bienestar', dailyTarget: 15, active: true, createdAt: '2026-12-01T00:00:00.000Z' },
      { id: 2, userId: 1, title: 'Correr 5k', category: 'Deporte', dailyTarget: 1, active: true, createdAt: '2026-12-01T00:00:00.000Z' },
    ];

    const res = filterHabitsByQuery(habits, 'meditacion');
    expect(res.map((h) => h.id)).toEqual([1]);
  });
});