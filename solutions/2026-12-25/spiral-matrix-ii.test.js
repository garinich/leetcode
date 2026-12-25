import { generateMatrix } from './spiral-matrix-ii.js';

// Helper to compare 2D arrays
function arraysEqual(a, b) {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i].length !== b[i].length) return false;
    for (let j = 0; j < a[i].length; j++) {
      if (a[i][j] !== b[i][j]) return false;
    }
  }
  return true;
}

// Example 1: n = 3
const result1 = generateMatrix(3);
const expected1 = [[1,2,3],[8,9,4],[7,6,5]];
console.assert(
  arraysEqual(result1, expected1),
  `Test 1 failed: ${JSON.stringify(result1)} !== ${JSON.stringify(expected1)}`
);

// Example 2: n = 1
const result2 = generateMatrix(1);
const expected2 = [[1]];
console.assert(
  arraysEqual(result2, expected2),
  `Test 2 failed: ${JSON.stringify(result2)} !== ${JSON.stringify(expected2)}`
);

// Edge case: n = 2
const result3 = generateMatrix(2);
const expected3 = [[1,2],[4,3]];
console.assert(
  arraysEqual(result3, expected3),
  `Test 3 failed: ${JSON.stringify(result3)} !== ${JSON.stringify(expected3)}`
);

// Edge case: n = 4
const result4 = generateMatrix(4);
const expected4 = [
  [1,  2,  3,  4],
  [12, 13, 14,  5],
  [11, 16, 15,  6],
  [10,  9,  8,  7]
];
console.assert(
  arraysEqual(result4, expected4),
  `Test 4 failed: ${JSON.stringify(result4)} !== ${JSON.stringify(expected4)}`
);

// Edge case: n = 5
const result5 = generateMatrix(5);
const expected5 = [
  [1,  2,  3,  4,  5],
  [16, 17, 18, 19,  6],
  [15, 24, 25, 20,  7],
  [14, 23, 22, 21,  8],
  [13, 12, 11, 10,  9]
];
console.assert(
  arraysEqual(result5, expected5),
  `Test 5 failed: ${JSON.stringify(result5)} !== ${JSON.stringify(expected5)}`
);

// Verify all values from 1 to n^2 are present
function verifySpiral(matrix, n) {
  const flat = matrix.flat().sort((a, b) => a - b);
  for (let i = 0; i < n * n; i++) {
    if (flat[i] !== i + 1) return false;
  }
  return true;
}

const result6 = generateMatrix(20);
console.assert(
  verifySpiral(result6, 20),
  'Test 6 failed: n=20 matrix does not contain all values from 1 to 400'
);

console.log("ALL TESTS PASSED");
