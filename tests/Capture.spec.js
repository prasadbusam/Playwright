import{test,expect} from '@playwright/test'
test('capture the 10 elements',async({page})=>{
    await page.goto("https://www.demoblaze.com/index.html")
    await page.waitForSelector('#tbodyid div h4 a');
    const prod=await page.$$('#tbodyid div h4 a')
    for(let products of prod){
        const pro=await products.textContent()
        console.log(pro)
    }
})

