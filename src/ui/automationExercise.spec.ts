import { expect } from '@playwright/test';
import { test } from '../core/fixtures';
import { HomePage } from '../pages/homePage';

test.describe('@ui @smoke automationexercise', () => {
  test('homepage loads (smoke)', async ({ page }) => {
    // App under test: https://automationexercise.com/test_cases
    await page.goto(process.env.BASE_URL || 'https://automationexercise.com/test_cases', { waitUntil: 'domcontentloaded' });


    const home = new HomePage(page);
    // This is a resilient smoke assertion: header exists.
    await expect(home.title()).toBeVisible({ timeout: 20_000 });
  });
});

