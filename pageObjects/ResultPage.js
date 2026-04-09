const{test,expect} = require('@playwright/test')
const{IphonePageLocator} = require('../uistore/IphonePageLocator')

class ResultPage{
    constructor(page){
        this.page = page;
        this.products = page.locator(IphonePageLocator.products);
    }

    async getAllProducts(){
        await this.products.first().waitFor({state:"visible"});
        const titles = await this.products.allTextContents();
        const count = await this.products.count();
        console.log(count);
        titles.forEach(title => console.log("Product Name:",title));
        
        const [newPage] = await Promise.all([
            this.page.context().waitForEvent('page', { timeout: 5000 }),
            this.products.first().click(),
        ]);
        
        await newPage.waitForLoadState();
        const titt = await newPage.title();
        console.log(titt);
        await expect(newPage).toHaveTitle(/iphone/i,{timeout:5000});

       
    }
}
module.exports = {ResultPage};