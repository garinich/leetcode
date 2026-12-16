// Combinations — Medium
// https://leetcode.com/problems/combinations/

/**
 * Combinations
 *
 * Approach: Backtracking
 * - Use recursive backtracking to build combinations
 * - Start from a given number and pick elements up to n
 * - When the current combination reaches size k, add it to results
 * - Pruning: only iterate up to n - (k - current.length) + 1 to avoid
 *   branches that can't possibly yield k elements
 *
 * Time Complexity: O(C(n,k) * k) - generating C(n,k) combinations, each of size k
 * Space Complexity: O(C(n,k) * k) for storing results, O(k) for recursion stack
 */

/**
 * @param {number} n
 * @param {number} k
 * @return {number[][]}
 */
export function combine(n, k) {
  const result = [];

  function backtrack(start, current) {
    if (current.length === k) {
      result.push([...current]);
      return;
    }

    // Pruning: we need (k - current.length) more elements
    // so we can only start up to n - (k - current.length) + 1
    const remaining = k - current.length;
    const limit = n - remaining + 1;

    for (let i = start; i <= limit; i++) {
      current.push(i);
      backtrack(i + 1, current);
      current.pop();
    }
  }

  backtrack(1, []);
  return result;
}
