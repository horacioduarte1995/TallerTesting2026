import { test, expect } from '@playwright/test';

// 1. Launch browser (ya está implícito al iniciar el test)
test('Test Case 9: Search Product', { tag: '@regression' }, async ({ page }) => {
  
  // Evitar Ads de Google que pueden interferir con la navegación
  await page.route('**/*', (route) => {
    const url = route.request().url();
    if (url.includes('googleads') || url.includes('doubleclick') || url.includes('adservice') || url.includes('google-analytics')) {
      return route.abort();
    }
    return route.continue();
  });

  // 2. Navigate to url 'http://automationexercise.com'
  await page.goto('https://automationexercise.com/');

  // 3. Verify that home page is visible successfully
  await expect(page.locator('body')).toBeVisible();

  // 4. Click on 'Products' button
  // Busca el botón o enlace que dice "Products" en el menú de navegación
  await page.click('a[href="/products"]');

  // 5. Verify user is navigated to ALL PRODUCTS page successfully
  await expect(page.locator('h2:has-text("All Products")')).toBeVisible();

  // 6. Enter product name in search input and click search button
  await page.getByRole('textbox', { name: 'Search Product' }).fill('top');
  await page.locator('#submit_search').click();

  // 7. Verify 'SEARCHED PRODUCTS' is visible
  await expect(page.locator('h2:has-text("Searched Products")')).toBeVisible();

  // 8. Verify all the products related to search are visible
  await expect(page.locator('body')).toContainText('Top');


});