import test from 'node:test';
import assert from 'node:assert/strict';
import { occupancyMonitor } from '../src/model.mjs';

test('motion extends occupancy and expiry is exact', () => {
  const monitor = occupancyMonitor(30);
  assert.deepEqual(monitor(0), { occupied: false, remaining: 0 });
  assert.equal(monitor(5, true).remaining, 30);
  assert.equal(monitor(25, true).remaining, 30);
  assert.equal(monitor(54).occupied, true);
  assert.equal(monitor(55).occupied, false);
  assert.throws(() => monitor(54));
  assert.throws(() => occupancyMonitor(0));
});
