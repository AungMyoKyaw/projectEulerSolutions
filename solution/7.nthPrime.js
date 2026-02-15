/**
 * Find the nth prime number
 * @param {number} number - The position of the prime to find (nth)
 * @returns {number} The nth prime number
 */
const nthPrime = (number) => {
  let candidate = 2;
  let count = 0;

  while (count < number) {
    let isPrime = true;
    for (let i = 2; i <= Math.sqrt(candidate); i++) {
      if (candidate % i === 0) {
        isPrime = false;
        break;
      }
    }
    if (isPrime) {
      count++;
    }
    candidate++;
  }

  return candidate - 1;
};

module.exports = nthPrime;
