exports.HomePage = class HomePage{

    constructor(page){
        this.page = page;
        this.productList ="//div[@id ='tbodyid']//h4/a";
        this.addToCartbtn ="//a[text() = 'Add to cart']"
        this.cart ="#cartur"
    }


    async addProductToCart(productName){
        const productList = await this.page.$$(this.productList);
        for (const product of productList){
            if (productName === await product.textContent()){
                await product.click()
                break;
            }

        }

        await this.page.on('dialog', async dialog=>{
            if(dialog.message().includes('added')){
                await dialog.accept();
            }
        })
        await this.page.locator(this.addToCartbtn).click();
    }

    async gotocart(){
        await this.page.locator(this.cart).click();
    }


}

    