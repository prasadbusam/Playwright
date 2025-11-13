exports.Homepage=class Homepage{
    constructor(page){
        this.page=page
        this.productslist="//h4[@class='card-title']/a"
        this.addtocart="//a[text()='Add to cart']"
        this.cartbtn="//a[text()='Cart']"
    }
    async AddproductToCart(ProductName){
        const Productelements= await this.page.$$(this.productslist)
        for(const product of Productelements) {
            if(ProductName==await product.textContent()){
                await product.click()
                break;
            }
        }
        await this.page.on('dialog',async dialog=>{
            if(dialog.message().includes('added.')){
                await dialog.accept()
            }
        })
        await this.page.locator(this.addtocart).click()
    }
    async gotocart(){
        await this.page.locator(this.cartbtn).click()
    }
}