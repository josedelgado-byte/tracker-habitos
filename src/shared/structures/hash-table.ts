interface HashEntry<K, V> {
  key: K;
  value: V;
}

export class HashTable<K, V> {
  private buckets: HashEntry<K, V>[][];
  private count = 0;
  private readonly maxLoadFactor = 0.75;

  constructor(initialCapacity = 16) {
    const cap = Math.max(4, initialCapacity);
    this.buckets = Array.from({ length: cap }, () => []);
  }

  get capacity(): number {
    return this.buckets.length;
  }

  get size(): number {
    return this.count;
  }

  get loadFactor(): number {
    return this.count / this.buckets.length;
  }

  private hash(key: K, bucketCount: number): number {
    const str = typeof key === 'string' ? key : String(key);
    let h = 2166136261;
    for (let i = 0; i < str.length; i += 1) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0) % bucketCount;
  }

  private rehash(): void {
    const nextCapacity = this.buckets.length * 2;
    const nextBuckets: HashEntry<K, V>[][] = Array.from(
      { length: nextCapacity },
      () => [],
    );

    for (const bucket of this.buckets) {
      for (const entry of bucket) {
        const index = this.hash(entry.key, nextCapacity);
        nextBuckets[index].push(entry);
      }
    }

    this.buckets = nextBuckets;
  }

  set(key: K, value: V): void {
    if ((this.count + 1) / this.buckets.length > this.maxLoadFactor) {
      this.rehash();
    }

    const index = this.hash(key, this.buckets.length);
    const bucket = this.buckets[index];

    for (const entry of bucket) {
      if (entry.key === key) {
        entry.value = value;
        return;
      }
    }

    bucket.push({ key, value });
    this.count += 1;
  }

  get(key: K): V | undefined {
    const index = this.hash(key, this.buckets.length);
    const bucket = this.buckets[index];

    for (const entry of bucket) {
      if (entry.key === key) {
        return entry.value;
      }
    }

    return undefined;
  }

  has(key: K): boolean {
    return this.get(key) !== undefined;
  }

  delete(key: K): boolean {
    const index = this.hash(key, this.buckets.length);
    const bucket = this.buckets[index];

    for (let i = 0; i < bucket.length; i += 1) {
      if (bucket[i].key === key) {
        bucket.splice(i, 1);
        this.count -= 1;
        return true;
      }
    }

    return false;
  }

  clear(): void {
    this.buckets = Array.from({ length: this.buckets.length }, () => []);
    this.count = 0;
  }
}