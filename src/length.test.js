import { test, expect } from 'vitest';
import { convertLength, lengthConversion } from './length.js';

test.each([
  [1, 'km', 'm', 1000],
  [1, 'm', 'cm', 100],
  [250, 'cm', 'm', 2.5],
  [2.5, 'km', 'm', 2500],
  [1, 'mi', 'km', 1.609344],
  [1, 'mi', 'ft', 5280],
  [1, 'ft', 'in', 12],
  [12, 'in', 'ft', 1],
  [1, 'in', 'cm', 2.54],
  [1, 'm', 'ft', 3.28084],
  [1, 'mi', 'in', 63360],
  [5, 'm', 'm', 5],
  [0, 'km', 'mi', 0],
])('Conversion from %d %s to %s = %d', (amount, from, to, expected) => {
  expect(convertLength(amount, from, to)).toBeCloseTo(expected, 6);
});
