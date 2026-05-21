import type { APIRequestContext, Page } from '@playwright/test';

import type { ApiClient } from '../api/client';

declare global {
  namespace PlaywrightTest {
    // Extends the base test context for TypeScript-aware fixtures.
    interface Fixtures {
      correlationId: string;
      appBaseUrl: string;
      apiContext: APIRequestContext;
      api: ApiClient;
      page: Page;
    }
  }
}

export {};

