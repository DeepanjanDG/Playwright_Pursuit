import { test, expect } from '@playwright/test';

test('Demo Blaze purchase flow', async ({ page }) => {
  await page.goto('https://www.demoblaze.com');

  // Login
  await page.click('#login2');
  await page.waitForSelector('#logInModal', { state: 'visible' });

  // Enter credentials
  await page.fill('#loginusername', 'your_username');
  await page.fill('#loginpassword', 'your_password');
  await page.click('button:has-text("Log in")');
  await page.waitForTimeout(3000);

  // Click on Samsung Galaxy S6
  await page.click('a:has-text("Samsung galaxy s6")');
  await page.waitForSelector('.name', { state: 'visible' });

  // Add to cart
  await page.click('a:has-text("Add to cart")');
  await page.once('dialog', dialog => dialog.accept());

  // Navigate to Cart
  await page.click('#cartur');
  await page.waitForSelector('.success');

  // Check Samsung Galaxy S6 is in cart
  const cartItems = await page.locator('.success td:has-text("Samsung galaxy s6")').count();
  expect(cartItems).toBeGreaterThan(0);

  // Click Home
  await page.click('a:has-text("Home")');
  await page.waitForTimeout(2000);

  // Navigate to Nexus 6
  await page.click('a:has-text("Nexus 6")');
  await page.waitForSelector('.name', { state: 'visible' });

  // Add to cart
  await page.click('a:has-text("Add to cart")');
  await page.once('dialog', dialog => dialog.accept());

  // Go to Cart
  await page.click('#cartur');
  await page.waitForSelector('.success');

  // Check two products are in cart
  const totalItems = await page.locator('.success').count();
  expect(totalItems).toBe(2);

  // Click Place Order
  await page.click('button:has-text("Place Order")');
  await page.waitForSelector('#orderModal', { state: 'visible' });

  // Fill in order details
  await page.fill('#name', 'John Doe');
  await page.fill('#country', 'India');
  await page.fill('#city', 'Imphal');
  await page.fill('#card', '1234 5678 9012 3456');
  await page.fill('#month', '08');
  await page.fill('#year', '2025');

  // Click Purchase
  await page.click('button:has-text("Purchase")');
  await page.waitForSelector('.sweet-alert');

  // Optionally, you can validate the confirmation message
  const confirmation = await page.locator('.sweet-alert').textContent();
  console.log('Purchase Confirmation:', confirmation);
});
