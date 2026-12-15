'use strict';
// Minimal zero-dependency test runner: every test/*.test.js file exports { name: fn }.
const fs = require('fs');
const path = require('path');

let failed = 0;
let passed = 0;
for (const file of fs.readdirSync(__dirname).filter((f) => f.endsWith('.test.js')).sort()) {
  const tests = require(path.join(__dirname, file));
  for (const [name, fn] of Object.entries(tests)) {
    try {
      fn();
      passed += 1;
      console.log(`ok    ${file} › ${name}`);
    } catch (error) {
      failed += 1;
      console.log(`FAIL  ${file} › ${name}\n      ${error.message}`);
    }
  }
}
console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
