import { test, expect } from '@playwright/test';

let page;

test.beforeAll(async ({ browser }) => {
  // Open the browser page only once for all tests
  page = await browser.newPage();
});

test.afterAll(async () => {
  // Try clicking profile picture if it exists
  
  await page.locator("(//img[@class='oxd-userdropdown-img'])[1]").click();
  await page.close(); // Close page after all tests
});

test('Take screenshot', async () => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.waitForTimeout(5000);
  await page.screenshot({ path: 'tests/Screenshots/Homepage.png' });
});

test('Enter credentials', async () => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.locator("//input[@name='username']").fill('Admin');
  await page.locator("//input[@name='password']").fill('admin123');
  await page.locator("//button[@type='submit']").click();
  await page.waitForTimeout(5000);
  await page.screenshot({ path: 'tests/Screenshots/Dashboardpage.png' });
});
