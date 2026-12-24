import { test, expect } from '@playwright/test';

// 1. Launch browser (ya está implícito al iniciar el test)
test('Test Case 12: Add Products in Cart', { tag: '@regression' }, async ({ page }) => {
  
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

  // 5. Hover over first product and click 'Add to cart'
  const primerProducto = page.locator('.product-image-wrapper').first();
  await primerProducto.hover();
  await primerProducto.locator('a.add-to-cart').first().click();

  // 6. Click 'Continue Shopping' button
  await page.click('button:has-text("Continue Shopping")');
  

  // 7. Hover over second product and click 'Add to cart'
  const segundoProducto = page.locator('.product-image-wrapper').nth(1);
  await segundoProducto.hover();
  await segundoProducto.locator('a.add-to-cart').first().click();

  // 8. Click 'View Cart' button
  await page.click('a:has-text("View Cart")');

  // 9. Verify both products are added in Cart
  await expect(page.locator('.cart_info')).toContainText('Blue Top');
  await expect(page.locator('.cart_info')).toContainText('Men Tshirt');


  // 10. Verify their prices, quantity and total price
  await expect(page.locator('.cart_info #product-1 .cart_price')).toContainText('Rs. 500');
  await expect(page.locator('.cart_info #product-1 .cart_total')).toContainText('Rs. 500');
  await expect(page.locator('.cart_info #product-2 .cart_price')).toContainText('Rs. 400');
  await expect(page.locator('.cart_info #product-2 .cart_total')).toContainText('Rs. 400');


});