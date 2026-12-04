interface QueueNode<T> {
  value: T;
  next: QueueNode<T> | null;
}

export class Queue<T> {
  private headNode: QueueNode<T> | null = null;
  private tailNode: QueueNode<T> | null = null;
  private count = 0;

  enqueue(value: T): void {
    const node: QueueNode<T> = { value, next: null };

    if (!this.tailNode) {
      this.headNode = node;
      this.tailNode = node;
    } else {
      this.tailNode.next = node;
      this.tailNode = node;
    }

    this.count += 1;
  }

  dequeue(): T | undefined {
    if (!this.headNode) {
      return undefined;
    }

    const removed = this.headNode;
    this.headNode = removed.next;

    if (!this.headNode) {
      this.tailNode = null;
    }

    removed.next = null;
    this.count -= 1;

    return removed.value;
  }

  peek(): T | undefined {
    return this.headNode ? this.headNode.value : undefined;
  }

  isEmpty(): boolean {
    return this.count === 0;
  }

  get size(): number {
    return this.count;
  }

  clear(): void {
    this.headNode = null;
    this.tailNode = null;
    this.count = 0;
  }

  toArray(): T[] {
    const result: T[] = [];
    let current = this.headNode;
    while (current) {
      result.push(current.value);
      current = current.next;
    }
    return result;
  }
}