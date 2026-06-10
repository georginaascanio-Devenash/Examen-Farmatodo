import { test, expect } from '@playwright/test';

test('Prueba de Farmatodo E2E', async ({ page }) => {
  test.setTimeout(60000);
  // 1. Ingresar al enlace 
  await page.goto('https://www.saucedemo.com/');

  // 2. Realizar el Login
  await page.getByPlaceholder('Username').fill('performance_glitch_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  // 3 y 4. Localizar el producto y almacenar su nombre y precio 
  const nombreOriginal = await page.locator('.inventory_item_name', { hasText: 'Sauce Labs Fleece Jacket' }).innerText();
  const precioOriginal = await page.locator('.inventory_item_price').nth(3).innerText();

  console.log(`[MEMORIA] Producto guardado: ${nombreOriginal} | Precio guardado: ${precioOriginal}`);

  // 5. Añadir el producto al carrito de compras (Punto 5)
  await page.locator('[data-test="add-to-cart-sauce-labs-fleece-jacket"]').click();

  // Entrar al carrito haciendo clic en su icono
  await page.locator('.shopping_cart_link').click();

  // 6. Validar que el nombre y el precio en el carrito coincidan
  const nombreEnCarrito = await page.locator('.inventory_item_name').innerText();
  const precioEnCarrito = await page.locator('.inventory_item_price').innerText();

  // Comparamos que los valores almacenados sigan siendo iguales
  expect(nombreEnCarrito).toBe(nombreOriginal);
  expect(precioEnCarrito).toBe(precioOriginal);
  console.log('[OK] Validación exitosa: Los datos del nombre del articulo en el carrito coinciden con la tienda.');
  console.log('[OK] Validación exitosa: El precio del articulo en el carrito coinciden con la tienda.');

  // 7. Completar el proceso de compra hasta la confirmación
  await page.locator('[data-test="checkout"]').click();

  // Llenamos el formulario de envío
  await page.getByPlaceholder('First Name').fill('Georgina');
  await page.getByPlaceholder('Last Name').fill('Ascanio');
  await page.getByPlaceholder('Zip/Postal Code').fill('1010');
  
  // Avanzamos al resumen de compra y finalizamos la orden
  await page.locator('[data-test="continue"]').click();
  await page.locator('[data-test="finish"]').click();

  // Validamos que se muestre el mensaje final de éxito en la web
  const mensajeConfirmacion = await page.locator('.complete-header').innerText();
  expect(mensajeConfirmacion).toBe('Thank you for your order!');
  
  console.log('[ÉXITO] ¡Prueba E2E completada!');
});