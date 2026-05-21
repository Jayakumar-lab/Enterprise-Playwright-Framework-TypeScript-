import fs from 'node:fs';
import path from 'node:path';

export type JsonLog = {
  timestamp: string;
  level: 'info' | 'warn' | 'error';
  correlationId?: string;
  message: string;
  meta?: Record<string, unknown>;
};

export function logJson(entry: JsonLog): void {
  const dir = path.resolve(process.cwd(), 'test-results', 'logs');
  fs.mkdirSync(dir, { recursive: true });

  const line = JSON.stringify(entry);
  const file = path.join(dir, 'test-log.jsonl');
  fs.appendFileSync(file, line + '\n', 'utf8');
}

