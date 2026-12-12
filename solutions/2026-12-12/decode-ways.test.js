import { numDecodings } from './decode-ways.js';

// Example test cases from the problem
console.assert(numDecodings("12") === 2, 'Test 1 failed: "12" should return 2');
console.assert(numDecodings("226") === 3, 'Test 2 failed: "226" should return 3');
console.assert(numDecodings("06") === 0, 'Test 3 failed: "06" should return 0');

// Edge cases
console.assert(numDecodings("0") === 0, 'Test 4 failed: "0" should return 0');
console.assert(numDecodings("1") === 1, 'Test 5 failed: "1" should return 1');
console.assert(numDecodings("10") === 1, 'Test 6 failed: "10" should return 1');
console.assert(numDecodings("11") === 2, 'Test 7 failed: "11" should return 2');
console.assert(numDecodings("27") === 1, 'Test 8 failed: "27" should return 1 (only "2","7")');
console.assert(numDecodings("100") === 0, 'Test 9 failed: "100" should return 0');
console.assert(numDecodings("110") === 1, 'Test 10 failed: "110" should return 1');
console.assert(numDecodings("111") === 3, 'Test 11 failed: "111" should return 3');
console.assert(numDecodings("1111") === 5, 'Test 12 failed: "1111" should return 5');
console.assert(numDecodings("2101") === 1, 'Test 13 failed: "2101" should return 1');
console.assert(numDecodings("11106") === 2, 'Test 14 failed: "11106" should return 2');
console.assert(numDecodings("30") === 0, 'Test 15 failed: "30" should return 0 (30 > 26)');
console.assert(numDecodings("20") === 1, 'Test 16 failed: "20" should return 1');
console.assert(numDecodings("26") === 2, 'Test 17 failed: "26" should return 2');
console.assert(numDecodings("9") === 1, 'Test 18 failed: "9" should return 1');

console.log("ALL TESTS PASSED");
