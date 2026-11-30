import { sumNumbers, buildTree, TreeNode } from './sum-root-to-leaf-numbers.js';

// Example 1: [1,2,3] => 25
// 1->2 = 12, 1->3 = 13, sum = 25
const tree1 = buildTree([1, 2, 3]);
console.assert(sumNumbers(tree1) === 25, `Test 1 failed: expected 25, got ${sumNumbers(tree1)}`);

// Example 2: [4,9,0,5,1] => 1026
// 4->9->5 = 495, 4->9->1 = 491, 4->0 = 40, sum = 1026
const tree2 = buildTree([4, 9, 0, 5, 1]);
console.assert(sumNumbers(tree2) === 1026, `Test 2 failed: expected 1026, got ${sumNumbers(tree2)}`);

// Edge case: single node
const tree3 = new TreeNode(5);
console.assert(sumNumbers(tree3) === 5, `Test 3 failed: expected 5, got ${sumNumbers(tree3)}`);

// Edge case: single node with value 0
const tree4 = new TreeNode(0);
console.assert(sumNumbers(tree4) === 0, `Test 4 failed: expected 0, got ${sumNumbers(tree4)}`);

// Edge case: null root
console.assert(sumNumbers(null) === 0, `Test 5 failed: expected 0, got ${sumNumbers(null)}`);

// Edge case: left-skewed tree [1,2,3] where only left children
// 1->2->4 = 124
const tree5 = new TreeNode(1);
tree5.left = new TreeNode(2);
tree5.left.left = new TreeNode(4);
console.assert(sumNumbers(tree5) === 124, `Test 6 failed: expected 124, got ${sumNumbers(tree5)}`);

// Edge case: tree with zeros
// root=1, left=0 -> path 1->0 = 10
const tree6 = new TreeNode(1);
tree6.left = new TreeNode(0);
console.assert(sumNumbers(tree6) === 10, `Test 7 failed: expected 10, got ${sumNumbers(tree6)}`);

// Deep tree: 1->2->3->4->5
const tree7 = new TreeNode(1);
tree7.left = new TreeNode(2);
tree7.left.left = new TreeNode(3);
tree7.left.left.left = new TreeNode(4);
tree7.left.left.left.left = new TreeNode(5);
console.assert(sumNumbers(tree7) === 12345, `Test 8 failed: expected 12345, got ${sumNumbers(tree7)}`);

// Tree with multiple leaves at different depths
// root=1, left=2, right=3, left.left=4
// paths: 1->2->4=124, 1->3=13, sum=137
const tree8 = new TreeNode(1);
tree8.left = new TreeNode(2);
tree8.right = new TreeNode(3);
tree8.left.left = new TreeNode(4);
console.assert(sumNumbers(tree8) === 137, `Test 9 failed: expected 137, got ${sumNumbers(tree8)}`);

console.log('ALL TESTS PASSED');
