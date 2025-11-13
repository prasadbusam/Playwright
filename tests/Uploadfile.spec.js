import{test,expect} from '@playwright/test'
import path from 'path'
test('Upload file',async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/")
    await page.locator("//div[@id='content']//ul//li//a[text()='File Upload']").click()
    // Correct way — no "file:///" in path
  const filePath = path.resolve('C:/Resume/Prasad Busam.pdf');
  

  await page.locator("#file-upload").setInputFiles(filePath);

  await page.locator("#file-submit").click();

  await page.waitForTimeout(3000);
})