// SPDX-License-Identifier: MIT
import { readFile, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const readme = await readFile(new URL('README.md', root), 'utf8');
const repos = new Set([...readme.matchAll(/https:\/\/github\.com\/([^/\s)]+\/[^/\s)#]+)/g)].map(match => match[1]));
// Source repositories for code projects whose catalog entry links to documentation.
const documentedProjects = {
  'Grafana': 'grafana/grafana',
  'Prometheus': 'prometheus/prometheus',
  'Solana Playground': 'solana-playground/solana-playground',
  'Solana Rust Client': 'anza-xyz/agave',
};
for (const [name, repo] of Object.entries(documentedProjects)) {
  if (readme.includes(`- [${name}]`)) repos.add(repo);
}
if (repos.size * 2 > 60) throw new Error('Two unauthenticated requests per repository would exceed the 60-request budget');

const checkedAt = new Date();
const cutoff = new Date(checkedAt);
cutoff.setUTCMonth(cutoff.getUTCMonth() - 18);
// Resume a same-day partial audit without spending the successful requests again.
let previous;
if (process.argv.includes('--resume')) {
  previous = JSON.parse(await readFile(new URL('maintenance.json', root), 'utf8'));
  if (Date.now() - Date.parse(previous.checkedAt) > 3_600_000) throw new Error('Resume snapshot must be less than one hour old');
}
let requests = previous?.requests || 0;
async function api(route) {
  if (++requests > 60) throw new Error('GitHub API budget exhausted');
  const response = await fetch(`https://api.github.com${route}`, {
    redirect: 'error', // A rename must be reviewed; redirects must not consume uncounted requests.
    signal: AbortSignal.timeout(20_000),
    headers: { accept: 'application/vnd.github+json', 'user-agent': 'awesome-solana-infra-maintenance-check', 'x-github-api-version': '2022-11-28' },
  });
  if (!response.ok) throw new Error(`GitHub ${response.status}: ${route}`);
  return response.json();
}

const results = [];
for (const repo of [...repos].sort()) {
  const cached = previous?.results.find(result => result.repo === repo && result.ok);
  if (cached) { results.push(cached); continue; }
  try {
    const metadata = await api(`/repos/${repo}`);
    const commits = await api(`/repos/${repo}/commits?sha=${encodeURIComponent(metadata.default_branch)}&per_page=1`);
    const latest = commits[0];
    if (!latest) throw new Error('No default-branch commits');
    const committedAt = latest.commit.committer.date;
    results.push({ repo, archived: metadata.archived, disabled: metadata.disabled, defaultBranch: metadata.default_branch, committedAt, sha: latest.sha, ok: !metadata.archived && !metadata.disabled && new Date(committedAt) >= cutoff });
  } catch (error) {
    results.push({ repo, ok: false, error: error.message });
  }
}
const report = { checkedAt: checkedAt.toISOString(), cutoff: cutoff.toISOString(), authenticated: false, requests, budget: 60, documentedProjects, results };
if (process.argv.includes('--write')) await writeFile(new URL('maintenance.json', root), `${JSON.stringify(report, null, 2)}\n`);
for (const result of results) console.log(`${result.ok ? 'PASS' : 'FAIL'} ${result.repo} ${result.committedAt || result.error}${result.archived ? ' ARCHIVED' : ''}`);
console.log(`Maintenance: ${results.filter(result => result.ok).length}/${results.length} repositories passed; ${requests}/60 unauthenticated GitHub API requests.`);
if (results.some(result => !result.ok)) process.exitCode = 1;
