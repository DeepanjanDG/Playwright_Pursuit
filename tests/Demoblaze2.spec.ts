import { test, expect } from '@playwright/test';
import * as XLSX from 'xlsx';

// Load Excel data
const workbook = XLSX.readFile('Data-Data driven testing.xlsx');
const sheet = workbook.Sheets[workbook.SheetNames[0]];
type TestData = {
  Name: string;
  Country: string;
  City: string;
  Creditcard: string;
  Month: string;
  Year: number;
};
const data: TestData[] = XLSX.utils.sheet_to_json(sheet);

// Static login credentials
const USERNAME = 'yourUsername';
const PASSWORD = 'yourPassword';

data.forEach((row, index) => {
  test(`Data-driven test #${index + 1} - ${row.Name}`, async ({ page }) => {
    // Navigate to Demo Blaze
    await page.goto('https://www.demoblaze.com');

    // Click Login
    await page.click('#login2');
    await page.waitForSelector('#loginusername');
    await page.fill('#loginusername', USERNAME);
    await page.fill('#loginpassword', PASSWORD);
    await page.click('button[onclick="logIn()"]');
    await page.waitForTimeout(3000); // Wait for login

    // Click on Samsung Galaxy S6
    await page.click('a:has-text("Samsung galaxy s6")');
    await page.waitForSelector('.name');

    // Add to cart
    await page.click('a:has-text("Add to cart")');
    await page.waitForTimeout(2000);
    page.once('dialog', dialog => dialog.accept());

    // Go to Cart
    await page.click('#cartur');
    await page.waitForSelector('.success');

    // Check if Samsung Galaxy S6 is in the cart
    const cartText = await page.textContent('.success td:has-text("Samsung galaxy s6")');
    expect(cartText).toContain('Samsung galaxy s6');

    // Click Place Order
    await page.click('button:has-text("Place Order")');

    // Section for Fill in purchase form
    await page.fill('#name', row.Name);
    await page.fill('#country', row.Country);
    await page.fill('#city', row.City);
    await page.fill('#card', row.Creditcard);
    await page.fill('#month', row.Month);
    await page.fill('#year', row.Year.toString());

    // Section Purchase
    await page.click('button:has-text("Purchase")');

    // Confirm purchase
    await expect(page.locator('.sweet-alert')).toBeVisible();
    await page.click('button:has-text("OK")');
  });
});
