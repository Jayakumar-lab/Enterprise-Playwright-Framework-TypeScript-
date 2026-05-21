import { z } from 'zod';

import { loadEnv } from './env';

const AppConfigSchema = z.object({
  baseUrl: z.string().url(),
  // Used by seeded auth. Optional.
  healthEndpoint: z.string().default('/'),
  // Optional: Example app config.
  appName: z.string().default('automationexercise')
});

export type AppConfig = z.infer<typeof AppConfigSchema>;

export function loadAppConfig(): AppConfig {
  const env = loadEnv();
  return AppConfigSchema.parse({
    // Default to the URL provided in the task description.
    // Still allow override via env/secrets (BASE_URL).
    baseUrl: env.BASE_URL || 'https://automationexercise.com/test_cases',
    healthEndpoint: process.env.HEALTH_ENDPOINT || '/',
    appName: process.env.APP_NAME || 'automationexercise'
  });
}

