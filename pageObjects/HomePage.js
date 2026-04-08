const{test,expect} = require('@playwright/test')

class HomePage{
    constructor(page){
        this.page = page;
        this.searchBar = page.locator("//input[@id='twotabsearchtextbox']");
        this.searchIcon = page.locator("#nav-search-submit-button");
        this.filter = page.locator("//span[text()='256 GB']");
    }

    async clickOnSearchBar(){
        await this.searchBar.click();
    }
    async sendIphone(mobile){
        await this.searchBar.fill(mobile);
    }
    async clickOnsearchIcon(){
        await this.searchIcon.click();

    }
    async clickOnfilter(){
        await this.filter.click();
    }


}

module.exports = {HomePage};