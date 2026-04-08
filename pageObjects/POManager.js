const{HomePage} = require('./HomePage')
const{LoginPage} = require('./LoginPage')
const{ResultPage} = require('./ResultPage');
class POManager{
    constructor(page){
        this.page = page;
        this.homePage = new HomePage(page);
        this.loginPage = new LoginPage(page);
        this.resultPage=new ResultPage(page);

    }

    getHomePage(){
        return this.homePage;
    }
    getLoginPage(){
        return this.loginPage;
    }
    getResultPage(){
        return this.resultPage;
    }
}

module.exports = {POManager};