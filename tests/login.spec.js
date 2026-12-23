const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test("Valid login", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.login("standard_user", "secret_sauce");

    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
});



test("Invalid password", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();

    await loginPage.login("standard_user", "wrong_password");

    await expect(
        page.getByText("Epic sadface: Username and password do not match any user in this service")
    ).toBeVisible();
});
