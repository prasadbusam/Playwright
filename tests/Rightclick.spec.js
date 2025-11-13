import {test,expect} from '@playwright/test'
test("Handle right click action",async({page})=>{
    await page.goto("https://swisnl.github.io/jQuery-contextMenu/demo.html")
   const rightbtn = await page.locator("//span[text()='right click me']")
   await rightbtn.click({rightbtn:"right"})
   await page.waitForTimeout(5000)
})