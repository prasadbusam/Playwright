import{test,expect,chromium} from '@playwright/test'
test('Handle multiple windows',async()=>{
    const browser = await chromium.launch()
    const context = await browser.newContext()
    const page1 = await context.newPage()
    const page2 = await context.newPage()
    // const allpages = context.pages()
    // console.log("No of pages created:",allpages.length)
    await page1.goto("https://testautomationpractice.blogspot.com/")
    await expect(page1).toHaveTitle("Automation Testing Practice")
    await page1.waitForTimeout(3000)
    await page2.goto("https://www.demoblaze.com/")
    await expect(page2).toHaveTitle("STORE")
})

    test.only('Handle multiple pages',async()=>{
    const browser = await chromium.launch()
    const context = await browser.newContext()
    const page1 = await context.newPage()
    await page1.goto("https://playwright.dev/java/")
    await expect(page1).toHaveTitle("Fast and reliable end-to-end testing for modern web apps | Playwright Java")
    const pagepromise = context.waitForEvent('page')
    await page1.locator("//span[text()='Star']").click()
    const newPage = await pagepromise;
    await expect(newPage).toHaveTitle("GitHub - microsoft/playwright-java: Java version of the Playwright testing and automation library")
    await page1.waitForTimeout(5000)
    await newPage.waitForTimeout(5000)
    await browser.close()
    })