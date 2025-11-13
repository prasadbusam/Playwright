import{test,expect} from '@playwright/test'
test('handle drop downs',async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    //await page.locator('#country').selectOption('India') single dropdown only
    const options = await page.$$('#country option')
    let status=false
    for(let option of options){
        const top = await option.textContent()
        console.log(top)
    
    if(top.includes('China'))
    {
        status=true;
        break;
    }
}
    await expect(status).toBeTruthy()
    await page.waitForTimeout(5000)
})