const { expect } = require('@playwright/test');
class LoginPage{
    constructor(page) {
        this.page = page;
        this.baseURL =process.env.BASE_URL;

        //Locators
        this.usernameInput = page.getByPlaceholder('Username');
        this.passwordInput = page.getByPlaceholder('Password');
        this.loginButton = page.getByRole('button', { name: 'Login' }); 
}
async open(){
    console.log(`Base URL is: ${this.baseURL}`);
    await this.page.goto(this.baseURL, { waitUntil: 'domcontentloaded' });
console.log('Landing Page Successfully opened');
}
async login(username, password){
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();

 await expect(this.page).toHaveURL(/inventory.html/);
}

}
module.exports = {LoginPage};