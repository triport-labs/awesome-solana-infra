// SPDX-License-Identifier: MIT
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const urls = new Set();
const errors = [];
let localCount = 0;

function slug(text) {
  return text.toLowerCase().replace(/<[^>]*>/g, '').replace(/[^\p{L}\p{N}_\- ]/gu, '').replace(/ /g, '-');
}

async function inspect(file) {
  const source = await readFile(file, 'utf8');
  const links = markdownLinks(source);
  links.push(...[...source.matchAll(/\b(?:src|href)="([^"]+)"/g)].map(match => match[1]));
  for (const href of links) {
    if (/^https?:\/\//.test(href)) {
      const url = new URL(href);
      url.hash = '';
      urls.add(url.href);
    } else if (/^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/.test(href)) {
      localCount++;
    } else {
      const [relative, anchor] = href.split('#');
      const target = path.resolve(path.dirname(file), decodeURIComponent(relative || path.basename(file)));
      try {
        await stat(target);
        if (anchor && target.endsWith('.md')) {
          const content = await readFile(target, 'utf8');
          const headings = [...content.matchAll(/^#{1,6} (.+)$/gm)].map(match => slug(match[1]));
          if (!headings.includes(decodeURIComponent(anchor))) throw new Error('Missing heading');
        }
        localCount++;
      } catch (error) {
        errors.push(`${path.relative(root, file)}: ${href}: ${error.message}`);
      }
    }
  }
}

async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (['node_modules', '.git'].includes(entry.name)) continue;
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) await walk(file);
    else if (entry.name.endsWith('.md')) await inspect(file);
  }
}

export function markdownLinks(source) {
  // Match destinations, including both the image and outer link of a linked badge.
  return [...source.matchAll(/\]\(([^\s)]+)(?:\s+"[^"]*")?\)/g)].map(match => match[1]);
}

export async function request(url, method) {
  const redirects = [];
  let current = url;
  for (let hop = 0; hop <= 8; hop++) {
    const response = await fetch(current, {
      method,
      redirect: 'manual',
      signal: AbortSignal.timeout(20_000),
      headers: { 'user-agent': 'awesome-solana-infra-link-checker/1.0', accept: '*/*' },
    });
    await response.body?.cancel();
    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get('location');
      if (!location) return { status: response.status, method, redirects, final: current, ok: false };
      redirects.push(response.status);
      current = new URL(location, current).href;
      if (!/^https?:\/\//.test(current)) throw new Error('Non-HTTP redirect');
      continue;
    }
    return { status: response.status, method, redirects, final: current, ok: response.status === 200 };
  }
  throw new Error('Too many redirects');
}

export async function check(url) {
  let result;
  for (const method of ['HEAD', 'GET']) {
    try {
      result = await request(url, method);
      if (result.ok) return { url, ...result };
    } catch (error) {
      result = { ok: false, method, status: null, error: error.cause?.code || error.message };
    }
  }
  // A second GET handles transient network and server failures; access denials remain failures.
  if (result.status === null || result.status === 429 || result.status >= 500) {
    try { result = await request(url, 'GET'); }
    catch (error) { result = { ok: false, method: 'GET', status: null, error: error.cause?.code || error.message }; }
  }
  return { url, ...result };
}

async function main() {
await walk(root);
const metadata = JSON.parse(await readFile(path.join(root, 'REPO.json'), 'utf8'));
urls.add(metadata.homepage);
const queue = [...urls].sort();
const results = [];
await Promise.all(Array.from({ length: 4 }, async () => {
  while (queue.length) {
    const url = queue.shift();
    const result = await check(url);
    results.push(result);
    if (!process.argv.includes('--json')) console.log(`${result.ok ? 'PASS' : 'FAIL'} ${result.method} ${result.status ?? result.error} ${url}${result.redirects?.length ? ` (${result.redirects.join(' -> ')} -> ${result.status})` : ''}`);
  }
}));
results.sort((a, b) => a.url.localeCompare(b.url));
const failed = results.filter(result => !result.ok);
const summary = { checkedAt: new Date().toISOString(), urls: results.length, passed: results.length - failed.length, failed: failed.length, localLinks: localCount, localErrors: errors, results };
if (process.argv.includes('--json')) console.log(JSON.stringify(summary, null, 2));
else {
  errors.forEach(error => console.error(`FAIL ${error}`));
  console.log(`Links: ${summary.passed}/${summary.urls} HTTP URLs passed; ${failed.length} failed; ${localCount} local/mail links; ${errors.length} local errors.`);
}
if (failed.length || errors.length) process.exitCode = 1;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main();
