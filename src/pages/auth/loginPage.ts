import type { Page } from '@playwright/test';
import { BasePage } from '../basePage';

export class LoginPage extends BasePage {
  readonly email = this.page.getByLabel(/email|username/i);
  readonly password = this.page.getByLabel(/password/i);
  readonly submit = this.page.getByRole('button', { name: /log in|sign in|continue/i });

  constructor(page: Page) {
    super(page);
  }

  async login(username: string, password: string) {
    await this.email.fill(username);
    await this.password.fill(password);
    await this.submit.click();
  }
}

