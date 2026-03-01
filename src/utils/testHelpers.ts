/**
 * Common test helpers for repeated operations.
 * SOLID Principle: Don't Repeat Yourself (DRY) - consolidates reusable logic.
 * Avoids hardcoded waits and promotes best practices.
 */

import { Page, expect } from '@playwright/test';
import { logger } from './logger';

export class TestHelpers {
  /**
   * Wait for element to be visible without hardcoded waits.
   * Uses Playwright's built-in waits instead of arbitrary sleep() calls.
   * @param page - Playwright page instance
   * @param selector - Element selector
   * @param timeout - Maximum wait time in ms
   */
  static async waitForElementVisible(page: Page, selector: string, timeout: number = 5000): Promise<void> {
    logger.info(`Waiting for element visible: ${selector}`);
    await page.locator(selector).waitFor({ state: 'visible', timeout });
  }

  /**
   * Wait for element to be hidden.
   * Useful for verifying modal closures, loading spinner disappearance, etc.
   */
  static async waitForElementHidden(page: Page, selector: string, timeout: number = 5000): Promise<void> {
    logger.info(`Waiting for element hidden: ${selector}`);
    await page.locator(selector).waitFor({ state: 'hidden', timeout });
  }

  /**
   * Safely fill input field with clear() to ensure clean state.
   * Prevents issues with pre-filled values or leftover text.
   */
  static async fillInput(page: Page, selector: string, value: string): Promise<void> {
    logger.info(`Filling input ${selector} with value: ${value}`);
    await page.locator(selector).clear();
    await page.locator(selector).fill(value);
  }

  /**
   * Click element and wait for navigation if needed.
   * @param page - Playwright page instance
   * @param selector - Element selector
   * @param waitForNav - Whether to wait for navigation to complete
   */
  static async clickElement(page: Page, selector: string, waitForNav: boolean = false): Promise<void> {
    logger.info(`Clicking element: ${selector}`);
    if (waitForNav) {
      await Promise.all([page.waitForNavigation(), page.locator(selector).click()]);
    } else {
      await page.locator(selector).click();
    }
  }

  /**
   * Get text content from an element.
   * Handles null values gracefully.
   */
  static async getElementText(page: Page, selector: string): Promise<string> {
    const text = await page.locator(selector).textContent();
    return text?.trim() || '';
  }

  /**
   * Assert element is visible using proper Playwright assertions.
   * Replaces unreliable isVisible() checks with more robust assertions.
   */
  static async assertElementVisible(page: Page, selector: string): Promise<void> {
    logger.info(`Asserting element visible: ${selector}`);
    await expect(page.locator(selector)).toBeVisible();
  }

  /**
   * Assert element is hidden.
   */
  static async assertElementHidden(page: Page, selector: string): Promise<void> {
    logger.info(`Asserting element hidden: ${selector}`);
    await expect(page.locator(selector)).toBeHidden();
  }

  /**
   * Retry operation with exponential backoff.
   * Useful for flaky operations or eventual consistency scenarios.
   * @param operation - Async function to retry
   * @param retries - Number of retries
   * @param delay - Initial delay in ms (increases exponentially)
   */
  static async retryOperation<T>(
    operation: () => Promise<T>,
    retries: number = 3,
    delay: number = 1000
  ): Promise<T> {
    try {
      return await operation();
    } catch (error) {
      if (retries <= 0) {
        throw error;
      }
      logger.warn(`Operation failed, retrying in ${delay}ms... (${retries} retries left)`);
      await new Promise((resolve) => setTimeout(resolve, delay));
      return this.retryOperation(operation, retries - 1, delay * 2);
    }
  }

  /**
   * Screenshot capture utility for debugging.
   * Automatically generates timestamp-based filenames.
   */
  static async captureScreenshot(page: Page, name: string): Promise<void> {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `./reports/screenshots/${name}-${timestamp}.png`;
    logger.info(`Capturing screenshot: ${filename}`);
    await page.screenshot({ path: filename, fullPage: true });
  }
}

export default TestHelpers;
