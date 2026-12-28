import { searchMatrix } from './search-a-2d-matrix.js';

// Example 1: target exists in matrix
console.assert(
  searchMatrix([[1,3,5,7],[10,11,16,20],[23,30,34,60]], 3) === true,
  'Example 1 failed'
);

// Example 2: target does not exist
console.assert(
  searchMatrix([[1,3,5,7],[10,11,16,20],[23,30,34,60]], 13) === false,
  'Example 2 failed'
);

// Edge case: single element matrix, target found
console.assert(
  searchMatrix([[5]], 5) === true,
  'Single element found failed'
);

// Edge case: single element matrix, target not found
console.assert(
  searchMatrix([[5]], 3) === false,
  'Single element not found failed'
);

// Edge case: target is the first element
console.assert(
  searchMatrix([[1,3,5,7],[10,11,16,20],[23,30,34,60]], 1) === true,
  'First element failed'
);

// Edge case: target is the last element
console.assert(
  searchMatrix([[1,3,5,7],[10,11,16,20],[23,30,34,60]], 60) === true,
  'Last element failed'
);

// Edge case: target less than all elements
console.assert(
  searchMatrix([[1,3,5,7],[10,11,16,20],[23,30,34,60]], 0) === false,
  'Less than all elements failed'
);

// Edge case: target greater than all elements
console.assert(
  searchMatrix([[1,3,5,7],[10,11,16,20],[23,30,34,60]], 100) === false,
  'Greater than all elements failed'
);

// Edge case: single row matrix
console.assert(
  searchMatrix([[1,3,5,7,9,11]], 7) === true,
  'Single row found failed'
);

console.assert(
  searchMatrix([[1,3,5,7,9,11]], 6) === false,
  'Single row not found failed'
);

// Edge case: single column matrix
console.assert(
  searchMatrix([[1],[3],[5],[7],[9]], 5) === true,
  'Single column found failed'
);

console.assert(
  searchMatrix([[1],[3],[5],[7],[9]], 4) === false,
  'Single column not found failed'
);

// Edge case: target at boundary between rows
console.assert(
  searchMatrix([[1,3,5,7],[10,11,16,20],[23,30,34,60]], 10) === true,
  'First element of second row failed'
);

console.assert(
  searchMatrix([[1,3,5,7],[10,11,16,20],[23,30,34,60]], 7) === true,
  'Last element of first row failed'
);

console.assert(
  searchMatrix([[1,3,5,7],[10,11,16,20],[23,30,34,60]], 8) === false,
  'Between rows failed'
);

console.log('ALL TESTS PASSED');
