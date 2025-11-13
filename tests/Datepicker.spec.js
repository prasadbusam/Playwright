import {test,expect} from '@playwright/test'
test('Handle date picker',async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    const year="2026"
    const month="November"
    const date="16"
    await page.locator("#datepicker").click()
    while(true){
        const currentyear = await page.locator(".ui-datepicker-year").textContent()
        const currentmonth = await page.locator(".ui-datepicker-month").textContent()
        if(currentmonth==month && currentyear==year){
            break
        }
        await page.locator("[title='Next']").click()
    }
    const dates = await page.$$("//a[@class='ui-state-default']")
    for(const da of dates){
        if(await da.textContent()==date){
            await da.click()
        break
        }  
    }
    await page.waitForTimeout(5000)

})