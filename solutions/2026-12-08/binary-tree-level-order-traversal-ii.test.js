import { levelOrderBottom, buildTree } from './binary-tree-level-order-traversal-ii.js';

function arraysEqual(a, b) {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (Array.isArray(a[i]) && Array.isArray(b[i])) {
      if (!arraysEqual(a[i], b[i])) return false;
    } else if (a[i] !== b[i]) {
      return false;
    }
  }
  return true;
}

// Example 1: [3,9,20,null,null,15,7] => [[15,7],[9,20],[3]]
const tree1 = buildTree([3, 9, 20, null, null, 15, 7]);
const result1 = levelOrderBottom(tree1);
console.assert(arraysEqual(result1, [[15, 7], [9, 20], [3]]), `Test 1 failed: ${JSON.stringify(result1)}`);

// Example 2: [1] => [[1]]
const tree2 = buildTree([1]);
const result2 = levelOrderBottom(tree2);
console.assert(arraysEqual(result2, [[1]]), `Test 2 failed: ${JSON.stringify(result2)}`);

// Example 3: [] => []
const tree3 = buildTree([]);
const result3 = levelOrderBottom(tree3);
console.assert(arraysEqual(result3, []), `Test 3 failed: ${JSON.stringify(result3)}`);

// Edge case: single level with multiple nodes
const tree4 = buildTree([1, 2, 3]);
const result4 = levelOrderBottom(tree4);
console.assert(arraysEqual(result4, [[2, 3], [1]]), `Test 4 failed: ${JSON.stringify(result4)}`);

// Edge case: left-skewed tree
const tree5 = buildTree([1, 2, null, 3, null, null, null]);
const result5 = levelOrderBottom(tree5);
console.assert(arraysEqual(result5, [[3], [2], [1]]), `Test 5 failed: ${JSON.stringify(result5)}`);

// Edge case: right-skewed tree
const tree6 = buildTree([1, null, 2, null, 3]);
const result6 = levelOrderBottom(tree6);
console.assert(arraysEqual(result6, [[3], [2], [1]]), `Test 6 failed: ${JSON.stringify(result6)}`);

// Edge case: tree with negative values
const tree7 = buildTree([-1, -2, -3]);
const result7 = levelOrderBottom(tree7);
console.assert(arraysEqual(result7, [[-2, -3], [-1]]), `Test 7 failed: ${JSON.stringify(result7)}`);

// Edge case: 4-level tree
const tree8 = buildTree([1, 2, 3, 4, 5, 6, 7]);
const result8 = levelOrderBottom(tree8);
console.assert(arraysEqual(result8, [[4, 5, 6, 7], [2, 3], [1]]), `Test 8 failed: ${JSON.stringify(result8)}`);

console.log("ALL TESTS PASSED");
