export interface Sprint5EventsOptions {
  searchSelector?: string;
  itemSelector?: string;
  onQuickToggle?: (itemEl: HTMLElement) => void;
}

export function bindSprint5Events(options: Sprint5EventsOptions = {}): () => void {
  const searchSelector =
    options.searchSelector ?? 'input[type="search"], input[data-search], #search-input';
  const itemSelector =
    options.itemSelector ?? '[data-habit-id], [data-task-id], .habit-item, .task-item';

  const handleKeyDown = (event: KeyboardEvent) => {
    const target = event.target as HTMLElement | null;
    const isTyping =
      target !== null &&
      (target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable);

    // 1) Ctrl+K o '/' enfoca el buscador
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      const input = document.querySelector<HTMLInputElement>(searchSelector);
      if (input) {
        event.preventDefault();
        input.focus();
        input.select();
      }
      return;
    }

    if (!isTyping && event.key === '/') {
      const input = document.querySelector<HTMLInputElement>(searchSelector);
      if (input) {
        event.preventDefault();
        input.focus();
      }
      return;
    }

    // 2) Escape limpia búsqueda o cierra modales/scanners visibles
    if (event.key === 'Escape') {
      const openModal = document.querySelector<HTMLElement>('[data-modal-open="true"], .modal.open, #qr-modal:not(.hidden)');
      if (openModal) {
        openModal.dataset.modalOpen = 'false';
        openModal.classList.add('hidden');
        openModal.dispatchEvent(new CustomEvent('sprint5:close-modal'));
        return;
      }

      const input = document.querySelector<HTMLInputElement>(searchSelector);
      if (input && (document.activeElement === input || input.value.length > 0)) {
        input.value = '';
        input.dispatchEvent(new Event('input', { bubbles: true }));
        input.blur();
      }
    }
  };

  // 3) Doble clic en hábito/tarea para marcar o completar rápido
  const handleDblClick = (event: MouseEvent) => {
    const target = event.target as HTMLElement | null;
    const item = target?.closest<HTMLElement>(itemSelector);
    if (!item) return;

    if (options.onQuickToggle) {
      options.onQuickToggle(item);
      return;
    }

    const toggleBtn = item.querySelector<HTMLButtonElement>(
      '[data-toggle], [data-complete], button[type="checkbox"], .toggle-btn'
    );
    toggleBtn?.click();
  };

  document.addEventListener('keydown', handleKeyDown);
  document.addEventListener('dblclick', handleDblClick);

  return () => {
    document.removeEventListener('keydown', handleKeyDown);
    document.removeEventListener('dblclick', handleDblClick);
  };
}
