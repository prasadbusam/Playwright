import{test,expect} from '@playwright/test'
test('Handle mouse hover',async({page})=>{
    await page.goto("https://www.snapdeal.com/")
    const signin = await page.locator("//span[text()='Sign In']")
   const myorders = await page.locator("(//a[@href='https://www.snapdeal.com/myorders'])[2]")
   await signin.hover()
   await myorders.hover()
   await page.waitForTimeout(5000)
})