import { multiply } from './multiply-strings.js';

// Example 1
console.assert(multiply('2', '3') === '6', 'Test 1 failed: 2 * 3 should be 6');

// Example 2
console.assert(multiply('123', '456') === '56088', 'Test 2 failed: 123 * 456 should be 56088');

// Edge case: multiply by zero
console.assert(multiply('0', '12345') === '0', 'Test 3 failed: 0 * 12345 should be 0');
console.assert(multiply('12345', '0') === '0', 'Test 4 failed: 12345 * 0 should be 0');
console.assert(multiply('0', '0') === '0', 'Test 5 failed: 0 * 0 should be 0');

// Single digit multiplication
console.assert(multiply('9', '9') === '81', 'Test 6 failed: 9 * 9 should be 81');
console.assert(multiply('1', '1') === '1', 'Test 7 failed: 1 * 1 should be 1');

// Large numbers
console.assert(multiply('999', '999') === '998001', 'Test 8 failed: 999 * 999 should be 998001');
console.assert(
  multiply('99', '99') === '9801',
  'Test 9 failed: 99 * 99 should be 9801'
);

// Multiply by 1
console.assert(multiply('12345', '1') === '12345', 'Test 10 failed: 12345 * 1 should be 12345');
console.assert(multiply('1', '99999') === '99999', 'Test 11 failed: 1 * 99999 should be 99999');

// Large numbers with many digits
console.assert(
  multiply('123456789', '987654321') === '121932631112635269',
  'Test 12 failed: 123456789 * 987654321 should be 121932631112635269'
);

console.log('ALL TESTS PASSED');
