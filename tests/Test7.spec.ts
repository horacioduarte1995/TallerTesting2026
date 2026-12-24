import { test, expect } from '@playwright/test';

test('Test Case 7: Verify Test Cases Page', { tag: '@regression' }, async ({ page }) => {

  // Evitar Ads de Google que pueden interferir con la navegación
  await page.route('**/*', (route) => {
    const url = route.request().url();
    if (url.includes('googleads') || url.includes('doubleclick') || url.includes('adservice') || url.includes('google-analytics')) {
      return route.abort();
    }
    return route.continue();
  });

  /*
  await page.evaluate(() => {
    if (window.location.hash === '#google_vignette') {
      history.replaceState(null, '', window.location.pathname);
    }
  });
*/

  // 1. Navigate to url
  await page.goto('https://automationexercise.com');

  // evitar Ads de Google que pueden interferir con la navegación
  await page.waitForLoadState('domcontentloaded');

  // 2. Verify that home page is visible successfully
  await expect(page).toHaveURL('https://automationexercise.com');
  await expect(page.locator('body')).toBeVisible();

  // 3. Click on "test cases" button
  await page.click('a[href="/test_cases"]');

  // 4. Verify user is navigated to test cases page successfully
  await expect(page).toHaveURL('https://automationexercise.com/test_cases');
});