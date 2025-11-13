import{test,expect} from '@playwright/test'
test('Handle autosuggestions',async({page})=>{
    await page.goto("https://dummy-tickets.com/")
    await page.locator("//*[text()='Flight']").click()
    await page.locator("//*[@value='onewaymain']").check()
    await page.locator("//form[@id='flight_oneway']//div/input[@name='source[]']").fill("India")
    await page.waitForSelector("//ul[@class='suggestions-list']//li/div/p")
    const onewayoptions =await page.$$("//ul[@class='suggestions-list']//li/div/p")
    for(let option of onewayoptions){
        const value = await option.textContent()
        //console.log(value)
        if(value.includes("Indianapolis International Airport,")){
            await option.click()
            break;
        }
    }

    await page.locator("//form[@id='flight_oneway']//div/input[@name='destination[]']").fill("Australia");
await page.waitForTimeout(1000); // Let suggestions load

const allOptions = await page.$$("//ul[@class='suggestions-list']/li/div/p");
const destinationOptions = allOptions.slice(-5); // last 5 items

for (let suggestion of destinationOptions) {
    const values = (await suggestion.textContent())?.trim();
    //console.log(values);
    if (values.includes("Western Australia,")) {
        await suggestion.click();
        break;
    }
}

    
})