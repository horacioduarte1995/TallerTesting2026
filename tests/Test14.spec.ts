import { test, expect } from '@playwright/test';

test('Flujo completo: Agregar productos, checkout, pago y eliminación de cuenta', { tag: '@regression' }, async ({ page }) => {

  // Evitar Ads de Google que pueden interferir con la navegación
  await page.route('**/*', (route) => {
    const url = route.request().url();
    if (url.includes('googleads') || url.includes('doubleclick') || url.includes('adservice') || url.includes('google-analytics')) {
      return route.abort();
    }
    return route.continue();
  });

  // 2. Navigate to url
  await page.goto('https://automationexercise.com');
  
  // 3. Verify that home page is visible successfully
  await expect(page).toHaveURL('https://automationexercise.com');
  await expect(page.locator('body')).toBeVisible();
  
  // 4. Add products to cart (agregar varios productos)
  // Primer producto
  await page.click('a[data-product-id="1"]'); 
  await page.click('button:has-text("Continue Shopping")'); // Cerrar modal
  
  // Segundo producto
  await page.click('a[data-product-id="2"]');
  await page.click('button:has-text("Continue Shopping")');
  
  // 5. Click 'Cart' button
  await page.click('a:has-text("Cart")');
  
  // 6. Verify that cart page is displayed
  await expect(page.locator('#cart_info_table')).toBeVisible();
  await expect(page.locator('li:has-text("Shopping Cart")')).toBeVisible();
  
  // 7. Click Proceed To Checkout
  await page.click('a:has-text("Proceed To Checkout")');
  
  // 8. Click 'Register / Login' button
  await page.click('a:has-text("Register / Login")');
  
  // 9. Fill all details in Signup and create account
  const nombre = `Cliente${Date.now()}`;
  const email = `cliente${Date.now()}@test.com`;
  
  // Llenar signup
  await page.fill('input[placeholder="Name"]', nombre);
  await page.fill('input[data-qa="signup-email"]', email);
  await page.click('button[data-qa="signup-button"]');
  
  // Llenar account information
  await expect(page.locator('.login-form h2:has-text("Enter Account Information")')).toBeVisible();
  await page.check('#id_gender1');
  await page.fill('#password', 'Password123!');
  await page.selectOption('#days', '15');
  await page.selectOption('#months', '6');
  await page.selectOption('#years', '1990');
  
  // Checkboxes opcionales
  await page.check('#newsletter');
  await page.check('#optin');
  
  // Llenar dirección
  await page.fill('#first_name', 'María');
  await page.fill('#last_name', 'González');
  await page.fill('#company', 'Tech Solutions');
  await page.fill('#address1', 'Calle Principal 456');
  await page.fill('#address2', 'Piso 3');
  await page.selectOption('#country', 'United States');
  await page.fill('#state', 'Florida');
  await page.fill('#city', 'Miami');
  await page.fill('#zipcode', '33101');
  await page.fill('#mobile_number', '3055551234');
  
  // 10. Verify 'ACCOUNT CREATED!' and click 'Continue' button
  await page.click('button[data-qa="create-account"]');
  await expect(page.locator('h2:has-text("Account Created!")')).toBeVisible();
  await page.click('a[data-qa="continue-button"]');
  
  // 11. Verify 'Logged in as username' at top
  await expect(page.locator(`a:has-text("Logged in as ${nombre}")`)).toBeVisible();
  
  // 12. Click 'Cart' button
  await page.click('a:has-text("Cart")');
  
  // 13. Click 'Proceed To Checkout' button
  await page.click('a:has-text("Proceed To Checkout")');
  
  // 14. Verify Address Details and Review Your Order
  await expect(page.locator('h2:has-text("Address Details")')).toBeVisible();
  await expect(page.locator('h2:has-text("Review Your Order")')).toBeVisible();
  
  // Verificar que la dirección se muestra correctamente
  await expect(page.locator('#address_delivery')).toContainText('María González');
  await expect(page.locator('#address_delivery')).toContainText('Calle Principal 456');
  
  // 15. Enter description in comment text area and click 'Place Order'
  await page.fill('textarea[name="message"]', 'Por favor, entregar en horario de oficina. Gracias.');
  await page.click('a:has-text("Place Order")');
  
  // 16. Enter payment details: Name on Card, Card Number, CVC, Expiration date
  await page.fill('input[name="name_on_card"]', 'Maria Gonzalez');
  await page.fill('input[name="card_number"]', '4111111111111111');
  await page.fill('input[name="cvc"]', '123');
  await page.fill('input[name="expiry_month"]', '12');
  await page.fill('input[name="expiry_year"]', '2028');
  
  // 17. Click 'Pay and Confirm Order' button
  await page.click('button#submit');

  // Evitar Ads de Google que pueden interferir con la navegación
  await page.route('**/*', (route) => {
    const url = route.request().url();
    if (url.includes('googleads') || url.includes('doubleclick') || url.includes('adservice') || url.includes('google-analytics')) {
      return route.abort();
    }
    return route.continue();
  });
  
  // 18. Verify success message 'Your order has been placed successfully!'
  await expect(page.locator('h2:has-text("Order Placed!")')).toBeVisible();
  await expect(page.locator('p:has-text("Congratulations! Your order has been confirmed!")')).toBeVisible();

  
  // 19. Click 'Delete Account' button
  await page.click('a[href="/delete_account"]');
  
  // 20. Verify 'ACCOUNT DELETED!' and click 'Continue' button
  await expect(page.locator('h2:has-text("Account Deleted!")')).toBeVisible();
  await page.click('a[data-qa="continue-button"]');
  
  //Verifica el deslogin
  await expect(page.locator('a:has-text("Signup / Login")')).toBeVisible();
});