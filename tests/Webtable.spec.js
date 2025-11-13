//import{test,expect} from '@playwright/test'
// test('handle webtable',async({page})=>{
//     await page.goto("https://testautomationpractice.blogspot.com/")
//     await page.locator("//*[@id='productTable']").scrollIntoViewIfNeeded()
//     const frame = page.frameLocator('#frame-one1434677811');
//     const table = await page.locator("//*[@id='productTable']")
//     const columns = await table.locator("//*[@id='productTable']//thead//tr//th")
//     console.log("Number of columns:",await columns.count())
//     const rows = await table.locator("//*[@id='productTable']//tbody//tr")
//     console.log("Number of rows:",await rows.count())
// })

import { test, expect } from '@playwright/test';

test('handle webtable', async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    // Locate the table
    const table = page.locator('#productTable');

    // Columns
    const columns = table.locator('thead tr th');
    console.log("Number of columns:", await columns.count());

    // Rows
    const rows = table.locator('tbody tr');
    console.log("Number of rows:", await rows.count());
});
