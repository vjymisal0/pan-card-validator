import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);

test('CommonJS entry point exposes the public API', () => {
  const api = require('../src/index.cjs');
  assert.equal(api.isValidPan('AAAPL1234C'), true);
});

test('CommonJS and ESM entry points give the same results', async () => {
  const cjs = require('../src/index.cjs');
  const esm = await import('../src/index.js');
  for (const pan of ['AAAPL1234C', ' aaapl1234c ', 'AAAPA0000\u0131', 'not-a-pan', '', null]) {
    assert.deepEqual(cjs.parsePan(pan), esm.parsePan(pan));
    for (const options of [undefined, null, { holderName: '  ' }, { holderName: 42 }, { holderName: 'Lakshmi' }, { holderName: 'Kumar' }]) {
      assert.equal(cjs.isValidPan(pan, options), esm.isValidPan(pan, options));
    }
  }
});
