class ProductsPage {
    constructor(page) {
        this.page = page;
        this.productsTitle = page.getByText("Products", { exact: true });
        this.backpackAddButton = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
        this.bikeLightAddButton = page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]');
        this.boltTshirtAddButton = page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]');
        this.cartBadge = page.locator(".shopping_cart_badge");
        this.shoppingCart = page.locator(".shopping_cart_link");
    }

    async addBackpackToCart() {
        await this.backpackAddButton.click();
    }

    async addBikeLightToCart() {
    await this.bikeLightAddButton.click();
}

   async addBoltTshirtToCart() {
   await this.boltTshirtAddButton.click();
}

   async openCart() {
   await this.shoppingCart.click();
}

}

module.exports = { ProductsPage };
