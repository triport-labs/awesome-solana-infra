// SPDX-License-Identifier: MIT
import awesomeLint from 'awesome-lint/index.js';

// A source export has no Git remote. Keep the normal npx command in published CI;
// permit only this exact environment error during preparation of an unpublished export.
const files = await awesomeLint({ filename: 'README.md' });
let failures = 0;
let deferred = 0;
for (const file of files) {
  for (const message of file.messages) {
    if (process.argv.includes('--staging') && message.ruleId === 'awesome-github'
      && message.reason === 'Awesome list must reside in a valid git repository') {
      deferred++;
      continue;
    }
    console.error(`${message.line}:${message.column} ${message.ruleId}: ${message.reason}`);
    failures++;
  }
}
if (deferred) console.log('DEFERRED awesome-github: source export has no Git remote; published CI runs the unfiltered npx command.');
console.log(`Awesome lint: ${failures} content errors; ${deferred} staging metadata check deferred.`);
if (failures) process.exitCode = 1;
