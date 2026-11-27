import test from 'node:test';
import assert from 'node:assert/strict';

test('cost function piecewise', async () => {
  const { cost } = await loadAppModule('apps/web/src/lib/simulation.ts');
  const a = cost(10), b = cost(80), c = cost(81), d = cost(100);
  assert.ok(Math.abs(a - (12462 + 33.3 * 10)) < 1e-6, `cost(10) got ${a}, expected ${12462 + 333}`);
  assert.ok(Math.abs(b - (12462 + 33.3 * 80)) < 1e-6, `cost(80) got ${b}, expected ${12462 + 33.3 * 80}`);
  assert.ok(Math.abs(c - (23157 + 27.3 * 81)) < 1e-6, `cost(81) got ${c}, expected ${23157 + 27.3 * 81}`);
  assert.ok(Math.abs(d - (23157 + 27.3 * 100)) < 1e-6, `cost(100) got ${d}, expected ${23157 + 2730}`);
});

test('linspace and lerp', async () => {
  const { linspace, lerp } = await loadAppModule('apps/web/src/lib/heatmap.ts');
  assert.deepEqual(linspace(0, 10, 5), [0, 2.5, 5, 7.5, 10], 'linspace(0,10,5) should be [0,2.5,5,7.5,10]');
  assert.equal(lerp(2, 6, 0.25), 3, 'lerp(2,6,0.25) should be 3');
});

test('monthlyData has 12 months summing to year days', async () => {
  const { monthlyData, representativeYear } = await loadAppModule('apps/web/src/lib/simulation.ts');
  const p = { rain: 800, deviation: 150, area: 100, rc: 0.8, demand: 50, tank: 20, exchange: 18, tariff: 30, manual: 0 };
  const m = monthlyData(p);
  assert.equal(m.length, 12, `months ${m.length}`);
  const y = representativeYear(p);
  assert.equal(y.length, 365, `days ${y.length}`);
  const sumRain = m.reduce((s, x) => s + x.rain, 0);
  const dayRain = y.reduce((s, x) => s + x.rain, 0);
  assert.ok(Math.abs(sumRain - dayRain) < 1e-6, `monthly rain ${sumRain} vs daily ${dayRain}`);
});

test('efficiency is between 0 and 1 and tank 0 area 0 gives 0', async () => {
  const { generateRainYears, efficiencyFor } = await loadAppModule('apps/web/src/lib/heatmap.ts');
  const ys = generateRainYears(800, 150, 20);
  const e = efficiencyFor(ys, 0.8, 100, 50, 20);
  assert.ok(e.mean >= 0 && e.mean <= 1, `mean ${e.mean}`);
  const z = efficiencyFor(ys, 0.8, 0, 50, 20);
  assert.equal(z.mean, 0, `zero area mean ${z.mean}`);
});
