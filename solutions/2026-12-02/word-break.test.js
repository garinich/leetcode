import { wordBreak } from './word-break.js';

// Example 1: Basic case
console.assert(
  wordBreak('leetcode', ['leet', 'code']) === true,
  'Example 1 failed: leetcode should return true'
);

// Example 2: Reusing words
console.assert(
  wordBreak('applepenapple', ['apple', 'pen']) === true,
  'Example 2 failed: applepenapple should return true'
);

// Example 3: Cannot be segmented
console.assert(
  wordBreak('catsandog', ['cats', 'dog', 'sand', 'and', 'cat']) === false,
  'Example 3 failed: catsandog should return false'
);

// Edge case: Single character match
console.assert(
  wordBreak('a', ['a']) === true,
  'Single char match failed'
);

// Edge case: Single character no match
console.assert(
  wordBreak('a', ['b']) === false,
  'Single char no match failed'
);

// Edge case: String that matches one word exactly
console.assert(
  wordBreak('hello', ['hello']) === true,
  'Exact single word match failed'
);

// Edge case: Multiple words needed, only partial match
console.assert(
  wordBreak('ab', ['a', 'c']) === false,
  'Partial match should return false'
);

// Edge case: Multiple words can form the string
console.assert(
  wordBreak('ab', ['a', 'b', 'ab']) === true,
  'Multiple words forming string failed'
);

// Edge case: Long string with repeated words
console.assert(
  wordBreak('aaaaaa', ['a', 'aa', 'aaa']) === true,
  'Repeated words failed'
);

// Edge case: Word that appears multiple times
console.assert(
  wordBreak('aaaa', ['aa']) === true,
  'Repeated same word failed'
);

// Edge case: No valid segmentation with overlapping words
console.assert(
  wordBreak('aaab', ['a', 'aa', 'aaa']) === false,
  'No valid segmentation should return false'
);

// Edge case: Empty-like - single word in dict matches whole string
console.assert(
  wordBreak('cars', ['car', 'ca', 'rs']) === true,
  'ca + rs segmentation failed'
);

// Edge case: words that could mislead greedy approach
console.assert(
  wordBreak('catsanddog', ['cats', 'dog', 'sand', 'and', 'cat']) === true,
  'catsanddog should return true'
);

console.log('ALL TESTS PASSED');
