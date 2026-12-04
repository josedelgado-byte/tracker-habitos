import { describe, expect, it } from 'vitest';
import { parseCsv, toCsv } from '../../src/shared/csv.js';

describe('CSV Import/Export (H5.3)', () => {
  it('exporta a CSV y reimporta conservando comas, comillas y saltos de línea', () => {
    const habits = [
      { id: 1, name: 'Leer', note: '30 min, sin distracciones' },
      { id: 2, name: 'Correr', note: 'Dijo "a tope"\nParque' },
    ];

    const csv = toCsv(habits, ['id', 'name', 'note']);
    const imported = parseCsv(csv);

    expect(imported).toEqual([
      { id: '1', name: 'Leer', note: '30 min, sin distracciones' },
      { id: '2', name: 'Correr', note: 'Dijo "a tope"\nParque' },
    ]);
  });

  it('devuelve arreglo vacío cuando el CSV está vacío', () => {
    expect(toCsv([])).toBe('');
    expect(parseCsv('')).toEqual([]);
    expect(parseCsv('   \n  ')).toEqual([]);
  });
});