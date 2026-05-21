import fs from 'node:fs';
import path from 'node:path';
import { z } from 'zod';

const EnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'qa', 'staging', 'production']).optional().default('test'),
  BASE_URL: z.string().url().optional().default('http://localhost:3000'),

  auth: z
    .object({
      baseLoginUrl: z.string().url(),
      username: z.string().min(1),
      password: z.string().min(1)
    })
    .optional()
}).strict();

export type EnvConfig = z.infer<typeof EnvSchema>;

function loadDotEnvFile(): void {
  // Very small env loader that supports `.env.*` naming.
  // This is security-friendly: it never logs secret values.
  const nodeEnv = process.env.NODE_ENV || process.env.npm_lifecycle_event || 'test';
  const candidates = [
    path.resolve(process.cwd(), '.env'),
    path.resolve(process.cwd(), `.env.${nodeEnv}`),
    path.resolve(process.cwd(), `.env.${(process.env.NODE_ENV || 'test').toString()}`)
  ];

  for (const p of candidates) {
    if (!fs.existsSync(p)) continue;
    const content = fs.readFileSync(p, 'utf8');
    for (const line of content.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eq = trimmed.indexOf('=');
      if (eq === -1) continue;
      const key = trimmed.slice(0, eq).trim();
      const value = trimmed.slice(eq + 1).trim().replace(/^['"]|['"]$/g, '');
      if (process.env[key] === undefined) process.env[key] = value;
    }
  }
}

export function loadEnv(): EnvConfig {
  loadDotEnvFile();

  const authBase = process.env.BASE_LOGIN_URL;
  const username = process.env.AUTH_USERNAME;
  const password = process.env.AUTH_PASSWORD;

  const parsed = EnvSchema.parse({
    NODE_ENV: process.env.NODE_ENV,
    BASE_URL: process.env.BASE_URL,
    auth:
      authBase && username && password
        ? { baseLoginUrl: authBase, username, password }
        : undefined
  });

  return parsed;
}

