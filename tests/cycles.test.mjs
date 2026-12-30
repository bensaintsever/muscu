import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PROGRAM, REFERENCE_LOGS } from '../js/program.js';
import { CYCLES, EXERCISES } from '../js/cycles-data.js';
import { challengeFeedback,
  resolveCycles, dayPlan, addDays, weekAdjust, nextPlanned, testsInWeek, testsForLog, nextChallenge, nextRace, evaluateTest, hyroxClassOn, blockAt,
} from '../js/cycles.js';
import { buildProgram, splitEdits, applyAdjust } from '../js/layers.js';
import { suggest } from '../js/progression.js';
import { plannedInput } from '../js/session/prefill.js';
import { buildSteps, estimateMinutes } from '../js/session/steps.js';
import { detectRecord, recordExcluded } from '../js/records.js';
import { validateProgram } from '../js/settings.js';

const R = resolveCycles();
const day = (iso, r = R) => dayPlan(r, iso);
const stored = () => structuredClone(PROGRAM);
const prog = (sourceId, opts = {}) => buildProgram({ stored: opts.stored || stored(), edits: opts.edits || {}, cycles: R, sourceId });
const sess = (p, id) => p.sessions.find((s) => s.id === id && !s.borrowed);
const exIds = (s) => [...new Set(s.blocks.flatMap((b) => b.exercises))];

// ---------- Bloc actif et séance du jour ----------

test('bloc actif selon la date', () => {
  assert.equal(day('2026-10-06').block.id, 'b0-actuel');
  assert.equal(day('2026-10-11').block.id, 'b0-actuel');
  assert.equal(day('2026-10-12').block.id, 'b1-derniere-charge');
  assert.equal(day('2026-11-01').block.id, 'b1-derniere-charge');
  assert.equal(day('2026-11-04').block.id, 'b2-atlas');
  assert.equal(day('2026-11-30').block.id, 'b3-fondations');
  assert.equal(day('2026-12-24').block.id, 'treve');
  assert.equal(day('2027-01-12').block.id, 'b4-moteur');
  assert.equal(day('2027-02-03').block.id, 'b5-duo');
  assert.equal(day('2027-03-01').block.id, 'apres');
  assert.deepEqual([day('2026-10-21').week.index, day('2026-10-21').week.count], [2, 3]);
});

test('cette semaine : jambes lourdes mercredi 07/10, Hyrox jeudi, Épaule/Bras vendredi avec 2 min au développé', () => {
  const d7 = day('2026-10-07');
  assert.equal(d7.sessionId, 'jambes');
  assert.equal(d7.weekType, 'lourde');
  assert.equal(d7.from, 'b0-actuel');
  assert.equal(day('2026-10-08').sessionId, null);
  assert.ok(day('2026-10-08').hyrox);
  const d9 = day('2026-10-09');
  assert.equal(d9.sessionId, 'epaule-bras');
  assert.equal(d9.adjust.blockRest.eb1, 120);
  // Programme actuel inchangé avant le 12/10
  assert.deepEqual(sess(prog('b0-actuel'), 'pec-dos'), { ...structuredClone(PROGRAM.sessions[0]), source: 'b0-actuel' });
});

test('schedule S13 : Hyrox lundi 12/10 sans jambes, jambes moyenne décalées au vendredi 16/10', () => {
  const d12 = day('2026-10-12');
  assert.equal(d12.sessionId, null);
  assert.ok(d12.hyrox);
  assert.match(d12.note, /Hyrox/);
  const d15 = day('2026-10-15');
  assert.equal(d15.sessionId, null);
  assert.equal(d15.hyrox, false);
  const d16 = day('2026-10-16');
  assert.equal(d16.sessionId, 'jambes');
  assert.equal(d16.weekType, 'moyenne');
  assert.equal(d16.adjust.loadFactor, 0.94);
  assert.equal(d16.adjust.sets, 2);
  assert.equal(day('2026-10-14').sessionId, 'pec-dos');
  assert.equal(day('2026-10-19').sessionId, 'jambes');
  // Prochaine séance vue du lundi 12/10 : mercredi Pec/Dos
  assert.equal(nextPlanned(R, '2026-10-12').sessionId, 'pec-dos');
});

test('cours Hyrox : dernier le 22/10, pause jusqu\'au 11/11, reprise adaptée le 12/11', () => {
  assert.ok(hyroxClassOn('2026-10-22'));
  assert.equal(hyroxClassOn('2026-10-29'), false);
  assert.equal(hyroxClassOn('2026-11-05'), false);
  assert.ok(hyroxClassOn('2026-11-12'));
  assert.match(day('2026-11-12').note, /Cours Hyrox adapté.*sans wall balls, thrusters, fentes/);
  assert.ok(hyroxClassOn('2026-11-19'));
  assert.ok(hyroxClassOn('2026-11-26'));
  assert.equal(hyroxClassOn('2027-02-11', '2027-02-13'), false); // 2 jours avant la course
});

test('Maroc, jambes reprises le 14/11, Pec/Dos normal le 18/11, Noël', () => {
  assert.equal(day('2026-11-04').sessionId, null);
  assert.equal(day('2026-11-09').sessionId, null);
  assert.equal(day('2026-11-11').sessionId, null);
  const d13 = day('2026-11-13');
  assert.deepEqual([d13.sessionId, d13.from, d13.adjust.loadFactor], ['epaule-bras', 'b1-derniere-charge', 0.9]);
  assert.deepEqual([day('2026-11-18').sessionId, day('2026-11-18').from, day('2026-11-18').adjust.sets, day('2026-11-18').note], ['pec-dos', 'b1-derniere-charge', undefined, null]);
  assert.deepEqual([day('2026-11-20').sessionId, day('2026-11-20').from, day('2026-11-20').adjust.loadFactor], ['epaule-bras', 'b1-derniere-charge', undefined]);
  assert.equal(day('2026-11-14').sessionId, 'jambes');
  assert.equal(day('2026-11-14').weekType, 'normale');
  assert.equal(day('2026-11-16').sessionId, null);
  assert.equal(day('2026-11-23').sessionId, 'jambes');
  assert.equal(day('2026-12-23').sessionId, 'treve-a');
  const d28 = day('2026-12-28');
  assert.deepEqual([d28.sessionId, d28.source, d28.adjust.loadFactor], ['jambes', 'b3-fondations', 0.9]);
});

