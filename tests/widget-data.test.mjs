import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { widgetData } from '../scripts/widget-data.mjs';

test('widget-data.json à jour avec les défis du plan (sinon : node scripts/widget-data.mjs)', () => {
  const file = JSON.parse(readFileSync(new URL('../widget-data.json', import.meta.url), 'utf8'));
  assert.deepEqual(file, widgetData());
});
