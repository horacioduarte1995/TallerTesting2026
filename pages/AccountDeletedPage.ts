import type { Locator, Page } from '@playwright/test';

export class AccountDeletedPage {
  readonly confirmation: Locator;

  constructor(page: Page) {
    this.confirmation = page.getByTestId('account-deleted');
  }
}
