import { chromium } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

import { loadEnv } from '../config/env';

/**
 * Global setup:
 * - Validates environment
 * - Seeds auth storage state for UI tests (optional)
 */
async function globalSetup() {
  const env = loadEnv();

  // Correlation-friendly folder for auth artifacts.
  const storageDir = path.resolve(__dirname, '../../..', 'test-results', 'auth');
  fs.mkdirSync(storageDir, { recursive: true });

  const storageStatePath = path.join(storageDir, 'storageState.json');

  // If the user already provides STORAGE_STATE, don't overwrite.
  if (process.env.STORAGE_STATE) return;

  // If login credentials are not available, skip auth seeding.
  // UI fixtures can fall back to guest flows.
  if (!env.auth?.username || !env.auth?.password || !env.auth?.baseLoginUrl) {
    process.stdout.write('[global-setup] Auth seeding skipped (missing auth config).\n');
    process.env.STORAGE_STATE = storageStatePath;
    return;
  }

  // Keep it lightweight: open Chromium and login once.
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto(env.auth.baseLoginUrl, { waitUntil: 'domcontentloaded' });

  // Generic example selectors; real projects should override via app-specific pages.
  await page.getByLabel(/email|username/i).fill(env.auth.username);
  await page.getByLabel(/password/i).fill(env.auth.password);
  await page.getByRole('button', { name: /sign in|log in/i }).click();

  // Wait for navigation to a post-login landing page.
  await page.waitForLoadState('networkidle');

  await context.storageState({ path: storageStatePath });
  await browser.close();

  process.stdout.write(`[global-setup] storageState generated at: ${storageStatePath}\n`);

  // Allow downstream fixtures to pick it up.
  process.env.STORAGE_STATE = storageStatePath;
}

export default globalSetup;

