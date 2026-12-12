import {Page,Locator} from "@playwright/test";

export class LoginPage{

//Locators
readonly page:Page;
readonly usernameInput:Locator;
readonly passwordInput:Locator;
readonly loginButton:Locator;
readonly errorMessage:Locator;

//constrcutor
constructor(page:Page){
  this.page=page;
    this.usernameInput = page.locator('#user-name');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#login-button');
    this.errorMessage = page.locator('[data-test="error"]');
  }

//Actions

async open(){
    await this.page.goto("/");

}
async login(username:string,password:string){
    this.usernameInput.fill(username);
    this.passwordInput.fill(password);
    this.loginButton.click();

}
async errorText(){
    return await this.errorMessage.textContent();
}


}