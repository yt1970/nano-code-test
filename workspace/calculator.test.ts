import { add, divide } from './calculator';

function assertEqual(actual: any, expected: any, message?: string) {
  if (actual !== expected) {
    throw new Error(message || `Expected ${expected}, got ${actual}`);
  }
}

function assertThrows(fn: () => void, message?: string) {
  try {
    fn();
  } catch (e) {
    return;
  }
  throw new Error(message || 'Expected function to throw');
}

// Tests
assertEqual(add(1, 2), 3, 'add failed');
assertEqual(add(-1, 1), 0, 'add failed with negatives');
assertEqual(divide(6, 3), 2, 'divide failed');
assertEqual(divide(7, 2), 3.5, 'divide with floats failed');
assertThrows(() => divide(1, 0), 'divide should throw on zero');

console.log('All tests passed');
