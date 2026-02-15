/**
 * Calculate the difference between the sum of squares and the square of the sum
 * @param {number} number - The max number
 * @returns {number} The sum square difference
 */
const sumSquareDifference = (number) => {
  const squareOfSum = Math.pow(sumOfArithmeticSeries(1, 1, number), 2);
  const sumOfSquare = sumOfSquareOfNumbers(number);
  return squareOfSum - sumOfSquare;
};

/**
 * Calculate the sum of an arithmetic series
 * @param {number} a - The first term
 * @param {number} d - The common difference
 * @param {number} n - Number of terms
 * @returns {number} Sum of the arithmetic series
 */
function sumOfArithmeticSeries(a, d, n) {
  return (n / 2) * (2 * a + (n - 1) * d);
}

/**
 * Calculate the sum of squares of first n natural numbers
 * @param {number} n - Number of terms
 * @returns {number} Sum of squares
 */
function sumOfSquareOfNumbers(n) {
  return (n * (n + 1) * (2 * n + 1)) / 6;
}

module.exports = sumSquareDifference;
