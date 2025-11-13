import{test,expect}from '@playwright/test'
test('handle multiple dropdowns',async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator('#colors').scrollIntoViewIfNeeded()
    // const content = await page.locator('#colors').selectOption(['Blue','Red','White'])
    // await page.waitForTimeout(5000)
    const com = await page.locator('#colors').textContent()
    await expect(com.includes('Blue')).toBeTruthy()
    await page.waitForTimeout(6000)
})