/**
 * Find the largest palindrome made from the product of two n-digit numbers
 * @param {number} digit - Number of digits
 * @returns {number} Largest palindrome product
 */
const largestPalindromeProduct = (digit) => {
  const start = 1;
  const end = Number(`1e${digit}`) - 1;
  const palindromes = [];

  for (let i = start; i <= end; i++) {
    for (let j = start; j <= end; j++) {
      const product = i * j;
      const productStr = String(product);
      if (productStr === productStr.split('').reverse().join('')) {
        palindromes.push(product);
      }
    }
  }
  return Math.max(...palindromes);
};

module.exports = largestPalindromeProduct;
