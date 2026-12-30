// Letter Combinations of a Phone Number — Medium
// https://leetcode.com/problems/letter-combinations-of-a-phone-number/

/**
 * Letter Combinations of a Phone Number
 *
 * Approach: Backtracking / DFS
 * - Use a map of digit to letters (phone keypad mapping)
 * - Recursively build combinations by picking one letter per digit
 * - At each recursive call, append one letter for the current digit index
 * - When the current combination length equals digits length, add to results
 *
 * Time Complexity: O(4^n * n) where n = digits.length
 *   - At most 4 letters per digit (e.g., 7 and 9 have 4 letters)
 *   - Each combination takes O(n) to build/copy
 * Space Complexity: O(n) for recursion stack depth (n = digits.length)
 *   - Output space: O(4^n * n) for storing all combinations
 */

/**
 * @param {string} digits
 * @return {string[]}
 */
export function letterCombinations(digits) {
  if (!digits || digits.length === 0) return [];

  const phoneMap = {
    '2': 'abc',
    '3': 'def',
    '4': 'ghi',
    '5': 'jkl',
    '6': 'mno',
    '7': 'pqrs',
    '8': 'tuv',
    '9': 'wxyz'
  };

  const results = [];

  function backtrack(index, current) {
    // Base case: combination is complete
    if (index === digits.length) {
      results.push(current);
      return;
    }

    const letters = phoneMap[digits[index]];
    for (const letter of letters) {
      backtrack(index + 1, current + letter);
    }
  }

  backtrack(0, '');
  return results;
}
