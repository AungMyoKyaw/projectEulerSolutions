/**
 * Sum of even Fibonacci numbers
 * @param {number} number - The last Fibonacci number must be less than given number
 * @returns {number} Sum of even Fibonacci numbers
 */
const evenfibonacciNumbers = (number) => {
  let sum = 0;
  let a = 1;
  let b = 1;

  while (b < number) {
    if (b % 2 === 0) {
      sum += b;
    }
    const next = a + b;
    a = b;
    b = next;
  }

  return sum;
};

module.exports = evenfibonacciNumbers;
