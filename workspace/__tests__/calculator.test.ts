// Unit tests for calculator.ts

import { add, divide } from '../calculator';

describe('add', () => {
  test('adds two numbers correctly', () => {
    expect(add(1, 2)).toBe(3);
    expect(add(-1, 5)).toBe(4);
    expect(add(0, 0)).toBe(0);
  });
});

describe('divide', () => {
  test('divides two numbers', () => {
    expect(divide(6, 3)).toBe(2);
    expect(divide(-6, 2)).toBe(-3);
    expect(divide(0, 5)).toBe(0);
  });

  test('throws on division by zero', () => {
    expect(() => divide(1, 0)).toThrow();
  });
});
