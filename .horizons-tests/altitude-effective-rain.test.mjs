import test from 'node:test';
import assert from 'node:assert/strict';

const base = { rain: 800, deviation: 150, area: 100, rc: 0.8, demand: 50, tank: 20, exchange: 18, tariff: 30, manual: 0 };

test('effectiveRain unchanged at sea level and changes with altitude', async () => {
  const { effectiveRain } = await loadAppModule('apps/web/src/lib/simulation.ts');
  assert.equal(effectiveRain(800, 0), 800, 'altitude 0 must keep rain at 800');
  const hi = effectiveRain(800, 2600);
  assert.ok(hi !== 800 && Number.isFinite(hi), `altitude 2600 must change rain, got ${hi}`);
  const mid = effectiveRain(800, 1300);
  assert.ok(Math.abs((hi - 800) - 2 * (mid - 800)) < 1e-6, `adjustment must be linear in altitude: ${hi}, ${mid}`);
});

test('simulate at altitude 0 matches without altitude and altitude affects result', async () => {
  const { simulate } = await loadAppModule('apps/web/src/lib/simulation.ts');
  const r0 = simulate({ ...base, altitude: 0 });
  const rU = simulate({ ...base });
  assert.deepEqual(r0.mean, rU.mean, `sea level mean ${r0.mean} vs undefined ${rU.mean}`);
  const r1 = simulate({ ...base, altitude: 2600 });
  assert.notEqual(r1.mean, r0.mean, `altitude must change efficiency; both ${r0.mean}`);
});

test('monthly rain reflects altitude', async () => {
  const { monthlyData, effectiveRain } = await loadAppModule('apps/web/src/lib/simulation.ts');
  const p = { ...base, altitude: 2000 };
  const sum = monthlyData(p).reduce((s, x) => s + x.rain, 0);
  const exp = effectiveRain(800, 2000);
  assert.ok(Math.abs(sum - exp) < 1, `annual rain ${sum} expected ${exp}`);
});
