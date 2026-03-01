/**
 * RegisterPage - Page Object Model for Registration page.
 * SOLID Principles:
 * - Single Responsibility: Only handles register page operations
 * - Open/Closed: Easy to extend for new registration flows
 * 
 * This pattern:
 * 1. Encapsulates all selectors in one place - easy to update when UI changes
 * 2. Provides semantic methods (register, fillForm) instead of raw locator operations
 * 3. Centralizes wait strategies and validations
 * 4. Makes tests readable: page.register(user) vs complex selector chains
 */

import { Page } from '@playwright/test';
import { BasePage } from '@base/BasePage';
import type { IUser } from '../types';
import { logger, configManager } from '@utils/index';

export class RegisterPage extends BasePage {
  /**
   * Centralized locator definitions.
   * Keeping all selectors in one place makes it easy to:
   * - Update when UI changes (single source of truth)
   * - Track which elements are used where
   * - Refactor without breaking tests
   * - Document element purposes
   */
  private readonly SELECTORS = {
    firstNameInput: 'input[placeholder="Username"]',
    passwordInput: 'input[placeholder="Password"]',
    appNamedropdown: '#appName',
    registerButton: 'button:has-text("Login")',
    successMessage: '#account-section h2',
    errorMessage: '.alert-danger',
    formTitle: 'h2:has-text("Register")',
    phoneInput: 'input[placeholder="Phone"]'
  };

  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to registration page.
   */
  public async goto(): Promise<void> {
    // Read baseURL from configManager which loads from environment config (.env.mqa or .env.preprod)
    // This ensures the URL is always in sync with the current environment configuration
    const config = configManager.getConfig();
    await this.navigateTo(config.baseUrl);
    
    // Wait a brief moment for page to stabilize, then verify form is visible
    await this.page.waitForTimeout(1000);
    await this.isFormReady();
    logger.info('RegisterPage loaded successfully');
  }

  /**
   * Fill registration form with user data.
   * Semantic method that encapsulates form filling logic.
   * Makes tests more readable and maintainable.
   */
  public async fillForm(user: IUser): Promise<void> {
    logger.info(`Filling registration form for user: ${user.email}`);
    
    // Fill form fields in logical order
    await this.fillInput(this.SELECTORS.firstNameInput, user.firstName);
    await this.fillInput(this.SELECTORS.passwordInput, user.password);
    await this.page.locator(this.SELECTORS.appNamedropdown).selectOption('Banking');
    
    
    logger.info('Form filled successfully');
  }

  /**
   * Submit registration form.
   * Waits for form submission to complete.
   */
  public async submitForm(): Promise<void> {
    logger.info('Submitting registration form');
    await this.click(this.SELECTORS.registerButton);
    
    // Wait for response - either success or error message
    await Promise.race([
      this.waitForElement(this.SELECTORS.successMessage, 5000),
      this.waitForElement(this.SELECTORS.errorMessage, 5000)
    ]).catch(() => {
      logger.info('No success or error message appeared after submission');
    });
  }

  /**
   * Complete registration in one method.
   * Provides high-level abstraction for common test flow.
   */
  public async register(user: IUser): Promise<void> {
    logger.info(`Registering user: ${user.email}`);
    await this.fillForm(user);
    await this.submitForm();
  }

  /**
   * Get success message text.
   * Validates registration was successful.
   */
  public async getSuccessMessage(): Promise<string> {
    return this.getText(this.SELECTORS.successMessage);
  }

  /**
   * Get error message text.
   * Validates error scenarios.
   */
  public async getErrorMessage(): Promise<string> {
    return this.getText(this.SELECTORS.errorMessage);
  }

  /**
   * Check if success message is displayed.
   */
  public async isSuccessMessageDisplayed(): Promise<void> {
    await this.assertVisible(this.SELECTORS.successMessage);
  }

  /**
   * Check if error message is displayed.
   */
  public async isErrorMessageDisplayed(): Promise<void> {
    await this.assertVisible(this.SELECTORS.errorMessage);
  }

  /**
   * Verify form is ready for input.
   */
  public async isFormReady(): Promise<void> {
    await this.assertVisible(this.SELECTORS.firstNameInput);
    await this.assertVisible(this.SELECTORS.passwordInput);
    await this.assertVisible(this.SELECTORS.appNamedropdown);
    logger.info('Form is ready for input');
  }

  /**
   * Get value from input field.
   * Useful for verification after form population.
   */
  public async getInputValue(fieldName: keyof typeof this.SELECTORS): Promise<string | null> {
    const selector = this.SELECTORS[fieldName];
    return this.getAttribute(selector, 'value');
  }

  /**
   * Clear all form fields.
   * Useful for resetting form state between tests.
   */
  public async clearForm(): Promise<void> {
    logger.info('Clearing registration form');
    await this.getLocator(this.SELECTORS.firstNameInput).clear();
    await this.getLocator(this.SELECTORS.passwordInput).clear();
  }

  /**
   * Check if register button is enabled.
   */
  public async isRegisterButtonEnabled(): Promise<boolean> {
    return this.isEnabled(this.SELECTORS.registerButton);
  }
}
