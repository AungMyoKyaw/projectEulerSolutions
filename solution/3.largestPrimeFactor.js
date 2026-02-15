/**
 * Find the largest prime factor of a number
 * @param {number} number - The number to find the largest prime factor for
 * @returns {number} The largest prime factor
 */
const largestPrimeFactor = (number) => {
  let largestFactor = number;

  for (let i = 2; i < largestFactor; i++) {
    if (largestFactor % i === 0) {
      largestFactor = largestFactor / i;
      i--;
    }
  }

  return largestFactor;
};

module.exports = largestPrimeFactor;
