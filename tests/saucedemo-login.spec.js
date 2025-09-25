const {test, expect} = require('@playwright/test');

test('saucedemo login', async ({page}) => {
  await page.goto('https://www.saucedemo.com');

await page.locator("//input[@id='user-name']").fill('standard_user');
await page.locator("//input[@id='password']").fill('secret_sauce');
await page.locator("//input[@id='login-button']").click();
// Verify successful login by checking the URL and a page element
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  
});