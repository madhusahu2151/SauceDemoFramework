import{Page,Locator} from"@playwright/test";

export class InventoryPage {
  readonly page: Page;
  
  readonly title: Locator;
  readonly items: Locator;
  readonly itemNames: Locator;
  readonly cartBadge: Locator;
  readonly sortDropdown: Locator;
  readonly menuButton: Locator;
  readonly logoutLink: Locator;
  //readonly addToCartButton:Locator;

  constructor(page: Page) {
    this.page = page;
    
    this.title = page.locator('.title');
    this.items = page.locator('.inventory_item');
    this.itemNames = page.locator('.inventory_item_name');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('#logout_sidebar_link');
   // this.addToCartButton=page.getByText("Add to cart");
   // this.removeBttn=page.getByText("Remove");

  }

//actions

async addToCart(productName: string) {
  const item = this.items.filter({ hasText: productName });
  await item.getByText('Add to cart').click();
}
async removeFromCart(productName: string) {
  const item = this.items.filter({ hasText: productName });
  await item.getByText('Remove').click();
}
async sortBy(option:string){

}

 async getAllProductNames() {
    return await this.itemNames.allTextContents();
  }


async logout() {
     await this.menuButton.click();
     await this.logoutLink.click();
  }



}