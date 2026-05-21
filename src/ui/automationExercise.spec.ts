import { expect } from '@playwright/test';
import { test } from '../core/fixtures';
import { HomePage } from '../pages/homePage';

test.describe('@ui @smoke automationexercise', () => {
  test('homepage loads (smoke)', async ({ page }) => {
    // App under test: https://automationexercise.com/test_cases
    await page.goto(process.env.BASE_URL || 'https://automationexercise.com/');


    const home = new HomePage(page);

    // Resilient smoke assertion: page/title text contains Automation.
    // (Interpreting "tile has automation text inside" as the main browser/page title element.)
    const pageTitle = await page.title();
    console.log(pageTitle);
    await expect(pageTitle).toContain("Automation Exercise");

  });
});


