import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  timeout: 30 * 1000, // 30 seconds per test

  expect: {
    timeout: 5000
  },

  retries: 2, // retry failed tests

  use: {
    baseURL: ' https://automationexercise.com/test_cases',

    headless: true,

    screenshot: 'only-on-failure',

    video: 'retain-on-failure',

    trace: 'on-first-retry',

    actionTimeout: 10000,
  },

  reporter: [
    ['html'],
    ['list']
  ],
});