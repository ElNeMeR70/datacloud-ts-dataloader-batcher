import test from 'node:test';
import assert from 'node:assert/strict';
import * as mod from '../index.mjs';

test('datacloud-ts-dataloader-batcher', async () => {
  const load = mod.createBatcher(async ks => ks.map(k => k * 10)); const r = await Promise.all([load(2), load(3)]); assert.deepEqual(r, [20, 30]);
});
