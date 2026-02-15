/**
 * Pythagorean triplet for which a + b + c = 1000
 * @returns {number} Product of a, b and c
 */
const specialPythagoreanTriplet = () => {
  const sumOfabc = 1000;
  for (let a = 1; a <= sumOfabc / 3; a++) {
    for (let b = a + 1; b <= sumOfabc / 2; b++) {
      const c = Math.sqrt(a * a + b * b);
      if (a + b + c === sumOfabc) {
        return a * b * c;
      }
    }
  }
  return null;
};

module.exports = specialPythagoreanTriplet;
