import { test, expect } from 'vitest';
import { convertCurrency } from './currency';

test.each([
  [1, 'usd', 'mxn', 19.88],
  [19.88, 'mxn', 'usd', 1],
  [100, 'usd', 'mxn', 1988],
  [1000, 'mxn', 'usd', 50.301811],
  [5, 'usd', 'usd', 5],
])('Conversion from %d %s to %s = %d', (amount, from, to, expected) => {
  expect(convertCurrency(amount, from, to)).toBeCloseTo(expected, 6);
});
