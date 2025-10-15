const { expect } = require('@playwright/test');
const { attachment } = require('allure-js-commons');

class DashboardPage {
  constructor(page) {
    this.page = page;
  }

  async navigateToApp(appName) {
    // Click the app name to open (if applicable)
    const appSelector = `text=${appName}`;
    await this.page.waitForSelector(appSelector, { timeout: 10000 });
    await this.page.click(appSelector);
    await this.page.waitForLoadState('networkidle');
  }

  async verifyTask(taskName, columnName, expectedTags = []) {
  try {
    // Locate the column container for the given column
    const columnLocator = this.page.locator(`xpath=//h2[contains(., "${columnName}")]/following-sibling::div`);
    await expect(columnLocator).toBeVisible({ timeout: 5000 });

    // Locate the specific task card inside the column
    const taskCard = columnLocator.locator(`xpath=.//div[contains(@class, "bg-white") and .//h3[contains(text(), "${taskName}")]]`);
    await expect(taskCard).toBeVisible({ timeout: 5000 });
    console.log(` Task: "${taskName}" verified in "${columnName}"`);

    // Verify each expected tag within that task card
    for (const tag of expectedTags) {
      const tagLocator = taskCard.locator(`xpath=.//span[contains(., "${tag}")]`);
      await expect(tagLocator).toBeVisible({ timeout: 5000 });
      console.log(`   ➤ Tag "${tag}" verified inside "${taskName}"`);
    }
    console.log(`   ➤ Tags: ${expectedTags.join(', ')}`);
    console.log(`✅ Verification successful!\n`);

}
 catch (error) {
    // Capture screenshot on failure
    const screenshot = await this.page.screenshot({ path: `screenshots/${taskName}.png`, fullPage: true });
    await allure.attach('Failed Test Screenshot', {
        body:screenshot,
        contentType: 'image/png'});
    throw error; // Rethrow so test fails
 }
  }
}
module.exports = DashboardPage;

