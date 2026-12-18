// @ts-check
import { defineConfig, devices } from '@playwright/test';


/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  timeout: 12*1000,
  expect : {
    timeout: 12*1000,
  },
  reporter: 'html',
  use: {

    browserName: 'chromium',
    headless: false,
    trace: 'on-first-retry',
  },

});

module.exports = config