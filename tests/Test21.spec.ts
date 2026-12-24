import { test, expect } from '@playwright/test';

test('Flujo de reseña de producto: Navegar a productos, ver producto y enviar reseña', { tag: '@regression' }, async ({ page }) => {
  
  // Evitar Ads de Google que pueden interferir con la navegación
  await page.route('**/*', (route) => {
    const url = route.request().url();
    if (url.includes('googleads') || url.includes('doubleclick') || url.includes('adservice') || url.includes('google-analytics')) {
      return route.abort();
    }
    return route.continue();
  });
  
  // 2. Navigate to url
  await page.goto('http://automationexercise.com');
  
  // 3. Click on 'Products' button
  // Busca el botón o enlace que dice "Products" en el menú de navegación
  await page.click('a[href="/products"]');
  
  // 4. Verify user is navigated to ALL PRODUCTS page successfully
  // Verifica que estamos en la página de productos
  await expect(page).toHaveURL(/.*\/products/);
  // Verifica que el título de la página sea visible
  await expect(page.locator('h2.title:has-text("All Products")')).toBeVisible();
  
  // 5. Click on 'View Product' button
  // Da clic en el botón "View Product" del primer producto de la lista
  await page.click('a:has-text("View Product")');
  
  // 6. Verify 'Write Your Review' is visible
  // Verifica que la sección para escribir reseñas esté visible
  await expect(page.locator('a:has-text("Write Your Review")')).toBeVisible();
  
  // 7. Enter name, email and review
  const nombreReview = `ClienteReview${Date.now()}`;
  const emailReview = `review${Date.now()}@test.com`;
  const textoReview = 'Este producto es excelente, muy buena calidad y el envío fue rápido. ¡Lo recomiendo!';
  
  // Llenar el campo de nombre
  await page.fill('input#name', nombreReview);
  // Llenar el campo de email
  await page.fill('input#email', emailReview);
  // Llenar el área de texto de la reseña
  await page.fill('textarea#review', textoReview);
  
  // 8. Click 'Submit' button
  await page.click('button#button-review');
  
  // 9. Verify success message 'Thank you for your review.'
  // Verifica que aparezca el mensaje de éxito
  await expect(page.locator('.alert-success:has-text("Thank you for your review.")')).toBeVisible();
  // Alternativa: buscar el mensaje en cualquier elemento visible
  await expect(page.locator('text="Thank you for your review."')).toBeVisible();
});