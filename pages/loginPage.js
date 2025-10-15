const { baseURL } = require('../config/testConfig'); // make sure testConfig exports url

class LoginPage {
  constructor(page) {
    this.page = page;
    this.emailInput = '#username';
    this.passwordInput = '#password';
this.loginButton = 'button[type="submit"]';
  }

  async login(email, password) {
    await this.page.goto(baseURL); // full URL
    await this.page.waitForSelector(this.emailInput, { timeout: 30000 });
    await this.page.fill(this.emailInput, email);
    await this.page.fill(this.passwordInput, password);
    await this.page.click(this.loginButton);
    await this.page.waitForLoadState('networkidle');
  }
}

module.exports = LoginPage;

