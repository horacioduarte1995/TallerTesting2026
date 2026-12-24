import { test, expect } from '@playwright/test';

test('Test Case 6: Contact Us Form', { tag: '@regression' }, async ({ page }) => {
  
  // Evitar Ads de Google que pueden interferir con la navegación
  await page.route('**/*', (route) => {
    const url = route.request().url();
    if (url.includes('googleads') || url.includes('doubleclick') || url.includes('adservice') || url.includes('google-analytics')) {
      return route.abort();
    }
    return route.continue();
  });

  // 2. Navigate to url 'http://automationexercise.com'
  await page.goto('https://automationexercise.com');

  // 3. Verify that home page is visible successfully
  await expect(page.locator('body')).toBeVisible();
  
  // 4. Click on 'Contact Us' button
  await page.getByRole('link', { name: 'Contact Us' }).click();

  // 5. Verify 'GET IN TOUCH' is visible
  await expect(page.locator('.contact-form h2')).toHaveText('Get In Touch');

  // 6. Enter name, email, subject and message
  await page.fill('input[data-qa="name"]', 'Juan Pérez');
  await page.fill('input[data-qa="email"]', 'juan.perez@correo.com');
  await page.fill('input[data-qa="subject"]', 'Consulta sobre productos');
  await page.fill('textarea[data-qa="message"]', 'Hola, tengo una pregunta sobre uno de sus productos.');

  // 7. Upload file
  //const filePath = 'tests/archivo_prueba.txt';
  //const filePath = path.resolve('tests/archivo_prueba.txt');
  //const path = require('path');
  /*
  const fs = require('fs');;
  const filePath = path.join(__dirname, 'archivo_prueba.txt');
  if (!fs.existsSync(filePath)) {
    throw new Error(`¡El archivo no existe en la ruta!: ${filePath}`);
  }
  await page.setInputFiles('input[name="upload_file"]', filePath);
  */
  //await page.setInputFiles('input[data-qa="upload-file"]', filePath);
  await page.setInputFiles('input[name="upload_file"]', 'tests/archivo_prueba.txt');
  //await page.setInputFiles('input[data-qa="upload-file"]', path.join(__dirname, 'archivo_prueba.txt'));
  //await page.locator('input[data-qa="upload-file"]').setInputFiles(path.join(__dirname, 'archivo_prueba.txt'));
  // Usando el locator directamente (más recomendado)
  //await page.locator('input[name="upload_file"]').setInputFiles(path.join(__dirname, 'archivo_prueba.txt'));

  // 9. Click OK button
  // El click de la alerta la tengo que definir antes del envio
  page.on('dialog', async dialog => {
    await dialog.accept();
  });

  // Esperar a que la página termine de registrar el manejador del formulario antes de enviarlo
  await page.waitForLoadState('domcontentloaded');

  // 8. Click 'Submit' button
  await page.click('input[data-qa="submit-button"]');

  // Evitar Ads de Google que pueden interferir con la navegación
  await page.route('**/*', (route) => {
    const url = route.request().url();
    if (url.includes('googleads') || url.includes('doubleclick') || url.includes('adservice') || url.includes('google-analytics')) {
      return route.abort();
    }
    return route.continue();
  });

  // 10. Verify success message 'Success! Your details have been submitted successfully.' is visible
  await expect(page.locator('.status.alert.alert-success')).toHaveText('Success! Your details have been submitted successfully.');

  // 11. Click 'Home' button and verify that landed to home page successfully
  //await page.getByRole('link', { name: 'Home' }).click();
  await page.click('a.btn-success');
  await expect(page).toHaveURL(/automationexercise.com/);

});
