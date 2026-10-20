// SPDX-License-Identifier: MIT
import assert from 'node:assert/strict';
import http from 'node:http';
import { test } from 'node:test';
import { check, markdownLinks, request } from './check-links.mjs';

test('collects both destinations of a linked image', () => {
  assert.deepEqual(markdownLinks('[![Awesome](https://example.com/badge.svg)](https://example.com)'), ['https://example.com/badge.svg', 'https://example.com']);
});

test('HTTP checks follow redirects, fall back to GET, and reject unsuccessful statuses', async () => {
  const seen = [];
  const server = http.createServer((req, res) => {
    seen.push(`${req.method} ${req.url}`);
    if (req.url === '/head-unsupported' && req.method === 'HEAD') res.writeHead(405).end();
    else if (req.url === '/denied') res.writeHead(403).end();
    else if (req.url === '/missing') res.writeHead(404).end();
    else if (req.url === '/empty') res.writeHead(204).end();
    else if (req.url === '/redirect') res.writeHead(302, { location: '/ok' }).end();
    else if (req.url === '/loop') res.writeHead(302, { location: '/loop' }).end();
    else if (req.url === '/redirect-without-location') res.writeHead(302).end();
    else res.writeHead(200).end('OK');
  });
  await new Promise(resolve => server.listen(0, 'localhost', resolve));
  const base = `http://localhost:${server.address().port}`;
  try {
    const fallback = await check(`${base}/head-unsupported`);
    assert.equal(fallback.ok, true);
    assert.equal(fallback.method, 'GET');
    const redirected = await check(`${base}/redirect`);
    assert.equal(redirected.ok, true);
    assert.deepEqual(redirected.redirects, [302]);
    assert.equal(redirected.final, `${base}/ok`);
    for (const route of ['/denied', '/missing', '/empty', '/redirect-without-location']) {
      assert.equal((await check(`${base}${route}`)).ok, false, route);
    }
    assert(seen.includes('GET /denied'), 'GET fallback must not turn an access denial into a pass');
    await assert.rejects(request(`${base}/loop`, 'HEAD'), /Too many redirects/);
  } finally {
    server.closeAllConnections();
    await new Promise(resolve => server.close(resolve));
  }
});
