import { test, expect } from 'vitest';
import { roundNumber } from './round';

test.each([
  [0.9999999999999999, 1],
  [3.2808398950131235, 3.28084],
  [1.609344, 1.609344],
  [1000, 1000],
  [2.5, 2.5],
  [0.1234567, 0.123457],
])('Round the number %d to 6 decimals = %d', (num, expected) => {
  expect(roundNumber(num)).toBe(expected);
});
