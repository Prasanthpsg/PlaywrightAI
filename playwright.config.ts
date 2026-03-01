/**
 * Playwright Configuration
 * SOLID Principles & Best Practices:
 * 1. Centralized configuration - single source of truth
 * 2. Environment-based setup - different configs for different environments
 * 3. Scalability - supports 1000+ tests with parallel execution
 * 4. Reporting - comprehensive reporting for CI/CD integration
 * 5. Retry mechanism - built-in flaky test handling
 * 6. Screenshots on failure - automatic debugging aids
 */

import { defineConfig, devices } from '@playwright/test';
import { configManager } from './src/utils/configManager';

/**
 * Initialize configuration from environment variables.
 * Determines which .env file to load based on NODE_ENV.
 */
const environment = process.env.ENV || 'mqa';
const testConfig = configManager.initialize(environment);

export default defineConfig({
  /**
   * Test directory configuration.
   * Playwright will discover tests in this directory.
   */
  testDir: './tests/specs',

  /**
   * Glob patterns for test files.
   * Naming convention: *.spec.ts for easier discovery.
   */
  testMatch: '**/*.spec.ts',

  /**
   * Retry mechanism for flaky tests.
   * Improves reliability without sacrificing speed for stable tests.
   * IMPORTANT: Only retries on failure, not on success.
   */
  retries: testConfig.retryCount,

  /**
   * Timeout for each test in milliseconds.
   * Prevents tests from hanging indefinitely.
   * Can be overridden per test if needed.
   */
  timeout: testConfig.timeout,

  /**
   * Expect timeout - how long to wait for assertions.
   * Separate from test timeout for fine-grained control.
   */
  expect: {
    timeout: testConfig.timeout
  },

  /**
   * Parallel execution configuration.
   * Dramatically speeds up test suite execution.
   * Can be overridden per test if needed (e.g., sequential login tests).
   */
  workers: testConfig.workers,

  /**
   * Global timeout for entire test suite.
   * Prevents test suite from running indefinitely.
   */
  globalTimeout: 30 * 60 * 1000, // 30 minutes

  /**
   * Reporter configuration.
   * Multiple reporters for different audiences:
   * - html: Visual reports with screenshots/videos
   * - json: Machine-readable for CI/CD systems
   * - junit: Integration with test management tools
   * - list: Console output for local development
   */
  reporter: [
    ['html', { outputFolder: './reports/html' }],
    ['json', { outputFile: './reports/results.json' }],
    ['junit', { outputFile: './reports/junit.xml' }],
    ['list']
  ],

  /**
   * Shared settings for all projects/browsers.
   */
  use: {
    /**
     * Base URL for all tests.
     * Allows using relative paths in navigation: goto('/register')
     */
    baseURL: testConfig.baseUrl,

    /**
     * Screenshot configuration.
     * - only-on-failure: Captures screenshots only when tests fail (saves storage)
     * - on-failure: Same as above
     * - off: Disable screenshots
     */
  //  screenshot: testConfig.screenshot,

    /**
     * Video recording configuration.
     * - retain-on-failure: Keep videos only for failed tests
     * - off: No video recording
     * - on: Always record (use for debugging)
     */
    video: testConfig.video,

    /**
     * Trace recording for debugging.
     * Provides detailed execution trace for failed tests.
     */
    trace: 'retain-on-failure',

    /**
     * Action timeout - how long to wait for actions like click, fill, etc.
     */
    actionTimeout: 10000
  },

  /**
   * Projects define which browsers/devices to run tests against.
   * Supports:
   * - Multiple browsers (Chromium, Firefox, WebKit)
   * - Desktop emulation
   * - Mobile device emulation
   *
   * This setup provides cross-browser testing capability.
   */
  projects: [
    /**
     * Desktop Chrome Tests
     * Most commonly used browser for regression testing.
     */
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        headless: testConfig.headless
      //  screenshot: testConfig.screenshot,
        // video: testConfig.video
      }
    },

    /**
     * Firefox Tests
     * Ensures compatibility with Firefox browser.
     * Can be disabled to save CI/CD time if not required.
     */
    // {
    //   name: 'firefox',
    //   use: {
    //     ...devices['Desktop Firefox'],
    //  //   screenshot: testConfig.screenshot,
    //     video: testConfig.video
    //   }
    // },

    /**
     * WebKit Tests (Safari)
     * Ensures compatibility with Safari/WebKit browsers.
     * Can be disabled to save CI/CD time if not required.
     */
    // {
    //   name: 'webkit',
    //   use: {
    //     ...devices['Desktop Safari'],
    //   //  screenshot: testConfig.screenshot,
    //     video: testConfig.video
    //   }
    // },

    /**
     * Mobile Chrome Tests
     * Ensures mobile responsiveness.
     * Can be disabled if mobile testing not required.
     */
    // {
    //   name: 'Mobile Chrome',
    //   use: {
    //     ...devices['Pixel 5'],
    //  //   screenshot: testConfig.screenshot,
    //     video: testConfig.video
    //   }
    // }
  ],

  /**
   * Web Server Configuration
   * Automatically starts local server during tests if needed.
   * Useful for testing locally hosted applications.
   *
   * Uncomment and configure if needed:
   */
  // webServer: {
  //   command: 'npm run dev',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  //   timeout: 120000,
  // },

  /**
   * Global setup and teardown scripts.
   * Useful for:
   * - Database seeding/cleanup
   * - API setup
   * - Environment initialization
   *
   * Uncomment if needed:
   */
  // globalSetup: require.resolve('./global-setup.ts'),
  // globalTeardown: require.resolve('./global-teardown.ts'),

  /**
   * Output folder for test artifacts.
   * Contains screenshots, videos, and traces.
   */
 // outputFolder: './reports/test-results'
});
