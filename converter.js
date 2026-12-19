/**
 * Bangla digit and date helpers (no dependencies).
 * Works in the browser (adds window.BanglaConverter) and in Node (module.exports).
 *
 * The date conversion follows the revised Bangladesh calendar:
 *  - the year starts on 14 April (1 Boishakh)
 *  - Boishakh to Ashwin have 31 days, Kartik to Magh and Chaitra have 30
 *  - Falgun has 29 days, or 30 when the Gregorian year it falls in is a leap year
 */
(function (root) {
  const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  const MONTHS = ['বৈশাখ', 'জ্যৈষ্ঠ', 'আষাঢ়', 'শ্রাবণ', 'ভাদ্র', 'আশ্বিন',
    'কার্তিক', 'অগ্রহায়ণ', 'পৌষ', 'মাঘ', 'ফাল্গুন', 'চৈত্র'];
  const WEEKDAYS = ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার'];

  /** "2026" -> "২০২৬". Non-digit characters are left unchanged. */
  function toBanglaDigits(value) {
    return String(value).replace(/[0-9]/g, (d) => BN_DIGITS[Number(d)]);
  }

  /** "২০২৬" -> "2026". */
  function toEnglishDigits(value) {
    return String(value).replace(/[০-৯]/g, (d) => String(BN_DIGITS.indexOf(d)));
  }

  function isLeap(year) {
    return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  }

  /** Lengths of the 12 months of the Bangla year that starts in Gregorian 'startYear'. */
  function monthLengths(startYear) {
    return [31, 31, 31, 31, 31, 31, 30, 30, 30, 30, isLeap(startYear + 1) ? 30 : 29, 30];
  }

  /** Convert a JavaScript Date to { year, month (0-11), day, monthName, weekday }. */
  function gregorianToBangla(date) {
    const y = date.getFullYear();
    const m = date.getMonth();
    const d = date.getDate();
    const startYear = m > 3 || (m === 3 && d >= 14) ? y : y - 1;
    const start = Date.UTC(startYear, 3, 14);
    const current = Date.UTC(y, m, d);
    let offset = Math.round((current - start) / 86400000);
    const lengths = monthLengths(startYear);
    let month = 0;
    while (offset >= lengths[month]) {
      offset -= lengths[month];
      month++;
    }
    return {
      year: startYear - 593,
      month: month,
      day: offset + 1,
      monthName: MONTHS[month],
      weekday: WEEKDAYS[date.getDay()],
    };
  }

  /** e.g. "রবিবার, ১ বৈশাখ ১৪৩১" */
  function formatBanglaDate(date) {
    const b = gregorianToBangla(date);
    return b.weekday + ', ' + toBanglaDigits(b.day) + ' ' + b.monthName + ' ' + toBanglaDigits(b.year);
  }

  const api = { toBanglaDigits, toEnglishDigits, gregorianToBangla, formatBanglaDate, MONTHS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.BanglaConverter = api;
})(typeof window !== 'undefined' ? window : this);
