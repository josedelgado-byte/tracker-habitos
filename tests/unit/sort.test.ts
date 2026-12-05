// Pruebas de ordenamiento y bÃºsqueda.
// Las marcadas con `it.todo` son tuyas: cuando implementes el algoritmo, cambia
// `it.todo('...')` por `it('...', () => { ... })` y escribe la prueba.
import { describe, expect, it } from 'vitest';
import { bubbleSort, mergeSort, quickSort } from '../../src/shared/algorithms/sort.js';
import { sortHabitsByThreeCriteria } from '../../src/habits/habit.sort.js';

const byNumber = (a: number, b: number) => a - b;

describe('bubbleSort (ejemplo resuelto)', () => {
  it('ordena nÃºmeros de menor a mayor', () => {
    expect(bubbleSort([5, 3, 8, 1, 9, 2], byNumber)).toEqual([1, 2, 3, 5, 8, 9]);
  });

  it('no modifica el arreglo original', () => {
    const original = [3, 1, 2];
    bubbleSort(original, byNumber);
    expect(original).toEqual([3, 1, 2]);
  });

  it('maneja arreglos vacÃ­os, de un elemento y con repetidos', () => {
    expect(bubbleSort([], byNumber)).toEqual([]);
    expect(bubbleSort([42], byNumber)).toEqual([42]);
    expect(bubbleSort([2, 1, 2, 1, 3], byNumber)).toEqual([1, 1, 2, 2, 3]);
  });

  it('ordena objetos por cualquier criterio', () => {
    const people = [
      { name: 'Ana', age: 30 },
      { name: 'Luis', age: 21 },
    ];
    expect(bubbleSort(people, (a, b) => a.age - b.age).map((p) => p.name)).toEqual(['Luis', 'Ana']);
  });
});

describe('mergeSort (H4.1)', () => {
  it('ordena nÃºmeros de menor a mayor', () => {
    expect(mergeSort([5, 3, 8, 1, 9, 2], byNumber)).toEqual([1, 2, 3, 5, 8, 9]);
  });

  it('es estable: los elementos iguales conservan su orden original', () => {
    const items = [
      { key: 2, label: 'primero-2' },
      { key: 1, label: 'primero-1' },
      { key: 2, label: 'segundo-2' },
      { key: 1, label: 'segundo-1' },
    ];
    const sorted = mergeSort(items, (a, b) => a.key - b.key);
    expect(sorted.map((x) => x.label)).toEqual([
      'primero-1',
      'segundo-1',
      'primero-2',
      'segundo-2',
    ]);
  });

  it('da el mismo resultado que Array.prototype.sort con 10.000 nÃºmeros al azar', () => {
    const randomNums = Array.from({ length: 10_000 }, (_, idx) => ((idx * 7919 + 104729) % 100_000) - 50_000);
    const expected = [...randomNums].sort(byNumber);
    expect(mergeSort(randomNums, byNumber)).toEqual(expected);
  });
});

describe('quickSort (H4.1)', () => {
  it('ordena nÃºmeros de menor a mayor', () => {
    expect(quickSort([5, 3, 8, 1, 9, 2], byNumber)).toEqual([1, 2, 3, 5, 8, 9]);
  });

  it('no se degrada con un arreglo ya ordenado de 10.000 elementos', () => {
    const sortedInput = Array.from({ length: 10_000 }, (_, i) => i);
    const start = performance.now();
    const result = quickSort(sortedInput, byNumber);
    const elapsedMs = performance.now() - start;

    expect(result).toEqual(sortedInput);
    expect(elapsedMs).toBeLessThan(200);
  });
});

describe('binarySearch (H4.2)', () => {
  it.todo('encuentra el Ã­ndice de un elemento existente');
  it.todo('devuelve -1 si el elemento no estÃ¡');
});
describe('sortHabitsByThreeCriteria (H4.1 - 3 criterios)', () => {
  it('ordena por criterio 1, desempata por criterio 2 y luego por criterio 3', () => {
    const sample = [
      { id: 1, userId: 1, title: 'Leer', category: 'Salud', dailyTarget: 30, active: true, createdAt: '2026-12-02T10:00:00.000Z' },
      { id: 2, userId: 1, title: 'Correr', category: 'Salud', dailyTarget: 20, active: true, createdAt: '2026-12-01T10:00:00.000Z' },
      { id: 3, userId: 1, title: 'Agua', category: 'Salud', dailyTarget: 20, active: true, createdAt: '2026-12-03T10:00:00.000Z' },
      { id: 4, userId: 1, title: 'Estudiar', category: 'Estudio', dailyTarget: 60, active: true, createdAt: '2026-12-01T10:00:00.000Z' },
    ];

    const sorted = sortHabitsByThreeCriteria(sample, [
      { field: 'category', direction: 'asc' },
      { field: 'dailyTarget', direction: 'asc' },
      { field: 'createdAt', direction: 'asc' },
    ]);

    expect(sorted.map((h) => h.id)).toEqual([4, 2, 3, 1]);
  });
});