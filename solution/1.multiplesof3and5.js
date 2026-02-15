/**
 * Sum of multiples of 3 and 5 below given number
 * @param {number} number - The multiples must be less than the given number
 * @returns {number} Sum of multiples
 */
const multiplesOf3and5 = (number) => {
  const multiples = new Set();
  const multiplier = Math.floor(number / 3);

  for (let i = 1; i <= multiplier; i++) {
    if (i * 3 < number) {
      multiples.add(i * 3);
    }
    if (i * 5 < number) {
      multiples.add(i * 5);
    }
  }

  return [...multiples].reduce((prev, cur) => prev + cur, 0);
};

module.exports = multiplesOf3and5;
