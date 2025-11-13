exports.Cartpage=class Cartpage{
    constructor (page){
        this.page=page
        this.NoofProductlist="//tbody[@id='tbodyid']//tr//td[2]"
    }
    async CheckProductInCart(ProductName){
        const ProductsInCart= await this.page.$$(this.NoofProductlist)
        for(const product of ProductsInCart){
            console.log(await product.textContent())
            if(ProductName==await product.textContent()){
                break
            }
        }
    }
}