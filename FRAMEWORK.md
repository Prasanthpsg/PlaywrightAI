# Playwright + TypeScript Enterprise Automation Framework

Production-ready test automation framework built with Playwright and TypeScript, following SOLID principles and enterprise best practices.

## 🎯 Framework Features

✅ **Page Object Model (POM)** - Clean separation of test logic and UI interactions  
✅ **Fixtures & Dependency Injection** - Reusable test setup/teardown  
✅ **TypeScript Strict Mode** - Maximum type safety and early error detection  
✅ **Environment-Based Configuration** - Support for MQA, PreProd, and other environments  
✅ **Comprehensive Test Data Management** - Centralized test data handling  
✅ **Parallel Execution** - Fast test suite execution with configurable workers  
✅ **Retry Mechanism** - Automatic retry for flaky tests  
✅ **Multi-Reporter Support** - HTML, JSON, JUnit reports for CI/CD  
✅ **Screenshots & Videos on Failure** - Automatic debugging artifacts  
✅ **ESLint with TypeScript Rules** - Code quality enforcement  
✅ **Cross-Browser Testing** - Support for Chromium, Firefox, WebKit  
✅ **Mobile Testing** - Built-in mobile device emulation  
✅ **SOLID Principles** - Maintainable, scalable architecture for 1000+ tests

## 📁 Project Structure

```
.
├── src/
│   ├── base/                 # Base classes for inheritance
│   │   ├── BasePage.ts      # Abstract page base with common methods
│   │   ├── BaseTest.ts      # Abstract test base with helpers
│   │   └── index.ts
│   ├── pages/               # Page Object Model classes
│   │   ├── RegisterPage.ts  # Example: Registration page object
│   │   └── index.ts
│   ├── fixtures/            # Custom Playwright fixtures
│   │   └── index.ts         # Fixtures for pages, users, context
│   ├── utils/               # Utility functions
│   │   ├── logger.ts        # Centralized logging
│   │   ├── configManager.ts # Environment-based config
│   │   ├── testHelpers.ts   # Common test helpers
│   │   └── index.ts
│   ├── types/               # TypeScript interfaces
│   │   └── index.ts         # All type definitions
│   └── config/              # Configuration files
├── tests/
│   ├── specs/               # Test files
│   │   └── registration.spec.ts
│   └── data/                # Test data
│       └── testData.ts
├── reports/                 # Test reports directory
├── .env.mqa                 # MQA environment config
├── .env.preprod             # PreProd environment config
├── tsconfig.json            # TypeScript configuration (strict mode)
├── .eslintrc.json          # ESLint configuration
├── playwright.config.ts    # Playwright configuration
├── package.json            # Dependencies and scripts
└── README.md               # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

```bash
# 1. Clone/download the project
cd PlaywrightAI

# 2. Install dependencies
npm install

# 3. Install Playwright browsers
npx playwright install

# 4. Verify setup
npm run type-check
npm run lint
```

## 🧪 Running Tests

### Basic Commands

```bash
# Run all tests across all browsers
npm test

# Run tests in UI mode (interactive)
npm run test:ui

# Run specific browser
npm run test:chromium
npm run test:firefox
npm run test:webkit

# Run mobile tests
npm run test:mobile

# Run in debug mode
npm run test:debug

# Run headless tests (with browser visible)
npm run test:headed

# Run tests sequentially (single worker)
npm run test:serial

# Run tests in parallel (4 workers)
npm run test:parallel
```

### Environment-Specific Testing

```bash
# Run tests against MQA environment
npm run test:mqa

# Run tests against PreProd environment
npm run test:preprod
```

### Code Quality

```bash
# Lint code
npm run lint

# Fix linting issues
npm run lint:fix

# Type check without compiling
npm run type-check
```

## 📊 Reports

View HTML report:
```bash
npm run report
```

Reports are generated in `/reports/html` directory after test execution.

## 🏗️ Architecture & Design Patterns

### 1. Page Object Model (POM)

**What**: Each page has a class that encapsulates all interactions  
**Why**: Separates test logic from UI implementation, makes maintenance easier

```typescript
// Bad: Selectors scattered in tests
await page.locator('input[placeholder="First Name"]').fill('John');

