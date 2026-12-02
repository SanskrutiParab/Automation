import { test, expect } from '@playwright/test';
import { LoginPage } from '../Pages/loginpage';



test('signup Test', async ({ page }) => {

    const loginpages = new LoginPage(page);

        await loginpages.gotoPage('https://automationexercise.com/login');

       await loginpages.loginFunc('san@gmail.com', 'ghvbh');
       await page.waitForTimeout(5000);

   
});
