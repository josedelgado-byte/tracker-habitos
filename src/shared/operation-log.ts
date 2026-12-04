import fs from 'node:fs';
import path from 'node:path';

export interface OperationLogEntry {
  timestamp: string;
  operation: string;
  entity?: string;
  details?: Record<string, unknown>;
}

export class OperationLog {
  private readonly filePath: string;

  constructor(filePath: string) {
    this.filePath = path.resolve(filePath);
  }

  getPath(): string {
    return this.filePath;
  }

  append(entry: Omit<OperationLogEntry, 'timestamp'> & { timestamp?: string }): OperationLogEntry {
    const dir = path.dirname(this.filePath);
    fs.mkdirSync(dir, { recursive: true });

    const record: OperationLogEntry = {
      timestamp: entry.timestamp ?? new Date().toISOString(),
      operation: entry.operation,
      ...(entry.entity !== undefined ? { entity: entry.entity } : {}),
      ...(entry.details !== undefined ? { details: entry.details } : {}),
    };

    const line = `${JSON.stringify(record)}\n`;
    const buffer = Buffer.from(line, 'utf8');
    const fd = fs.openSync(this.filePath, 'a', 0o666);

    try {
      let totalWritten = 0;
      while (totalWritten < buffer.length) {
        const written = fs.writeSync(
          fd,
          buffer,
          totalWritten,
          buffer.length - totalWritten,
        );
        if (written <= 0) {
          throw new Error('No se pudieron escribir todos los bytes en el log de operaciones');
        }
        totalWritten += written;
      }
    } finally {
      fs.closeSync(fd);
    }

    return record;
  }

  readAll(): OperationLogEntry[] {
    if (!fs.existsSync(this.filePath)) {
      return [];
    }

    const fd = fs.openSync(this.filePath, 'r');
    try {
      const stats = fs.fstatSync(fd);
      if (stats.size === 0) {
        return [];
      }

      const buffer = Buffer.alloc(stats.size);
      let totalRead = 0;
      while (totalRead < stats.size) {
        const bytesRead = fs.readSync(fd, buffer, totalRead, stats.size - totalRead, totalRead);
        if (bytesRead <= 0) {
          break;
        }
        totalRead += bytesRead;
      }

      const rawContent = buffer.subarray(0, totalRead).toString('utf8');
      return rawContent
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter((line) => line.length > 0)
        .map((line) => JSON.parse(line) as OperationLogEntry);
    } finally {
      fs.closeSync(fd);
    }
  }

  clear(): void {
    if (!fs.existsSync(this.filePath)) {
      return;
    }

    const fd = fs.openSync(this.filePath, 'r+');
    try {
      fs.ftruncateSync(fd, 0);
    } finally {
      fs.closeSync(fd);
    }
  }
}