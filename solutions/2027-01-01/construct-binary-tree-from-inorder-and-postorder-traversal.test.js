import { buildTree, treeToArray } from './construct-binary-tree-from-inorder-and-postorder-traversal.js';

// Helper to compare arrays
function arraysEqual(a, b) {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

// Example 1: inorder = [9,3,15,20,7], postorder = [9,15,7,20,3]
// Expected output: [3,9,20,null,null,15,7]
{
  const inorder = [9, 3, 15, 20, 7];
  const postorder = [9, 15, 7, 20, 3];
  const root = buildTree(inorder, postorder);
  const result = treeToArray(root);
  const expected = [3, 9, 20, null, null, 15, 7];
  console.assert(
    arraysEqual(result, expected),
    `Test 1 failed: got ${JSON.stringify(result)}, expected ${JSON.stringify(expected)}`
  );
}

// Example 2: inorder = [-1], postorder = [-1]
// Expected output: [-1]
{
  const inorder = [-1];
  const postorder = [-1];
  const root = buildTree(inorder, postorder);
  const result = treeToArray(root);
  const expected = [-1];
  console.assert(
    arraysEqual(result, expected),
    `Test 2 failed: got ${JSON.stringify(result)}, expected ${JSON.stringify(expected)}`
  );
}

// Edge case: single node with value 0
{
  const inorder = [0];
  const postorder = [0];
  const root = buildTree(inorder, postorder);
  const result = treeToArray(root);
  const expected = [0];
  console.assert(
    arraysEqual(result, expected),
    `Test 3 failed: got ${JSON.stringify(result)}, expected ${JSON.stringify(expected)}`
  );
}

// Edge case: left-skewed tree [1,2,3]
// inorder: [1,2,3], postorder: [1,2,3] -> root=3, left subtree root=2, left=1
{
  const inorder = [1, 2, 3];
  const postorder = [1, 2, 3];
  const root = buildTree(inorder, postorder);
  // Tree: 3 -> left: 2 -> left: 1
  console.assert(root.val === 3, `Test 4a failed: root should be 3`);
  console.assert(root.left.val === 2, `Test 4b failed: root.left should be 2`);
  console.assert(root.left.left.val === 1, `Test 4c failed: root.left.left should be 1`);
  console.assert(root.right === null, `Test 4d failed: root.right should be null`);
}

// Edge case: right-skewed tree
// inorder: [1,2,3], postorder: [3,2,1] -> root=1, right=2, right.right=3
{
  const inorder = [1, 2, 3];
  const postorder = [3, 2, 1];
  const root = buildTree(inorder, postorder);
  console.assert(root.val === 1, `Test 5a failed: root should be 1`);
  console.assert(root.right.val === 2, `Test 5b failed: root.right should be 2`);
  console.assert(root.right.right.val === 3, `Test 5c failed: root.right.right should be 3`);
  console.assert(root.left === null, `Test 5d failed: root.left should be null`);
}

// Edge case: two nodes
// inorder: [1,2], postorder: [1,2] -> root=2, left=1
{
  const inorder = [1, 2];
  const postorder = [1, 2];
  const root = buildTree(inorder, postorder);
  console.assert(root.val === 2, `Test 6a failed: root should be 2`);
  console.assert(root.left.val === 1, `Test 6b failed: root.left should be 1`);
  console.assert(root.right === null, `Test 6c failed: root.right should be null`);
}

// Edge case: balanced tree with 7 nodes
// Inorder:   [4,2,5,1,6,3,7]
// Postorder: [4,5,2,6,7,3,1]
// Expected tree:      1
//                   /   \
//                  2     3
//                 / \   / \
//                4   5 6   7
{
  const inorder = [4, 2, 5, 1, 6, 3, 7];
  const postorder = [4, 5, 2, 6, 7, 3, 1];
  const root = buildTree(inorder, postorder);
  const result = treeToArray(root);
  const expected = [1, 2, 3, 4, 5, 6, 7];
  console.assert(
    arraysEqual(result, expected),
    `Test 7 failed: got ${JSON.stringify(result)}, expected ${JSON.stringify(expected)}`
  );
}

console.log('ALL TESTS PASSED');
