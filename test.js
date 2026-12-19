// Run with: node test.js
const assert = require('assert');
const { toBanglaDigits, toEnglishDigits, gregorianToBangla, formatBanglaDate } = require('./converter');

assert.strictEqual(toBanglaDigits('Order 2026'), 'Order ২০২৬');
assert.strictEqual(toEnglishDigits('১২৩৪৫৬৭৮৯০'), '1234567890');

const check = (y, m, d, expected) => {
  const b = gregorianToBangla(new Date(y, m - 1, d));
  assert.deepStrictEqual([b.year, b.month + 1, b.day], expected, y + "-" + m + "-" + d);
};

check(2024, 4, 14, [1431, 1, 1]);   // Pohela Boishakh 1431
check(2024, 4, 13, [1430, 12, 30]); // last day of Chaitra 1430
check(2024, 2, 21, [1430, 11, 8]);  // 8 Falgun (Language Movement Day)
check(2024, 12, 16, [1431, 9, 1]);  // 1 Poush
check(2024, 2, 29, [1430, 11, 16]); // leap day
check(2025, 3, 15, [1431, 12, 1]);  // Falgun has 29 days in 1431
check(2026, 12, 19, [1433, 9, 4]);

console.log(formatBanglaDate(new Date(2024, 3, 14)));
console.log('All tests passed');
