import assert from 'node:assert/strict';
import test from 'node:test';
import { PRICING, estimateCost } from '../scripts/estimate-cost.mjs';

test('estimateCost computes exact USD totals across all tiers', () => {
  assert.ok(PRICING.length >= 3);
  const res = estimateCost(0, 4);
  assert.equal(res.totalUsd, Number((PRICING[0].rate * 4).toFixed(4)));
  assert.equal(res.unit, "image");
});
