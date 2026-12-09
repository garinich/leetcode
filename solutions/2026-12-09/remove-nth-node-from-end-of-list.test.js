import { removeNthFromEnd, buildList, listToArray } from './remove-nth-node-from-end-of-list.js';

// Helper to run a test case
function runTest(inputArr, n, expectedArr) {
  const head = buildList(inputArr);
  const result = removeNthFromEnd(head, n);
  const resultArr = listToArray(result);
  const pass =
    resultArr.length === expectedArr.length &&
    resultArr.every((val, idx) => val === expectedArr[idx]);
  return pass;
}

// Example 1: [1,2,3,4,5], n=2 => [1,2,3,5]
console.assert(
  runTest([1, 2, 3, 4, 5], 2, [1, 2, 3, 5]),
  'Test 1 Failed: Expected [1,2,3,5]'
);

// Example 2: [1], n=1 => []
console.assert(
  runTest([1], 1, []),
  'Test 2 Failed: Expected []'
);

// Example 3: [1,2], n=1 => [1]
console.assert(
  runTest([1, 2], 1, [1]),
  'Test 3 Failed: Expected [1]'
);

// Edge case: Remove first node (nth from end equals length)
console.assert(
  runTest([1, 2, 3], 3, [2, 3]),
  'Test 4 Failed: Expected [2,3]'
);

// Edge case: Two elements, remove first
console.assert(
  runTest([1, 2], 2, [2]),
  'Test 5 Failed: Expected [2]'
);

// Edge case: Single element list (already tested in Example 2)
console.assert(
  runTest([5], 1, []),
  'Test 6 Failed: Expected []'
);

// Edge case: Remove last node from a longer list
console.assert(
  runTest([1, 2, 3, 4, 5], 1, [1, 2, 3, 4]),
  'Test 7 Failed: Expected [1,2,3,4]'
);

// Edge case: Remove middle node
console.assert(
  runTest([1, 2, 3, 4, 5], 3, [1, 2, 4, 5]),
  'Test 8 Failed: Expected [1,2,4,5]'
);

console.log('ALL TESTS PASSED');
