import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { FICHES } from '../js/fiches-data.js';
import { ficheHTML, ficheButtonHTML, parseFiches } from '../js/fiches.js';
import { defaultExercise } from '../js/layers.js';
import { SYNCED_KV } from '../js/sync.js';

const file = (fiches) => ({ app: 'muscu-fiches', version: 1, fiches });

test('chaque fiche correspond à un exercice du programme et est complète', () => {
  for (const [id, f] of Object.entries(FICHES)) {
    assert.ok(defaultExercise(id), id);
    for (const k of ['onglet', 'muscles', 'reglage', 'tempo', 'visuel']) assert.ok(f[k], `${id}.${k}`);
    assert.ok(f.execution.length && f.erreurs.length, id);
  }
  assert.match(FICHES['dc-incline-halteres'].reglage, /15°/);
});

test('contenu public : aucune donnée personnelle ni photo dans fiches-data.js', () => {
  const src = readFileSync(new URL('../js/fiches-data.js', import.meta.url), 'utf8');
  assert.doesNotMatch(src, /\bperso\b|rappels:|charge:|data:image|\.jpg/);
});

test('ordre de la fiche : schéma, rappels, tempo, réglage, exécution, erreurs', () => {
  const html = ficheHTML('ecarte-banc', 'Écarté', { rappels: ['Côtes basses'], legende: ['Coude'] }, 'data:image/jpeg;base64,AAAA');
  const pos = ['<svg', 'Côtes basses', '<img', 'Tempo', 'Réglage', 'Exécution', 'Erreurs à éviter'].map((x) => html.indexOf(x));
  assert.ok(pos.every((p) => p >= 0));
  assert.deepEqual(pos, [...pos].sort((a, b) => a - b));
});

test('sans contenu personnel, la fiche générique reste lisible ; sans fiche, pas de bouton', () => {
  assert.doesNotMatch(ficheHTML('ecarte-banc', 'Écarté', undefined, undefined), /Mes rappels|<img/);
  assert.equal(ficheButtonHTML('curl-cable'), '');
});

test('import : HTML échappé, photo non conforme et exercice inconnu ignorés', () => {
  const { perso, photos } = parseFiches(file({
    'ecarte-banc': { rappels: ['<b>x</b>', 3], legende: null, photo: 'https://exemple.fr/a.jpg' },
    'tirage-un-bras': { rappels: ['ok'], photo: 'data:image/jpeg;base64,AAAA' },
    inconnu: { rappels: ['non'] },
  }));
  assert.deepEqual(Object.keys(perso), ['ecarte-banc', 'tirage-un-bras']);
  assert.deepEqual(Object.keys(photos), ['tirage-un-bras']);
  assert.match(ficheHTML('ecarte-banc', 'É', perso['ecarte-banc']), /&lt;b&gt;x/);
});

test('import : un autre fichier est refusé (dont la sauvegarde complète)', () => {
  assert.throws(() => parseFiches({ app: 'muscu', logs: [] }));
  assert.throws(() => parseFiches(null));
  assert.throws(() => parseFiches(file({ inconnu: {} })));
});

test('les textes suivent le compte, les photos restent sur le téléphone', () => {
  assert.ok(SYNCED_KV.includes('fichesPerso'));
  assert.ok(!SYNCED_KV.includes('fichesPhotos'));
});

test('hors ligne : les modules des fiches sont dans la liste du service worker', () => {
  const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
  for (const f of ['js/fiches.js', 'js/fiches-data.js', 'js/settings-fiches.js']) {
    assert.ok(existsSync(new URL(`../${f}`, import.meta.url)));
    assert.ok(sw.includes(`'${f}'`), f);
  }
});
