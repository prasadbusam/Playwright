import{test,expect} from '@playwright/test'
test('Locate multiple elements',async({page})=>{
    await page.goto("https://www.demoblaze.com/index.html")
    const links=await page.$$('a')
    for(const pagelinks of links){
        const link=await pagelinks.textContent()
        console.log(link)
    }
})