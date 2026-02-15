/**
 * Calculate the smallest number divisible by all numbers in a given range
 * @param {number} start - Start number of the range
 * @param {number} end - End number of the range
 * @returns {number} Smallest number divisible by all numbers in the range
 */
const smallestMultiple = (start, end) => {
  let result = start;
  for (let i = start + 1; i <= end; i++) {
    result = (result * i) / gcd(result, i);
  }
  return result;
};

/**
 * Calculate the Greatest Common Divisor using Euclidean algorithm
 * @param {number} x - First number
 * @param {number} y - Second number
 * @returns {number} The Greatest Common Divisor
 */
function gcd(x, y) {
  while (y !== 0) {
    const temp = y;
    y = x % y;
    x = temp;
  }
  return x;
}

module.exports = smallestMultiple;
