class CartPage {
    constructor(page) {
        this.page = page;
        this.cartItems = page.locator('h4.media-heading');
        this.checkoutButton = page.locator('button.btn.btn-success');
    }

    async getCartItems() {
        return await this.cartItems.allTextContents();
    }

    async proceedToCheckout() {
        await this.checkoutButton.waitFor({ state: 'visible' });
        await this.checkoutButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async isProductInCart(productName) {
        const cartItems = await this.getCartItems();
        return cartItems.some(item => item.toLowerCase().includes(productName.toLowerCase()));
    }
}

module.exports = CartPage;
