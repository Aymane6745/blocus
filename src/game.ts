export class Game {
  public fizzBuzz(value: number): string {
    if (value % 3 === 0) return 'Fizz';
    if (value === 5) return 'Buzz';

    return value.toString();
  }
}