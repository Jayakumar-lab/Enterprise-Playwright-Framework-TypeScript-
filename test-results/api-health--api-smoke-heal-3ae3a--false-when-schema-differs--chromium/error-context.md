# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api\health.spec.ts >> @api @smoke health endpoint >> GET /api/health returns 2xx (or ok=false when schema differs)
- Location: src\api\health.spec.ts:9:7

# Error details

```
SyntaxError: Cannot use import statement outside a module
```

# Test source

```ts
  1  | import { APIRequestContext, Page, test as base } from '@playwright/test';
  2  | 
  3  | import { loadAppConfig } from '../config/app';
  4  | import { newCorrelationId } from './correlation';
  5  | 
  6  | import type { ApiClient } from '../api/client';
  7  | 
  8  | export type FrameworkFixtures = {
  9  |   correlationId: string;
  10 |   apiContext: APIRequestContext;
  11 |   appBaseUrl: string;
  12 |   api: ApiClient;
  13 |   page: Page;
  14 | };
  15 | 
  16 | export const test = base.extend<FrameworkFixtures>({
  17 |   correlationId: async ({}, use) => {
  18 |     const correlationId = newCorrelationId();
  19 |     await use(correlationId);
  20 |   },
  21 | 
  22 |   appBaseUrl: async ({}, use) => {
  23 |     const cfg = loadAppConfig();
  24 |     await use(cfg.baseUrl);
  25 |   },
  26 | 
  27 |   apiContext: async ({ request }, use) => {
  28 |     await use(request);
  29 |   },
  30 | 
  31 |   api: async ({ apiContext }, use) => {
> 32 |     const { createApiClient } = await import('../api/client');
     |                                 ^ SyntaxError: Cannot use import statement outside a module
  33 |     const client = createApiClient({ request: apiContext });
  34 |     await use(client);
  35 |   }
  36 | });
  37 | 
  38 | 
  39 | 
```