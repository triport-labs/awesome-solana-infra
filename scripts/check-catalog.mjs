// SPDX-License-Identifier: MIT
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const readme = await readFile(new URL('README.md', root), 'utf8');
const sections = readme.split(/^## /m).slice(2).filter(section => !/^(Contributing|Footnotes)\n/.test(section));
assert.equal(sections.length, 11, 'Expected the eleven infrastructure categories');
const urls = new Set();
let count = 0;
for (const section of sections) {
  const [title] = section.split('\n');
  const entries = [...section.matchAll(/^- \[([^\]]+)\]\((https:\/\/[^)]+)\) - (.+)$/gm)];
  assert(entries.length, `Empty category: ${title}`);
  const names = entries.map(entry => entry[1]);
  const sorted = [...names].sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' }));
  assert.deepEqual(names, sorted, `Alphabetical order: ${title}`);
  for (const [, name, url, description] of entries) {
    assert.match(description, /^[A-Z].*\.$/, `Description: ${name}`);
    assert(!urls.has(url), `Duplicate entry URL: ${url}`);
    urls.add(url);
    count++;
  }
}
assert(count >= 120, `Expected at least 120 entries; found ${count}`);
const metadata = JSON.parse(await readFile(new URL('REPO.json', root), 'utf8'));
assert.equal(metadata.name, 'awesome-solana-infra');
assert(metadata.description.length <= 300);
assert(metadata.topics.length <= 12);
for (const topic of ['awesome', 'awesome-list', 'solana']) assert(metadata.topics.includes(topic));
assert(metadata.topics.every(topic => /^[a-z0-9-]+$/.test(topic)));
console.log(`Catalog: ${count} entries; 11 categories; alphabetical order, descriptions, unique URLs, and metadata passed.`);
