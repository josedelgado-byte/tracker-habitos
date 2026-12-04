import { describe, expect, it, vi } from 'vitest';
import {
  bindUndoRedoShortcuts,
  UndoRedoManager,
} from '../../src/shared/structures/undo-redo.js';

describe('UndoRedoManager (H3.2)', () => {
  it('deshace y rehace acciones en orden LIFO y limpia redo al ejecutar una nueva acción', () => {
    const manager = new UndoRedoManager<string[]>();
    let state: string[] = [];

    state = manager.execute(
      {
        label: 'Agregar hábito Leer',
        redo: (s) => [...s, 'Leer'],
        undo: (s) => s.slice(0, -1),
      },
      state,
    );

    state = manager.execute(
      {
        label: 'Agregar hábito Correr',
        redo: (s) => [...s, 'Correr'],
        undo: (s) => s.slice(0, -1),
      },
      state,
    );

    expect(state).toEqual(['Leer', 'Correr']);
    expect(manager.canUndo()).toBe(true);
    expect(manager.canRedo()).toBe(false);

    const afterUndo1 = manager.undo(state);
    state = afterUndo1.state;
    expect(state).toEqual(['Leer']);
    expect(manager.canRedo()).toBe(true);

    const afterRedo1 = manager.redo(state);
    state = afterRedo1.state;
    expect(state).toEqual(['Leer', 'Correr']);

    manager.undo(state);
    state = manager.execute(
      {
        label: 'Agregar hábito Agua',
        redo: (s) => [...s, 'Agua'],
        undo: (s) => s.slice(0, -1),
      },
      ['Leer'],
    );
    expect(state).toEqual(['Leer', 'Agua']);
    expect(manager.canRedo()).toBe(false);
  });

  it('dispara callbacks con Ctrl+Z y Ctrl+Y', () => {
    const listeners = new Map<string, EventListener>();
    const fakeTarget = {
      addEventListener: (type: string, fn: EventListener) => {
        listeners.set(type, fn);
      },
    };

    const onUndo = vi.fn();
    const onRedo = vi.fn();
    bindUndoRedoShortcuts(onUndo, onRedo, fakeTarget);

    const keydown = listeners.get('keydown');
    expect(keydown).toBeDefined();

    keydown?.({
      ctrlKey: true,
      metaKey: false,
      shiftKey: false,
      key: 'z',
      preventDefault: vi.fn(),
    } as unknown as Event);

    keydown?.({
      ctrlKey: true,
      metaKey: false,
      shiftKey: false,
      key: 'y',
      preventDefault: vi.fn(),
    } as unknown as Event);

    expect(onUndo).toHaveBeenCalledTimes(1);
    expect(onRedo).toHaveBeenCalledTimes(1);
  });
});