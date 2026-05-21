import { test as base } from '@playwright/test';

import { loadAppConfig } from '../config/app';

export type TestContext = {
  appBaseUrl: string;
};

export const test = base.extend<TestContext>({
  appBaseUrl: async ({}, use) => {
    const cfg = loadAppConfig();
    await use(cfg.baseUrl);
  }
});

