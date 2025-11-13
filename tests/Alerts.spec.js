
import{test,expect} from '@playwright/test'
test.skip('Handle simple alert',async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    page.on('dialog',async dialog=>{
        expect(dialog.type()).toContain('alert')
        expect(dialog.message()).toContain('I am an alert box!')
        await dialog.accept()
    })
    await page.locator("//*[text()='Simple Alert']").click()
    await page.waitForTimeout(3000)
    
})

test.skip('Handle confirmation alert', async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  // Listen for confirmation dialog
  page.on('dialog', async dialog => {
    expect(dialog.type()).toBe('confirm'); // ✅ correct type
    expect(dialog.message()).toContain('Press a button!');
    await dialog.accept(); // ✅ Press OK
  });

  // Click button to trigger confirmation alert
  await page.click("//button[text()='Confirmation Alert']");

  // Verify the result
  await expect(page.locator("//*[text()='You pressed OK!']")).toHaveText('You pressed OK!');

  await page.waitForTimeout(3000);
});

test('Handle prompt alert', async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  // Listen for prompt dialog
  page.on('dialog', async dialog => {
    expect(dialog.type()).toBe('prompt'); // ✅ exact match
    expect(dialog.message()).toContain('Please enter your name:'); // ✅ actual site message
    expect(dialog.defaultValue()).toBe('Harry Potter'); // ✅ exact match for default value
    await dialog.accept('Jitendra prasad'); // ✅ enter name and accept
  });

  // Click button to trigger prompt alert
  await page.click("//button[@id='promptBtn']");

  // Verify the result
  await expect(page.locator("//*[@id='demo']"))
    .toHaveText('Hello Jitendra prasad! How are you today?');

  await page.waitForTimeout(3000);
});


