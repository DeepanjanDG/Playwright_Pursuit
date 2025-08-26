import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.zara.com/in/');
  await page.getByRole('button', { name: 'Close' }).click();
  await page.getByRole('link', { name: 'Search' }).click();
  await page.getByRole('searchbox', { name: 'Search text input' }).click();
  await page.getByRole('searchbox', { name: 'Search text input' }).fill('shirt');
  await page.getByRole('searchbox', { name: 'Search text input' }).press('Enter');
  await page.getByRole('link', { name: 'Black suit ensemble featuring' }).click();
  await page.getByRole('button', { name: 'Add VEST TOP 50TH ANNIVERSARY' }).click();
  await page.getByRole('button', { name: 'M', exact: true }).click();
  await page.getByRole('button', { name: 'See shopping basket' }).click();
  await page.getByRole('link', { name: 'Go to home page' }).click();
  await page.getByRole('link', { name: 'Go to home page' }).click();
  await page.context().close();
});
