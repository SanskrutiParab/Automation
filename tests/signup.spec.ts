import {test, expect} from '@playwright/test';
import { SignupPage } from '../Pages/signupages';

test('signup Test' , async ({page})=>{

    
    const signuppages = new SignupPage(page);
    await signuppages.gotopage('https://automationexercise.com/login');
    await signuppages.signupFunc('sayali', 'sayali@gmail.com');
    await page.waitForTimeout(5000);
})