test('après le 22/11 : semaines du bloc Fondations, plus de weekInfo, plus de pourcentage', () => {
  assert.deepEqual([day('2026-11-30').weekType, day('2026-11-30').legFactor], ['normale', undefined]);
  assert.equal(day('2026-12-07').legFactor, undefined);
  assert.equal(day('2026-12-14').legFactor, undefined);
  assert.equal(day('2026-11-25').weekType, 'normale');
});

// ---------- Recalcul à rebours ----------

test('date du Hyrox : Moteur et Duo recalculés à rebours', () => {
  const at = (h) => Object.fromEntries(resolveCycles(CYCLES, { hyroxDate: h }).filter((b) => b.start >= '2027').map((b) => [b.id, [b.start, b.end, b.weeks.length]]));
  assert.deepEqual(at('2027-02-13')['b4-moteur'], ['2027-01-04', '2027-01-24', 3]);
  assert.deepEqual(at('2027-02-13')['b5-duo'], ['2027-01-25', '2027-02-14', 3]);
  assert.deepEqual(at('2027-02-06')['b4-moteur'], ['2027-01-04', '2027-01-17', 2]);
  assert.deepEqual(at('2027-02-27')['b4-moteur'], ['2027-01-04', '2027-02-07', 5]);
  // Mars : Moteur 3 semaines puis Moteur II
  const mars = at('2027-03-20');
  assert.deepEqual(mars['b4-moteur'], ['2027-01-04', '2027-01-24', 3]);
  assert.deepEqual(mars['b4b-moteur-2'], ['2027-01-25', '2027-02-28', 5]);
  // Fin janvier : plus de Moteur, le Duo commence le 04/01 avec une semaine 1 en plus
  const jan = at('2027-01-30');
  assert.equal(jan['b4-moteur'], undefined);
  assert.deepEqual(jan['b5-duo'], ['2027-01-04', '2027-01-31', 4]);
  // Les dates relatives suivent : répétition générale et défis
  const r = resolveCycles(CYCLES, { hyroxDate: '2027-02-27' });
  assert.equal(dayPlan(r, '2027-02-15').sessionId, 'repetition-generale');
  assert.equal(dayPlan(r, '2027-02-27').note, 'Hyrox duo mixte');
  assert.equal(r.find((b) => b.id === 'b4-moteur').tests.find((t) => t.id === 'b4-traction').date, '2027-02-03');
  // Fondations et Trêve ne bougent pas
  assert.equal(blockAt(r, '2026-12-20').id, 'b3-fondations');
});

// ---------- Défis ----------

test('défis : semaine défi, séance concernée, prochain défi, prochaine course', () => {
  assert.deepEqual(testsInWeek(R, '2026-10-28').map((t) => t.id), ['b1-traction', 'b1-developpe']);
  assert.equal(testsInWeek(R, '2026-10-20').length, 0);
  assert.equal(nextChallenge(R, '2026-10-13').id, 'b1-traction');
  const pd = sess(prog('b1-derniere-charge'), 'pec-dos');
  const log = { date: '2026-10-29', sessionId: 'pec-dos', sets: [] };
  assert.deepEqual(testsForLog(R, log, exIds(pd)).map((t) => t.id), ['b1-traction']);
  assert.deepEqual(nextRace('2026-10-31', '2027-02-13'), { name: 'Hyrox', date: '2027-02-13', inDays: 105 });
  assert.ok(!R.flatMap((b) => b.tests).some((t) => t.date === '2026-11-22'));
});

test('défis : verdicts', () => {
  const t = (id) => R.flatMap((b) => b.tests).find((x) => x.id === id);
  const set = (exerciseId, load, reps, setIndex = 0) => ({ exerciseId, load, reps, setIndex });
  assert.equal(evaluateTest(t('b1-traction'), { sets: [set('traction-pronation', 0, 11)] }).status, 'success');
  assert.equal(evaluateTest(t('b1-traction'), { sets: [set('traction-pronation', 0, 10)] }).status, 'fail');
  assert.equal(evaluateTest(t('b1-traction'), { sets: [] }).status, 'none');
  const dev = (reps) => ({ sets: reps.map((r, i) => set('developpe-barre', 32.5, r, i)) });
  assert.equal(evaluateTest(t('b1-developpe'), dev([6, 6, 6, 6])).status, 'success');
  assert.equal(evaluateTest(t('b1-developpe'), dev([6, 6, 6, 5])).status, 'fail');
  // Mini-défi du 09/10, référence en dur
  assert.equal(evaluateTest(t('b0-developpe'), { sets: [8, 7, 6, 5].map((r, i) => set('developpe-barre', 30, r, i)) }).status, 'success');
  // Chrono : la première mesure sert de référence, ensuite plus bas = mieux
  // (le défi b3-wallball est en pause pour le genou : on teste le verdict sur un défi chrono construit)
  const chrono = { kind: 'time', exerciseId: 'wallball-50' };
  const wb = { sets: [set('wallball-50', 0, 170)] };
  assert.equal(evaluateTest(chrono, wb).status, 'reference');
  assert.equal(evaluateTest(chrono, wb, { previousTimes: [180] }).status, 'success');
});

// ---------- Programme par couches ----------

