const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/loginPage');
const DashboardPage = require('../pages/dashboardPage');
const { email, password } = require('../config/testConfig');
const testData = require('../data/testData.json');
const { attachment } = require('allure-js-commons');



test.describe('Data-driven Asana Demo Tests', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login(email, password);
  });

  for (const data of testData) {
    test(`Verify "${data.task}" under ${data.app}`, async ({ page }) => {
      const dashboard = new DashboardPage(page);
      await dashboard.navigateToApp(data.app);
     // await dashboard.verifyTask(data.task, data.column, data.tags);
      try {
  await dashboard.verifyTask(data.task, data.column, data.tags);
  await dashboard.verifyTask("NonExistentTask", data.column, data.tags); // for screenshort purpose

} catch (error) {
  const screenshot = await page.screenshot({ fullPage: true });
  attachment('Failed Test Screenshot', screenshot, 'image/png');
  throw error;
 }
    });
  }
});
