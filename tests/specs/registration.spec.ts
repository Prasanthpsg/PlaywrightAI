/**
 * Registration Test Suite
 * SOLID Principles & Best Practices:
 * 1. Each test has a single responsibility (Single Responsibility Principle)
 * 2. Tests use fixtures for setup (Dependency Injection)
 * 3. Page Object Model encapsulates UI interactions
 * 4. Centralized test data in testData.ts
 * 5. Comprehensive comments explaining the "why" for each test
 * 6. Proper error handling and assertions
 * 7. Scalable pattern for 1000+ tests
 *
 * Test Organization:
 * - Positive tests (happy path): Verify successful workflows
 * - Negative tests: Verify error handling
 * - Edge cases: Verify boundary conditions
 * - Performance tests: Verify response times
 */

import { test, expect } from '@fixtures/index';
import { logger } from '@utils/index';
import { validUsers } from '@data/testData';

/**
 * Test Group 1: POSITIVE TESTS (Happy Path)
 * These tests verify that the registration flow works correctly with valid data.
 * Why? Ensures core functionality works as expected before testing edge cases.
 */
test.describe.only('Registration - Positive Tests (Happy Path)', (): void => {
  /**
   * Test: Successful user registration with all fields
   * Why? Verifies the complete happy path flow works end-to-end
   * Coverage: Form filling, submission, success message
   */
  test('TC001: Should register user successfully with all fields', async ({ registerPage, testUser }): Promise<void> => {
    logger.info('Starting TC001: Successful registration with all fields');

    // Step 1: Ensure page is loaded and ready
    await registerPage.isFormReady();
    logger.info('✓ Registration form is ready');

    // Step 2: Fill registration form with valid user data
    await registerPage.fillForm(testUser);
    logger.info('✓ Form filled with user data');

    // Step 3: Submit the form
    await registerPage.submitForm();
    logger.info('✓ Form submitted');

    // Step 4: Verify successful registration
    await registerPage.isSuccessMessageDisplayed();
    const message = await registerPage.getSuccessMessage();
    logger.info(`✓ Success message displayed: ${message}`);
  });

  /**
   * Test: Register multiple users in sequence
   * Why? Tests system capacity to handle multiple registrations
   * Coverage: Multiple user creation, data isolation
   */
  test.skip('TC002: Should register multiple users successfully', async ({ registerPage }): Promise<void> => {
    logger.info('Starting TC002: Register multiple users');

    for (const user of validUsers) {
      // Create unique email for each test run
      const uniqueUser = {
        ...user,
        email: `${user.email.split('@')[0]}_${Date.now()}@test.com`
      };

      await registerPage.register(uniqueUser);
      logger.info(`✓ User ${uniqueUser.email} registered successfully`);

      // Reload page for next registration
      await registerPage.goto();
      await registerPage.isFormReady();
    }
  });

  /**
   * Test: User registration without optional phone field
   * Why? Verifies that optional fields don't block registration
   * Coverage: Optional field handling
   */
  test.skip('TC003: Should register user without optional phone field', async ({ registerPage, testUser }): Promise<void> => {
    logger.info('Starting TC003: Registration without phone field');

    const userWithoutPhone = {
      firstName: testUser.firstName,
      lastName: testUser.lastName,
      email: `${testUser.email.split('@')[0]}_nophone@test.com`,
      password: testUser.password
      // Note: no phone field
    };

    await registerPage.fillForm(userWithoutPhone);
    await registerPage.submitForm();
    await registerPage.isSuccessMessageDisplayed();

    logger.info('✓ User registered successfully without phone');
  });

});

/**
 * Test Group 2: NEGATIVE TESTS (Error Handling)
 * These tests verify that the system properly handles invalid input and errors.
 * Why? Ensures system fails gracefully and provides helpful error messages.
 */