test('bloc 1 : supersets au même poste, ancres seules à 2 min, rowing poulie basse supprimé', () => {
  const p = prog('b1-derniere-charge');
  const pd = sess(p, 'pec-dos');
  assert.deepEqual(pd.blocks.filter((b) => b.type === 'superset').map((b) => b.exercises),
    [['chest-row-incline', 'ecarte-incline'], ['ecarte-banc', 'tirage-un-bras']]);
  assert.ok(!JSON.stringify(p.sessions).includes('rowing-poulie-basse'));
  assert.deepEqual(pd.blocks.slice(0, 2).map((b) => [b.type, b.rest, !!b.cue]), [['single', 120, true], ['single', 120, true]]);
  assert.equal(p.exercises['traction-pronation'].sets, 4);
  assert.equal(p.exercises['chest-row-incline'].name, PROGRAM.exercises['chest-row-incline'].name);
  // Séance jambes identique au programme enregistré jusqu'au 22/11
  const { source, ...legs } = sess(p, 'jambes');
  assert.deepEqual({ ...legs, weekday: 1, fromBase: true }, { ...structuredClone(PROGRAM.sessions[2]), weekday: 1, fromBase: true });
});

test('tous les blocs : programmes valides, exercices connus, ancres au même id', () => {
  const anchors = ['developpe-barre', 'traction-pronation', 'dc-incline-halteres', 'elevation-laterale', 'fentes-marchees'];
  for (const b of R) {
    const p = prog(b.sessionsFrom || b.id);
    assert.deepEqual(validateProgram(p), [], b.id);
    for (const s of p.sessions) for (const id of exIds(s)) assert.ok(p.exercises[id], `${b.id}/${s.id} : ${id}`);
  }
  for (const id of anchors) assert.ok(!EXERCISES[id], `${id} garde sa définition d'origine`);
  // Janvier (coach, 15/12) : pas de wall balls en salle, tapis enchaîné avec des thrusters
  assert.ok(JSON.stringify(sess(prog('b4-moteur'), 'jambes')).includes('thruster-circuit'));
});

test('migration : programme déjà modifié à la main appliqué aux blocs, rien de perdu', () => {
  const old = stored();
  old.exercises['dc-incline-halteres'].name = 'DC incliné (banc 3)';
  old.exercises['dc-incline-halteres'].increment = 2.5;
  old.exercises['traction-pronation'].sets = 5;
  old.exercises['elevation-laterale'].note = 'Coudes hauts';
  old.sessions.find((s) => s.id === 'jambes').blocks[0].rest = 150;
  old.sessions.find((s) => s.id === 'epaule-bras').blocks[1].rest = 60; // élévation + oiseau
  old.sessions.find((s) => s.id === 'epaule-bras').blocks.push({ id: 'eb9', type: 'superset', exercises: ['face-pull', 'elevation-laterale-poulie'], rest: 70 });
  const before = structuredClone(old);
  const p1 = prog('b1-derniere-charge', { stored: old });
  assert.equal(p1.exercises['dc-incline-halteres'].name, 'DC incliné (banc 3)');
  assert.equal(p1.exercises['dc-incline-halteres'].increment, 2.5);
  assert.equal(p1.exercises['elevation-laterale'].note, 'Coudes hauts');
  assert.equal(p1.exercises['traction-pronation'].sets, 4, 'le format du bloc l\'emporte sur un réglage antérieur');
  assert.equal(sess(p1, 'jambes').blocks[0].rest, 150);
  // Bloc 3 : même paire élévation poulie + face pull, repos réglé à la main repris ; ancre prescrite à 3 min gardée
  const p3 = prog('b3-fondations', { stored: old });
  assert.equal(sess(p3, 'epaule-bras').blocks[1].rest, 70);
  assert.equal(sess(p3, 'epaule-bras').blocks[0].rest, 180);
  // Le programme enregistré n'est jamais modifié par la lecture
  assert.deepEqual(old, before);
  assert.deepEqual(prog('b0-actuel', { stored: old }).sessions.map(({ source, ...s }) => s), old.sessions);
});

test('réglages : chaque modification va dans la bonne couche, aller-retour stable', () => {
  const base = stored();
  const p = prog('b1-derniere-charge', { stored: base });
  const edited = structuredClone(p);
  edited.exercises['traction-pronation'].sets = 5; // champ fixé par le bloc → retouche du bloc
  edited.exercises['pompes'].name = 'Pompes au sol'; // champ libre → réglage global
  sess(edited, 'pec-dos').blocks[2].rest = 100; // repos d'un bloc du cycle
  sess(edited, 'jambes').blocks[1].rest = 75; // séance jambes reprise telle quelle → programme enregistré
  const { stored: s2, edits } = splitEdits({ edited, stored: base, edits: {}, cycles: R, sourceId: 'b1-derniere-charge' });
  assert.deepEqual(edits['b1-derniere-charge'].exercises, { 'traction-pronation': { sets: 5 } });
  assert.equal(edits['b1-derniere-charge'].blockRest['pec-dos:pd3'], 100);
  assert.equal(s2.exercises.pompes.name, 'Pompes au sol');
  assert.equal(s2.exercises['traction-pronation'].sets, PROGRAM.exercises['traction-pronation'].sets);
  assert.equal(s2.sessions.find((s) => s.id === 'jambes').blocks[1].rest, 75);
  const again = prog('b1-derniere-charge', { stored: s2, edits });
  assert.equal(again.exercises['traction-pronation'].sets, 5);
  assert.equal(again.exercises.pompes.name, 'Pompes au sol');
  assert.equal(sess(again, 'pec-dos').blocks[2].rest, 100);
  // Bloc suivant : retouche du bloc 1 sans effet, nom global conservé
  const p3 = prog('b3-fondations', { stored: s2, edits });
  assert.equal(p3.exercises['traction-pronation'].sets, 4);
  // Rien à ranger si rien ne change
  const same = splitEdits({ edited: again, stored: s2, edits, cycles: R, sourceId: 'b1-derniere-charge' });
  assert.deepEqual(same, { stored: s2, edits });
  // Avant le 12/10, comportement d'origine : tout va dans le programme enregistré
  const p0 = prog('b0-actuel', { stored: base });
  p0.exercises['developpe-barre'].sets = 5;
  p0.sessions.find((s) => s.id === 'epaule-bras').rest = 80;
  const r0 = splitEdits({ edited: p0, stored: base, edits: {}, cycles: R, sourceId: 'b0-actuel' });
  assert.equal(r0.stored.exercises['developpe-barre'].sets, 5);
  assert.equal(r0.stored.sessions.find((s) => s.id === 'epaule-bras').rest, 80);
  assert.deepEqual(r0.edits, {});
});

