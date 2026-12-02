
import { Page } from '@playwright/test';

export class LoginPage {

    page: Page;
    emailInput: string;
    passwordInput: string;
    loginbtn: string;

    constructor(page: Page) {
        this.page = page;

        this.emailInput = '[data-qa="login-email"]';
        this.passwordInput = '[data-qa="login-password"]';
        this.loginbtn = '[data-qa="login-button"]';
    }

    async gotoPage(url: string) {
        await this.page.goto(url);
    }

    async loginFunc(email: string, password: string) {

        await this.page.locator(this.emailInput).fill(email);

        await this.page.locator(this.passwordInput).fill(password);

        await this.page.locator(this.loginbtn).click();
    }
}
