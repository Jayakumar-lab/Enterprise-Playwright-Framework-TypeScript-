import type { Locator, Page } from '@playwright/test';

export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Common helper patterns.
  locator(selector: string): Locator {
    return this.page.locator(selector);
  }
}

