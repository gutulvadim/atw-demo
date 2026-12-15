'use strict';
// Syntax check for every source and test file (stand-in for a linter in this demo).
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const files = ['src', 'test', 'scripts'].flatMap((dir) =>
  fs.readdirSync(dir).filter((f) => f.endsWith('.js')).map((f) => path.join(dir, f)),
);
for (const file of files) execFileSync(process.execPath, ['--check', file], { stdio: 'inherit' });
console.log(`syntax ok: ${files.length} files`);
