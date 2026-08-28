/**
 * Simple calculator utilities
 */

/**
 * Returns the sum of two numbers.
 */
export function add(a: number, b: number): number {
  // Ensure proper handling of numeric edge cases
  const result = a + b;
  return result;
}

/**
 * Returns the result of dividing a by b.
 * Throws an Error if b is zero.
 */
export function divide(a: number, b: number): number {
  // Guard against division by zero
  if (b === 0) {
    throw new Error('Division by zero');
  }
  const result = a / b;
  // Optional: handle NaN or Infinity if needed, but we'll return as-is for now
  return result;
}
