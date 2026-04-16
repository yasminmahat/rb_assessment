import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30000,
  expect: {
    timeout: 5000
  },
  fullyParallel: true,
  forbidOnly: process.env.CI ? true : false,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'test-results/playwright-html-report' }],
    ['json', { outputFolder: 'test-results/playwright-json-report' }]
  ],
  use: {
    actionTimeout: 0,
    baseURL: 'https://www.saucedemo.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'on-first-retry'
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...require('@playwright/test').devices['Desktop Chrome'],
      },
    },
    // Commenting out firefox and webkit as per requirement to test only Chrome
    // {
    //   name: 'firefox',
    //   use: {
    //     ...require('@playwright/test').devices['Desktop Firefox'],
    //   },
    // },
    // {
    //   name: 'webkit',
    //   use: {
    //     ...require('@playwright/test').devices['Desktop Safari'],
    //   },
    // },
  ],
});