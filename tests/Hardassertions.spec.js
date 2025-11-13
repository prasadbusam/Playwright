import{test,expect} from '@playwright/test'
test('Hardassertions validation',async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await expect(page).toHaveURL('https://testautomationpractice.blogspot.com/')
    await expect(page).toHaveTitle('Automation Testing Practice')

    const Header = await page.locator('.titlewrapper h1')
    await expect(Header).toBeVisible()

    const textbox = await page.locator('#name')
    await expect(textbox).toBeEnabled()

    const phno = await page.locator('#phone')
    await phno.fill('9951156294')

    await expect(phno).toHaveValue('9951156294')
    const email = await page.locator('#email')
    await expect(email).toHaveAttribute('placeholder','Enter EMail')
    const startbtn = await page.locator("//*[text()='START']")
    await expect(startbtn).toHaveText('START')
    await page.waitForSelector('#male');
    const radiobtn = await page.locator('#male')
    await radiobtn.click()
    await expect(radiobtn).toBeChecked()
    await page.waitForSelector('#sunday');
    const checkbox = await page.locator('#sunday')
    await checkbox.click()
    await expect(checkbox).toBeChecked()
    const dropdown = await page.locator('#country option')
    await expect(dropdown).toHaveCount(10)


})