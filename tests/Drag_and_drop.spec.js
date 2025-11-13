import{test,expect} from '@playwright/test'
test("Handle drag and drop",async({page})=>{
    await page.goto("https://jqueryui.com/droppable/")
   const frame = page.frameLocator("iframe.demo-frame")
    const source = await frame.locator("#draggable")
    const destiny = await frame.locator("#droppable")
    await source.dragTo(destiny)
    await page.waitForTimeout(5000)
})