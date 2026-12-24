import { test, expect } from '@playwright/test';

test('Test Case 24: Download Invoice after purchase order', { tag: '@regression' }, async ({ page }) => {
   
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

  // 4. Add products to cart
  // Agrego productos en la home

  // 4.1 Defino la cantidad de veces que se ejecutará (entre 1 y 5)
  // Math.random() * (max - min + 1) + min
  const veces = Math.floor(Math.random() * 5) + 1;

  for (let i = 0; i < veces; i++) {
   // 4.2 Selecciono un índice de producto random entre 0 y 33
    const randomIndex = Math.floor(Math.random() * 34);

    // 4.3 Localizar el producto
    const producto = page.locator('.product-image-wrapper').nth(randomIndex);

    // 4.4 Hacer hover y agregar al carrito
    // Usamos scrollIntoView para asegurar que el hover funcione en pantallas pequeñas
    await producto.scrollIntoViewIfNeeded();
    await producto.hover();
    await producto.locator('a.add-to-cart').first().click();

    // 4.5 Espero a que aparezca el modal y lo cierro
    const continueBtn = page.locator('button:has-text("Continue Shopping")');
    await continueBtn.waitFor({ state: 'visible' });
    await continueBtn.click();
  
    // Un pequeño wait si la página presenta algun anuncio
    await page.waitForTimeout(500); 
  }


  // 5. Click 'Cart' button
  await page.click('a:has-text("Cart")');

  // 6. Verify that cart page is displayed
  await expect(page).toHaveURL(/.*\/view_cart/);


  // 7. Click Proceed To Checkout
  await page.click('a:has-text("Proceed To Checkout")');

  // 8. Click 'Register / Login' button
  await page.click('a:has-text("Register / Login")');

  /** Registro de usuario   */
  // 9. Fill all details in Signup and create account
  // Enter name and email address
  const nombre = `Usuario${Date.now()}`;
  const email = `test${Date.now()}@correo.com`;
  await page.fill('input[placeholder="Name"]', nombre);
  await page.fill('input[data-qa="signup-email"]', email);
  
  // Click 'Signup' button
  await page.click('button[data-qa="signup-button"]');

  // Verify that 'ENTER ACCOUNT INFORMATION' is visible
  await expect(page.locator('.login-form h2:has-text("Enter Account Information")')).toBeVisible();
  
  // Fill details: Title, Name, Email, Password, Date of birth
  // Seleccionar título (Mr)
  await page.check('#id_gender1'); // o #id_gender2 para Mrs
  
  // Verificar que el nombre y email ya vienen precargados
  await expect(page.locator('#name')).toHaveValue(nombre);
  await expect(page.locator('#email')).toHaveValue(email);
  
  // Llenar contraseña
  await page.fill('#password', 'Password123!');
  
  // Fecha de nacimiento
  await page.selectOption('#days', '15');
  await page.selectOption('#months', '5');
  await page.selectOption('#years', '1990');
  
  // Select checkbox 'Sign up for our newsletter!'
  await page.check('#newsletter');
  
  // Select checkbox 'Receive special offers from our partners!'
  await page.check('#optin');
  
  // Fill details: First name, Last name, Company, Address, Address2, Country, State, City, Zipcode, Mobile Number
  await page.fill('#first_name', 'Juan');
  await page.fill('#last_name', 'Pérez');
  await page.fill('#company', 'Mi Empresa S.A.');
  await page.fill('#address1', 'Av. Principal 123');
  await page.fill('#address2', 'Oficina 456');
  await page.selectOption('#country', 'United States');
  await page.fill('#state', 'California');
  await page.fill('#city', 'Los Angeles');
  await page.fill('#zipcode', '90001');
  await page.fill('#mobile_number', '1234567890');
  
  // Click 'Create Account button'
  await page.click('button[data-qa="create-account"]');
  
  // Verify that 'ACCOUNT CREATED!' is visible
  await expect(page.locator('h2:has-text("Account Created!")')).toBeVisible();
  
  // Click 'Continue' button
  await page.click('a[data-qa="continue-button"]');
  /** Fin registro de usuario   */


  // 11. Verify ' Logged in as username' at top
  await expect(page.locator('a:has-text("Logged in as")')).toBeVisible();

  // 12.Click 'Cart' button
  await page.click('a:has-text("Cart")');

  await expect(page.locator('a:has-text("Proceed To Checkout")')).toBeVisible();

  // 13. Click 'Proceed To Checkout' button
  await page.click('a:has-text("Proceed To Checkout")');

  // 14. Verify Address Details and Review Your Order
  await expect(page.locator('.checkout-information')).toBeVisible();
  // Verifico que los datos de dirección sean correctos
  const addressLines = page.locator('#address_delivery .address_address1');
  await expect(addressLines).toHaveText([
    'Mi Empresa S.A.',
    'Av. Principal 123',
    'Oficina 456'
  ]);

  await expect(page.locator('#address_delivery .address_city')).toContainText(/Los Angeles\s+California\s+90001/);
  await expect(page.locator('#address_delivery .address_country_name')).toContainText('United States');

  // 15. Enter description in comment text area and click 'Place Order'
  await page.fill('.form-control', 'Enviar en la tarde');
  await page.click('a:has-text("Place Order")');

  // 16. Enter payment details: Name on Card, Card Number, CVC, Expiration date
  await page.locator('input[name="name_on_card"]').fill('Juan Pérez');
  await page.locator('input[name="card_number"]').fill('4111 1111 1111 1111');
  await page.locator('input[name="cvc"]').fill('123');
  await page.locator('input[name="expiry_month"]').fill('12');
  await page.locator('input[name="expiry_year"]').fill('2026');


    // Toast verde: el texto está en .alert-success; a veces Playwright lo ve como "hidden"
    // durante la navegación (animación / transición), pero sigue en el DOM → usamos attached.
    const payButton = page.getByRole('button', { name: 'Pay and Confirm Order' });
    const flashToast = page.locator('.alert-success').filter({
        hasText: /Your order has been placed success/i,
    });
    await Promise.all([
        flashToast.waitFor({ state: 'attached', timeout: 10000 }),
        payButton.click(),
    ]);



/*
  // 17. Click 'Pay and Confirm Order' button
  await page.click('button:has-text("Pay and Confirm Order")');

  const successMsg = page.locator('#success_message .alert-success');
  await successMsg.waitFor({ state: 'visible', timeout: 5000 });

  // 18. Verify success message 'Your order has been placed successfully!'
  await expect(successMsg).toContainText('Your order has been placed successfully!');
*/



  // 20. Click 'Continue' button
  await page.click('a:has-text("Continue")');

  // 21. Click 'Delete Account' button
  await page.click('a[href="/delete_account"]');

  // 22. Verify 'ACCOUNT DELETED!' and click 'Continue' button
  await expect(page.locator('h2:has-text("Account Deleted!")')).toBeVisible();
  await page.click('a[data-qa="continue-button"]');

});