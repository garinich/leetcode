// Word Break — Medium
// https://leetcode.com/problems/word-break/

/**
 * Word Break - Dynamic Programming Solution
 *
 * Approach:
 * Use dynamic programming where dp[i] represents whether the substring s[0..i-1]
 * can be segmented using words from the dictionary.
 *
 * dp[0] = true (empty string is always valid base case)
 * For each position i from 1 to n:
 *   For each position j from 0 to i:
 *     If dp[j] is true AND s.substring(j, i) is in the dictionary,
 *     then dp[i] = true
 *
 * Time Complexity: O(n^2 * m) where n = s.length and m = average word length
 *   - O(n^2) for the nested loops
 *   - O(m) for substring creation and lookup
 * Space Complexity: O(n + w) where n = s.length for dp array
 *   and w = total characters in wordDict for the Set
 */

/**
 * @param {string} s
 * @param {string[]} wordDict
 * @return {boolean}
 */
export function wordBreak(s, wordDict) {
  const wordSet = new Set(wordDict);
  const n = s.length;
  // dp[i] = true means s[0..i-1] can be segmented using dictionary words
  const dp = new Array(n + 1).fill(false);
  dp[0] = true; // empty string base case

  for (let i = 1; i <= n; i++) {
    for (let j = 0; j < i; j++) {
      if (dp[j] && wordSet.has(s.substring(j, i))) {
        dp[i] = true;
        break; // no need to check further once we find a valid segmentation
      }
    }
  }

  return dp[n];
}
