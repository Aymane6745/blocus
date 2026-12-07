export class Game {
  public fizzBuzz(value: number): string {
    if (this.isMultipleOfThree(value) && this.isMultipleOfFive(value)) return 'FizzBuzz';
    if (this.isMultipleOfThree(value)) return 'Fizz';
    if (this.isMultipleOfFive(value)) return 'Buzz';

    return value.toString();
  }

  private isMultipleOfThree(value: number): boolean {
    return value % 3 === 0;
  }

  private isMultipleOfFive(value: number): boolean {
    return value % 5 === 0;
  }
}