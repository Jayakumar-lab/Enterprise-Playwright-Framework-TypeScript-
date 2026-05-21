import type { Page } from '@playwright/test';

import { BasePage } from './basePage';

export class HomePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // AutomationExercise homepage should load without errors.
  title() {
    return this.page.locator('h2', { hasText: /automation practice/i }).first();
  }
}

