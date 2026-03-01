/**
 * BaseTest - Abstract test class providing common test utilities.
 * Provides centralized setup/teardown and assertion helpers.
 */

import { Page, expect } from '@playwright/test';
import { logger } from '@utils/index';

export class BaseTest {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Safe assertion wrapper that logs failures.
   * Improves debugging by adding context to failed assertions.
   */
  protected async safeAssert(
    assertion: () => Promise<void>,
    message: string
  ): Promise<void> {
    try {
      logger.info(`Asserting: ${message}`);
      await assertion();
      logger.info(`✓ Assertion passed: ${message}`);
    } catch (error) {
      logger.error(`✗ Assertion failed: ${message}`);
      throw error;
    }
  }

  /**
   * Verify text contains expected value.
   */
  protected async assertTextContains(selector: string, expectedText: string): Promise<void> {
    await expect(this.page.locator(selector)).toContainText(expectedText);
  }

  /**
   * Verify text equals exact value.
   */
  protected async assertTextEquals(selector: string, expectedText: string): Promise<void> {
    const text = await this.page.locator(selector).textContent();
    expect(text?.trim()).toBe(expectedText);
  }

  /**
   * Cleanup function called after each test.
   * Override in child classes if needed.
   */
  protected async cleanup(): Promise<void> {
    logger.info(`Cleanup completed`);
  }
}