test('ajustements : rappel à 2 séries, reprise à 90 %, affûtage sans circuit, bloc ajouté', () => {
  const p1 = prog('b1-derniere-charge');
  const { program, session } = applyAdjust(p1, sess(p1, 'pec-dos'), { sets: 2 });
  assert.ok(exIds(session).every((id) => program.exercises[id].sets === 2));
  assert.equal(p1.exercises['traction-pronation'].sets, 4, 'pas de mutation');
  const p5 = prog('b5-duo');
  const aff = applyAdjust(p5, sess(p5, 'jambes'), { volume: 0.5, dropTypes: ['circuit'] });
  assert.equal(aff.session.blocks.length, 1);
  assert.equal(aff.program.exercises['squat-barre'].sets, 2);
  const p4 = prog('b4-moteur');
  const ch = applyAdjust(p4, sess(p4, 'jambes'), { extraBlocks: [{ id: 'jx', type: 'single', exercises: ['farmer-carry'] }] });
  assert.equal(ch.session.blocks.at(-1).id, 'jx');
  // Borrowed : le bloc Reprise (b2-atlas) liste les séances du bloc 1 reprises
  assert.deepEqual(prog('b2-atlas').sessions.filter((s) => s.borrowed).map((s) => [s.id, s.source]),
    [['jambes', 'b3-fondations'], ['epaule-bras', 'b1-derniere-charge'], ['pec-dos', 'b1-derniere-charge']]);
});

test('EMOM et circuit : étapes de séance', () => {
  const p4 = prog('b4-moteur');
  const tapis = buildSteps(sess(p4, 'jambes'), p4, { sets: [] }).filter((s) => s.blockIdx === 3);
  assert.equal(tapis.length, 6, '3 tours tapis + thrusters');
  assert.deepEqual(tapis.slice(0, 2).map((s) => s.rest), [0, 120]);
  const p5 = prog('b5-duo');
  const circ = buildSteps(sess(p5, 'jambes'), p5, { sets: [] }).filter((s) => s.blockIdx === 1);
  assert.equal(circ.length, 8, '4 tours tapis + thrusters');
  assert.deepEqual(circ.slice(0, 2).map((s) => s.rest), [0, 120]);
  const pt = prog('treve');
  const treve = buildSteps(sess(pt, 'treve-a'), pt, { sets: [] });
  assert.ok(treve.every((s) => s.rest === 60));
});

test('durée estimée des séances de salle : 45 à 60 min, jambes jusqu\'à 65', () => {
  for (const id of ['b1-derniere-charge', 'b3-fondations', 'b4-moteur']) {
    const p = prog(id);
    for (const s of p.sessions.filter((x) => ['pec-dos', 'epaule-bras', 'jambes'].includes(x.id) && !x.borrowed)) {
      const m = estimateMinutes(s, p);
      // Jambes : Benjamin a choisi une vraie séance complète (06/12), autour d'une heure.
      const max = s.id === 'jambes' ? 65 : 60;
      assert.ok(m >= 40 && m <= max, `${id}/${s.id} : ${m} min`);
    }
  }
});

// ---------- Pré-remplissage et suggestions ----------

test('bloc 1 : chaque superset d\'Épaule / Bras au même poste (poulie)', () => {
  const eb = sess(prog('b1-derniere-charge'), 'epaule-bras').blocks.filter((b) => b.type === 'superset').map((b) => b.exercises);
  assert.deepEqual(eb[0], ['elevation-laterale-poulie', 'face-pull']);
  assert.deepEqual(eb[2], ['pushdown-corde', 'curl-marteau-cable']);
});

test('pré-remplissage : nouvel exercice → charge de départ du bloc, sinon cible de suggest', () => {
  const p = prog('b1-derniere-charge');
  const pre = (id) => {
    const ex = p.exercises[id];
    return plannedInput({ exId: id, ex, setIdx: 0, history: [], target: suggest(ex, [], 'moyenne') });
  };
  assert.deepEqual(pre('curl-marteau-halteres'), { load: 12, reps: 10 });
  assert.deepEqual(pre('pushdown-corde'), { load: 25, reps: 10 });
  assert.deepEqual(pre('elevation-laterale-poulie'), { load: 5, reps: 12 });
  assert.deepEqual(pre('ecarte-poulie'), { load: 0, reps: 12 });
  assert.deepEqual(pre('pompes'), { load: 0, reps: 10 });
  assert.match(suggest(p.exercises['curl-incline'], [], 'normale').reason, /départ/);
});

test('rampe et reprise : charge réduite, et ces séances ne servent pas de base', () => {
  const ex = PROGRAM.exercises['leg-curl'];
  const hist = [{ logId: 'a', date: '2026-10-26', weekType: 'lourde', sets: [{ load: 65, reps: 10 }, { load: 65, reps: 10 }, { load: 65, reps: 10 }] }];
  assert.equal(suggest(ex, hist, 'normale', { legFactor: 0.6 }).load, 35);
  assert.equal(plannedInput({ exId: 'leg-curl', ex, setIdx: 0, history: hist, weekType: 'normale', factors: { legFactor: 0.8 } }).load, 50);
  const after = [...hist, { logId: 'b', date: '2026-11-30', weekType: 'normale', legFactor: 0.6, sets: [{ load: 35, reps: 12 }] }];
  assert.equal(suggest(ex, after, 'normale').load, 65);
  // Reprise à 90 % sur un exo qui n'ondule pas, puis retour à la base pleine charge
  const dc = PROGRAM.exercises['dc-incline-halteres'];
  const h2 = [{ logId: 'c', date: '2026-10-28', weekType: 'lourde', sets: [{ load: 26, reps: 10 }] }];
  assert.equal(suggest(dc, h2, 'aucune', { loadFactor: 0.9 }).load, 22);
  const h3 = [...h2, { logId: 'd', date: '2026-11-13', weekType: 'aucune', loadFactor: 0.9, sets: [{ load: 22, reps: 12 }] }];
  assert.equal(suggest(dc, h3, 'normale').load, 26);
});

