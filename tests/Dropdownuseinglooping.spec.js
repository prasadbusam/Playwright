import{test,expect}from '@playwright/test'
test('dropdown useing looping',async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    const options = await page.$$("#country option")
    for(let option of options){
        let value = await option.textContent()
        if(value.includes('France')){
            await page.locator('#country').selectOption({label:value.trim()})
            break;
        }
    }
    await page.waitForTimeout(5000)
})