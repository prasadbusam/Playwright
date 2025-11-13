import{test,expect} from '@playwright/test'
test('Hidden drop down',async({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page.locator("//*[@placeholder='Username']").fill("Admin")
    await page.locator("//*[@placeholder='Password']").fill("admin123")
    await page.locator("//*[@type='submit']").click()
    await page.locator("//*[text()='PIM']").click()
    await page.locator("(//div[@class='oxd-input-group oxd-input-field-bottom-space']//div//div[@class='oxd-select-text--after'])[3]").click()
    await page.waitForTimeout(3000)
    const option =await page.$$("//*[@role='listbox']//span")
    for(let options of option){
        const values =await options.textContent()
        //console.log(values)
        if(values.includes("QA Automation Engineer")){
            await options.click()
            break;
        }

    }


})