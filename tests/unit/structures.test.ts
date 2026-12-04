import { describe, expect, it } from 'vitest';
import { DoublyLinkedList } from '../../src/shared/structures/linked-list.js';
import { Queue } from '../../src/shared/structures/queue.js';

describe('DoublyLinkedList (H3.1)', () => {
  it('append y prepend agregan al final y al inicio', () => {
    const list = new DoublyLinkedList<string>();
    list.append('hábito 2');
    list.prepend('hábito 1');
    list.append('hábito 3');

    expect(list.size).toBe(3);
    expect(list.toArray()).toEqual(['hábito 1', 'hábito 2', 'hábito 3']);
  });

  it('removeAt elimina por posición y reconecta los vecinos', () => {
    const list = new DoublyLinkedList<string>();
    list.append('A');
    list.append('B');
    list.append('C');
    list.append('D');

    expect(list.removeAt(1)).toBe('B');
    expect(list.size).toBe(3);
    expect(list.toArray()).toEqual(['A', 'C', 'D']);

    expect(list.removeAt(0)).toBe('A');
    expect(list.toArray()).toEqual(['C', 'D']);

    expect(list.removeAt(1)).toBe('D');
    expect(list.toArray()).toEqual(['C']);

    expect(list.removeAt(5)).toBeUndefined();
    expect(list.removeAt(-1)).toBeUndefined();
  });

  it('toArray recorre de inicio a fin', () => {
    const list = new DoublyLinkedList<number>();
    expect(list.toArray()).toEqual([]);

    list.append(10);
    list.prepend(5);
    list.append(20);

    expect(list.toArray()).toEqual([5, 10, 20]);
  });
});

describe('Queue (H3.3)', () => {
  it('dequeue devuelve en el mismo orden en que entraron (FIFO)', () => {
    const queue = new Queue<string>();
    queue.enqueue('recordatorio 1');
    queue.enqueue('recordatorio 2');
    queue.enqueue('recordatorio 3');

    expect(queue.peek()).toBe('recordatorio 1');
    expect(queue.size).toBe(3);
    expect(queue.dequeue()).toBe('recordatorio 1');
    expect(queue.dequeue()).toBe('recordatorio 2');
    expect(queue.dequeue()).toBe('recordatorio 3');
    expect(queue.dequeue()).toBeUndefined();
    expect(queue.isEmpty()).toBe(true);
  });

  it('dequeue es O(1) con 100.000 elementos', () => {
    const queue = new Queue<number>();
    const total = 100_000;

    for (let i = 0; i < total; i += 1) {
      queue.enqueue(i);
    }

    const start = performance.now();
    for (let i = 0; i < total; i += 1) {
      expect(queue.dequeue()).toBe(i);
    }
    const elapsedMs = performance.now() - start;

    expect(queue.isEmpty()).toBe(true);
    expect(elapsedMs).toBeLessThan(1500);
  });
});

describe('HashTable (H3.4)', () => {
  it.todo('set y get guardan y recuperan por clave');
  it.todo('resuelve colisiones sin perder datos');
  it.todo('crece (rehash) al superar el factor de carga');
  it.todo('busca en tiempo constante promedio con 10.000 claves');
});