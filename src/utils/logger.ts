/**
 * Logger utility for consistent logging across the framework.
 * SOLID Principle: Single Responsibility - only handles logging concerns.
 * Improves debugging and test report readability.
 */

enum LogLevel {
  INFO = 'INFO',
  WARN = 'WARN',
  ERROR = 'ERROR',
  DEBUG = 'DEBUG'
}

class Logger {
  private readonly timestamp = (): string => new Date().toISOString();

  private formatMessage(level: LogLevel, message: string): string {
    return `[${this.timestamp()}] [${level}] ${message}`;
  }

  public info(message: string): void {
    console.log(this.formatMessage(LogLevel.INFO, message));
  }

  public warn(message: string): void {
    console.warn(this.formatMessage(LogLevel.WARN, message));
  }

  public error(message: string): void {
    console.error(this.formatMessage(LogLevel.ERROR, message));
  }

  public debug(message: string): void {
    console.log(this.formatMessage(LogLevel.DEBUG, message));
  }
}

export const logger = new Logger();
