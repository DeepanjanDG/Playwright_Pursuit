import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.youtube.com/');
  await page.getByRole('combobox', { name: 'Search' }).click();
  await page.getByRole('combobox', { name: 'Search' }).fill('lofi Muisc');
  await page.getByRole('button', { name: 'Search', exact: true }).click();
  await page.getByTitle('Best of lofi hip hop 2021 ✨ [').click();
  await page.getByRole('button', { name: 'Skip', exact: true }).click();
  await page.locator('#movie_player').getByRole('button', { name: 'Settings' }).click();
  await page.waitForSelector('text=(480p)', { state: 'visible', timeout: 10000 });
  await page.getByText('(480p)').click();
  await page.waitForSelector('text=720p60', { state: 'visible', timeout: 10000 });
  await page.getByText('720p60').click();
  await page.locator('#movie_player').getByRole('button', { name: 'Full screen' }).click();
  await page.context().close();
});