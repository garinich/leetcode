// Construct Binary Tree from Inorder and Postorder Traversal — Medium
// https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/

/**
 * Construct Binary Tree from Inorder and Postorder Traversal
 *
 * Approach:
 * - The last element of postorder array is always the root of the tree/subtree.
 * - Find the root's index in inorder array to split into left and right subtrees.
 * - Elements to the left of root in inorder are in the left subtree.
 * - Elements to the right of root in inorder are in the right subtree.
 * - Recursively build left and right subtrees.
 * - Use a HashMap for O(1) lookup of root index in inorder array.
 *
 * Time Complexity: O(n) - each node is processed once
 * Space Complexity: O(n) - for the HashMap and recursion stack
 */

/**
 * Definition for a binary tree node.
 */
export class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

/**
 * @param {number[]} inorder
 * @param {number[]} postorder
 * @return {TreeNode}
 */
export function buildTree(inorder, postorder) {
  // Build a map for quick index lookup in inorder array
  const inorderMap = new Map();
  for (let i = 0; i < inorder.length; i++) {
    inorderMap.set(inorder[i], i);
  }

  let postIndex = postorder.length - 1;

  function helper(inLeft, inRight) {
    // Base case: no elements to construct subtree
    if (inLeft > inRight) return null;

    // The current root is the last element in remaining postorder
    const rootVal = postorder[postIndex];
    postIndex--;

    const root = new TreeNode(rootVal);

    // Find root's index in inorder
    const inIndex = inorderMap.get(rootVal);

    // IMPORTANT: Build right subtree before left subtree
    // because we're consuming postorder from right to left
    root.right = helper(inIndex + 1, inRight);
    root.left = helper(inLeft, inIndex - 1);

    return root;
  }

  return helper(0, inorder.length - 1);
}

/**
 * Helper to serialize tree to array (level-order) for comparison
 * @param {TreeNode} root
 * @return {(number|null)[]}
 */
export function treeToArray(root) {
  if (!root) return [];
  const result = [];
  const queue = [root];
  while (queue.length > 0) {
    const node = queue.shift();
    if (node === null) {
      result.push(null);
    } else {
      result.push(node.val);
      queue.push(node.left);
      queue.push(node.right);
    }
  }
  // Remove trailing nulls
  while (result.length > 0 && result[result.length - 1] === null) {
    result.pop();
  }
  return result;
}