test('records en direct : e1RM, reps à charge égale, exclusions', () => {
  const dc = PROGRAM.exercises['dc-incline-halteres'];
  const hist = [{ sets: [{ load: 26, reps: 10 }, { load: 26, reps: 8 }] }];
  assert.equal(detectRecord(dc, { load: 28, reps: 9 }, hist).kind, 'e1rm');
  assert.equal(detectRecord(dc, { load: 26, reps: 10 }, hist), null);
  assert.equal(detectRecord(dc, { load: 24, reps: 12 }, [{ sets: [{ load: 26, reps: 10 }, { load: 24, reps: 11 }] }]).kind, 'reps');
  assert.equal(detectRecord(dc, { load: 28, reps: 9 }, []), null, 'première fois : pas de record');
  // Une série déjà record dans la séance relève la barre
  assert.equal(detectRecord(dc, { load: 28, reps: 9 }, hist, [{ load: 28, reps: 10 }]), null);
  const trac = PROGRAM.exercises['traction-pronation'];
  assert.equal(detectRecord(trac, { load: 0, reps: 9 }, [{ sets: [{ load: 0, reps: 8 }] }]).text, 'Record : 9 reps');
  const fentes = PROGRAM.exercises['fentes-marchees'];
  assert.ok(recordExcluded(fentes, { weekType: 'moyenne' }));
  assert.ok(recordExcluded(fentes, { weekType: 'normale', legFactor: 0.6 }));
  assert.ok(!recordExcluded(dc, { weekType: 'moyenne' }));
  assert.ok(recordExcluded(dc, { weekType: 'aucune', adjust: { loadFactor: 0.9 } }));
  assert.ok(recordExcluded(EXERCISES['farmer-carry'], { weekType: 'normale' }));
});

test('16/10 : jambes allégées pour le genou (hip thrust, leg curl, mollets, 2 séries lourdes)', () => {
  const p = prog('b1-derniere-charge');
  const { session } = applyAdjust(p, sess(p, 'jambes'), day('2026-10-16').adjust);
  assert.deepEqual(session.blocks.map((b) => b.exercises.join('+')), ['hip-thrust', 'leg-curl', 'mollet-presse']);
  assert.ok(!JSON.stringify(session).includes('fentes-marchees'));
});

test('26/10 : jambes sans mouvement de genou (hip thrust, soulevé de terre roumain, leg curl, mollets, 3 séries à ~80 %)', () => {
  const p = prog('b1-derniere-charge');
  const d = day('2026-10-26');
  assert.equal(d.sessionId, 'jambes');
  assert.equal(d.adjust.loadFactor, 0.8);
  assert.equal(d.adjust.sets, 3);
  const { program, session } = applyAdjust(p, sess(p, 'jambes'), d.adjust);
  assert.deepEqual(session.blocks.map((b) => b.exercises.join('+')), ['hip-thrust', 'sdt-roumain', 'leg-curl', 'mollet-presse']);
  const ids = session.blocks.flatMap((b) => b.exercises);
  for (const banned of ['fentes-marchees', 'step-up', 'presse']) assert.ok(!ids.includes(banned), banned);
  assert.ok(!session.blocks.some((b) => b.type === 'interval'));
  for (const id of ['hip-thrust', 'sdt-roumain', 'leg-curl', 'mollet-presse']) assert.equal(program.exercises[id].sets, 3, id);
  assert.ok(!testsInWeek(R, '2026-10-26').some((t) => t.sessionId === 'jambes'));
});

test('genou : rampe jambes dès le 14/11 sans fentes ni thrusters, presse légère, hip thrust et SDT roumain en tête', () => {
  for (const iso of ['2026-11-14', '2026-11-23', '2026-11-30']) {
    const d = day(iso);
    assert.equal(d.sessionId, 'jambes', iso);
    const p = prog(d.from);
    const { session } = applyAdjust(p, sess(p, 'jambes'), d.adjust);
    assert.deepEqual(session.blocks.map((b) => b.exercises.join('+')),
      ['hip-thrust', 'sdt-roumain', 'leg-extension', 'mollet-presse', ...(iso >= '2026-11-23' ? ['step-up'] : [])], iso);
  }
});

test('genou : wall balls, thrusters et fentes en pause du 27/10 au 14/12 (presse levée le 14/11, step-up le 23/11, le reste le 15/12), défis compris', () => {
  const banned = ['step-up', 'fentes-marchees', 'fentes-pdc', 'fentes-circuit', 'fentes-100m', 'rg-fentes', 'fentes-bulgares-pdc',
    'presse', 'leg-extension', 'wallball-thruster', 'thruster-circuit', 'rg-thrusters', 'wallball-reel', 'wallball-50', 'wallball-100'];
  for (let iso = '2026-10-27'; iso < '2026-12-15'; iso = addDays(iso, 1)) {
    const d = day(iso);
    if (!d.sessionId) continue;
    const p = prog(d.from);
    const s = p.sessions.find((x) => x.id === d.sessionId);
    const ids = exIds(applyAdjust(p, s, d.adjust).session);
    assert.ok(ids.length, `${iso} ${d.sessionId} vide`);
    for (const id of banned) {
      if ((id === 'presse' || id === 'leg-extension') && iso >= '2026-11-14') continue; // levée par le kiné le 13/11
      if (id === 'step-up' && iso >= '2026-11-23') continue; // deuxième mouvement levé le 23/11
      assert.ok(!ids.includes(id), `${iso} ${d.sessionId} ${id}`);
    }
  }
  assert.equal(day('2026-12-05').sessionId, null, 'wall balls maison');
  // Tout est levé le 15/12 (coach course) : le chrono du 19/12 et les défis à venir reviennent
  assert.equal(day('2026-12-19').sessionId, 'wallball-chrono-50', 'chrono 50 wall balls');
  const ids = R.flatMap((b) => b.tests).map((t) => t.id);
  assert.ok(!ids.includes('b3-fentes'), 'b3-fentes (14/12, avant la levée)');
  for (const id of ['b3-wallball', 'b4-wallball']) assert.ok(ids.includes(id), id);
  for (const id of ['b4-fentes', 'b4-fentes-100']) assert.ok(!ids.includes(id), `${id} retiré (maintenance, 30/12)`);
  assert.ok(ids.includes('b1-traction') && ids.includes('b3-developpe'));
  // Avant le 27/10 rien ne change
  assert.ok(!day('2026-10-26').adjust.dropExercises.includes('presse'));
});

