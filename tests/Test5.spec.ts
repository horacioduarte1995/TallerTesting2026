import { test, expect } from '@playwright/test';

test('Test Case 5: Register User with existing email', { tag: '@regression' }, async ({ page }) => {
  const emailFijo = 'test_laboratorio_valido@gmail.com';
  const nombreFijo = 'Usuario Prueba';

  // --- PASO PREVIO: Asegurar que el usuario existe ---
  // 3. Verify that home page is visible successfully
  await page.goto('http://automationexercise.com');
  await page.getByRole('link', { name: ' Signup / Login' }).click();
  
  await page.getByPlaceholder('Name').fill(nombreFijo);
  await page.locator('form').filter({ hasText: 'Signup' }).getByPlaceholder('Email Address').fill(emailFijo);
  await page.getByRole('button', { name: 'Signup' }).click();

  // Si el usuario no existe, lo creamos
  const isNewUser = await page.getByText('Enter Account Information').isVisible();
  if (isNewUser) {
    await page.locator('#id_gender1').check();
    await page.fill('#password', 'Password123!');
    await page.fill('#first_name', 'Juan');
    await page.fill('#last_name', 'Perez');
    await page.fill('#address1', 'Calle Falsa 123');
    await page.selectOption('#country', 'United States');
    await page.fill('#state', 'California');
    await page.fill('#city', 'Los Angeles');
    await page.fill('#zipcode', '90001');
    await page.fill('#mobile_number', '1234567890');
    await page.getByRole('button', { name: 'Create Account' }).click();
    // Volvemos a la página de Login para el test real
    await page.getByRole('link', { name: ' Signup / Login' }).click();
  } else {
    // Si ya existía de un intento previo, simplemente refrescamos para limpiar el formulario
    await page.goto('http://automationexercise.com/login');
  }

  // --- TEST CASE 5: Intentar registrar con email existente ---
  

  // 4. Click on 'Signup / Login' button
  await page.getByRole('link', { name: ' Signup / Login' }).click();
  // 5. Verify 'New User Signup!' is visible
  await expect(page.getByRole('heading', { name: 'New User Signup!' })).toBeVisible();

  // 6. Enter name and already registered email address
  await page.getByPlaceholder('Name').fill(nombreFijo);
  await page.locator('form').filter({ hasText: 'Signup' }).getByPlaceholder('Email Address').fill(emailFijo);

  // 7. Click 'Signup' button
  await page.getByRole('button', { name: 'Signup' }).click();

  // 8. Verify error 'Email Address already exist!' is visible
  const errorMessage = page.getByText('Email Address already exist!');
  await expect(errorMessage).toBeVisible();
  
  console.log('Test 5 completado: El error de email duplicado es visible.');
});