import{test,expect}from '@playwright/test'
test('Home page test',async({page})=>{
    await page.goto("https://www.demoblaze.com/")
    await page.locator("#login2").click()
    await page.locator("#loginusername").fill("pavanol")
    await page.locator("#loginpassword").fill("test@123")
    await page.locator("//button[text()='Log in']").click()
    const products = await page.$$(".hrefch")
    expect(products).toHaveLength(9)
    await page.locator("#logout2").click()
    await page.waitForTimeout(6000)
})

test('Add product to the cart',async({page})=>{
    await page.goto("https://www.demoblaze.com/")
    await page.locator("#login2").click()
    await page.locator("#loginusername").fill("pavanol")
    await page.locator("#loginpassword").fill("test@123")
    await page.locator("//button[text()='Log in']").click()
    await page.locator("//a[text()='Samsung galaxy s6']").click()
    await page.locator("//a[text()='Add to cart']").click()
    page.on('dialog',async dialog=>{
        expect(dialog.message()).toContain('Product added.')
        await dialog.accept()
    })
    await page.locator("#logout2").click()
    await page.waitForTimeout(6000)
})