test('reprise jambes : charges de départ le 14/11, puis les reps décident le 23/11, la suite dans la continuité', () => {
  const d30 = day('2026-11-14');
  const d07 = day('2026-11-23');
  assert.match(d30.note, /kiné/);
  assert.match(d07.note, /48 h/);
  const adjusted = (d) => { const p = prog(d.from); return applyAdjust(p, sess(p, 'jambes'), d.adjust).program; };
  const p30 = adjusted(d30);
  const p07 = adjusted(d07);
  // leg curl machine retiré de la séance le 14/12 (en panne) : plus concerné par les séries de la séance
  for (const id of ['hip-thrust', 'sdt-roumain', 'mollet-presse']) assert.equal(p30.exercises[id].sets, 3, id);
  assert.deepEqual([p30.exercises['mollet-presse'].repMin, p30.exercises['mollet-presse'].repMax], [12, 15]);
  assert.equal(p30.exercises['sdt-roumain'].repMax, 12);

  // 14/11 : charges de départ, même avec un historique à 65 kg au leg curl
  const full = { date: '2026-10-06', weekType: 'lourde', sets: [{ load: 65, reps: 10 }] };
  const factors = { loads: d30.adjust.loads };
  for (const [id, load] of [['hip-thrust', 45], ['sdt-roumain', 24], ['leg-curl', 55], ['mollet-presse', 140]]) {
    const ex = p30.exercises[id];
    assert.equal(suggest(ex, [full], 'normale', factors).load, load, id);
    assert.deepEqual(plannedInput({ exId: id, ex, setIdx: 0, history: [full], weekType: 'normale', factors }), { load, reps: ex.repMin }, id);
  }

  // 23/11 : la dernière série du 14/11 décide, série par série identique sinon
  const after = (load, reps) => [full, { date: '2026-11-14', weekType: 'normale', sets: reps.map((r) => ({ load, reps: r })) }];
  // (leg curl machine retiré de la séance le 14/12 : la règle est vérifiée sur le hip thrust)
  const ht = p07.exercises['hip-thrust'];
  assert.equal(suggest(ht, after(45, [10, 11, 13]), 'normale').load, 50);
  assert.equal(plannedInput({ exId: 'hip-thrust', ex: ht, setIdx: 0, history: after(45, [10, 11, 13]), weekType: 'normale' }).load, 50);
  assert.equal(suggest(ht, after(45, [12, 12, 12]), 'normale').load, 45, 'dépasser, pas atteindre');
  assert.deepEqual(plannedInput({ exId: 'hip-thrust', ex: ht, setIdx: 1, history: after(45, [10, 11, 12]), weekType: 'normale' }), { load: 45, reps: 11 });
  const rdl = p07.exercises['sdt-roumain'];
  assert.equal(suggest(rdl, after(24, [12, 12, 13]), 'normale').load, 26);
  const mollets = p07.exercises['mollet-presse'];
  assert.equal(suggest(mollets, after(140, [15, 15, 16]), 'normale').load, 145);

  // séances suivantes : on repart de la dernière séance, pas de saut à 65 kg
  const logs = [...after(45, [10, 11, 12]), { date: '2026-11-23', weekType: 'normale', sets: [{ load: 50, reps: 10 }] }];
  assert.equal(suggest(prog('b3-fondations').exercises['hip-thrust'], logs, 'normale').load, 50);
});

test('semi retiré : plus aucune mention dans les notes, intentions et défis', () => {
  assert.ok(!/semi/i.test(JSON.stringify(R)));
  assert.match(day('2026-11-14').note, /kiné/);
  assert.match(day('2026-11-23').note, /14\/11/);
  for (let iso = '2026-10-27'; iso <= '2026-11-13'; iso = addDays(iso, 1)) assert.notEqual(day(iso).sessionId, 'jambes', iso);
});

test('phase Physique : exercices connus, séries en plus sur épaules et bras, Hyrox le 04/02', () => {
  const p = prog('b3-fondations');
  assert.equal(R.find((b) => b.id === 'b3-fondations').name, 'Physique');
  assert.deepEqual(sess(p, 'epaule-bras').blocks.map((b) => b.exercises.join('+')),
    ['developpe-barre', 'elevation-laterale-poulie+face-pull', 'barre-front-ez+curl-incline', 'pushdown-corde+curl-marteau-cable']);
  assert.deepEqual(sess(p, 'pec-dos').blocks.map((b) => b.exercises.join('+')),
    ['traction-pronation', 'dc-incline-halteres', 'chest-row-incline+ecarte-incline', 'ecarte-banc+tirage-un-bras', 'reverse-crunch']);
  assert.deepEqual(['elevation-laterale-poulie', 'barre-front-ez', 'curl-incline', 'face-pull'].map((id) => p.exercises[id].sets), [4, 4, 4, 3]);
  assert.deepEqual([p.exercises['developpe-barre'].repMin, p.exercises['traction-pronation'].repMax], [6, 8]);
  const t = (id) => R.flatMap((b) => b.tests).find((x) => x.id === id);
  assert.deepEqual(t('b3-developpe').target, { load: 32, reps: 7, sets: 4 });
  assert.deepEqual(t('b3-traction').target, { reps: 13 });
  assert.equal(nextRace('2026-11-22').date, '2027-02-04');
  assert.equal(day('2027-02-04').note, 'Hyrox duo mixte');
  assert.equal(day('2027-01-25').sessionId, 'repetition-generale');
  assert.equal(day('2027-01-11').block.id, 'b4-moteur');
  assert.equal(day('2027-01-18').block.id, 'b5-duo');
});

