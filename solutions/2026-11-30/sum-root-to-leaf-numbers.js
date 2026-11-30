// Sum Root to Leaf Numbers — Medium
// https://leetcode.com/problems/sum-root-to-leaf-numbers/

/**
 * Sum Root to Leaf Numbers
 *
 * Approach: DFS (Depth-First Search) traversal
 * - Traverse the tree recursively, keeping track of the current number formed
 *   from root to the current node.
 * - At each node, multiply the current number by 10 and add the node's value.
 * - When we reach a leaf node, add the current number to the total sum.
 * - Return the accumulated sum from left and right subtrees.
 *
 * Time Complexity: O(n) - we visit each node exactly once
 * Space Complexity: O(h) - where h is the height of the tree (recursion stack)
 *                   O(log n) for balanced tree, O(n) worst case for skewed tree
 */

/**
 * Definition for a binary tree node.
 */
class TreeNode {
  constructor(val, left, right) {
    this.val = val === undefined ? 0 : val;
    this.left = left === undefined ? null : left;
    this.right = right === undefined ? null : right;
  }
}

/**
 * @param {TreeNode} root
 * @return {number}
 */
export function sumNumbers(root) {
  function dfs(node, currentNum) {
    if (node === null) return 0;

    currentNum = currentNum * 10 + node.val;

    // If it's a leaf node, return the current number
    if (node.left === null && node.right === null) {
      return currentNum;
    }

    // Recurse on left and right subtrees
    return dfs(node.left, currentNum) + dfs(node.right, currentNum);
  }

  return dfs(root, 0);
}

/**
 * Helper function to build a tree from an array (level-order)
 * @param {Array} arr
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

export { TreeNode };
