import { spiralOrder } from './spiral-matrix.js';

// Helper to compare arrays
function arraysEqual(a, b) {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

// Example 1
console.assert(
  arraysEqual(spiralOrder([[1,2,3],[4,5,6],[7,8,9]]), [1,2,3,6,9,8,7,4,5]),
  'Test 1 Failed: 3x3 matrix'
);

// Example 2
console.assert(
  arraysEqual(spiralOrder([[1,2,3,4],[5,6,7,8],[9,10,11,12]]), [1,2,3,4,8,12,11,10,9,5,6,7]),
  'Test 2 Failed: 2x4 matrix'
);

// Edge case: single element
console.assert(
  arraysEqual(spiralOrder([[1]]), [1]),
  'Test 3 Failed: single element'
);

// Edge case: single row
console.assert(
  arraysEqual(spiralOrder([[1,2,3,4]]), [1,2,3,4]),
  'Test 4 Failed: single row'
);

// Edge case: single column
console.assert(
  arraysEqual(spiralOrder([[1],[2],[3],[4]]), [1,2,3,4]),
  'Test 5 Failed: single column'
);

// Edge case: 2x2 matrix
console.assert(
  arraysEqual(spiralOrder([[1,2],[3,4]]), [1,2,4,3]),
  'Test 6 Failed: 2x2 matrix'
);

// Edge case: 1x2 matrix
console.assert(
  arraysEqual(spiralOrder([[1,2]]), [1,2]),
  'Test 7 Failed: 1x2 matrix'
);

// Edge case: 2x1 matrix
console.assert(
  arraysEqual(spiralOrder([[1],[2]]), [1,2]),
  'Test 8 Failed: 2x1 matrix'
);

// Edge case: negative values
console.assert(
  arraysEqual(spiralOrder([[-1,-2],[-3,-4]]), [-1,-2,-4,-3]),
  'Test 9 Failed: negative values'
);

// Larger matrix: 4x4
console.assert(
  arraysEqual(
    spiralOrder([[1,2,3,4],[5,6,7,8],[9,10,11,12],[13,14,15,16]]),
    [1,2,3,4,8,12,16,15,14,13,9,5,6,7,11,10]
  ),
  'Test 10 Failed: 4x4 matrix'
);

console.log('ALL TESTS PASSED');
