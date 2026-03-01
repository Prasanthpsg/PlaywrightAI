/**
 * Centralized test data management.
 * Benefits:
 * 1. Single source of truth for test data
 * 2. Easy to update test scenarios without modifying test files
 * 3. Supports multiple test scenarios (positive, negative, edge cases)
 * 4. Makes tests more readable and maintainable
 */

import type { IUser } from '../../src/types';

/**
 * Valid user registration scenarios.
 * Tests various combinations of valid input data.
 */
export const validUsers: IUser[] = [
  {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@test.com',
    password: 'TestPassword123!',
    phone: '+1234567890'
  },
  {
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane.smith@test.com',
    password: 'SecurePass456#',
    phone: '+9876543210'
  },
  {
    firstName: 'Bob',
    lastName: 'Johnson',
    email: 'bob.johnson@test.com',
    password: 'MyPassword789$',
    phone: '+5555555555'
  }
];

/**
 * Invalid user scenarios for negative testing.
 * Tests error handling and validation.
 */
export const invalidUsers: Array<Partial<IUser>> = [
  {
    firstName: '',
    lastName: 'Doe',
    email: 'invalid@test.com',
    password: 'Password123!'
  },
  {
    firstName: 'John',
    lastName: '',
    email: 'john@test.com',
    password: 'Password123!'
  },
  {
    firstName: 'John',
    lastName: 'Doe',
    email: 'invalid-email',
    password: 'Password123!'
  },
  {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@test.com',
    password: 'weak'
  }
];

/**
 * Edge case scenarios for testing boundaries.
 */
export const edgeCaseUsers: Array<Partial<IUser>> = [
  {
    firstName: 'A', // Minimum length
    lastName: 'B',
    email: 'edge@test.com',
    password: 'Password123!'
  },
  {
    firstName: 'VeryLongFirstNameWithManyCharactersToTestBoundary',
    lastName: 'VeryLongLastNameWithManyCharactersToTestBoundary',
    email: 'edge@test.com',
    password: 'Password123!'
  },
  {
    firstName: 'John123',
    lastName: 'Doe456',
    email: 'numbers@test.com',
    password: 'Password123!'
  },
  {
    firstName: 'João',
    lastName: 'Müller',
    email: 'unicode@test.com',
    password: 'Password123!'
  }
];

/**
 * Expected error messages for different failure scenarios.
 * Used in assertions to validate error handling.
 */
export const expectedErrors = {
  emptyFirstName: 'First name is required',
  emptyLastName: 'Last name is required',
  invalidEmail: 'Please enter a valid email',
  weakPassword: 'Password must contain at least 8 characters',
  duplicateEmail: 'Email already exists',
  serverError: 'Server error. Please try again later'
};

/**
 * Test scenarios for different user flows.
 * Encapsulates complex test setups as reusable scenarios.
 */
export const testScenarios = {
  /**
   * Happy path - successful registration
   */
  successfulRegistration: {
    user: validUsers[0],
    expectedOutcome: 'Registration successful'
  },

  /**
   * Negative path - duplicate email
   */
  duplicateEmailRegistration: {
    user: validUsers[0],
    expectedOutcome: expectedErrors.duplicateEmail,
    prerequisites: 'User should already be registered'
  },

  /**
   * Validation - empty fields
   */
  emptyFieldValidation: {
    user: { firstName: '', lastName: '', email: '', password: '' },
    expectedOutcome: 'Form validation errors'
  }
};
