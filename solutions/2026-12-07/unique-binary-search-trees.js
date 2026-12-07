// Unique Binary Search Trees — Medium
// https://leetcode.com/problems/unique-binary-search-trees/

/**
 * Unique Binary Search Trees
 *
 * Approach: Dynamic Programming using Catalan Numbers
 * 
 * For a BST with nodes 1..n, if we pick i as root:
 * - Left subtree has (i-1) nodes → G(i-1) unique BSTs
 * - Right subtree has (n-i) nodes → G(n-i) unique BSTs
 * - Total for root i: G(i-1) * G(n-i)
 *
 * So: G(n) = sum of G(i-1) * G(n-i) for i from 1 to n
 * Base cases: G(0) = 1, G(1) = 1
 *
 * This is the nth Catalan number: C(n) = (2n)! / ((n+1)! * n!)
 *
 * Time Complexity: O(n²) - filling dp array with nested loop
 * Space Complexity: O(n) - dp array of size n+1
 */

/**
 * @param {number} n
 * @return {number}
 */
export function numTrees(n) {
  // dp[i] = number of unique BSTs with i nodes
  const dp = new Array(n + 1).fill(0);
  
  // Base cases
  dp[0] = 1; // empty tree
  dp[1] = 1; // single node tree
  
  // Fill dp table
  for (let nodes = 2; nodes <= n; nodes++) {
    for (let root = 1; root <= nodes; root++) {
      // root divides into left (root-1 nodes) and right (nodes-root nodes)
      dp[nodes] += dp[root - 1] * dp[nodes - root];
    }
  }
  
  return dp[n];
}
