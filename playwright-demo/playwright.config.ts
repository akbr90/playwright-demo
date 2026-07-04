import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  retries: 1,
  reporter: [['list'], ['html']],

  projects: [
    // DEV environment - Desktop
    {
      name: 'dev-chromium',
      use: { ...devices['Desktop Chrome'], baseURL: 'https://practicetestautomation.com', headless: false, screenshot: 'only-on-failure', video: 'retain-on-failure' },
    },
  ],
});
