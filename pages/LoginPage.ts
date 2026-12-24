import type { Locator, Page } from '@playwright/test';

export class LoginPage {
  readonly heading: Locator;
  readonly email: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    this.heading = page.getByRole('heading', { name: 'Login to your account' });
    this.email = page.getByTestId('login-email');
    this.password = page.getByTestId('login-password');
    this.loginButton = page.getByTestId('login-button');
  }

  async login(email: string, password: string): Promise<void> {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.loginButton.click();
  }
}
