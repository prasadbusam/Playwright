import{test,expect}from '@playwright/test'
test('handle multiple checkboxes',async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/")
const checkboxes =[
    "//*[@id='sunday' and @type='checkbox']",
    "//*[@id='tuesday' and @type='checkbox']",
    "//*[@id='saturday' and @type='checkbox']"
]
for(const locator of checkboxes){
    await page.locator(locator).check()
}
for(const locator of checkboxes){
    if(await page.locator(locator).isChecked()){
        await page.locator(locator).uncheck()
    }
    await page.waitForTimeout(5000)
}
})