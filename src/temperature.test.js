import { test, expect } from 'vitest';
import { convertTemperature } from './temperature.js';

test.each([
  [0, 'c', 'f', 32],
  [100, 'c', 'f', 212],
  [32, 'f', 'c', 0],
  [-40, 'c', 'f', -40],
  [0, 'c', 'k', 273.15],
  [300, 'k', 'c', 26.85],
  [98.6, 'f', 'c', 37],
  [0, 'k', 'f', -459.67],
  [25, 'c', 'c', 25],
])('Conversion from %d %s to %s = %d', (amount, from, to, expected) => {
  expect(convertTemperature(amount, from, to)).toBeCloseTo(expected, 6);
});
