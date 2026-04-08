const{test,expect} = require('@playwright/test')

class LoginPage{

    constructor(page){
        this.page = page;
    }

    async goTo(){
        await this.page.goto("https://amazon.in/");
    }
}
module.exports = {LoginPage};