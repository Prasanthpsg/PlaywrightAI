/**
 * BasePage - Abstract base class for all page objects.
 * SOLID Principles Applied:
 * - Single Responsibility: Handles common page operations only
 * - Open/Closed: Extendable by child classes without modification
 * - Liskov Substitution: Child pages can replace BasePage in contexts
 * - Interface Segregation: Interfaces define specific behavior contracts
 * - Dependency Inversion: Depends on Playwright abstractions, not implementations
 *
 * This pattern ensures:
 * 1. DRY - Common logic in one place
 * 2. Maintainability - Updates in one location affect all pages
 * 3. Scalability - Easy to add 1000+ page objects following same pattern
 * 4. Reusability - Common methods available to all pages
 */

import { Page, Locator } from '@playwright/test';
import { logger, TestHelpers } from '@utils/index';
import type { INavigationOptions } from '../types';

export class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
    logger.debug(`Initializing ${this.constructor.name}`);
  }

  /**
   * Navigate to a specific URL.
   * Encapsulates navigation logic with proper error handling and logging.
   */
  protected async navigateTo(url: string, options?: INavigationOptions): Promise<void> {
    logger.info(`Navigating to: ${url}`);
    try {
      await this.page.goto(url, {
        waitUntil: options?.waitUntil || 'domcontentloaded',
        referer: options?.referer
      });
      logger.info(`Successfully navigated to: ${url}`);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      logger.error(`Failed to navigate to: ${url}. Error: ${errorMessage}`);
      throw error;
    }
  }

  /**
   * Get a locator for an element.
   * Centralizes locator retrieval for easier maintenance.
   */
  protected getLocator(selector: string): Locator {
    return this.page.locator(selector);
  }

  /**
   * Click an element safely with retries.
   * Handles cases where element might be momentarily unavailable.
   */
  protected async click(selector: string): Promise<void> {
    logger.info(`Clicking element: ${selector}`);
    await this.getLocator(selector).click();
  }

  /**
   * Fill input field with value.
   * Uses helper to ensure clean state before filling.
   */
  protected async fillInput(selector: string, value: string): Promise<void> {
    await TestHelpers.fillInput(this.page, selector, value);
  }

  /**
   * Get text from an element.
   * Handles null values and whitespace gracefully.
   */
  protected async getText(selector: string): Promise<string> {
    return TestHelpers.getElementText(this.page, selector);
  }

  /**
   * Wait for element to be visible.
   * Prevents hardcoded sleep() calls that make tests unreliable.
   */
  protected async waitForElement(selector: string, timeout: number = 5000): Promise<void> {
    await TestHelpers.waitForElementVisible(this.page, selector, timeout);
  }

  /**
   * Assert element is visible.
   * Uses Playwright's proper assertion methods.
   */
  protected async assertVisible(selector: string): Promise<void> {
    await TestHelpers.assertElementVisible(this.page, selector);
  }

  /**
   * Assert element is hidden.
   */
  protected async assertHidden(selector: string): Promise<void> {
    await TestHelpers.assertElementHidden(this.page, selector);
  }

  /**
   * Get attribute value from an element.
   * Useful for verification in tests.
   */
  protected async getAttribute(selector: string, attributeName: string): Promise<string | null> {
    logger.info(`Getting attribute '${attributeName}' from ${selector}`);
    return this.getLocator(selector).getAttribute(attributeName);
  }

  /**
   * Check if element is enabled.
   * Important for button/input validation.
   */
  protected async isEnabled(selector: string): Promise<boolean> {
    return this.getLocator(selector).isEnabled();
  }

  /**
   * Wait for page to reach a certain state.
   * Ensures page is ready before test execution.
   */
  protected async waitForPageReady(selector?: string): Promise<void> {
    if (selector) {
      await this.waitForElement(selector);
    } else {
      await this.page.waitForLoadState('networkidle');
    }
    logger.info(`Page is ready`);
  }

  /**
   * Capture screenshot for debugging purposes.
   */
  protected async captureScreenshot(name: string): Promise<void> {
    await TestHelpers.captureScreenshot(this.page, name);
  }

  /**
   * Get current URL.
   */
  public getCurrentUrl(): string {
    return this.page.url();
  }

  /**
   * Get page title.
   */
  public async getTitle(): Promise<string> {
    return this.page.title();
  }
}
