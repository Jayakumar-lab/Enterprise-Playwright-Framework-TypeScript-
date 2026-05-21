import { test, expect } from '@playwright/test';

test.describe('@visual snapshot', () => {
  test('homepage main header matches snapshot (smoke)', async ({ page }) => {
    await page.goto(process.env.BASE_URL || 'https://automationexercise.com/test_cases', { waitUntil: 'domcontentloaded' });


    const header = page.locator('h2, h1').first();
    await expect(header).toBeVisible();

    await expect(header).toHaveScreenshot('homepage-header.png', {
      // keep stable snapshot across runs
      maxDiffPixels: 100,
      animations: 'disabled'
    });
  });
});

