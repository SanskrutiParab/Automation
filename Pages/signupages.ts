export class SignupPage{
    page:any;
    
    nameInput:string;
    emailInput:string;
    signupbtn:any;

    constructor(page:any){
        this.page=page;
   
        this.nameInput='[data-qa="signup-name"]';
        this.emailInput='[data-qa="signup-email"]';
        this.signupbtn='//*[@id="form"]/div/div/div[3]/div/form/button';
    }

    async gotopage(url:string){
        await this.page.goto(url);
    }

    async signupFunc(name:string, email:string){
        
        await this.page.locator(this.nameInput).fill(name);
        await this.page.locator(this.emailInput).fill(email);
        await this.page.locator(this.signupbtn).click();
    }
}