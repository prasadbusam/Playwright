// import{test,expect} from '@playwright/test'
// test('handle iframes',async({page})=>{
//     await page.goto("https://ui.vision/demo/webtest/frames/")
//     //const allframes = await page.frames()
//     //console.log(allframes.length)
//     const inputbox =await page.frameLocator("[src='frame_1.html']").locator("[name='mytext1']")
//     inputbox.fill("Prasad")

// })
import { test, expect } from '@playwright/test';

test.skip('handle iframes', async ({ page }) => {
  await page.goto("https://ui.vision/demo/webtest/frames/");

  // Get all frames (optional, just to inspect)
  const allframes = page.frames();
  console.log("Total frames:", allframes.length);

  // Fill text inside iframe 1
  await page.frameLocator("[src='frame_1.html']").locator("[name='mytext1']").fill("Prasad");
});

test('handle nested iframes', async ({ page }) => {
  await page.goto("https://ui.vision/demo/webtest/frames/");

  // Get frame_3
  const frame = page.frame({ url: "https://ui.vision/demo/webtest/frames/frame_3.html" });

  // Get its child frames (iframe inside frame_3)
  const childFrames = frame.childFrames();

  // Interact with checkbox inside the first child iframe
  await childFrames[0].locator("(//*[@class='AB7Lab Id5V1'])[1]").check();
});
