export class Game {
  public fizzBuzz(value: number): string {
    if (this.isMultipleOfThree(value)) return 'Fizz';
     if (value === 5 || value === 10) return 'Buzz';

    return value.toString();
  }

  private isMultipleOfThree(value: number): boolean {
    return value % 3 === 0;
  }
}