import { test, expect } from '@playwright/test';

test('Test Case 1: Register User', { tag: '@regression' }, async ({ page }) => {
  // 1. Launch browser (ya está implícito al iniciar el test)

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
  // También podría verificar algún elemento visible de la página principal
  await expect(page.locator('body')).toBeVisible();
  
  // 4. Click on 'Signup / Login' button
  await page.click('a[href="/login"]');
  
  // 5. Verify 'New User Signup!' is visible
  await expect(page.locator('.signup-form h2')).toHaveText('New User Signup!');
  
  // 6. Enter name and email address
  const nombre = `Usuario${Date.now()}`;
  const email = `test${Date.now()}@correo.com`;
  await page.fill('input[placeholder="Name"]', nombre);
  await page.fill('input[data-qa="signup-email"]', email);
  
  // 7. Click 'Signup' button
  await page.click('button[data-qa="signup-button"]');
  
  // 8. Verify that 'ENTER ACCOUNT INFORMATION' is visible
  await expect(page.locator('.login-form h2:has-text("Enter Account Information")')).toBeVisible();
  
  // 9. Fill details: Title, Name, Email, Password, Date of birth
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
  
  // 10. Select checkbox 'Sign up for our newsletter!'
  await page.check('#newsletter');
  
  // 11. Select checkbox 'Receive special offers from our partners!'
  await page.check('#optin');
  
  // 12. Fill details: First name, Last name, Company, Address, Address2, Country, State, City, Zipcode, Mobile Number
  await page.fill('#first_name', 'Juan');
  await page.fill('#last_name', 'Pérez');
  await page.fill('#company', 'Mi Empresa S.A.');
  await page.fill('#address1', 'Av. Principal 123');
  await page.fill('#address2', 'Oficina 456');
  await page.selectOption('#country', 'United States');
  await page.fill('#state', 'California');
  await page.fill('#city', 'Los Ángeles');
  await page.fill('#zipcode', '90001');
  await page.fill('#mobile_number', '1234567890');
  
  // 13. Click 'Create Account button'
  await page.click('button[data-qa="create-account"]');
  
  // 14. Verify that 'ACCOUNT CREATED!' is visible
  await expect(page.locator('h2:has-text("Account Created!")')).toBeVisible();
  
  // 15. Click 'Continue' button
  await page.click('a[data-qa="continue-button"]');
  
  // 16. Verify that 'Logged in as username' is visible
  await expect(page.locator('a:has-text("Logged in as")')).toBeVisible();
  
  // 17. Click 'Delete Account' button
  await page.click('a[href="/delete_account"]');
  
  // 18. Verify that 'ACCOUNT DELETED!' is visible and click 'Continue' button
  await expect(page.locator('h2:has-text("Account Deleted!")')).toBeVisible();
  await page.click('a[data-qa="continue-button"]');
});