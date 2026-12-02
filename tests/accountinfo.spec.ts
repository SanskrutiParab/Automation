import {test, expect} from '@playwright/test';

test ('account info Test', async({page})=>{
     await page.goto('https://www.automationexercise.com/signup');
     await page.locator('//*[@id="id_gender2"]').check();
     await page.locator('#password').fill('abctyu');
     await page.locator('#days').selectOption('6');
     await page.locator('#months').selectOption('6');
     await page.locator('#years').selectOption('1999');
      
     await page.locator('#newsletter').check();
     await page.locator('#optin').check();
     await page.locator('#first_name').fill('parth');
     await page.locator('#last_name').fill('patel');
     await page.locator('#company').fill('abc');
        await page.locator('#address1').fill('abc road');
        await page.locator('#address2').fill('abc road');
        await page.locator('#country').selectOption('Canada');
        await page.locator('#state').fill('abc');
        await page.locator('#city').fill('abc');
        await page.locator('#zipcode').fill('12345');
        await page.locator('#mobile_number').fill('1234567890');
        await page.locator('//*[@id="form"]/div/div/div/div[1]/form/button').click();
        await expect(page.getByText('Account Created!')).toBeVisible();
        await page.locator('//*[@id="form"]/div/div/div/div/a').click();
        await expect(page.getByText('Logged in as parth patel')).toBeVisible();
        await page.locator('//*[@id="form"]/div/div/div/div[1]/ul/li[4]/a').click();
        await expect(page.getByText('Account Information')).toBeVisible();


})