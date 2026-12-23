import { test, expect } from 'vitest';
import { convertWeight, weightConversion } from './weight.js';

test.each([
  [1, 'kg', 'g', 1000],
  [500, 'g', 'kg', 0.5],
  [2.5, 'kg', 'g', 2500],
  [1, 'lb', 'oz', 16],
  [16, 'oz', 'lb', 1],
  [1, 'lb', 'g', 453.59237],
  [1, 'oz', 'g', 28.349523],
  [1, 'kg', 'lb', 2.204623],
  [1, 'lb', 'kg', 0.453592],
  [100, 'g', 'oz', 3.527396],
  [3, 'kg', 'kg', 3],
  [0, 'lb', 'kg', 0],
])('Conversion from %d %s to %s = %d', (amount, from, to, expected) => {
  expect(convertWeight(amount, from, to)).toBeCloseTo(expected, 6);
});
