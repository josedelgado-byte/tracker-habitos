// Algoritmos de ordenamiento (Unidad 2 Δ - Tópica E8).
// Todos reciben una función `compare(a, b)` igual que Array.prototype.sort:
//   compare(a, b) < 0  -> `a` va antes que `b`
//   compare(a, b) > 0  -> `b` va antes que `a`
//   compare(a, b) === 0 -> son equivalentes
// Y todos devuelven un arreglo NUEVO: no modifican el original.

export type Compare<T> = (a: T, b: T) => number;

/**
 * EJEMPLO RESUELTO Δ: Burbuja. O(n²). Sirve como LÍnea-base en el benchmark (H4.3).
 * Recorre el arreglo intercambiando vecinos desordenados; si en una pasada no hubo
 * intercambios, ya está ordenado y se detiene antes.
 */
export function bubbleSort<T>(items: readonly T[], compare: Compare<T>): T[] {
  const result = [...items];
  for (let end = result.length - 1; end > 0; end--) {
    let swapped = false;
    for (let i = 0; i < end; i++) {
      if (compare(result[i], result[i + 1]) > 0) {
        [result[i], result[i + 1]] = [result[i + 1], result[i]];
        swapped = true;
      }
    }
    if (!swapped) break;
  }
  return result;
}

function merge<T>(left: readonly T[], right: readonly T[], compare: Compare<T>): T[] {
  const merged: T[] = [];
  let i = 0;
  let j = 0;

  while (i < left.length && j < right.length) {
    // Usa <= para preservar el orden relativo de elementos iguales (estabilidad)
    if (compare(left[i], right[j]) <= 0) {
      merged.push(left[i]);
      i++;
    } else {
      merged.push(right[j]);
      j++;
    }
  }

  while (i < left.length) {
    merged.push(left[i]);
    i++;
  }

  while (j < right.length) {
    merged.push(right[j]);
    j++;
  }

  return merged;
}

/**
 * Historia HU 1 Δ: Mergesort. O(n log n) estable. Escríbelo a mano.
 */
export function mergeSort<T>(items: readonly T[], compare: Compare<T>): T[] {
  if (items.length <= 1) {
    return [...items];
  }

  const mid = Math.floor(items.length / 2);
  const leftSorted = mergeSort(items.slice(0, mid), compare);
  const rightSorted = mergeSort(items.slice(mid), compare);

  return merge(leftSorted, rightSorted, compare);
}

function partition<T>(arr: T[], low: number, high: number, compare: Compare<T>): number {
  const mid = low + Math.floor((high - low) / 2);
  const pivot = arr[mid];
  let i = low;
  let j = high;

  while (i <= j) {
    while (compare(arr[i], pivot) < 0) {
      i++;
    }
    while (compare(arr[j], pivot) > 0) {
      j--;
    }
    if (i <= j) {
      [arr[i], arr[j]] = [arr[j], arr[i]];
      i++;
      j--;
    }
  }

  return i;
}

function quickSortInPlace<T>(arr: T[], low: number, high: number, compare: Compare<T>): void {
  if (low >= high) {
    return;
  }

  const splitIndex = partition(arr, low, high, compare);
  if (low < splitIndex - 1) {
    quickSortInPlace(arr, low, splitIndex - 1, compare);
  }
  if (splitIndex < high) {
    quickSortInPlace(arr, splitIndex, high, compare);
  }
}

/**
 * Historia HU 1 Δ: Quicksort. O(n log n) en promedio. Escríbelo a mano.
 */
export function quickSort<T>(items: readonly T[], compare: Compare<T>): T[] {
  const result = [...items];
  if (result.length > 1) {
    quickSortInPlace(result, 0, result.length - 1, compare);
  }
  return result;
}