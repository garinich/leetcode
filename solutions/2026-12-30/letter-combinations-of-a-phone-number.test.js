import { letterCombinations } from './letter-combinations-of-a-phone-number.js';

// Helper: check if two arrays contain the same elements (order-independent)
function arraysMatch(a, b) {
  if (a.length !== b.length) return false;
  const sortedA = [...a].sort();
  const sortedB = [...b].sort();
  return sortedA.every((val, i) => val === sortedB[i]);
}

// Example 1: digits = "23"
const result1 = letterCombinations("23");
const expected1 = ["ad","ae","af","bd","be","bf","cd","ce","cf"];
console.assert(
  arraysMatch(result1, expected1),
  `Test 1 failed: got ${JSON.stringify(result1)}`
);

// Example 2: digits = "2"
const result2 = letterCombinations("2");
const expected2 = ["a","b","c"];
console.assert(
  arraysMatch(result2, expected2),
  `Test 2 failed: got ${JSON.stringify(result2)}`
);

// Edge case: empty string
const result3 = letterCombinations("");
console.assert(
  result3.length === 0,
  `Test 3 (empty) failed: got ${JSON.stringify(result3)}`
);

// Edge case: single digit "9" (4 letters: wxyz)
const result4 = letterCombinations("9");
const expected4 = ["w","x","y","z"];
console.assert(
  arraysMatch(result4, expected4),
  `Test 4 failed: got ${JSON.stringify(result4)}`
);

// Edge case: single digit "7" (4 letters: pqrs)
const result5 = letterCombinations("7");
const expected5 = ["p","q","r","s"];
console.assert(
  arraysMatch(result5, expected5),
  `Test 5 failed: got ${JSON.stringify(result5)}`
);

// Edge case: three digits "234"
const result6 = letterCombinations("234");
console.assert(
  result6.length === 3 * 3 * 3, // 27 combinations
  `Test 6 (length) failed: got ${result6.length}`
);
console.assert(
  result6.every(s => s.length === 3),
  `Test 6 (string length) failed`
);

// Edge case: four digits "2345"
const result7 = letterCombinations("2345");
console.assert(
  result7.length === 3 * 3 * 3 * 3, // 81 combinations
  `Test 7 (length) failed: got ${result7.length}`
);
console.assert(
  result7.every(s => s.length === 4),
  `Test 7 (string length) failed`
);

// Edge case: digits with 4-letter keys "79"
const result8 = letterCombinations("79");
console.assert(
  result8.length === 4 * 4, // 16 combinations
  `Test 8 (length) failed: got ${result8.length}`
);
console.assert(
  result8.includes("pw") && result8.includes("sz"),
  `Test 8 (content) failed: got ${JSON.stringify(result8)}`
);

console.log("ALL TESTS PASSED");
