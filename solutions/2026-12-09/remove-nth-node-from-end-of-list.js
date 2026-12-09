// Remove Nth Node From End of List — Medium
// https://leetcode.com/problems/remove-nth-node-from-end-of-list/

/**
 * Remove Nth Node From End of List
 *
 * Approach: Two-pointer technique (one pass)
 * - Use a dummy node to handle edge cases (e.g., removing the head)
 * - Move a 'fast' pointer n+1 steps ahead from the dummy node
 * - Then move both 'fast' and 'slow' pointers until 'fast' reaches null
 * - At this point, 'slow' is just before the node to remove
 * - Skip the target node by updating slow.next
 *
 * Time Complexity: O(sz) - single pass through the list
 * Space Complexity: O(1) - only pointers used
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
 * Helper to build a linked list from an array.
 * @param {number[]} arr
 * @returns {ListNode|null}
 */
export function buildList(arr) {
  if (!arr || arr.length === 0) return null;
  const dummy = new ListNode(0);
  let cur = dummy;
  for (const val of arr) {
    cur.next = new ListNode(val);
    cur = cur.next;
  }
  return dummy.next;
}

/**
 * Helper to convert a linked list to an array.
 * @param {ListNode|null} head
 * @returns {number[]}
 */
export function listToArray(head) {
  const result = [];
  let cur = head;
  while (cur !== null) {
    result.push(cur.val);
    cur = cur.next;
  }
  return result;
}

/**
 * Remove the nth node from the end of the linked list.
 * @param {ListNode|null} head
 * @param {number} n
 * @returns {ListNode|null}
 */
export function removeNthFromEnd(head, n) {
  const dummy = new ListNode(0);
  dummy.next = head;

  let fast = dummy;
  let slow = dummy;

  // Move fast pointer n+1 steps ahead
  for (let i = 0; i <= n; i++) {
    fast = fast.next;
  }

  // Move both pointers until fast reaches null
  while (fast !== null) {
    fast = fast.next;
    slow = slow.next;
  }

  // Remove the nth node from end
  slow.next = slow.next.next;

  return dummy.next;
}
