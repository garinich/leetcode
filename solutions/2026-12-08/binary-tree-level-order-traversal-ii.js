// Binary Tree Level Order Traversal II — Medium
// https://leetcode.com/problems/binary-tree-level-order-traversal-ii/

/**
 * Binary Tree Level Order Traversal II
 *
 * Approach:
 * - Use BFS (Breadth-First Search) with a queue to traverse the tree level by level.
 * - For each level, collect all node values into an array.
 * - After processing all levels, reverse the result array to get bottom-up order.
 *
 * Time Complexity: O(n) where n is the number of nodes in the tree.
 * Space Complexity: O(n) for the queue and result array.
 */

/**
 * Definition for a binary tree node.
 */
class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

/**
 * @param {TreeNode} root
 * @return {number[][]}
 */
export function levelOrderBottom(root) {
  if (!root) return [];

  const result = [];
  const queue = [root];

  while (queue.length > 0) {
    const levelSize = queue.length;
    const levelValues = [];

    for (let i = 0; i < levelSize; i++) {
      const node = queue.shift();
      levelValues.push(node.val);

      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }

    result.push(levelValues);
  }

  return result.reverse();
}

/**
 * Helper function to build a binary tree from an array representation.
 * @param {(number|null)[]} arr
 * @returns {TreeNode|null}
 */
export function buildTree(arr) {
  if (!arr || arr.length === 0) return null;

  const root = new TreeNode(arr[0]);
  const queue = [root];
  let i = 1;

  while (queue.length > 0 && i < arr.length) {
    const node = queue.shift();

    if (i < arr.length && arr[i] !== null) {
      node.left = new TreeNode(arr[i]);
      queue.push(node.left);
    }
    i++;

    if (i < arr.length && arr[i] !== null) {
      node.right = new TreeNode(arr[i]);
      queue.push(node.right);
    }
    i++;
  }

  return root;
}
