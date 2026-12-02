import {test, expect} from '@playwright/test';

test ('brands Test', async({page})=>{
    await page.goto('https://www.automationexercise.com/products');
    await page.evaluate(() => window.scrollBy(0, 1000));
    //await expect(page.getByText('brands-name')).toBeVisible();
    await page.getByText('Babyhug').click();
    await expect(page.getByText('Brand - Babyhug Products')).toBeVisible();
    await page.locator('/html/body/section/div/div[2]/div[2]/div/div[3]/div/div[1]/div[1]/a').click();
    await page.waitForTimeout(5000);


})