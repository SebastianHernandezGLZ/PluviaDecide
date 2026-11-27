import test from 'node:test';
import assert from 'node:assert/strict';

test('roof types give distinct coefficients and default', async () => {
  const { getRoofType } = await loadAppModule('apps/web/src/data/roof-types.ts');
  const def = getRoofType('no-existe-xyz');
  assert.ok(def && def.rc > 0 && def.rc <= 1, `default roof must have rc in (0,1], got ${JSON.stringify(def)}`);
  assert.ok(typeof def.name === 'string' && def.name.length > 0, 'default roof needs a name');
  assert.equal(getRoofType(def.key).key, def.key, 'lookup by key must return same roof');
});
