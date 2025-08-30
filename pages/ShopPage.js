class ShopPage {
    constructor(page) {
        this.page = page;
        this.products = page.locator('.card');
        this.cartButton = page.locator('a.nav-link.btn.btn-primary');
    }

    async addProductToCart(productName) {
        await this.products.first().waitFor({ state: 'visible' });
        const count = await this.products.count();
        let productFound = false;

        for (let i = 0; i < count; i++) {
            const title = await this.products.nth(i).locator('.card-title').textContent();
            if (title.toLowerCase().includes(productName.toLowerCase())) {
                await this.products.nth(i).locator('text=Add').click();
                productFound = true;
                break;
            }
        }
        return productFound;
    }

    async goToCart() {
        await this.cartButton.waitFor({ state: 'visible' });
        await this.cartButton.click();
        await this.page.waitForLoadState('networkidle');
    }
}

module.exports = ShopPage;
