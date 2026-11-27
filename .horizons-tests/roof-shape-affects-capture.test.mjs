import test from 'node:test';
import assert from 'node:assert/strict';

const base = { rain: 800, deviation: 150, area: 100, rc: 0.8, roofType: 'concreto', demand: 50, tank: 20, exchange: 18, tariff: 30, manual: 0, altitude: 0 };

test('default shape has rcMult 1 and shapes differ', async () => {
  const { getRoofShape } = await loadAppModule('apps/web/src/data/roof-types.ts');
  const def = getRoofShape('no-existe-xyz');
  assert.equal(def.rcMult, 1, `default shape rcMult expected 1, got ${def.rcMult}`);
  assert.ok(def.name && def.name.length > 0, 'default shape needs a name');
  assert.equal(getRoofShape(def.key).key, def.key, 'lookup by key must return same shape');
  const flat = getRoofShape('flat');
  assert.ok(flat.rcMult > 0 && flat.rcMult < 1, `flat roof rcMult should be below 1, got ${flat.rcMult}`);
});

test('effectiveRc multiplies by shape', async () => {
  const { effectiveRc } = await loadAppModule('apps/web/src/lib/simulation.ts');
  const { getRoofShape } = await loadAppModule('apps/web/src/data/roof-types.ts');
  const m = getRoofShape('flat').rcMult;
  assert.ok(Math.abs(effectiveRc(0.8, 'flat') - 0.8 * m) < 1e-9, `got ${effectiveRc(0.8, 'flat')} expected ${0.8 * m}`);
  assert.ok(Math.abs(effectiveRc(0.8, 'pitched') - 0.8) < 1e-9, 'pitched must keep rc 0.8');
});

test('simulate responds to roofShape', async () => {
  const { simulate } = await loadAppModule('apps/web/src/lib/simulation.ts');
  const a = simulate({ ...base, roofShape: 'pitched' });
  const b = simulate({ ...base, roofShape: 'flat' });
  assert.notEqual(a.mean, b.mean, `flat and pitched must differ, both ${a.mean}`);
});
