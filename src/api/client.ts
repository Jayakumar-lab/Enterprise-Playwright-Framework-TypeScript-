import type { APIRequestContext } from '@playwright/test';
import { z } from 'zod';

import { HealthResponseSchema } from './schemas';

export type ApiClient = ReturnType<typeof createApiClient>;

export function createApiClient({ request }: { request: APIRequestContext }) {
  async function getHealth(baseUrl: string) {
    const url = new URL('/api/health', baseUrl).toString();

    const res = await request.get(url);
    const text = await res.text();

    // Avoid logging secrets: health should not contain sensitive data.
    const json = text ? safeJson(text) : {};
    const parsed = HealthResponseSchema.safeParse(json);
    if (!parsed.success) {
      // For flexibility when apps expose a different shape.
      return { ok: res.ok, raw: json } as const;
    }
    return parsed.data;
  }

  return {
    getHealth
  };
}

function safeJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return {};
  }
}

