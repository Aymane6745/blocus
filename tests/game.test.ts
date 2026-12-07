import { describe, it, expect } from '@jest/globals';
import { Game } from '../src/game';

describe('Game', () => {
  it('should return "1" when given 1', () => {
    const game = new Game();

    const actual = game.fizzBuzz(1);

    expect(actual).toBe('1');
  });
  it('should return "Fizz" when given 3', () => {
    const game = new Game();

    const actual = game.fizzBuzz(3);

    expect(actual).toBe('Fizz');
  });

    it('should return "Buzz" when given 5', () => {
    const game = new Game();

    const actual = game.fizzBuzz(5);

    expect(actual).toBe('Buzz');
  });
    it('should return "Fizz" when given 6', () => {
    const game = new Game();

    const actual = game.fizzBuzz(6);

    expect(actual).toBe('Fizz');
  });
  it('should return "Buzz" when given 10', () => {
    const game = new Game();

    const actual = game.fizzBuzz(10);

    expect(actual).toBe('Buzz');
  });

    it('should return "FizzBuzz" when given 15', () => {
    const game = new Game();

    const actual = game.fizzBuzz(15);

    expect(actual).toBe('FizzBuzz');
  });
});