test('squat barre : léger le 07/12 à la place du step-up, lourd le 14/12, séance complète autour', () => {
  for (const [iso, sets, repMin, repMax] of [['2026-12-07', 3, 8, 8], ['2026-12-14', 3, 8, 10]]) {
    const d = day(iso);
    assert.equal(d.sessionId, 'jambes', iso);
    const p = prog(d.from);
    const { program, session } = applyAdjust(p, sess(p, 'jambes'), d.adjust);
    assert.deepEqual(session.blocks.map((b) => b.exercises.join('+')),
      ['squat-barre', 'hip-thrust', 'sdt-roumain', 'leg-extension', 'mollet-presse'], iso);
    const sq = program.exercises['squat-barre'];
    assert.deepEqual([sq.sets, sq.repMin, sq.repMax], [sets, repMin, repMax], iso);
    assert.equal(program.exercises['hip-thrust'].sets, 3, iso);
    assert.match(d.note, /5 min/);
  }
  // Séance jambes lancée un autre jour de la semaine, depuis la liste : squat compris, rien sur les autres séances
  const d8 = day('2026-12-08');
  assert.equal(weekAdjust(d8.week, 'jambes').leadBlocks[0].exercises[0], 'squat-barre');
  assert.equal(weekAdjust(d8.week, 'pec-dos').leadBlocks, undefined);
  assert.equal(day('2026-12-09').adjust.leadBlocks, undefined, 'Pec/Dos du mercredi');
});

test('bilan du 11/12 : Épaule / Bras de la semaine du 14/12 repart à 3,75 kg et 20 kg', () => {
  const adj = weekAdjust(day('2026-12-18').week, 'epaule-bras');
  assert.deepEqual(adj.loads, { 'elevation-laterale-poulie': 3.75, 'face-pull': 20 });
});

test('squat après la Trêve : 4 × 5 à 80 kg, consigne genou affichée', () => {
  for (const iso of ['2026-12-28', '2026-12-30']) {
    const adj = weekAdjust(day(iso).week, 'jambes');
    assert.equal(adj.leadBlocks[0].exercises[0], 'squat-barre', iso);
    assert.deepEqual(adj.loads, { 'squat-barre': 80 }, iso);
    assert.ok(adj.dropExercises.includes('fentes-marchees') && adj.dropTypes.includes('interval'), iso);
    const sq = adj.exercises['squat-barre'];
    assert.deepEqual([sq.sets, sq.repMin, sq.repMax], [4, 5, 5], iso);
    assert.match(sq.note, /2 reps en réserve/);
    assert.doesNotMatch(sq.note, /sensation|kiné/);
    assert.equal(adj.exercises['sdt-roumain'].sets, 4, iso);
  }
});

test('jambes de janvier en maintenance (coach, 30/12) : charges stables, pas de défi fentes, affûtage', () => {
  const plan = (iso) => { const d = day(iso); const p = prog(d.from); const r = applyAdjust(p, sess(p, 'jambes'), weekAdjust(d.week, 'jambes'));
    return { blocks: r.session.blocks.map((b) => b.exercises.join('+')), ex: r.program.exercises, adj: weekAdjust(d.week, 'jambes') }; };
  const j04 = plan('2027-01-04');
  assert.deepEqual(j04.blocks, ['squat-barre', 'fentes-marchees', 'sdt-roumain+mollet-presse', 'course-tapis+thruster-circuit']);
  assert.deepEqual(j04.adj.loads, { 'squat-barre': 80, 'fentes-marchees': 20, 'sdt-roumain': 24, 'mollet-presse': 170, 'thruster-circuit': 20 });
  assert.equal(j04.ex['squat-barre'].sets, 4);
  const j11 = plan('2027-01-11');
  assert.deepEqual(j11.blocks, ['squat-barre', 'fentes-marchees']);
  assert.deepEqual(j11.adj.loads, { 'squat-barre': 80, 'fentes-marchees': 20 });
  assert.deepEqual([j11.ex['fentes-marchees'].sets, j11.ex['fentes-marchees'].repMin], [3, 12]);
  assert.equal(j11.ex['squat-barre'].sets, 3);
  const j18 = plan('2027-01-18');
  assert.deepEqual(j18.blocks, ['squat-barre', 'course-tapis+thruster-circuit']);
  assert.equal(j18.ex['thruster-circuit'].repMin, 20);
  assert.deepEqual(j18.adj.loads, { 'squat-barre': 80, 'thruster-circuit': 20 });
  assert.equal(j18.ex['course-tapis'].repMin, 500);
  assert.equal(day('2027-01-25').sessionId, 'repetition-generale');
  const j01 = plan('2027-02-01');
  assert.deepEqual(j01.blocks, ['squat-barre']);
  assert.equal(j01.ex['squat-barre'].sets, 2);
  assert.deepEqual(j01.adj.loads, { 'squat-barre': 70 });
});

