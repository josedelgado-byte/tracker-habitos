import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { OperationLog } from '../../src/shared/operation-log.js';

const tempDirs: string[] = [];

function createTempLogPath(): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tracker-oplog-'));
  tempDirs.push(dir);
  return path.join(dir, 'operations.log');
}

afterEach(() => {
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop();
    if (dir && fs.existsSync(dir)) {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  }
});

describe('OperationLog (H5.2)', () => {
  it('escribe y lee operaciones usando descriptor de archivo', () => {
    const logPath = createTempLogPath();
    const log = new OperationLog(logPath);

    log.append({ operation: 'HABIT_CREATED', entity: 'habit:1', details: { title: 'Leer' } });
    log.append({ operation: 'HABIT_UNDO', entity: 'habit:1' });

    const entries = log.readAll();
    expect(entries).toHaveLength(2);
    expect(entries[0].operation).toBe('HABIT_CREATED');
    expect(entries[0].entity).toBe('habit:1');
    expect(entries[0].timestamp).toBeTruthy();
    expect(entries[1].operation).toBe('HABIT_UNDO');
  });

  it('limpia el contenido del log truncando el descriptor y devuelve [] si no existe', () => {
    const emptyLog = new OperationLog(createTempLogPath());
    expect(emptyLog.readAll()).toEqual([]);

    emptyLog.append({ operation: 'EXPORT_CSV' });
    expect(emptyLog.readAll()).toHaveLength(1);

    emptyLog.clear();
    expect(emptyLog.readAll()).toEqual([]);
  });
});