import { describe, expect, it } from 'vitest';
import { DoublyLinkedList } from '../../src/shared/structures/linked-list.js';
import { Queue } from '../../src/shared/structures/queue.js';
import { HashTable } from '../../src/shared/structures/hash-table.js';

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
  it('set y get guardan y recuperan por clave', () => {
    const table = new HashTable<string, number>();
    table.set('leer', 30);
    table.set('correr', 45);
    table.set('leer', 40);

    expect(table.size).toBe(2);
    expect(table.get('leer')).toBe(40);
    expect(table.get('correr')).toBe(45);
    expect(table.get('no-existe')).toBeUndefined();
  });

  it('resuelve colisiones sin perder datos', () => {
    const table = new HashTable<string, string>(4);
    const keys = ['k1', 'k2', 'k3', 'k4', 'k5', 'k6', 'k7', 'k8'];

    for (const k of keys) {
      table.set(k, `valor-${k}`);
    }

    expect(table.size).toBe(keys.length);
    for (const k of keys) {
      expect(table.get(k)).toBe(`valor-${k}`);
    }
  });

  it('crece (rehash) al superar el factor de carga', () => {
    const table = new HashTable<string, number>(8);
    const initialCap = table.capacity;

    for (let i = 0; i < 20; i += 1) {
      table.set(`item-${i}`, i);
    }

    expect(table.capacity).toBeGreaterThan(initialCap);
    expect(table.size).toBe(20);
    for (let i = 0; i < 20; i += 1) {
      expect(table.get(`item-${i}`)).toBe(i);
    }
  });

  it('busca en tiempo constante promedio con 10.000 claves', () => {
    const table = new HashTable<string, number>(64);
    const total = 10_000;

    for (let i = 0; i < total; i += 1) {
      table.set(`habito-${i}`, i * 10);
    }

    expect(table.size).toBe(total);

    const start = performance.now();
    for (let i = 0; i < total; i += 1) {
      expect(table.get(`habito-${i}`)).toBe(i * 10);
    }
    const elapsedMs = performance.now() - start;

    expect(elapsedMs).toBeLessThan(1000);
  });
});