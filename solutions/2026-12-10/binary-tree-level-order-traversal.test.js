import { levelOrder, buildTree } from './binary-tree-level-order-traversal.js';

// Helper to deep compare arrays
function arraysEqual(a, b) {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (!Array.isArray(a[i]) || !Array.isArray(b[i])) return false;
    if (a[i].length !== b[i].length) return false;
    for (let j = 0; j < a[i].length; j++) {
      if (a[i][j] !== b[i][j]) return false;
    }
  }
  return true;
}

// Example 1: [3,9,20,null,null,15,7] => [[3],[9,20],[15,7]]
const tree1 = buildTree([3, 9, 20, null, null, 15, 7]);
const result1 = levelOrder(tree1);
console.assert(
  arraysEqual(result1, [[3], [9, 20], [15, 7]]),
  `Test 1 failed: ${JSON.stringify(result1)}`
);

// Example 2: [1] => [[1]]
const tree2 = buildTree([1]);
const result2 = levelOrder(tree2);
console.assert(
  arraysEqual(result2, [[1]]),
  `Test 2 failed: ${JSON.stringify(result2)}`
);

// Example 3: [] => []
const tree3 = buildTree([]);
const result3 = levelOrder(tree3);
console.assert(
  arraysEqual(result3, []),
  `Test 3 failed: ${JSON.stringify(result3)}`
);

// Edge case: null root
const result4 = levelOrder(null);
console.assert(
  arraysEqual(result4, []),
  `Test 4 (null root) failed: ${JSON.stringify(result4)}`
);

// Edge case: single sided tree (left skewed)
const tree5 = buildTree([1, 2, null, 3, null, null, null]);
const result5 = levelOrder(tree5);
console.assert(
  arraysEqual(result5, [[1], [2], [3]]),
  `Test 5 (left skewed) failed: ${JSON.stringify(result5)}`
);

// Edge case: single sided tree (right skewed)
const tree6 = buildTree([1, null, 2, null, null, null, 3]);
const result6 = levelOrder(tree6);
console.assert(
  arraysEqual(result6, [[1], [2], [3]]),
  `Test 6 (right skewed) failed: ${JSON.stringify(result6)}`
);

// Edge case: complete binary tree
const tree7 = buildTree([1, 2, 3, 4, 5, 6, 7]);
const result7 = levelOrder(tree7);
console.assert(
  arraysEqual(result7, [[1], [2, 3], [4, 5, 6, 7]]),
  `Test 7 (complete tree) failed: ${JSON.stringify(result7)}`
);

// Edge case: negative values
const tree8 = buildTree([-1, -2, -3]);
const result8 = levelOrder(tree8);
console.assert(
  arraysEqual(result8, [[-1], [-2, -3]]),
  `Test 8 (negative values) failed: ${JSON.stringify(result8)}`
);

console.log('ALL TESTS PASSED');
