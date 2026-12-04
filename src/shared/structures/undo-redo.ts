import { Stack } from './stack.js';

export interface ReversibleAction<TState = unknown> {
  label: string;
  undo: (currentState: TState) => TState;
  redo: (currentState: TState) => TState;
}

export class UndoRedoManager<TState> {
  private readonly undoStack = new Stack<ReversibleAction<TState>>();
  private readonly redoStack = new Stack<ReversibleAction<TState>>();

  execute(action: ReversibleAction<TState>, currentState: TState): TState {
    const nextState = action.redo(currentState);
    this.undoStack.push(action);
    this.redoStack.clear();
    return nextState;
  }

  record(action: ReversibleAction<TState>): void {
    this.undoStack.push(action);
    this.redoStack.clear();
  }

  canUndo(): boolean {
    return !this.undoStack.isEmpty();
  }

  canRedo(): boolean {
    return !this.redoStack.isEmpty();
  }

  get undoCount(): number {
    return this.undoStack.size;
  }

  get redoCount(): number {
    return this.redoStack.size;
  }

  undo(currentState: TState): { state: TState; action: ReversibleAction<TState> | undefined } {
    const action = this.undoStack.pop();
    if (!action) {
      return { state: currentState, action: undefined };
    }
    const nextState = action.undo(currentState);
    this.redoStack.push(action);
    return { state: nextState, action };
  }

  redo(currentState: TState): { state: TState; action: ReversibleAction<TState> | undefined } {
    const action = this.redoStack.pop();
    if (!action) {
      return { state: currentState, action: undefined };
    }
    const nextState = action.redo(currentState);
    this.undoStack.push(action);
    return { state: nextState, action };
  }

  clear(): void {
    this.undoStack.clear();
    this.redoStack.clear();
  }
}

export function bindUndoRedoShortcuts(
  onUndo: () => void,
  onRedo: () => void,
  target: Pick<EventTarget, 'addEventListener'> | undefined = globalThis.window,
): () => void {
  if (!target || typeof target.addEventListener !== 'function') {
    return () => {};
  }

  const handler = (event: Event) => {
    const keyEvent = event as KeyboardEvent;
    const isMod = keyEvent.ctrlKey || keyEvent.metaKey;
    if (!isMod) return;

    const key = keyEvent.key?.toLowerCase();
    if (key === 'z' && !keyEvent.shiftKey) {
      keyEvent.preventDefault();
      onUndo();
    } else if (key === 'y' || (key === 'z' && keyEvent.shiftKey)) {
      keyEvent.preventDefault();
      onRedo();
    }
  };

  target.addEventListener('keydown', handler as EventListener);
  return () => {
    const maybeRemovable = target as unknown as {
      removeEventListener?: (type: string, fn: EventListener) => void;
    };
    if (typeof maybeRemovable.removeEventListener === 'function') {
      maybeRemovable.removeEventListener('keydown', handler as EventListener);
    }
  };
}