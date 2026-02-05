// Extend jest with custom matchers for DOM assertions
import '@testing-library/jest-dom';

// Minimal stubs for Next-specific modules to allow importing components in tests
jest.mock('next/image', () => 'Image');
