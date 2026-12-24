import { test, expect } from '@playwright/test';

test('Test Case 10: Verify Subscription in home page', { tag: '@regression' }, async ({ page }) => {

  // 1-2. Ir al sitio
  await page.goto('http://automationexercise.com');

  // 3. Verificar home visible
  await expect(page).toHaveTitle(/Automation Exercise/);

  // 4. Scroll hasta el footer
  await page.locator('footer').scrollIntoViewIfNeeded();

  // 5. Verificar texto SUBSCRIPTION
  await expect(page.locator('footer')).toContainText('Subscription');

  // Generar email único
  const email = `test${Date.now()}@mail.com`;

  // 6. Ingresar email + click botón
  await page.locator('#susbscribe_email').fill(email);
  await page.locator('#subscribe').click();

  // 7. Verificar mensaje de éxito
  await expect(page.locator('#success-subscribe')).toBeVisible();
  await expect(page.locator('#success-subscribe'))
    .toHaveText('You have been successfully subscribed!');
});