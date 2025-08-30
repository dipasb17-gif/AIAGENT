class LoginPage {
    constructor(page) {
        this.page = page;
        this.usernameInput = page.locator('#username');
        this.passwordInput = page.locator('#password');
        this.signInButton = page.locator('#signInBtn');
    }

    async navigateToLoginPage() {
        await this.page.goto('https://rahulshettyacademy.com/loginpagePractise/', {
            waitUntil: 'networkidle'
        });
    }

    async login(username, password) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.signInButton.click();
        await this.page.waitForURL('**/angularpractice/shop', { timeout: 30000 });
        await this.page.waitForLoadState('networkidle');
    }
}

module.exports = LoginPage;
