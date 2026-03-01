/**
 * Test Fixtures - Custom Playwright fixtures for test setup and teardown.
 * SOLID Principles:
 * - Dependency Inversion: Tests depend on fixtures, not direct page/browser setup
 * - Single Responsibility: Each fixture handles one concern
 * 
 * Fixtures provide:
 * 1. Reusable test setup/teardown logic
 * 2. Automatic resource management (cleanup)
 * 3. DRY principle - avoid duplicating setup in every test
 * 4. Easy parameter injection into tests
 * 5. Automatic cleanup - no manual teardown needed
 */

import { test as base, expect } from '@playwright/test';
import { RegisterPage } from '@pages/RegisterPage';
import { logger } from '@utils/index';
import type { IUser } from '../types';

/**
 * Extend Playwright fixtures with custom types.
 * This allows tests to receive our custom objects as parameters.
 */
type TestFixtures = {
  /**
   * Provides the RegisterPage object ready for use.
   * Automatically initialized and cleaned up per test.
   */
  registerPage: RegisterPage;

  /**
   * Provides test user data following IUser interface.
   * Factory pattern for creating consistent test data.
   */
  testUser: IUser;

  /**
   * Provides another valid user for multi-user tests.
   */
  secondTestUser: IUser;

  /**
   * Common test utilities and helpers.
   */
  testContext: {
    captureScreenshot: (name: string) => Promise<void>;
    waitForElement: (selector: string, timeout?: number) => Promise<void>;
  };
};

/**
 * Define custom fixtures.
 * Each fixture is a function that receives standard Playwright fixtures and returns a custom one.
 */
export const test = base.extend<TestFixtures>({
  /**
   * RegisterPage fixture - automatically initialized before each test.
   * Advantages:
   * 1. Page is ready to use in tests
   * 2. TypeScript provides intellisense for all page methods
   * 3. Automatic cleanup after test
   * 4. Easy to mock or stub in specific tests
   */
  registerPage: async ({ page }, use): Promise<void> => {
    logger.info('Setting up RegisterPage fixture');
    const registerPage = new RegisterPage(page);
    
    // Perform any pre-test setup
    await registerPage.goto();
    
    // Make the page object available to the test
    await use(registerPage);
    
    // Perform cleanup after test
    logger.info('Tearing down RegisterPage fixture');
  },

  /**
   * Test User fixture - provides consistent test data.
   * Factory pattern ensures reproducible user data.
   * Advantages:
   * 1. Centralized test data management
   * 2. Easy to update test data across all tests
   * 3. Consistent user credentials
   * 4. Easy to extend with different user types
   */
  testUser: async ({}, use): Promise<void> => {
    const user: IUser = {
      firstName: 'TestersTalk',
      lastName: 'Doe',
      email: `testuser${Date.now()}@example.com`,
      password: 'TestersTalk',
      phone: '+1234567890'
    };
    
    logger.info(`Creating test user: ${user.email}`);
    await use(user);
  },

  /**
   * Second test user for multi-user test scenarios.
   */
  secondTestUser: async ({}, use): Promise<void> => {
    const user: IUser = {
      firstName: 'Jane',
      lastName: 'Smith',
      email: `testuser2${Date.now()}@example.com`,
      password: 'TestPassword456!',
      phone: '+0987654321'
    };
    
    logger.info(`Creating second test user: ${user.email}`);
    await use(user);
  },

  /**
   * Test context fixture - provides common utilities.
   * Centralizes helper functions available to all tests.
   */
  testContext: async ({ page }, use): Promise<void> => {
    const context = {
      /**
       * Capture screenshot for debugging.
       */
      captureScreenshot: async (name: string): Promise<void> => {
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const filename = `./reports/screenshots/${name}-${timestamp}.png`;
        logger.info(`Capturing screenshot: ${filename}`);
        await page.screenshot({ path: filename, fullPage: true });
      },

      /**
       * Wait for element visibility without hardcoded waits.
       */
      waitForElement: async (selector: string, timeout: number = 5000): Promise<void> => {
        logger.info(`Waiting for element: ${selector}`);
        await page.locator(selector).waitFor({ state: 'visible', timeout });
      }
    };

    await use(context);
  }
});

/**
 * Export test instance so tests can use `import { test } from '@fixtures/index'`
 */
export { expect };
