import{test,expect} from '@playwright/test'
test("Handle double click",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator("//button[text()='Copy Text']").scrollIntoViewIfNeeded()
   const btncopy = await page.locator("//button[text()='Copy Text']")
   await btncopy.dblclick()
   const f2 = await page.locator("#field2")
   await expect(f2).toHaveValue("Hello World!")
   await page.waitForTimeout(6000)

})