// Search a 2D Matrix — Medium
// https://leetcode.com/problems/search-a-2d-matrix/

/**
 * Search a 2D Matrix
 *
 * Approach:
 * Since each row is sorted and the first element of each row is greater than
 * the last element of the previous row, the entire matrix can be treated as
 * a single sorted 1D array of m*n elements.
 *
 * We perform binary search on this virtual 1D array:
 * - mid index in 1D corresponds to matrix[Math.floor(mid/n)][mid%n]
 * - Compare matrix value at mid with target and adjust lo/hi accordingly
 *
 * Time Complexity: O(log(m * n))
 * Space Complexity: O(1)
 */

/**
 * @param {number[][]} matrix
 * @param {number} target
 * @return {boolean}
 */
export function searchMatrix(matrix, target) {
  const m = matrix.length;
  const n = matrix[0].length;

  let lo = 0;
  let hi = m * n - 1;

  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    const row = Math.floor(mid / n);
    const col = mid % n;
    const val = matrix[row][col];

    if (val === target) {
      return true;
    } else if (val < target) {
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }

  return false;
}
