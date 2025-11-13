import { test, expect } from '@playwright/test';

test('Softassertions', async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  await expect(page).toHaveURL('https://testautomationpractice.blogspot.com/');
  await expect.soft(page).toHaveTitle('Automation Testing Practice'); // ✅ Fixed title

  const Header = page.locator('.titlewrapper h1');
  await expect(Header).toBeVisible();

  const textbox = page.locator('#name');
  await expect(textbox).toBeEnabled();

  const phno = page.locator('#phone1');
  await phno.fill('9951156294');
  await expect.soft(phno).toHaveValue('9951156294');

  const email = page.locator('#email');
  await expect(email).toHaveAttribute('placeholder', 'Enter EMail');

  const startbtn = page.locator("text=START");
  await expect(startbtn).toHaveText('START');

  const radiobtn = page.locator('#male');
  await radiobtn.click();
  await expect(radiobtn).toBeChecked();

  const checkbox = page.locator('#sunday');
  await checkbox.click();
  await expect(checkbox).toBeChecked();

  const dropdownOptions = page.locator('#country option');
  await expect(dropdownOptions).toHaveCount(10); // ✅ Checks <option> count, not #country
});
