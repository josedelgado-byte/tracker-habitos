// Algoritmos de búsqueda (H4.2).

export type SearchCompare<T> = (item: T, target: T) => number;

/**
 * Historia H4.2: Búsqueda binaria en arreglo ordenado. O(log n).
 * Devuelve el índice del elemento si existe, o -1 si no está.
 */
export function binarySearch<T>(
  sorted: readonly T[],
  target: T,
  compare: SearchCompare<T>
): number {
  let low = 0;
  let high = sorted.length - 1;

  while (low <= high) {
    const mid = low + Math.floor((high - low) / 2);
    const cmp = compare(sorted[mid], target);

    if (cmp === 0) {
      return mid;
    }
    if (cmp < 0) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  return -1;
}

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

/**
 * Historia H4.2: Búsqueda por texto mientras el usuario escribe.
 * Diseñada para filtrar 10.000 registros en mucho menos de 100 ms.
 */
export function searchByText<T>(
  items: readonly T[],
  query: string,
  getText: (item: T) => string
): T[] {
  const normalizedQuery = normalizeText(query);
  if (normalizedQuery.length === 0) {
    return [...items];
  }

  const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
  const matches: T[] = [];

  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    const haystack = normalizeText(getText(item));
    let allMatch = true;

    for (let t = 0; t < tokens.length; t++) {
      if (!haystack.includes(tokens[t])) {
        allMatch = false;
        break;
      }
    }

    if (allMatch) {
      matches.push(item);
    }
  }

  return matches;
}