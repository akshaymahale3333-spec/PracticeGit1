import { test, expect } from  '@playwright/test';
import { LoginPage } from   '../Pages/LoginPage';
import { HomePage } from '../Pages/HomePage';
import { CartPage } from '../Pages/CartPage';


test('Valid Login', async ({ page }) =>{

    //Login
    const login = new LoginPage(page);
    await login.gotoLoginPage(); 
    await login.login('newjohn1', 'test@1234');
    await page.waitForTimeout(4000);

    //Home
    const home =new HomePage(page);
    await home.addProductToCart("Samsung galaxy s6");
    await page.waitForTimeout(4000);
    await home.gotocart();

    //cart
    const cart =new CartPage(page);
    await page.waitForTimeout(4000);
    const status =await cart.checkProductInCart("Samsung galaxy s6");
    expect(await status).toBe(true);

    console.log("Practice 1st push")
    console.log("Practice 2st push")



   
});
