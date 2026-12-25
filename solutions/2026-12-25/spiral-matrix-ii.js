// Spiral Matrix II — Medium
// https://leetcode.com/problems/spiral-matrix-ii/

/**
 * Spiral Matrix II
 *
 * Approach:
 * Use boundary tracking with four pointers: top, bottom, left, right.
 * Fill the matrix layer by layer moving in spiral order:
 * - Left to right across the top row
 * - Top to bottom down the right column
 * - Right to left across the bottom row
 * - Bottom to top up the left column
 * After each direction, shrink the corresponding boundary.
 * Continue until all n^2 elements are placed.
 *
 * Time Complexity: O(n^2) - we fill every cell exactly once
 * Space Complexity: O(n^2) - for the output matrix
 */

/**
 * @param {number} n
 * @return {number[][]}
 */
export function generateMatrix(n) {
  // Initialize n x n matrix with zeros
  const matrix = Array.from({ length: n }, () => new Array(n).fill(0));

  let top = 0;
  let bottom = n - 1;
  let left = 0;
  let right = n - 1;
  let num = 1;

  while (num <= n * n) {
    // Fill top row: left to right
    for (let col = left; col <= right && num <= n * n; col++) {
      matrix[top][col] = num++;
    }
    top++;

    // Fill right column: top to bottom
    for (let row = top; row <= bottom && num <= n * n; row++) {
      matrix[row][right] = num++;
    }
    right--;

    // Fill bottom row: right to left
    for (let col = right; col >= left && num <= n * n; col--) {
      matrix[bottom][col] = num++;
    }
    bottom--;

    // Fill left column: bottom to top
    for (let row = bottom; row >= top && num <= n * n; row--) {
      matrix[row][left] = num++;
    }
    left++;
  }

  return matrix;
}
