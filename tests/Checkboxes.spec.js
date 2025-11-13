import{test,expect}from '@playwright/test'
test("Handle checkboxes",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator("//*[@id='sunday' and @type='checkbox' ]").check()
    await expect(await page.locator("//*[@id='sunday' and @type='checkbox' ]")).toBeChecked()
    await expect(await page.locator("//*[@id='sunday' and @type='checkbox' ]").isChecked()).toBeTruthy()
    await page.waitForTimeout(5000)

})