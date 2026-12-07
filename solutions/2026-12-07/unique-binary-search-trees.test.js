import { numTrees } from './unique-binary-search-trees.js';

// Example test cases from problem
console.assert(numTrees(3) === 5, `Expected 5, got ${numTrees(3)}`);
console.assert(numTrees(1) === 1, `Expected 1, got ${numTrees(1)}`);

// Edge cases
console.assert(numTrees(2) === 2, `Expected 2, got ${numTrees(2)}`);
console.assert(numTrees(4) === 14, `Expected 14, got ${numTrees(4)}`);
console.assert(numTrees(5) === 42, `Expected 42, got ${numTrees(5)}`);

// Additional cases - Catalan numbers
console.assert(numTrees(6) === 132, `Expected 132, got ${numTrees(6)}`);
console.assert(numTrees(7) === 429, `Expected 429, got ${numTrees(7)}`);

// Larger values within constraint
console.assert(numTrees(10) === 16796, `Expected 16796, got ${numTrees(10)}`);
console.assert(numTrees(19) === 1767263190, `Expected 1767263190, got ${numTrees(19)}`);

console.log("ALL TESTS PASSED");
