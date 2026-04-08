const{test,expect}= require('@playwright/test');
const{POManager} = require('../pageObjects/POManager');
test("Amazon Iphone", async({page})=>{
  const poManager = new POManager(page);
  const loginPage = poManager.getLoginPage();
  await loginPage.goTo();

  const homePage = poManager.getHomePage();
  await homePage.clickOnSearchBar();
  await homePage.sendIphone("Iphone");
  await homePage.clickOnsearchIcon();
  await homePage.clickOnfilter();
  const resultPage = poManager.getResultPage(page);
  await resultPage.getAllProducts();

})

// test("count Iphone",async({page})=>{
//   const poManager = new POManager(page);
// })





