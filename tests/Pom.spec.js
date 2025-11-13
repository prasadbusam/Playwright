import{test,expect}from'@playwright/test'
import { Loginpage } from '../Pages/Loginpage'
import { Homepage } from '../Pages/Homepage'
import { Cartpage } from '../Pages/Cartpage'
import { Placeorder } from '../Pages/Placeorder'
test('Test',async({page})=>{
    const login = new Loginpage(page)
    await login.gotoLoginpage()
    await login.login('pavanol','test@123')
    await page.waitForTimeout(4000)
   const home = new Homepage(page)
   await home.AddproductToCart('Iphone 6 32gb')
   await page.waitForTimeout(4000)
   await home.gotocart()
   const cart=new Cartpage(page)
   await page.waitForTimeout(4000)
   await cart.CheckProductInCart('Iphone 6 32gb')
   await page.waitForTimeout(4000)
   const place = new Placeorder(page);
   const confirmationMessage = await place.placeorder({
    name: "Prasad",
    country: "India",
    city: "Hyderabad",
    card: "1234 5678 9012 3456",
    month: "12",
    year: "2025"
});

console.log("Order Confirmation:", confirmationMessage);
expect(confirmationMessage).toContain("Id:");
expect(confirmationMessage).toContain("Amount:");
await page.close();
})