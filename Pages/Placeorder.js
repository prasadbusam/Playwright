exports.Placeorder = class Placeorder {
    constructor(page) {
        this.page = page;

        // Locators
        this.placeorderButton = "//button[text()='Place Order']";
        this.modal = "#orderModal";
        this.name = "//input[@id='name']";
        this.country = "//input[@id='country']";
        this.city = "//input[@id='city']";
        this.card = "//input[@id='card']";
        this.month = "//input[@id='month']";
        this.year = "//input[@id='year']";
        this.purchase = "//button[text()='Purchase']";
        this.confirmationBox = "//div[@class='sweet-alert  showSweetAlert visible']";
        this.confirmationText = "//p[@class='lead text-muted ']";
        this.ok = "//button[text()='OK']";
    }

    async placeorder(orderdetails) {
        // Click the place order button
        await this.page.locator(this.placeorderButton).click();

        // Wait for the modal to be visible (works for all browsers)
    await this.page.locator(this.modal).waitFor({ state: "visible", timeout: 15000 });

    // Now wait for the year field specifically
    await this.page.locator(this.year).waitFor({ state: "visible", timeout: 10000 });

        // Fill details
        await this.page.locator(this.name).fill(orderdetails.name);
        await this.page.locator(this.country).fill(orderdetails.country);
        await this.page.locator(this.city).fill(orderdetails.city);
        await this.page.locator(this.card).fill(orderdetails.card);
        await this.page.locator(this.month).fill(orderdetails.month);
        await this.page.locator(this.year).fill(orderdetails.year);

        // Click purchase
        await this.page.locator(this.purchase).click({ timeout: 15000 });

        // Wait for confirmation box
        await this.page.locator(this.confirmationBox).waitFor({ state: "visible" });

        const confirmationMessage = await this.page.locator(this.confirmationText).innerText();

        // Click OK
        await this.page.locator(this.ok).click();

        return confirmationMessage;
    }
}
