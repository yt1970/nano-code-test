/**
 * Simple calculator utilities
 */

/**
 * Returns the sum of two numbers.
 */
export function add(a: number, b: number): number {
  return a + b;
}

/**
 * Returns the result of dividing a by b.
 * Throws an Error if b is zero.
 */
export function divide(a: number, b: number): number {
  if (b === 0) {
    throw new Error('Division by zero');
  }
  return a / b;
}
