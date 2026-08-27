import { describe, it, expect } from 'vitest';
import { add, divide } from '../src/calculator';

describe('add', () => {
  it('returns the sum of two numbers', () => {
    expect(add(1, 2)).toBe(3);
    expect(add(-5, 5)).toBe(0);
  });
});

describe('divide', () => {
  it('divides two numbers', () => {
    expect(divide(10, 2)).toBe(5);
    expect(divide(-6, 3)).toBe(-2);
  });

  it('throws on division by zero', () => {
    expect(() => divide(1, 0)).toThrow();
  });
});
