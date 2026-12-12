// Decode Ways — Medium
// https://leetcode.com/problems/decode-ways/

/**
 * Decode Ways
 *
 * Approach: Dynamic Programming
 * - Use a DP array where dp[i] represents the number of ways to decode s[0..i-1]
 * - Base case: dp[0] = 1 (empty string has one way to decode)
 * - For each position i (1-indexed):
 *   - If s[i-1] != '0', we can take it as a single digit: dp[i] += dp[i-1]
 *   - If the two-digit number s[i-2..i-1] is between 10 and 26, we can take two digits: dp[i] += dp[i-2]
 *
 * Time Complexity: O(n) where n is the length of the string
 * Space Complexity: O(n) for the dp array (can be optimized to O(1))
 */

/**
 * @param {string} s
 * @return {number}
 */
export function numDecodings(s) {
  const n = s.length;
  if (n === 0) return 0;

  // dp[i] = number of ways to decode s[0..i-1]
  const dp = new Array(n + 1).fill(0);
  dp[0] = 1; // empty string
  dp[1] = s[0] !== '0' ? 1 : 0; // first character

  for (let i = 2; i <= n; i++) {
    const oneDigit = parseInt(s[i - 1]);
    const twoDigit = parseInt(s.substring(i - 2, i));

    // Single digit decode (1-9)
    if (oneDigit >= 1 && oneDigit <= 9) {
      dp[i] += dp[i - 1];
    }

    // Two digit decode (10-26)
    if (twoDigit >= 10 && twoDigit <= 26) {
      dp[i] += dp[i - 2];
    }
  }

  return dp[n];
}
