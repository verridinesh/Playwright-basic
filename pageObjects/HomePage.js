const{test,expect} = require('@playwright/test')
const { homePageLocator } = require('../uistore/homePageLocator');

class HomePage{
    constructor(page){
        this.page = page;
        this.searchBar = page.locator(homePageLocator.searchBar);
        this.searchIcon = page.locator(homePageLocator.searchIcon);
        this.filter = page.locator(homePageLocator.filter);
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