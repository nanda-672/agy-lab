import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/app.js';

async function withServer(fn) {
  const server = createApp();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const address = server.address();
  const baseUrl = `http://127.0.0.1:${address.port}`;
  try {
    await fn(baseUrl);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

describe('MIFX Quotes Service', () => {
  it('GET / returns the HTML status page', async () => {
    await withServer(async (baseUrl) => {
      const res = await fetch(`${baseUrl}/`);
      assert.equal(res.status, 200);
      const html = await res.text();
      assert.match(html, /MIFX Quotes Service/);
    });
  });

  it('GET /api/rates returns sample FX pairs', async () => {
    await withServer(async (baseUrl) => {
      const res = await fetch(`${baseUrl}/api/rates`);
      assert.equal(res.status, 200);
      const body = await res.json();
      assert.ok(Array.isArray(body.rates));
      assert.equal(body.rates.length, 3);
      assert.equal(body.rates[0].pair, 'USD/IDR');
    });
  });
});
