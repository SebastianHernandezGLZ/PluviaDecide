import test from 'node:test';
import assert from 'node:assert/strict';

const base = { rain: 800, deviation: 150, area: 100, rc: 0.8, demand: 50, tank: 20, exchange: 18, tariff: 30, manual: 0, altitude: 0 };

test('different roof rc produce different efficiency (higher rc -> not lower)', async () => {
  const { simulate } = await loadAppModule('apps/web/src/lib/simulation.ts');
  const lo = simulate({ ...base, rc: 0.5, roofType: 'x' });
  const hi = simulate({ ...base, rc: 0.9, roofType: 'x' });
  assert.ok(hi.mean > lo.mean, `rc 0.9 mean ${hi.mean} must exceed rc 0.5 mean ${lo.mean}`);
});

test('annual representative year responds to altitude', async () => {
  const { representativeYear } = await loadAppModule('apps/web/src/lib/simulation.ts');
  const sum = (p) => representativeYear(p).reduce((s, d) => s + d.rain, 0);
  const a = sum({ ...base, roofType: 'concreto' });
  const b = sum({ ...base, roofType: 'concreto', altitude: 2500 });
  assert.notEqual(a, b, `annual rain must change with altitude: ${a} vs ${b}`);
});
