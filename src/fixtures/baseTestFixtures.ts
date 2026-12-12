import{test as base,expect} from "@playwright/test";
import{LoginPage} from"../pages/loginPage";
import{InventoryPage} from "../pages/inventoryPage"
import {users} from "../data/testData"

type MyFixtures={
  
    loginPage:LoginPage;
    inventoryPage:InventoryPage;
   // api:ApiClient;
    loggedInPage:InventoryPage

}

export const test =base.extend<MyFixtures>({
 loginPage:async({page},use)=>
 {
    await use(new LoginPage(page));
 },

inventoryPage:async({page},use)=>
{
    await use(new InventoryPage(page));
},


loggedInPage:async({loginPage,inventoryPage},use)=>{
    await loginPage.open();
    await loginPage.login(users.standard.username, users.standard.password);
    await use(inventoryPage);

},


});
export {expect}