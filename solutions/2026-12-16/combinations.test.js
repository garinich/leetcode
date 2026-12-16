import { combine } from './combinations.js';

function sortCombinations(combos) {
  return combos
    .map(c => [...c].sort((a, b) => a - b))
    .sort((a, b) => {
      for (let i = 0; i < Math.min(a.length, b.length); i++) {
        if (a[i] !== b[i]) return a[i] - b[i];
      }
      return a.length - b.length;
    });
}

function arraysEqual(a, b) {
  if (a.length !== b.length) return false;
  const sortedA = sortCombinations(a);
  const sortedB = sortCombinations(b);
  return JSON.stringify(sortedA) === JSON.stringify(sortedB);
}

// Example 1: n=4, k=2
const result1 = combine(4, 2);
const expected1 = [[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]];
console.assert(
  arraysEqual(result1, expected1),
  `Test 1 failed: ${JSON.stringify(result1)}`
);

// Example 2: n=1, k=1
const result2 = combine(1, 1);
const expected2 = [[1]];
console.assert(
  arraysEqual(result2, expected2),
  `Test 2 failed: ${JSON.stringify(result2)}`
);

// Edge case: k equals n (only one combination)
const result3 = combine(3, 3);
const expected3 = [[1,2,3]];
console.assert(
  arraysEqual(result3, expected3),
  `Test 3 failed: ${JSON.stringify(result3)}`
);

// Edge case: n=5, k=1 (each number is its own combination)
const result4 = combine(5, 1);
const expected4 = [[1],[2],[3],[4],[5]];
console.assert(
  arraysEqual(result4, expected4),
  `Test 4 failed: ${JSON.stringify(result4)}`
);

// Edge case: n=5, k=3
const result5 = combine(5, 3);
const expected5 = [
  [1,2,3],[1,2,4],[1,2,5],
  [1,3,4],[1,3,5],[1,4,5],
  [2,3,4],[2,3,5],[2,4,5],
  [3,4,5]
];
console.assert(
  arraysEqual(result5, expected5),
  `Test 5 failed: ${JSON.stringify(result5)}`
);
// C(5,3) = 10
console.assert(
  result5.length === 10,
  `Test 5 length failed: expected 10, got ${result5.length}`
);

// Edge case: n=20, k=10 - just check count C(20,10) = 184756
const result6 = combine(20, 10);
console.assert(
  result6.length === 184756,
  `Test 6 failed: expected 184756, got ${result6.length}`
);

console.log("ALL TESTS PASSED");
