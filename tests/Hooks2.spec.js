import{test,expect}from '@playwright/test'
let page
test.beforeAll(async({browser})=>{
    page = await browser.newPage()
    await page.goto("https://www.demoblaze.com/")
    await page.locator("#login2").click()
    await page.locator("#loginusername").fill("pavanol")
    await page.locator("#loginpassword").fill("test@123")
    await page.locator("//button[text()='Log in']").click()
})
test.afterAll(async()=>{
await page.locator("#logout2").click()
})

test('Home page test',async()=>{
const products = await page.$$('.hrefch');
console.log('Found products:', products.length);
expect(products).toHaveLength(9);    
})

test('Add product to the cart',async()=>{
    await page.locator("//a[text()='Samsung galaxy s6']").click()
    await page.locator("//a[text()='Add to cart']").click()
    page.on('dialog',async dialog=>{
        expect(dialog.message()).toContain('Product added.')
        await dialog.accept()
        await page.waitForTimeout(8000)
    })
})