// Good: Encapsulated in RegisterPage
await registerPage.fillForm(testUser);
```

**Benefits**:
- Easy to update UI selectors in one place
- Tests are more readable and maintainable
- Reusable page methods across tests

### 2. Base Classes for Code Reuse

**BasePage**: Common page methods inherited by all pages
- `navigateTo()` - Navigate with proper error handling
- `click()` - Click with logging
- `fillInput()` - Safe input filling
- `waitForElement()` - Wait without hardcoded sleeps
- `assertVisible()` - Proper assertions

**BaseTest**: Common test utilities
- `safeAssert()` - Assertions with logging
- `assertTextContains()` - Text assertion helpers

### 3. Fixtures for Setup/Teardown

**Why**: Avoid repeating setup code in every test

```typescript
// Fixtures automatically provide:
test('my test', async ({ registerPage, testUser, testContext }) => {
  // registerPage: Pre-initialized and navigated
  // testUser: Valid test data with unique email
  // testContext: Common utilities
});
```

**Benefits**:
- Automatic cleanup after each test
- Type-safe parameter injection
- Easy to mock/override for specific tests
- DRY principle applied

### 4. Centralized Configuration

**Reason**: Different environments need different settings

```typescript
// .env.mqa
BASE_URL=https://mqa.example.com
RETRY_COUNT=2
WORKERS=4

// .env.preprod
BASE_URL=https://preprod.example.com
RETRY_COUNT=3
WORKERS=2

// Usage:
npm run test:mqa    # Uses .env.mqa
npm run test:preprod # Uses .env.preprod
```

### 5. Type Safety with TypeScript Strict Mode

**Why**: Catch errors at compile time, not runtime

All TypeScript strict flags enabled:
- `strict: true` - All strict type-checking options
- `noImplicitAny: true` - No implicit any types
- `strictNullChecks: true` - Strict null/undefined checks
- `noUnusedLocals: true` - Report unused variables
- `noUnusedParameters: true` - Report unused parameters

### 6. Logging for Debugging

**Centralized logger** in `src/utils/logger.ts`

```typescript
logger.info('User registration started');
logger.warn('Flaky element encountered, retrying');
logger.error('Test failed with error: ${error}');
```

Benefits:
- Consistent timestamp format
- Easy to filter logs by level
- Helps track test flow
- Useful for CI/CD logs

## 🧪 Test Organization

### Test Naming Convention

```
TC001: Should register user successfully with all fields
│      │
│      └─ What should happen (sentence format)
└─ Test ID for easy reference and tracking
```

### Test Structure (Arrange-Act-Assert)

```typescript
test('TC001: Should register user', async ({ registerPage, testUser }) => {
  // ARRANGE: Setup test data and state
  const user = testUser;

  // ACT: Perform the action
  await registerPage.register(user);

  // ASSERT: Verify the result
  await registerPage.isSuccessMessageDisplayed();
});
```

### Test Categories

1. **Positive Tests** - Happy path, valid scenarios
2. **Negative Tests** - Error handling, invalid input
3. **Edge Cases** - Boundary conditions, special characters
4. **Accessibility** - UI visibility, page elements
5. **Performance** - Response times, load testing

## ⚙️ Configuration Guide

### playwright.config.ts

Key configurations:

```typescript
retries: 2                    // Retry failed tests 2 times
timeout: 30000               // 30 seconds per test
workers: 4                    // 4 parallel workers
screenshot: 'only-on-failure' // Capture on failure only
video: 'retain-on-failure'    // Record video on failure
trace: 'retain-on-failure'    # Execution trace on failure
```

### Environment Configuration

Create new environment: Add `.env.yourenvironment` file:

```bash
BASE_URL=https://your-url.com
ENVIRONMENT=yourenvironment
BROWSER=chromium
HEADLESS=true
TIMEOUT=30000
RETRY_COUNT=2
WORKERS=4
VIDEO=retain-on-failure
SCREENSHOT=only-on-failure
```

Then run: `NODE_ENV=yourenvironment npm test`

## 🔍 Best Practices Applied

### 1. No Hardcoded Waits

❌ **Bad**:
```typescript
await page.waitForTimeout(2000); // Arbitrary wait
```

✅ **Good**:
```typescript
await registerPage.waitForElement('selector'); // Smart wait
```

### 2. Proper Assertions

❌ **Bad**:
```typescript
const visible = await page.locator(selector).isVisible();
expect(visible).toBe(true);
```

✅ **Good**:
```typescript
await expect(page.locator(selector)).toBeVisible();
```

### 3. Semantic Methods

❌ **Bad**:
```typescript
await page.locator('input[placeholder="First Name"]').fill('John');
await page.locator('input[placeholder="Last Name"]').fill('Doe');
await page.locator('button:has-text("Register")').click();
```

✅ **Good**:
```typescript
await registerPage.register(user);
```

### 4. Centralized Test Data

❌ **Bad**:
```typescript
test('register', async ({ page }) => {
  const user = { name: 'John', email: 'john@test.com' };
});
```

✅ **Good**:
```typescript
test('register', async ({ testUser }) => {
  // testUser comes from fixture with consistent structure
});
```

### 5. Proper Error Handling

```typescript
try {
  await registerPage.navigateTo(url);
} catch (error) {
  logger.error(`Navigation failed: ${error}`);
  throw error;
}
```

## 📈 Scaling to 1000+ Tests

### 1. Modular Page Objects

Create one POM per page:
```
src/pages/
├── RegisterPage.ts
├── LoginPage.ts
├── DashboardPage.ts
├── ProfilePage.ts
└── index.ts
```

### 2. Reusable Fixtures

Create specific fixtures for different domains:
```typescript
// src/fixtures/authFixtures.ts
export const test = base.extend({
  loginPage: async ({ page }, use) => { ... }
});

