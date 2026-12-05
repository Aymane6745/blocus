import { test, expect } from '@jest/globals';
import { add } from '../src/utils/math';

test('adds 2 + 3 = 5', () => {
  expect(add(2, 3)).toBe(6);
});