const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ProductsPage } = require('../pages/ProductsPage');
const { CheckoutPage } = require("../pages/CheckoutPage");
const { checkoutData } = require("../test-data/checkoutData");

test("Add backpack to cart", async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login("standard_user", "secret_sauce");

    const productsPage = new ProductsPage(page);
    await productsPage.addBackpackToCart();
    await productsPage.addBikeLightToCart();
    await productsPage.addBoltTshirtToCart();

    const checkoutPage = new CheckoutPage(page);

    await expect(productsPage.cartBadge).toHaveText("3");
    await productsPage.openCart();
    await expect(page.getByText("Sauce Labs Backpack")).toBeVisible();
    await expect(page.getByText("Sauce Labs Bike Light")).toBeVisible();
    await expect(page.getByText("Sauce Labs Bolt T-Shirt", { exact: true })).toBeVisible();
    await page.getByRole("button", { name: "Checkout" }).click();
    await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html");
    await checkoutPage.enterCustomerDetails(
    checkoutData.firstName,
    checkoutData.lastName,
    checkoutData.postalCode
);
    await checkoutPage.clickContinue();
    await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-two.html");
    await expect(page.getByText("Sauce Labs Backpack")).toBeVisible();
    await expect(page.getByText("Sauce Labs Bike Light")).toBeVisible();
    await expect(page.getByText("Sauce Labs Bolt T-Shirt", { exact: true })).toBeVisible();
    await checkoutPage.clickFinish();

    await expect(page).toHaveURL("https://www.saucedemo.com/checkout-complete.html");
    await expect(page.getByText("Thank you for your order!")).toBeVisible();
    
    await page.waitForTimeout(3000);

});




test("Checkout without customer information", async ({ page }) => {

    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.open();
    await loginPage.login("standard_user", "secret_sauce");
    await productsPage.addBackpackToCart();
    await productsPage.openCart();
    await page.getByRole("button", { name: "Checkout" }).click();
    await checkoutPage.clickContinue();
    await expect(page.getByText("Error: First Name is required")).toBeVisible();


    await page.waitForTimeout(3000);
});

test("Checkout with missing last name", async ({ page }) => {

    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Login
    await loginPage.open();
    await loginPage.login("standard_user", "secret_sauce");

    // Add product to cart
    await productsPage.addBackpackToCart();

    // Open cart
    await productsPage.openCart();

    // Click Checkout
    await page.getByRole("button", { name: "Checkout" }).click();

    // Enter First Name only
    await checkoutPage.firstNameInput.fill("Zeena");

    // Click Continue
    await checkoutPage.clickContinue();

    // Verify error message
    await expect(page.getByText("Error: Last Name is required")).toBeVisible();

});


test("Checkout with missing zip code", async ({ page }) => {

    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Login
    await loginPage.open();
    await loginPage.login("standard_user", "secret_sauce");

    // Add product to cart
    await productsPage.addBackpackToCart();

    // Open cart
    await productsPage.openCart();

    // Click Checkout
    await page.getByRole("button", { name: "Checkout" }).click();

    // Enter First Name and Last Name only
    await checkoutPage.enterCustomerDetails("Zeena", "Gonsalvis", "");

    // Click Continue
    await checkoutPage.clickContinue();

    // Verify error message
    await expect(page.getByText("Error: Postal Code is required")).toBeVisible();

});


test("Checkout with invalid zip code", async ({ page }) => {

    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Login
    await loginPage.open();
    await loginPage.login("standard_user", "secret_sauce");

    // Add product to cart
    await productsPage.addBackpackToCart();

    // Open cart
    await productsPage.openCart();

    // Click Checkout
    await page.getByRole("button", { name: "Checkout" }).click();

    // Enter customer details with invalid zip code
    await checkoutPage.enterCustomerDetails("Zeena", "Gonsalvis", "abc123");

    // Click Continue
    await checkoutPage.clickContinue();

    // Verify checkout proceeds to overview
    await expect(page).toHaveURL(/checkout-step-two/);

});

test("Cancel checkout and return to cart", async ({ page }) => {

    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    // Login
    await loginPage.open();
    await loginPage.login("standard_user", "secret_sauce");

    // Add product to cart
    await productsPage.addBackpackToCart();

    // Open cart
    await productsPage.openCart();

    // Click Checkout
    await page.getByRole("button", { name: "Checkout" }).click();

    // Click Cancel
    await page.getByRole("button", { name: "Cancel" }).click();

    // Verify user returns to cart
    await expect(page).toHaveURL(/cart/);

    // Verify product is still in cart
    await expect(page.getByText("Sauce Labs Backpack", { exact: true })).toBeVisible();

});


test("Cancel checkout and return to products", async ({ page }) => {

    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    // Login
    await loginPage.open();
    await loginPage.login("standard_user", "secret_sauce");

    // Add product to cart
    await productsPage.addBackpackToCart();

    // Open cart
    await productsPage.openCart();

    // Click Checkout
    await page.getByRole("button", { name: "Checkout" }).click();

        // Click Cancel
    await page.getByRole("button", { name: "Cancel" }).click();

    // Verify user returns to cart
    await expect(page).toHaveURL(/cart/);

    // Click Continue Shopping
    await page.getByRole("button", { name: "Continue Shopping" }).click();

    // Verify user returns to products page
    await expect(page).toHaveURL(/inventory/);

    // Verify Products heading is visible
    await expect(page.getByText("Products", { exact: true })).toBeVisible();

});


test("Remove product from cart", async ({ page }) => {

    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    // Login
    await loginPage.open();
    await loginPage.login("standard_user", "secret_sauce");

    // Add product to cart
    await productsPage.addBackpackToCart();

    // Open cart
    await productsPage.openCart();

    // Remove product
    await page.getByRole("button", { name: "Remove" }).click();

    // Verify product is no longer visible
    await expect(
        page.getByText("Sauce Labs Backpack", { exact: true })
    ).toBeHidden();

    // Verify cart is empty
    await expect(page.locator(".cart_item")).toHaveCount(0);

});

test("Continue shopping from cart", async ({ page }) => {

    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    // Login
    await loginPage.open();
    await loginPage.login("standard_user", "secret_sauce");

    // Add product to cart
    await productsPage.addBackpackToCart();

    // Open cart
    await productsPage.openCart();

    // Click Continue Shopping
    await page.getByRole("button", { name: "Continue Shopping" }).click();

    // Verify user returns to products page
    await expect(page).toHaveURL(/inventory/);

    // Verify Products heading is visible
    await expect(page.getByText("Products", { exact: true })).toBeVisible();

});