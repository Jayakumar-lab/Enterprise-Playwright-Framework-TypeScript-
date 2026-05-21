import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('@accessibility axe', () => {
  test('homepage has no obvious accessibility violations (smoke)', async ({ page }) => {
    await page.goto(process.env.BASE_URL || 'https://automationexercise.com/test_cases', { waitUntil: 'domcontentloaded' });

    // Axe analysis with Playwright.
    const axeResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();

    // Only fail on violations.
    const violations = axeResults.violations;
    if (violations.length) {
      // Avoid dumping sensitive data; axe output should not include secrets.
      expect.fail(`Found ${violations.length} accessibility violations: ${violations[0].id}`);
    }

  });
});

