// Multiply Strings — Medium
// https://leetcode.com/problems/multiply-strings/

/**
 * Multiply two non-negative integers represented as strings.
 *
 * Approach:
 * Simulate grade-school multiplication digit by digit.
 * For num1 of length m and num2 of length n, the result has at most m+n digits.
 * We use a result array of size m+n to accumulate partial products.
 * For each pair of digits (i from num1, j from num2), their product contributes
 * to positions i+j and i+j+1 in the result array.
 *
 * Time Complexity: O(m * n) where m = num1.length, n = num2.length
 * Space Complexity: O(m + n) for the result array
 */

/**
 * @param {string} num1
 * @param {string} num2
 * @return {string}
 */
export function multiply(num1, num2) {
  const m = num1.length;
  const n = num2.length;

  // Result array can have at most m+n digits
  const pos = new Array(m + n).fill(0);

  // Multiply each digit of num1 with each digit of num2
  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      const mul = (num1[i] - '0') * (num2[j] - '0');
      const p1 = i + j;     // carry position
      const p2 = i + j + 1; // current position

      const sum = mul + pos[p2];
      pos[p2] = sum % 10;
      pos[p1] += Math.floor(sum / 10);
    }
  }

  // Build result string, skipping leading zeros
  let result = '';
  for (const digit of pos) {
    if (!(result === '' && digit === 0)) {
      result += digit;
    }
  }

  return result === '' ? '0' : result;
}
