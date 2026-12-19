# Bangla Date and Number Converter

JavaScript helpers to convert English and Bangla digits, and Gregorian dates to the revised Bangladesh Bangla calendar. No dependencies; works in the browser and in Node.

## Features
- toBanglaDigits("2026") gives ২০২৬ and toEnglishDigits converts back
- gregorianToBangla(date) returns the Bangla year, month, day, month name and weekday
- formatBanglaDate(date) gives text such as "রবিবার, ১ বৈশাখ ১৪৩১"
- Small demo page (index.html) and automated checks (test.js)

## How to use
Browser: open index.html.

Node:

~~~
node test.js
~~~

~~~
const { formatBanglaDate } = require("./converter");
console.log(formatBanglaDate(new Date(2024, 3, 14)));
~~~

## Calendar rules
The year starts on 14 April (1 Boishakh). Boishakh to Ashwin have 31 days, Kartik to Magh and Chaitra have 30, and Falgun has 29 days (30 in a Gregorian leap year). Dates were checked against known days such as Pohela Boishakh and Language Movement Day. Check the official calendar for anything legal or ceremonial.
