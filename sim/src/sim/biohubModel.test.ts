// SPDX-License-Identifier: MIT
import assert from 'node:assert/strict';
import test from 'node:test';
import { PRESETS, runBioHubSim } from './biohubModel.ts';

test('deep organic mulch cuts weekly irrigation water use vs bare soil', () => {
  const bare = runBioHubSim({ ...PRESETS.arid_heatwave.params, mulchCm: 0 });
  const mulched = runBioHubSim({ ...PRESETS.arid_heatwave.params, mulchCm: 10 });
  assert.ok(
    mulched.totalWaterL < bare.totalWaterL,
    `Expected mulched (${mulched.totalWaterL} L) < bare (${bare.totalWaterL} L)`
  );
});

test('unplugged soil probe fault locks drip valve closed (zero water applied)', () => {
  const res = runBioHubSim(PRESETS.fault_probe.params);
  assert.equal(res.faultTriggered, true);
  assert.equal(res.totalWaterL, 0);
  assert.ok(res.samples.every((s) => !s.valveOn));
});

test('frost night locks out valve during sub-2C hours', () => {
  const res = runBioHubSim({ ...PRESETS.med_mulched.params, fault: 'frost_night' });
  assert.equal(res.faultTriggered, true);
  const frostSamples = res.samples.filter((s) => s.airC <= 2.0);
  assert.ok(frostSamples.length > 0);
  assert.ok(frostSamples.every((s) => !s.valveOn && s.fault === 'FROST_LOCK'));
});

test('cloudy food forest stays above low-battery cutoff and saves water vs dumb timer', () => {
  const res = runBioHubSim(PRESETS.rainy_forest.params);
  assert.ok(res.minBatV > 12.2, `Expected healthy LiFePO4 voltage, got ${res.minBatV}`);
  assert.ok(res.waterSavedPct > 40, `Expected >40% water savings, got ${res.waterSavedPct}%`);
});
