import { test, expect } from '../../src/fixtures/baseTestFixtures';
import { users, errors } from '../../src/data/testData';

test.describe('Login page', () => {

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('valid user can login', async ({ loginPage, inventoryPage, page }) => {
    await loginPage.login(users.standard.username, users.standard.password);
    await expect(page).toHaveURL(/inventory/);
    await expect(inventoryPage.title).toHaveText('Products');
  });

  test('locked user cannot login', async ({ loginPage }) => {
    await loginPage.login(users.locked.username, users.locked.password);
    await expect(loginPage.errorMessage).toHaveText(errors.locked);
  });
  //

  test('wrong password shows error', async ({ loginPage }) => {
    await loginPage.login(users.standard.username, 'wrong_password');
    await expect(loginPage.errorMessage).toHaveText(errors.wrongPassword);
  });

  test('empty username shows error', async ({ loginPage }) => {
    await loginPage.login('', users.standard.password);
    await expect(loginPage.errorMessage).toHaveText(errors.noUsername);
  });

  test('empty password shows error', async ({ loginPage }) => {
    await loginPage.login(users.standard.username, '');
    await expect(loginPage.errorMessage).toHaveText(errors.noPassword);
  });

});

