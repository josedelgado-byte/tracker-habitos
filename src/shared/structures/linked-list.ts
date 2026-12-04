export interface DoublyListNode<T> {
  value: T;
  prev: DoublyListNode<T> | null;
  next: DoublyListNode<T> | null;
}

export class DoublyLinkedList<T> {
  private head: DoublyListNode<T> | null = null;
  private tail: DoublyListNode<T> | null = null;
  private count = 0;

  append(value: T): void {
    const node: DoublyListNode<T> = {
      value,
      prev: this.tail,
      next: null,
    };

    if (!this.tail) {
      this.head = node;
      this.tail = node;
    } else {
      this.tail.next = node;
      this.tail = node;
    }

    this.count += 1;
  }

  prepend(value: T): void {
    const node: DoublyListNode<T> = {
      value,
      prev: null,
      next: this.head,
    };

    if (!this.head) {
      this.head = node;
      this.tail = node;
    } else {
      this.head.prev = node;
      this.head = node;
    }

    this.count += 1;
  }

  removeAt(index: number): T | undefined {
    if (index < 0 || index >= this.count || !this.head) {
      return undefined;
    }

    let current: DoublyListNode<T> | null = this.head;
    let currentIndex = 0;

    while (current && currentIndex < index) {
      current = current.next;
      currentIndex += 1;
    }

    if (!current) {
      return undefined;
    }

    if (current.prev) {
      current.prev.next = current.next;
    } else {
      this.head = current.next;
    }

    if (current.next) {
      current.next.prev = current.prev;
    } else {
      this.tail = current.prev;
    }

    current.prev = null;
    current.next = null;
    this.count -= 1;

    return current.value;
  }

  get size(): number {
    return this.count;
  }

  toArray(): T[] {
    const result: T[] = [];
    let current = this.head;

    while (current) {
      result.push(current.value);
      current = current.next;
    }

    return result;
  }
}