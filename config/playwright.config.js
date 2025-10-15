
// This is the main Playwright configuration
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './test',
  use: {
    headless: true,
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
    video: 'retain-on-failure',
  },
  reporter: [
    ['html', { outputFolder: 'html-report' }],
    ['allure-playwright'] // ✅ this enables allure-results generation
  ],
  retries: 1,
  timeout: 30000,
});
