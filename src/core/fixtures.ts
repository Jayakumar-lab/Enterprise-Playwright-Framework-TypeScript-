import { APIRequestContext, Page, test as base } from '@playwright/test';

import { loadAppConfig } from '../config/app';
import { newCorrelationId } from './correlation';

import type { ApiClient } from '../api/client';

export type FrameworkFixtures = {
  correlationId: string;
  apiContext: APIRequestContext;
  appBaseUrl: string;
  api: ApiClient;
  page: Page;
};

export const test = base.extend<FrameworkFixtures>({
  correlationId: async ({}, use) => {
    const correlationId = newCorrelationId();
    await use(correlationId);
  },

  appBaseUrl: async ({}, use) => {
    const cfg = loadAppConfig();
    await use(cfg.baseUrl);
  },

  apiContext: async ({ request }, use) => {
    await use(request);
  },

  api: async ({ apiContext }, use) => {
    const { createApiClient } = await import('../api/client');
    const client = createApiClient({ request: apiContext });
    await use(client);
  }
});