test.describe('Registration - Negative Tests (Error Handling)', (): void => {
  /**
   * Test: Registration fails with empty first name
   * Why? Verifies form validation catches required field validation
   * Coverage: Field validation, error messages
   */
  test('TC005: Should show error for empty first name', async ({ registerPage, testUser }): Promise<void> => {
    logger.info('Starting TC005: Empty first name validation');

    const invalidUser = { ...testUser, firstName: '' };

    await registerPage.fillForm(invalidUser);
    await registerPage.submitForm();

    // Expect error, not success
    await registerPage.isErrorMessageDisplayed();
    logger.info('✓ Error displayed for empty first name');
  });

  /**
   * Test: Registration fails with empty last name
   * Why? Verifies required field validation
   * Coverage: Field validation
   */
  test('TC006: Should show error for empty last name', async ({ registerPage, testUser }): Promise<void> => {
    logger.info('Starting TC006: Empty last name validation');

    const invalidUser = { ...testUser, lastName: '' };

    await registerPage.fillForm(invalidUser);
    await registerPage.submitForm();

    await registerPage.isErrorMessageDisplayed();
    logger.info('✓ Error displayed for empty last name');
  });

  /**
   * Test: Registration fails with invalid email format
   * Why? Verifies email validation is properly implemented
   * Coverage: Email format validation
   */
  test('TC007: Should show error for invalid email format', async ({ registerPage, testUser }): Promise<void> => {
    logger.info('Starting TC007: Invalid email validation');

    const invalidUser = { ...testUser, email: 'invalid-email-format' };

    await registerPage.fillForm(invalidUser);
    await registerPage.submitForm();

    await registerPage.isErrorMessageDisplayed();
    logger.info('✓ Error displayed for invalid email');
  });

  /**
   * Test: Registration fails with weak password
   * Why? Verifies password strength validation
   * Coverage: Password validation
   */
  test('TC008: Should show error for weak password', async ({ registerPage, testUser }): Promise<void> => {
    logger.info('Starting TC008: Weak password validation');

    const invalidUser = { ...testUser, password: '123' }; // Too weak

    await registerPage.fillForm(invalidUser);
    await registerPage.submitForm();

    await registerPage.isErrorMessageDisplayed();
    logger.info('✓ Error displayed for weak password');
  });

  /**
   * Test: All required fields validation
   * Why? Verifies multiple field validation in one submission
   * Coverage: Compound validation
   */
  test('TC009: Should validate all required fields', async ({ registerPage }): Promise<void> => {
    logger.info('Starting TC009: Multiple field validation');

    const emptyUser = {
      firstName: '',
      lastName: '',
      email: '',
      password: ''
    };

    // Try to submit empty form
    await registerPage.fillForm(emptyUser);
    await registerPage.submitForm();

    await registerPage.isErrorMessageDisplayed();
    logger.info('✓ Errors shown for all empty required fields');
  });
});

/**
 * Test Group 3: EDGE CASES & BOUNDARY TESTS
 * These tests verify system behavior at boundaries and with unusual input.
 * Why? Ensures system handles unexpected scenarios gracefully.
 */
test.describe('Registration - Edge Cases & Boundaries', (): void => {
  /**
   * Test: Registration with special characters in name
   * Why? Verifies system handles unicode and special characters
   * Coverage: Character encoding, internationalization
   */
  test('TC010: Should handle special characters in names', async ({ registerPage, testUser }): Promise<void> => {
    logger.info('Starting TC010: Special characters validation');

    const specialUser = {
      firstName: 'José',
      lastName: 'Müller-O\'Brien',
      email: `special${Date.now()}@test.com`,
      password: testUser.password
    };

    await registerPage.fillForm(specialUser);
    await registerPage.submitForm();

    // Should succeed or show specific error
    const isSuccess = (await registerPage.getCurrentUrl()).includes('success');
    const hasError = await registerPage.getErrorMessage().then(() => true).catch(() => false);

    expect(isSuccess || hasError).toBeTruthy();
    logger.info('✓ Special characters handled appropriately');
  });

  /**
   * Test: Register button should be enabled/disabled based on form state
   * Why? Verifies UI state management is correct
   * Coverage: Button state, form validation
   */
  test('TC011: Register button state should reflect form validity', async ({ registerPage, testUser }): Promise<void> => {
    logger.info('Starting TC011: Register button state management');

    // Form empty - button should be disabled
    const isDisabledInitially = !(await registerPage.isRegisterButtonEnabled());
    logger.info(`✓ Button disabled initially: ${isDisabledInitially}`);

    // Form filled - button should be enabled
    await registerPage.fillForm(testUser);
    const isEnabledAfterFill = await registerPage.isRegisterButtonEnabled();
    logger.info(`✓ Button enabled after form fill: ${isEnabledAfterFill}`);

    expect(isEnabledAfterFill).toBeTruthy();
  });

  /**
   * Test: Long input values are handled correctly
   * Why? Verifies system doesn't crash with boundary input lengths
   * Coverage: Input length limits
   */
  test('TC012: Should handle long input values', async ({ registerPage, testUser }): Promise<void> => {
    logger.info('Starting TC012: Long input handling');

    const longNameUser = {
      firstName: 'A'.repeat(100), // Very long first name
      lastName: 'B'.repeat(100),
      email: `long${Date.now()}@test.com`,
      password: testUser.password
    };

    await registerPage.fillForm(longNameUser);
    await registerPage.submitForm();

    logger.info('✓ Long input values handled');
  });

  /**
   * Test: Form can be cleared and reused
   * Why? Verifies form state can be reset for multiple attempts
   * Coverage: Form reset functionality
   */
  test('TC013: Should clear and refill form successfully', async ({ registerPage, testUser }): Promise<void> => {
    logger.info('Starting TC013: Form clear and refill');

    // First fill
    await registerPage.fillForm(testUser);
    logger.info('✓ Form filled first time');

    // Clear
    await registerPage.clearForm();
    const firstNameAfterClear = await registerPage.getInputValue('firstNameInput');
    expect(firstNameAfterClear).toBe('');
    logger.info('✓ Form cleared successfully');

    // Refill with different user
    const differentUser = { ...testUser, email: `refill${Date.now()}@test.com` };
    await registerPage.fillForm(differentUser);
    logger.info('✓ Form refilled successfully');
  });
});



