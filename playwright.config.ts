import { defineConfig, devices, type PlaywrightTestConfig } from '@playwright/test';

const config: PlaywrightTestConfig = defineConfig({
  testDir: './src',
  timeout: 60_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 4 : undefined,

  reporter: [
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
    ['junit', { outputFile: 'test-results/junit/results.xml' }]
  ],

  use: {
    baseURL: process.env.BASE_URL || 'http://localhost:3000',
    headless: false,
    actionTimeout: 15_000,
    navigationTimeout: 30_000,

    // Reliability/debuggability
    trace: 'on-first-retry',
    video: 'retain-on-failure',
    screenshot: 'only-on-failure',

    // Correlation-friendly defaults
    // Only apply storageState when it exists to avoid ENOENT on fresh environments.
    storageState:
      process.env.STORAGE_STATE && require('node:fs').existsSync(process.env.STORAGE_STATE)
        ? process.env.STORAGE_STATE
        : undefined
  },

  globalSetup: require.resolve('./src/core/global-setup'),
  globalTeardown: require.resolve('./src/core/global-teardown'),


  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  //  { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
  //  { name: 'webkit', use: { ...devices['Desktop Safari'] } }
  ],

  outputDir: 'test-results',

});


export default config;

