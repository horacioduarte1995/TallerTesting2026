import { randomUUID } from 'node:crypto';
import { test as base, expect, type APIResponse } from '@playwright/test';
import { AccountDeletedPage } from '../pages/AccountDeletedPage';
import { Header } from '../pages/Header';
import { LoginPage } from '../pages/LoginPage';

export type Account = { username: string; email: string; password: string };

type Fixtures = {
  /** Display name of the throwaway account. Override it with test.use(). */
  username: string;
  account: Account;
  header: Header;
  loginPage: LoginPage;
  accountDeletedPage: AccountDeletedPage;
};

// The API always answers HTTP 200 and puts the real status in the body.
async function responseCode(response: APIResponse): Promise<number> {
  return JSON.parse(await response.text()).responseCode;
}

const AD_HOSTS = /googleads|doubleclick|adservice|google-analytics|googlesyndication/;

export const test = base.extend<Fixtures>({
  username: ['KAN4 User', { option: true }],

  page: async ({ page }, use) => {
    // Ads can cover the page and intercept clicks.
    await page.route(AD_HOSTS, (route) => route.abort());
    await use(page);
  },

  account: async ({ request, username }, use, testInfo) => {
    const account: Account = {
      username,
      email: `kan4-${randomUUID()}@example.com`,
      password: randomUUID(),
    };

    try {
      const created = await request.post('/api/createAccount', {
        form: {
          name: account.username,
          email: account.email,
          password: account.password,
          title: 'Mr',
          birth_date: '15',
          birth_month: '5',
          birth_year: '1990',
          firstname: 'Test',
          lastname: 'User',
          company: 'Test Company',
          address1: '123 Test Street',
          address2: '',
          country: 'United States',
          zipcode: '90001',
          state: 'California',
          city: 'Los Angeles',
          mobile_number: '1234567890',
        },
      });
      expect(await responseCode(created), 'account creation').toBe(201);

      await use(account);
    } finally {
      // Runs even if the test failed. 404 means the account is already gone.
      const deleted = await request.delete('/api/deleteAccount', {
        form: { email: account.email, password: account.password },
      });
      const code = await responseCode(deleted);
      testInfo.annotations.push({
        type: 'account-cleanup',
        description: `${account.email}: ${code === 404 ? 'already deleted' : `API returned ${code}`}`,
      });
      expect([200, 404], `cleanup of ${account.email}`).toContain(code);
    }
  },

  header: async ({ page }, use) => use(new Header(page)),
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  accountDeletedPage: async ({ page }, use) => use(new AccountDeletedPage(page)),
});

export { expect };