// src/fixtures/dataFixtures.ts
export const test = base.extend({
  testDataSet: async ({}, use) => { ... }
});
```

### 3. Data-Driven Tests

```typescript
test.describe.each(validUsers)('Register user', (user) => {
  test(`Register ${user.email}`, async ({ registerPage }) => {
    await registerPage.register(user);
  });
});
```

### 4. Parallel Execution

Configure workers in playwright.config.ts:
```typescript
workers: 4  // 4 parallel workers
```

### 5. Tag Tests for Selective Execution

```typescript
test('register @critical @smoke', async ({ registerPage }) => {
  // Run: npx playwright test --grep @critical
  // Run: npx playwright test --grep @smoke
});
```

## 🔧 Troubleshooting

### Tests Timing Out

1. Increase timeout in playwright.config.ts:
```typescript
timeout: 60000 // 60 seconds
```

2. Check element visibility:
```typescript
await registerPage.assertVisible('selector');
```

3. Use debug mode:
```bash
npm run test:debug
```

### Flaky Tests

1. Replace hardcoded waits with proper waits:
```typescript
// Bad
await page.waitForTimeout(2000);

// Good
await page.locator(selector).waitFor({ state: 'visible' });
```

2. Use retry mechanism:
```typescript
test.describe.only('Flaky test', () => {
  test.fixme('retry me', async () => {
    // Will retry 2 times by default
  });
});
```

### Locator Issues

1. Use Codegen to generate locators:
```bash
npm run codegen
```

2. Check locator validity:
```bash
npm run test:debug
# In debug mode, use browser console to test locators
```

## 📚 Additional Resources

- [Playwright Documentation](https://playwright.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [SOLID Principles](https://en.wikipedia.org/wiki/SOLID)
- [Page Object Model Pattern](https://playwright.dev/docs/pom)

## 🤝 Contributing

Follow these patterns when adding tests:

1. Create POM class for new pages
2. Use fixtures for setup
3. Follow test naming: `TCXXX: What should happen`
4. Add comprehensive comments
5. Use TypeScript strict mode
6. Run linter before committing: `npm run lint:fix`

## 📄 License

ISC

---

**Framework created with production scalability and code quality in mind.**
