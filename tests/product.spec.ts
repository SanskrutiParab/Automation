import {test, expect} from '@playwright/test';

test('product Test', async ({page})=>{
    await page.goto('https://www.automationexercise.com/products');
    await page.locator('#search_product').fill('saree');
    await page.locator('#submit_search').click();
    await page.locator('//*[@id="accordian"]/div[1]/div[1]/h4/a/span').click();
    await page.locator('//*[@id="Women"]/div/ul/li[1]/a').click();
    await page.locator('a[href="/product_details/3"]').click();
    await page.locator('#quantity').click();
    await page.locator('[type="button"]').click();
    await expect(page.getByText('Your product has been added to cart')).toBeVisible();
//await page.getByRole('link', { name: 'View Cart' }).click();
await page.locator('//*[@id="cartModal"]/div/div/div[3]/button').click();
await page.waitForTimeout(5000);
})