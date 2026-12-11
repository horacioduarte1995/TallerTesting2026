import { test, expect } from '@playwright/test';

// 1. Launch browser
test('Test Case 2: Login User with correct email and password', async ({ page }) => {
  
  // 2. Navigate to url 'http://automationexercise.com'
  await page.goto('https://automationexercise.com');

  // 3. Verify that home page is visible successfully
  await expect(page.locator('body')).toBeVisible();
  
  // 4. Click on 'Signup / Login' button
  // Registro un nuevo usuario para luego probar el inicio de sesión con esas credenciales
  await page.getByRole('link', { name: 'Signup / Login' }).click();

  // Verify 'New User Signup!' is visible
  await expect(page.locator('.signup-form h2')).toHaveText('New User Signup!');
  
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
  await page.fill('#city', 'Los Ángeles');
  await page.fill('#zipcode', '90001');
  await page.fill('#mobile_number', '1234567890');
  
  // Click 'Create Account button'
  await page.click('button[data-qa="create-account"]');
  
  // Verify that 'ACCOUNT CREATED!' is visible
  await expect(page.locator('h2:has-text("Account Created!")')).toBeVisible();
  
  // Click 'Continue' button
  await page.click('a[data-qa="continue-button"]');
  
  // Click 'Logout' button
  // Cierro sesión para luego probar el proceso de inicio de sesión
  await page.click('a[href="/logout"]');
  


  // 4. Click on 'Signup / Login' button
  // Vuelvo a hacer click en el botón de login para verificar el proceso de inicio de sesión 
  // con las credenciales recién creadas
  await page.getByRole('link', { name: 'Signup / Login' }).click();

  // 5. Verify 'Login to your account' is visible
  await expect(page.locator('.login-form h2')).toHaveText('Login to your account');
  
  // 6. Enter correct email address and password
  await page.fill('input[data-qa="login-email"]', email);
  await page.fill('input[data-qa="login-password"]', 'Password123!');

  // 7. Click 'login' button
  await page.click('button[data-qa="login-button"]');


  // 8. Verify that 'Logged in as username' is visible
  await expect(page.locator('.shop-menu .nav > li > a:has-text("Logged in as")')).toBeVisible();

  // 9. Click 'Delete Account' button
  await page.click('a[href="/delete_account"]');


  // 10. Verify that 'ACCOUNT DELETED!' is visible
  await expect(page.locator('h2:has-text("Account Deleted!")')).toBeVisible();
  await page.click('a[data-qa="continue-button"]');

});
