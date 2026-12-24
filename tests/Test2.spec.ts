import { test, expect } from '../fixtures/account.fixture';

test(
  'KAN-4 Test Case 2: Login User with correct email and password, then delete the account',
  { tag: '@regression' },
  async ({ page, account, header, loginPage, accountDeletedPage }) => {
    await test.step('AC1: open the login form from the home page', async () => {
      await page.goto('/');
      await header.signupLoginLink.click();
      await expect(loginPage.heading).toBeVisible();
      await expect(loginPage.email).toBeVisible();
      await expect(loginPage.password).toBeVisible();
    });

    await test.step('AC2: log in and see the username in the header', async () => {
      await loginPage.login(account.email, account.password);
      await expect(header.loggedInAs).toBeVisible();
      await expect(header.loggedInAs).toHaveText(`Logged in as ${account.username}`);
    });

    await test.step('AC3: delete the account and see the confirmation', async () => {
      await header.deleteAccountLink.click();
      await expect(accountDeletedPage.confirmation).toBeVisible();
      // The page shows this text in capitals through styling.
      await expect(accountDeletedPage.confirmation).toHaveText('ACCOUNT DELETED!', { ignoreCase: true });
    });
  },
);

test(
  'KAN-4: session is not restored after deleting the account',
  { tag: '@regression' },
  async ({ page, account, header, loginPage, accountDeletedPage }) => {
    await page.goto('/login');
    await loginPage.login(account.email, account.password);
    await expect(header.loggedInAs).toBeVisible();
    await header.deleteAccountLink.click();
    await expect(accountDeletedPage.confirmation).toBeVisible();

    await page.goto('/');
    await page.reload();

    await expect(header.signupLoginLink).toBeVisible();
    await expect(header.loggedInAs).toHaveCount(0);
  },
);

test.describe('username with a space and an apostrophe', () => {
  test.use({ username: "Mary O'Brien" });

  test(
    'KAN-4: header shows a username with a space and an apostrophe exactly as entered',
    { tag: '@regression' },
    async ({ page, account, header, loginPage }) => {
      await page.goto('/login');
      await loginPage.login(account.email, account.password);
      await expect(header.loggedInAs).toBeVisible();
      await expect(header.loggedInAs).toHaveText("Logged in as Mary O'Brien");
    },
  );
});
