// Spiral Matrix — Medium
// https://leetcode.com/problems/spiral-matrix/

/**
 * Spiral Matrix
 *
 * Approach:
 * Use four boundary pointers (top, bottom, left, right) to track the current
 * spiral layer. Traverse right along the top row, down along the right column,
 * left along the bottom row, and up along the left column. After each traversal,
 * shrink the corresponding boundary inward. Repeat until all elements are visited.
 *
 * Time Complexity: O(m * n) — every element is visited exactly once
 * Space Complexity: O(1) — excluding the output array
 */

/**
 * @param {number[][]} matrix
 * @return {number[]}
 */
export function spiralOrder(matrix) {
  const result = [];
  if (!matrix || matrix.length === 0) return result;

  let top = 0;
  let bottom = matrix.length - 1;
  let left = 0;
  let right = matrix[0].length - 1;

  while (top <= bottom && left <= right) {
    // Traverse right along the top row
    for (let col = left; col <= right; col++) {
      result.push(matrix[top][col]);
    }
    top++;

    // Traverse down along the right column
    for (let row = top; row <= bottom; row++) {
      result.push(matrix[row][right]);
    }
    right--;

    // Traverse left along the bottom row (if still valid)
    if (top <= bottom) {
      for (let col = right; col >= left; col--) {
        result.push(matrix[bottom][col]);
      }
      bottom--;
    }

    // Traverse up along the left column (if still valid)
    if (left <= right) {
      for (let row = bottom; row >= top; row--) {
        result.push(matrix[row][left]);
      }
      left++;
    }
  }

  return result;
}
