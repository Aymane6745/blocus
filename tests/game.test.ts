import { describe, it, expect } from '@jest/globals';
import { Game } from '../src/game';

describe('Game', () => {
  it('should return "1" when given 1', () => {
    const game = new Game();

    const actual = game.fizzBuzz(1);

    expect(actual).toBe('1');
  });
});