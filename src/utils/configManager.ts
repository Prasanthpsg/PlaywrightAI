/**
 * Configuration helper to load and manage environment-based settings.
 * SOLID Principle: Open/Closed - easily extend for new environments without modifying existing code.
 * Centralizes all configuration logic in one place for easy maintenance.
 */

import * as dotenv from 'dotenv';
import path from 'path';
import type { ITestConfig } from '../types';
import { Environment, Browser } from '../types';
import { logger } from './logger';

class ConfigManager {
  private config: ITestConfig | null = null;

  /**
   * Initialize configuration from environment variables.
   * Loads the appropriate .env file based on the NODE_ENV variable.
   * @param environment - Target environment (mqa, preprod)
   */
  public initialize(environment: string = 'mqa'): ITestConfig {
    const envFile = path.resolve(process.cwd(), `.env.${environment.trim()}`);
    logger.info(`Loading environment from: ${envFile}`);
    
    const result = dotenv.config({ path: envFile });
    
    if (result.error) {
      logger.warn(`Failed to load .env file: ${result.error.message}`);
    } else {
      logger.info(`Environment file loaded successfully`);
    }

    // Log the actual HEADLESS value being read
    logger.info(`HEADLESS environment variable value: ${process.env.HEADLESS}`);

    this.config = {
      baseUrl: this.getEnvVariable('BASE_URL', 'https://bakkappan.github.io/Testers-Talk-Practice-Site/'),
      environment: (environment as 'mqa' | 'preprod') || Environment.MQA,
      browser: (process.env.BROWSER as 'chromium' | 'firefox' | 'webkit') || Browser.CHROMIUM,
      headless: this.parseBoolean(process.env.HEADLESS, true),
      timeout: this.parseInt(process.env.TIMEOUT, 30000),
      retryCount: this.parseInt(process.env.RETRY_COUNT, 2),
      workers: this.parseInt(process.env.WORKERS, 4),
      video: (process.env.VIDEO as 'retain-on-failure' | 'off' | 'on') || 'retain-on-failure',
      screenshot: (process.env.SCREENSHOT as 'only-on-failure' | 'on-failure' | 'off') || 'only-on-failure'
    };

    logger.info(`Configuration loaded for ${environment} environment`);
    logger.info(`Headless mode: ${this.config.headless}`);
     logger.info(`baseurl: ${this.config.baseUrl}`);
    
    return this.config;
  }

  /**
   * Get configuration instance.
   * Ensures configuration is initialized before accessing.
   */
  public getConfig(): ITestConfig {
    if (!this.config) {
      logger.error('Configuration not initialized. Call initialize() first.');
      throw new Error('Configuration not initialized');
    }
    return this.config;
  }

  /**
   * Helper method to safely get environment variables with defaults.
   */
  private getEnvVariable(key: string, defaultValue: string): string {
    const value = process.env[key];
    return value || defaultValue;
  }

  /**
   * Parse boolean from environment variables.
   */
  private parseBoolean(value: string | undefined, defaultValue: boolean): boolean {
    if (value === undefined) return defaultValue;
    return value.toLowerCase() === 'true';
  }

  /**
   * Parse integer from environment variables.
   */
  private parseInt(value: string | undefined, defaultValue: number): number {
    if (value === undefined) return defaultValue;
    const parsed = Number(value);
    return isNaN(parsed) ? defaultValue : parsed;
  }
}

export const configManager = new ConfigManager();
