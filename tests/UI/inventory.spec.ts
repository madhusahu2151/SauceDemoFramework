import { test, expect } from '../../src/fixtures/baseTestFixtures';
import { products } from '../../src/data/testData';

test.describe('Inventory page', () => {

  test('shows 6 products', async ({ loggedInPage }) => {
    await expect(loggedInPage.items).toHaveCount(6);
  });

  test('add one product to cart', async ({ loggedInPage }) => {
    await loggedInPage.addToCart(products.backpack);
    await expect(loggedInPage.cartBadge).toHaveText('1');
  });

  test('add two products to cart', async ({ loggedInPage }) => {
    await loggedInPage.addToCart(products.backpack);
    await loggedInPage.addToCart(products.bikeLight);
    await expect(loggedInPage.cartBadge).toHaveText('2');
  });

  test('remove product from cart', async ({ loggedInPage }) => {
    await loggedInPage.addToCart(products.backpack);
    await loggedInPage.removeFromCart(products.backpack);
    await expect(loggedInPage.cartBadge).toHaveCount(0);
  });

  test('sort products Z to A', async ({ loggedInPage }) => {
    await loggedInPage.sortBy('za');
    const names = await loggedInPage.getAllProductNames();
    const expected = [...names].sort().reverse();
    expect(names).toEqual(expected);
  });

  test('user can logout', async ({ loggedInPage, loginPage, page }) => {
    await loggedInPage.logout();
    await expect(page).toHaveURL('/');
    await expect(loginPage.loginButton).toBeVisible();
  });

});