test('défi en direct : message à la réussite, 3 min de repos après la tentative', () => {
  const t = { id: 'x', exerciseId: 'traction-pronation', kind: 'maxReps', target: { reps: 13 }, label: 'Tractions 13' };
  const set = (reps, load = 0, i = 0) => ({ exerciseId: 'traction-pronation', setIndex: i, load, reps });
  const ok = challengeFeedback([t], 'traction-pronation', { sets: [] }, { sets: [set(14)] });
  assert.deepEqual(ok.lines, [{ ok: true, text: 'Défi réussi : 14 reps (objectif 13)' }]);
  assert.equal(ok.minRest, 180);
  const ko = challengeFeedback([t], 'traction-pronation', { sets: [] }, { sets: [set(11)] });
  assert.equal(ko.lines[0].ok, false);
  const after = challengeFeedback([t], 'traction-pronation', { sets: [set(14)] }, { sets: [set(14), set(7, 2.5, 1)] });
  assert.deepEqual(after, { lines: [], minRest: 0 });
  assert.deepEqual(challengeFeedback([t], 'pompes', { sets: [] }, { sets: [] }), { lines: [], minRest: 0 });
  const d = { id: 'd', exerciseId: 'developpe-barre', kind: 'loadForReps', target: { load: 32, reps: 7, sets: 2 }, label: 'Développé 32 × 7' };
  const dv = (r, i) => ({ exerciseId: 'developpe-barre', setIndex: i, load: 32, reps: r });
  assert.equal(challengeFeedback([d], 'developpe-barre', { sets: [dv(7, 0)] }, { sets: [dv(7, 0), dv(8, 1)] }).lines[0].text, 'Défi réussi : Développé 32 × 7');
  assert.equal(challengeFeedback([d], 'developpe-barre', { sets: [] }, { sets: [dv(7, 0)] }).lines.length, 0);
});

test('défi chronométré en direct : référence, record battu ou non, répétition générale à la dernière épreuve', () => {
  const w = { id: 'w', exerciseId: 'wallball-50', kind: 'time', label: '50 wall balls' };
  const s = (id, sec) => ({ exerciseId: id, setIndex: 0, load: 0, reps: sec });
  const ref = challengeFeedback([w], 'wallball-50', { sets: [] }, { sets: [s('wallball-50', 192)] });
  assert.deepEqual(ref.lines, [{ ok: true, text: 'Chrono du défi : 3:12, ta référence pour la suite' }]);
  assert.equal(challengeFeedback([w], 'wallball-50', { sets: [] }, { sets: [s('wallball-50', 180)] }, { w: [192] }).lines[0].text,
    'Défi réussi, record battu : 3:00 (meilleur avant : 3:12)');
  assert.equal(challengeFeedback([w], 'wallball-50', { sets: [] }, { sets: [s('wallball-50', 200)] }, { w: [192] }).lines[0].ok, false);
  const rg = { id: 'rg', exerciseIds: ['rg-fentes', 'rg-farmer'], kind: 'time', label: 'RG' };
  assert.equal(challengeFeedback([rg], 'rg-fentes', { sets: [] }, { sets: [s('rg-fentes', 400)] }).lines.length, 0);
  assert.equal(challengeFeedback([rg], 'rg-farmer', { sets: [s('rg-fentes', 400)] }, { sets: [s('rg-fentes', 400), s('rg-farmer', 410)] }).lines[0].text,
    'Chrono du défi : 13:30, ta référence pour la suite');
});

test('défi développé reporté au 29/12 : visible, à 32 kg malgré la semaine à 90 %', () => {
  const d = day('2026-12-29');
  assert.equal(d.sessionId, 'epaule-bras');
  for (const adj of [d.adjust, weekAdjust(d.week, 'epaule-bras')]) {
    assert.equal(adj.loads['developpe-barre'], 32);
    assert.equal(adj.exercises['developpe-barre'].repMin, 7);
    assert.equal(adj.loadFactor, 0.9);
  }
  assert.deepEqual(testsForLog(R, { date: '2026-12-29', sessionId: 'epaule-bras' }, ['developpe-barre']).map((t) => t.id), ['b3-developpe']);
  assert.deepEqual(['2026-12-30', '2026-12-31', '2027-01-01'].map((x) => day(x).sessionId), [null, 'pec-dos', null]);
  assert.equal(day('2026-12-31').adjust.loadFactor, 0.9);
  const dev = { id: 'developpe-barre', unit: 'kg' };
  assert.ok(!recordExcluded(dev, { adjust: d.adjust }));
  assert.ok(recordExcluded({ id: 'curl-incline', unit: 'kg' }, { adjust: d.adjust }));
});

test('face pull : consignes de l\'analyse vidéo du 29/12, 17,5 kg à la séance suivante', () => {
  for (const id of ['b3-fondations', 'b4-moteur', 'b5-duo']) assert.match(prog(id).exercises['face-pull'].note, /bassin n'avance pas/, id);
  const d = day('2027-01-08');
  assert.equal(d.sessionId, 'epaule-bras');
  assert.equal(d.adjust.loads['face-pull'], 17.5);
  assert.equal(d.adjust.loads['barre-front-ez'], 20);
  assert.match(prog('b4-moteur').exercises['barre-front-ez'].note, /derrière la tête à chaque rep/);
});

test('wall balls en maintenance (coach, 30/12) : 3 × 15 puis 3 × 25 stables, chrono du 30/01 retiré, celui du 16/01 gardé', () => {
  for (const iso of ['2027-01-02', '2027-01-09', '2027-01-23', '2027-01-30']) {
    const d = day(iso); assert.equal(d.sessionId, 'wallball-maison', iso);
    const p = prog(d.from); const ex = applyAdjust(p, sess(p, 'wallball-maison'), d.adjust).program.exercises['wallball-reel'];
    assert.deepEqual([ex.sets, ex.repMin], { '2027-01-02': [3, 15], '2027-01-30': [2, 25] }[iso] || [3, 25], iso);
    assert.doesNotMatch(ex.note, /Ajoute/);
  }
  assert.equal(day('2027-01-16').sessionId, 'wallball-chrono-100');
  assert.deepEqual(testsInWeek(R, '2027-01-30').map((t) => t.id), ['b5-repetition']);
});
