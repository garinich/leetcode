import { deleteDuplicates, buildList, listToArray } from './remove-duplicates-from-sorted-list-ii.js';

function arraysEqual(a, b) {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

// Example 1: [1,2,3,3,4,4,5] -> [1,2,5]
const result1 = listToArray(deleteDuplicates(buildList([1, 2, 3, 3, 4, 4, 5])));
console.assert(arraysEqual(result1, [1, 2, 5]), `Test 1 failed: ${JSON.stringify(result1)}`);

// Example 2: [1,1,1,2,3] -> [2,3]
const result2 = listToArray(deleteDuplicates(buildList([1, 1, 1, 2, 3])));
console.assert(arraysEqual(result2, [2, 3]), `Test 2 failed: ${JSON.stringify(result2)}`);

// Edge case: Empty list
const result3 = listToArray(deleteDuplicates(null));
console.assert(arraysEqual(result3, []), `Test 3 failed: ${JSON.stringify(result3)}`);

// Edge case: Single node
const result4 = listToArray(deleteDuplicates(buildList([1])));
console.assert(arraysEqual(result4, [1]), `Test 4 failed: ${JSON.stringify(result4)}`);

// Edge case: All duplicates
const result5 = listToArray(deleteDuplicates(buildList([1, 1, 1, 1])));
console.assert(arraysEqual(result5, []), `Test 5 failed: ${JSON.stringify(result5)}`);

// Edge case: No duplicates
const result6 = listToArray(deleteDuplicates(buildList([1, 2, 3, 4, 5])));
console.assert(arraysEqual(result6, [1, 2, 3, 4, 5]), `Test 6 failed: ${JSON.stringify(result6)}`);

// Edge case: Duplicates at the beginning
const result7 = listToArray(deleteDuplicates(buildList([1, 1, 2, 3])));
console.assert(arraysEqual(result7, [2, 3]), `Test 7 failed: ${JSON.stringify(result7)}`);

// Edge case: Duplicates at the end
const result8 = listToArray(deleteDuplicates(buildList([1, 2, 3, 3])));
console.assert(arraysEqual(result8, [1, 2]), `Test 8 failed: ${JSON.stringify(result8)}`);

// Edge case: Two nodes, both duplicates
const result9 = listToArray(deleteDuplicates(buildList([1, 1])));
console.assert(arraysEqual(result9, []), `Test 9 failed: ${JSON.stringify(result9)}`);

// Edge case: Two nodes, no duplicates
const result10 = listToArray(deleteDuplicates(buildList([1, 2])));
console.assert(arraysEqual(result10, [1, 2]), `Test 10 failed: ${JSON.stringify(result10)}`);

// Edge case: Multiple separate duplicate groups
const result11 = listToArray(deleteDuplicates(buildList([1, 1, 2, 3, 3, 4, 5, 5])));
console.assert(arraysEqual(result11, [2, 4]), `Test 11 failed: ${JSON.stringify(result11)}`);

console.log('ALL TESTS PASSED');
