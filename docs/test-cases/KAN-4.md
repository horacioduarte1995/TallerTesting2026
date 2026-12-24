# KAN-4: Login with valid credentials and account deletion

Spec file for all cases: `tests/Test2.spec.ts`. All cases are tagged `@regression`.

Run them with `npx playwright test --grep KAN-4`.

**Acceptance criteria**
- **AC1:** from the home page, "Signup / Login" shows the "Login to your account" form.
- **AC2:** logging in with the correct email and password shows "Logged in as \<username\>" in the header.
- **AC3:** while logged in, "Delete Account" shows the "ACCOUNT DELETED!" confirmation.

**Precondition for every case:** a registered account. The fixture in `fixtures/account.fixture.ts` creates a unique one through the site's API, with a password generated at runtime, and deletes it after the test even if the test fails.

**Out of scope:** invalid credentials, registration and password recovery.

## Case 1 (positive): log in and delete the account

- **Covers:** AC1, AC2, AC3
- **Test name:** `KAN-4 Test Case 2: Login User with correct email and password, then delete the account`

| Step | Expected result |
|---|---|
| 1. Open the home page and click "Signup / Login" | The "Login to your account" heading and the email and password fields are visible |
| 2. Enter the correct email and password and click "Login" | The header shows "Logged in as" followed by the exact username |
| 3. Click "Delete Account" | The "ACCOUNT DELETED!" confirmation is visible |

## Case 2 (negative): the session is not restored after deletion

- **Covers:** AC3 (state after deletion)
- **Test name:** `KAN-4: session is not restored after deleting the account`

| Step | Expected result |
|---|---|
| 1. Log in from the login page | The header shows "Logged in as" |
| 2. Click "Delete Account" | The deletion confirmation is visible |
| 3. Open the home page and reload it | "Signup / Login" is visible and "Logged in as" is not shown |

## Case 3 (edge): username with a space and an apostrophe

- **Covers:** AC2
- **Test data:** username `Mary O'Brien`, set when the account is created through the API
- **Test name:** `KAN-4: header shows a username with a space and an apostrophe exactly as entered`

| Step | Expected result |
|---|---|
| 1. Log in from the login page | The header shows exactly "Logged in as Mary O'Brien" |
