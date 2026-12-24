import type { Locator, Page } from '@playwright/test';

export class Header {
  readonly signupLoginLink: Locator;
  readonly loggedInAs: Locator;
  readonly deleteAccountLink: Locator;

  constructor(page: Page) {
    const banner = page.getByRole('banner');
    this.signupLoginLink = banner.getByRole('link', { name: 'Signup / Login' });
    this.loggedInAs = banner.getByRole('listitem').filter({ hasText: 'Logged in as' });
    this.deleteAccountLink = banner.getByRole('link', { name: 'Delete Account' });
  }
}
