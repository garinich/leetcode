// Remove Duplicates from Sorted List II — Medium
// https://leetcode.com/problems/remove-duplicates-from-sorted-list-ii/

/**
 * Remove Duplicates from Sorted List II
 *
 * Approach:
 * Use a dummy node before the head to handle edge cases where the head itself
 * needs to be removed. Use two pointers:
 * - `prev`: the last confirmed non-duplicate node
 * - `curr`: the current node being examined
 *
 * For each group of nodes with the same value, check if there are duplicates.
 * If duplicates exist, skip all nodes with that value by moving `curr` past them
 * and updating `prev.next` to skip the entire group.
 * If no duplicate, advance `prev` to `curr` normally.
 *
 * Time Complexity: O(n) - single pass through the list
 * Space Complexity: O(1) - only pointer variables used
 */

/**
 * Definition for singly-linked list node.
 */
export class ListNode {
  constructor(val = 0, next = null) {
    this.val = val;
    this.next = next;
  }
}

/**
 * @param {ListNode} head
 * @return {ListNode}
 */
export function deleteDuplicates(head) {
  const dummy = new ListNode(0, head);
  let prev = dummy;
  let curr = head;

  while (curr !== null) {
    // Check if current node has duplicates
    if (curr.next !== null && curr.val === curr.next.val) {
      // Skip all nodes with the same value
      const dupVal = curr.val;
      while (curr !== null && curr.val === dupVal) {
        curr = curr.next;
      }
      // Connect prev to the node after all duplicates
      prev.next = curr;
    } else {
      // No duplicate, move prev forward
      prev = curr;
      curr = curr.next;
    }
  }

  return dummy.next;
}

/**
 * Helper: Build a linked list from an array
 * @param {number[]} arr
 * @returns {ListNode|null}
 */
export function buildList(arr) {
  if (!arr || arr.length === 0) return null;
  const dummy = new ListNode(0);
  let curr = dummy;
  for (const val of arr) {
    curr.next = new ListNode(val);
    curr = curr.next;
  }
  return dummy.next;
}

/**
 * Helper: Convert a linked list to an array
 * @param {ListNode|null} head
 * @returns {number[]}
 */
export function listToArray(head) {
  const result = [];
  let curr = head;
  while (curr !== null) {
    result.push(curr.val);
    curr = curr.next;
  }
  return result;
}
