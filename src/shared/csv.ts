export interface CsvRow {
  [key: string]: string;
}

function escapeCsvCell(value: unknown): string {
  const str = value === null || value === undefined ? '' : String(value);
  const needsQuotes = /[",\r\n]/.test(str);
  const escaped = str.replace(/"/g, '""');
  return needsQuotes ? `"${escaped}"` : escaped;
}

export function toCsv<T extends Record<string, unknown>>(
  rows: readonly T[],
  columns?: readonly (keyof T & string)[],
): string {
  const headers: string[] =
    columns && columns.length > 0
      ? [...columns]
      : Array.from(
          rows.reduce((set, row) => {
            for (const key of Object.keys(row)) {
              set.add(key);
            }
            return set;
          }, new Set<string>()),
        );

  if (headers.length === 0) {
    return '';
  }

  const lines: string[] = [headers.map((h) => escapeCsvCell(h)).join(',')];

  for (const row of rows) {
    const line = headers.map((col) => escapeCsvCell(row[col])).join(',');
    lines.push(line);
  }

  return lines.join('\n');
}

function splitCsvLines(input: string): string[] {
  const lines: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < input.length; i += 1) {
    const ch = input[i];
    const next = input[i + 1];

    if (ch === '"') {
      if (inQuotes && next === '"') {
        current += '""';
        i += 1;
      } else {
        inQuotes = !inQuotes;
        current += ch;
      }
    } else if ((ch === '\n' || (ch === '\r' && next === '\n')) && !inQuotes) {
      lines.push(current);
      current = '';
      if (ch === '\r' && next === '\n') {
        i += 1;
      }
    } else if (ch === '\r' && !inQuotes) {
      lines.push(current);
      current = '';
    } else {
      current += ch;
    }
  }

  if (current.length > 0) {
    lines.push(current);
  }

  return lines;
}

function parseCsvLine(line: string): string[] {
  const fields: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    const next = line[i + 1];

    if (ch === '"') {
      if (inQuotes && next === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      fields.push(current);
      current = '';
    } else {
      current += ch;
    }
  }

  fields.push(current);
  return fields;
}

export function parseCsv(csvText: string): CsvRow[] {
  const normalized = csvText.replace(/^\uFEFF/, '').trim();
  if (!normalized) {
    return [];
  }

  const rawLines = splitCsvLines(normalized).filter((l) => l.trim().length > 0);
  if (rawLines.length === 0) {
    return [];
  }

  const headers = parseCsvLine(rawLines[0]).map((h) => h.trim());
  const result: CsvRow[] = [];

  for (let i = 1; i < rawLines.length; i += 1) {
    const values = parseCsvLine(rawLines[i]);
    const row: CsvRow = {};
    for (let colIdx = 0; colIdx < headers.length; colIdx += 1) {
      const header = headers[colIdx] || `col_${colIdx}`;
      row[header] = values[colIdx] ?? '';
    }
    result.push(row);
  }

  return result;
}