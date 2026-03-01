/**
 * Centralized type definitions for the entire test framework.
 * This ensures consistency and makes it easier to maintain type contracts across the codebase.
 * SOLID Principle: Single Responsibility - each type has a single, well-defined purpose.
 */

export interface IUser {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone?: string;
}

export interface ITestConfig {
  baseUrl: string;
  environment: 'mqa' | 'preprod';
  browser: 'chromium' | 'firefox' | 'webkit';
  headless: boolean;
  timeout: number;
  retryCount: number;
  workers: number;
  video: 'retain-on-failure' | 'off' | 'on';
  screenshot: 'only-on-failure' | 'on-failure' | 'off';
}

export interface INavigationOptions {
  waitUntil?: 'load' | 'domcontentloaded' | 'networkidle';
  referer?: string;
}

export interface ILocatorStrategy {
  /**
   * Centralized locator strategies to avoid magic strings scattered across the codebase.
   * Makes it easier to update locators when UI changes.
   */
  selector: string;
  type: 'css' | 'xpath' | 'text' | 'role';
}

export interface IAssertionOptions {
  timeout?: number;
  message?: string;
}

/**
 * Response type for API/operation results following standardized error handling pattern.
 * Helps track success/failure across operations consistently.
 */
export interface IOperationResult<T> {
  success: boolean;
  data?: T;
  error?: string;
  timestamp: Date;
}

export enum Environment {
  MQA = 'mqa',
  PREPROD = 'preprod'
}

export enum Browser {
  CHROMIUM = 'chromium',
  FIREFOX = 'firefox',
  WEBKIT = 'webkit'
}
