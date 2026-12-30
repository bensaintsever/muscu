// Cycles d'entraînement du 07/10/2026 au Hyrox duo mixte (voir CYCLES.md, qui fait foi).
// Données seules. Les dates des blocs Moteur et Duo sont calculées par resolveCycles (cycles.js).

export const CYCLES_DEFAULTS = {
  legPlanEnd: '2026-11-22', // fin du calendrier jambes par semaines (weekInfo)
  hyroxDate: '2027-02-04', // confirmé par Benjamin le 16/11 ; le réglage kv 'hyroxDate' passe devant
  hyroxConfirmed: true,
  moteurStart: '2027-01-04',
};

// Cours Hyrox : le jeudi, sauf exceptions. Pas de cours du 23/10 au 22/11 (genou), reprise à confirmer avec le coach course.
export const HYROX_CLASS = {
  weekday: 4,
  extra: ['2026-10-12', '2026-12-30'],
  skip: ['2026-10-15', '2026-12-31'],
  pauses: [['2026-10-23', '2026-11-11'], ['2026-12-21', '2026-12-27']],
  minDaysBeforeRace: 3,
};

const E = (id, name, sets, repMin, repMax, increment, loadType, more = {}) =>
  ({ id, name, sets, repMin, repMax, increment, loadType, undulates: false, unit: 'kg', ...more });
const BW = (id, name, sets, repMin, repMax, more = {}) => E(id, name, sets, repMin, repMax, 0, 'bodyweight', { unit: 'reps', ...more });
const T = (id, name, sec) => BW(id, name, 1, sec, sec, { repUnit: 's', repStep: 5, note: 'Saisis le temps en secondes' });
const ONE = "Charge d'un haltère";

// Exercices apparus avec les cycles (ceux du programme d'origine restent dans program.js).
export const EXERCISES = Object.fromEntries([
  // Bloc 1
  E('tirage-poulie-haute-1bras', 'Tirage poulie haute un bras, à genoux', 3, 10, 12, 2.5, 'cable'),
  E('ecarte-poulie', 'Écarté poulie vis-à-vis', 3, 12, 15, 2.5, 'cable'),
  BW('pompes', 'Pompes', 3, 10, 25, { note: 'Max moins 2 reps (RIR 2), gainage serré' }),
  // Remplacent le pelvic drop, suspendu le 08/12 (genou qui plie = step-down) jusqu'à ce qu'il soit fait genou d'appui fixe.
  BW('abduction-couchee', 'Abduction allongé sur le côté', 3, 12, 15, { note: 'Par côté. Jambe du dessus tendue, légèrement en arrière, pointe de pied vers l\'avant, bassin qui ne bascule pas' }),
  BW('leg-curl-swissball', 'Leg curl au swiss ball', 3, 8, 12, { note: 'Remplace le leg curl machine (en panne). Allongé sur le dos, talons sur le ballon, bassin levé et gardé haut, ramener les talons vers les fesses. Sans ballon : talons sur un rouleau de massage (posé en travers, les deux talons au centre), ou sur une serviette ou des glisseurs au sol lisse. Facile la première fois. Si rien ne permet de le faire : une 4e série de soulevé de terre roumain à la place' }),
  BW('marche-laterale', 'Marche latérale élastique', 3, 12, 12, { note: 'Pas par sens. Élastique autour des chevilles ou des genoux, genoux légèrement fléchis et fixes, buste droit' }),
  E('pelvic-drop-lest', 'Pelvic drop lesté sur marche', 3, 10, 12, 1, 'dumbbell', { note: `${ONE}. Debout sur une marche, jambe d'appui presque tendue, bassin qui descend côté libre puis remonte, sans rotation`, start: { load: 6 } }),
  E('pallof-press', 'Pallof press câble', 3, 10, 12, 2.5, 'cable', { note: 'Par côté. Le buste ne tourne pas' }),
  // Consignes tirées de l'analyse vidéo du 29/12 (20 kg puis 17,5 kg) : le bassin avançait et le dos cambrait à chaque rep.
  E('face-pull', 'Face pull corde', 3, 12, 15, 2.5, 'cable', { note: '1. Un pied devant, un pied derrière, corps droit : ne te suspends pas au câble\n2. Fessiers et abdos serrés : le bassin n\'avance pas\n3. Tiens 1 seconde, mains aux oreilles\nStop dès que le buste part en arrière. 20 kg quand toutes les séries font 15 reps propres' }),
  E('elevation-laterale-poulie', 'Élévation latérale poulie', 3, 12, 15, 1.25, 'cable', { note: 'Au poste vis-à-vis, comme le face pull', start: { load: 5 } }),
  E('barre-front-halteres', 'Barre au front haltères, banc incliné 45°', 3, 8, 12, 2, 'dumbbell', { note: `Même banc à 45° que le curl. Coudes fixes, les haltères descendent derrière la tête. ${ONE}`, start: { load: 10 } }),
  E('barre-front-ez', 'Barre au front barre EZ, banc 45°', 3, 8, 12, 2.5, 'barbell', { note: '1. La barre passe derrière la tête à chaque rep\n2. Coudes pointés vers le plafond, prise un cran plus serrée\nStop dès que tu descends moins bas. Plus lourd quand toutes les séries font 12 reps complètes\nCharge totale de la barre, même banc que le curl', start: { load: 20 } }),
  E('curl-incline', 'Curl incliné haltères, banc 45°', 3, 8, 12, 2, 'dumbbell', { note: `Bras tendus le long du corps, en arrière du buste. Coudes immobiles. ${ONE}`, start: { load: 10 } }),
  E('pushdown-corde', 'Pushdown corde', 3, 10, 15, 2.5, 'cable', { start: { load: 25 } }),
  E('curl-marteau-halteres', 'Curl marteau haltères', 3, 10, 12, 2, 'dumbbell', { note: ONE, start: { load: 12 } }),
  // Bloc 2 et Trêve (sans salle)
  BW('pompes-piquees', 'Pompes piquées', 3, 6, 10, { note: 'Fesses en l\'air, travail des épaules' }),
  BW('rowing-elastique', 'Rowing élastique un bras', 3, 12, 15, { note: 'Par bras. Élastique accroché à une poignée de porte ou un poteau' }),
  BW('elevation-elastique', 'Élévation latérale élastique', 3, 15, 20),
  BW('pull-apart', 'Pull-apart élastique', 2, 15, 20, { note: 'Élastique écarté devant la poitrine' }),
  BW('pompes-serrees', 'Pompes serrées', 3, 8, 20, { note: 'Max moins 2 reps' }),
  BW('curl-elastique', 'Curl élastique', 3, 12, 20),
  BW('extension-elastique', 'Extension triceps élastique au-dessus de la tête', 3, 12, 20),
  BW('dead-bug', 'Dead bug', 3, 10, 10, { note: 'Par côté, lombaires collées au sol' }),
  BW('fentes-bulgares-pdc', 'Fentes bulgares poids du corps', 3, 10, 10, { note: 'Par jambe, pied arrière sur une chaise' }),
  BW('squat-elastique', 'Squat élastique', 3, 15, 15, { note: 'Élastique sous les pieds' }),
  BW('fentes-pdc', 'Fentes marchées poids du corps', 3, 20, 20, { repUnit: 'm', repStep: 5 }),
  // Bloc 3
  E('maintien-oh', 'Maintien haltères au-dessus de la tête', 5, 20, 20, 0, 'bodyweight', { unit: 'reps', repUnit: 's', repStep: 5, note: 'Maintien seul, sans thrusters. Mêmes haltères que d\'habitude, saisis la durée tenue' }),
  E('leg-extension', 'Leg extension', 3, 10, 15, 5, 'machine', { note: 'Amplitude de 90° à 30° environ, montée contrôlée, descente en 3 s, sans verrouiller ni coup sec', start: { load: 30 } }),
  E('presse', 'Presse à cuisses', 3, 10, 12, 10, 'machine', { note: 'Pas de rebond en bas, genoux dans l\'axe' }),
  E('squat-barre', 'Squat barre', 3, 8, 8, 2.5, 'barbell', { note: 'Barre arrière (ou la variante choisie), jusqu\'au parallèle, descente en 3 s, sans rebond. Charge totale de la barre' }),
  E('hip-thrust', 'Hip thrust barre', 3, 8, 12, 2.5, 'barbell', { start: { load: 40 } }),
  E('farmer-carry', 'Farmer carry haltères', 3, 40, 40, 2, 'dumbbell', { repUnit: 'm', repStep: 10, note: `${ONE}. Distance en mètres`, start: { load: 18 } }),
  BW('wallball-reel', 'Wall balls 6 kg (maison)', 3, 15, 30, { note: 'Cible à 3 m. Maintenance : ni reps ni poids en plus' }),
  E('rowing-barre', 'Rowing barre penché, prise pronation', 3, 8, 10, 2.5, 'barbell', { start: { load: 40 } }),
  E('pompes-lestees', 'Pompes lestées', 3, 8, 12, 2.5, 'bodyweight', { note: 'Charge = disque sur le dos', start: { load: 5 } }),
  E('suitcase-carry', 'Suitcase carry', 3, 30, 30, 2, 'dumbbell', { repUnit: 'm', repStep: 10, note: 'Un haltère, une main, buste droit. Distance par bras', start: { load: 24 } }),
  E('curl-barre', 'Curl barre droite', 3, 8, 12, 2.5, 'barbell', { start: { load: 25 } }),
  E('barre-front-barre', 'Barre au front barre droite', 3, 8, 12, 2.5, 'barbell', { start: { load: 20 } }),
  T('wallball-50', '50 wall balls 6 kg, chrono', 180),
  // Bloc 4
  E('rowing-poulie-basse', 'Rowing poulie basse assis, prise neutre', 4, 8, 10, 2.5, 'cable'),
  E('sdt-roumain', 'Soulevé de terre roumain haltères', 3, 8, 10, 2, 'dumbbell', { note: `${ONE}. Dos plat, hanches vers l'arrière`, start: { load: 20 } }),
  E('traction-neutre', 'Traction prise neutre', 3, 8, 12, 2.5, 'bodyweight', { note: 'Charge = lest éventuel (0 au poids du corps)' }),
  BW('burpees', 'Burpees sans saut en longueur', 3, 10, 10),
  { ...T('fentes-100m', '100 m de fentes marchées 20 kg, chrono', 150), note: 'Saisis le temps en secondes. Seulement si tu as un couloir ; sinon passe l\'exercice' },
  T('wallball-100', '100 wall balls 6 kg, chrono', 360),
  // Bloc 5
  BW('course-tapis', 'Course sur tapis', 3, 400, 400, { repUnit: 'm', repStep: 100 }),
  E('thruster-circuit', 'Thrusters (circuit)', 3, 20, 20, 2, 'dumbbell', { note: 'Charge totale des deux haltères', start: { load: 20 } }),
  E('farmer-circuit', 'Farmer carry (circuit)', 3, 40, 40, 2, 'dumbbell', { repUnit: 'm', repStep: 10, note: ONE, start: { load: 24 } }),
  E('fentes-circuit', 'Fentes marchées 20 kg (circuit)', 3, 20, 20, 2, 'dumbbell', { repUnit: 'm', repStep: 5, note: 'Charge totale', start: { load: 20 } }),
  // Versions sur place (coach, 15/12) : pas la place en salle pour marcher entre deux passages sur le tapis.
  E('farmer-hold', 'Farmer hold (circuit)', 4, 45, 45, 2, 'dumbbell', { repUnit: 's', repStep: 5, note: 'Debout, un haltère dans chaque main, 2 × 24 kg idéalement. Avec la paire des thrusters : tiens 60 s', start: { load: 48 } }),
  E('fentes-arriere-circuit', 'Fentes arrière alternées (circuit)', 4, 20, 20, 2, 'dumbbell', { note: '10 par jambe, sur place, avec la paire des thrusters. Charge totale', start: { load: 20 } }),
  { ...T('rg-fentes', '1 km + 50 m de fentes marchées 20 kg', 420), note: 'Saisis le temps en secondes. Sans place pour marcher : 60 fentes arrière alternées à 20 kg au total ; le chrono n\'est alors pas comparable à une course réelle' },
  { ...T('rg-farmer', '1 km + 100 m de farmer carry 2 × 24 kg', 420), note: 'Saisis le temps en secondes. Sans place pour marcher : farmer hold 90 s ; le chrono n\'est alors pas comparable à une course réelle' },
  T('rg-thrusters', '1 km + 50 thrusters 2 × 10 kg', 480),
  T('rg-burpees', '1 km + 30 burpees', 420),
].map((e) => [e.id, e]));

const RENFO = 'Pendant le repos : 1 série de renfo moyen fessier sur place (pelvic drop, gainage latéral ou monster walk)';
const one = (id, ex, rest, more = {}) => ({ id, type: 'single', exercises: [ex], ...(rest != null ? { rest } : {}), ...more });
const anchor = (id, ex) => one(id, ex, 120, { cue: RENFO });
const ss = (id, a, b, rest) => ({ id, type: 'superset', exercises: [a, b], ...(rest != null ? { rest } : {}) });
const wallball = (id, rest = 90) => ({ id, type: 'interval', exercises: ['wallball-thruster'], holdSec: 20, rest });
const session = (id, name, weekday, rest, blocks, more = {}) => ({ id, name, weekday, rest, blocks, ...more });
// Genou gauche, décidé avec le coach course le 26/10 : exercices retirés de tout le calendrier à partir du 27/10.
// Une séance qui n'a plus rien disparaît, un défi qui porte sur l'un d'eux aussi.
// On n'en retire un de la liste que sur feu vert explicite du coach course, un à la fois, dans cet ordre :
// step-up poids du corps, step-up lesté, fentes, fentes bulgares et step-down, thrusters en dernier.
export const KNEE_GUARD = {
  since: '2026-10-27',
  // Kiné du 13/11 : tout peut reprendre, un nouveau mouvement de genou par semaine, à charge réduite. Date de levée par exercice.
  // 15/12 : le coach course lève tout le reste (une seule sensation interne non douloureuse le 08/12, rien depuis).
  // Charge modérée la première fois que chacun revient, sans ordre imposé.
  release: { presse: '2026-11-14', 'leg-extension': '2026-11-14', 'step-up': '2026-11-23',
    ...Object.fromEntries(['fentes-marchees', 'fentes-pdc', 'fentes-circuit', 'fentes-100m', 'rg-fentes', 'fentes-bulgares-pdc',
      'wallball-thruster', 'thruster-circuit', 'rg-thrusters', 'wallball-reel', 'wallball-50', 'wallball-100'].map((id) => [id, '2026-12-15'])) },
  exercises: [
    'step-up', 'fentes-marchees', 'fentes-pdc', 'fentes-circuit', 'fentes-100m', 'rg-fentes', 'fentes-bulgares-pdc', 'presse', 'leg-extension',
    'wallball-thruster', 'thruster-circuit', 'rg-thrusters', 'wallball-reel', 'wallball-50', 'wallball-100',
  ],
};
// Reprise des jambes, décidée avec le coach course le 31/10 : hip thrust et soulevé de terre roumain en tête,
// comme le 26/10, charges pilotées par les reps. Au-dessus de la fourchette en dernière série : un cran de plus.
const RAMP_RULE = {
  'hip-thrust': { repMin: 8, repMax: 12, increment: 5, raiseOnLast: true },
  'sdt-roumain': { repMin: 8, repMax: 12, increment: 2, raiseOnLast: true },
  'leg-curl': { repMin: 8, repMax: 12, increment: 5, raiseOnLast: true },
  'mollet-presse': { repMin: 12, repMax: 15, increment: 5, raiseOnLast: true },
  'leg-extension': { repMin: 10, repMax: 15, increment: 5, raiseOnLast: true },
};
const LEG_RAMP = { dropExercises: ['hip-thrust'], leadBlocks: [one('jx2', 'hip-thrust', 120), one('jx3', 'sdt-roumain', 90)], sets: 3, exercises: RAMP_RULE };
// 23/11 : step-up lesté haltères en plus, deuxième mouvement de genou (après la leg extension du 14/11), charge réduite.
const LEG_RAMP_STEP = { ...LEG_RAMP, extraBlocks: [one('jx4', 'step-up', 90)], exercises: { ...RAMP_RULE, 'step-up': { sets: 3, repMin: 8, repMax: 12, increment: 2, raiseOnLast: true } } };
// 07/12 : squat barre en tête à la place du step-up (feu vert du coach course le 06/12), léger puis lourd le 14/12.
const LEG_SQUAT = (squat, extra = {}) => ({ ...LEG_RAMP, leadBlocks: [one('jx1', 'squat-barre', 150), ...LEG_RAMP.leadBlocks], exercises: { ...RAMP_RULE, 'squat-barre': squat, ...extra } });
const KNEE_STOP = 'Sensation au genou qui passe en moins de 5 min : on continue ; sinon arrêter l\'exercice et ne pas le retenter ce jour-là. Pas de course aujourd\'hui.';
const RAMP_NOTE = 'Sans fentes ni thrusters. 8-12 reps (mollets 12-15), 2-3 reps en réserve, jamais à l\'échec.';
const maison = (weekday) => session('wallball-maison', 'Wall balls maison', weekday, 90, [one('w1', 'wallball-reel')], { home: true });
const DEFI_DEVELOPPE = {
  loads: { 'developpe-barre': 32, 'elevation-laterale-poulie': 3.75, 'face-pull': 20 },
  exercises: { 'developpe-barre': { repMin: 7 } },
};
const chrono = (id, exId) => session(id, 'Wall balls, chrono', 6, 60, [one('c1', exId)], { home: true, scheduledOnly: true });

const atlasA = [{ id: 'a1', type: 'circuit', restBetween: 60, rest: 60, exercises: ['pompes', 'rowing-elastique', 'pompes-piquees', 'elevation-elastique', 'pull-apart'] }];
const atlasB = [{ id: 'a1', type: 'circuit', restBetween: 60, rest: 60, exercises: ['pompes-serrees', 'curl-elastique', 'extension-elastique', 'dead-bug', 'reverse-crunch'] }];

export const CYCLES = [
  {
    id: 'b0-actuel', name: 'Programme actuel', base: true,
    intent: 'Dernière semaine du programme d\'été. Le nouveau bloc démarre lundi 12/10.',
    start: '2026-01-01', end: '2026-10-11',
    weeks: [{ index: 1, start: '2026-10-05', label: 'S12' }],
    schedule: [
      { date: '2026-10-07', sessionId: 'jambes', note: 'Jambes lourde, RIR 1-2, rien à l\'échec : Hyrox demain' },
      { date: '2026-10-08', sessionId: null, note: 'Cours Hyrox à 19 h' },
      { date: '2026-10-09', sessionId: 'epaule-bras', note: 'Mini-défi : 2 min de repos au développé', adjust: { blockRest: { eb1: 120 } } },
    ],
    challenge: { tests: [
      { id: 'b0-developpe', date: '2026-10-09', exerciseId: 'developpe-barre', kind: 'beatSession',
        ref: { 'developpe-barre': { load: 30, reps: [8, 7, 5, 5] } },
        label: 'Développé : battre 30 kg × 8/7/5/5, viser 8/7/7/6' },
    ] },
  },
  {
    id: 'b1-derniere-charge', name: 'Dernière charge',
    intent: 'Garder le haut du corps en charge, remettre le développé en mouvement.',
    start: '2026-10-12', end: '2026-11-01',
    weeks: [
      { index: 1, start: '2026-10-12', label: 'S13', legs: 'moyenne' },
      { index: 2, start: '2026-10-19', label: 'S14', legs: 'legere' },
      { index: 3, start: '2026-10-26', label: 'S15', legs: 'lourde', isChallenge: true },
    ],
    schedule: [
      { date: '2026-10-12', sessionId: null, note: 'Cours Hyrox à la place des jambes' },
      { date: '2026-10-15', sessionId: null, note: 'Jambes décalées à vendredi' },
      // Décidé avec le coach course (genou gauche), révisé le 15/10 : 2 séries lourdes sur ce qui
      // ne charge pas le genou plutôt que 3 séries légères. Semaine moyenne (85 %) × 0,94 ≈ 80 %.
      { date: '2026-10-16', sessionId: 'jambes',
        note: 'Seulement si le genou est silencieux ce matin, sinon renfo fessier complet. 2 séries à ~80 %, 3 reps en réserve, jamais à l\'échec (longue dimanche)',
        adjust: { loadFactor: 0.94, sets: 2, dropExercises: ['fentes-marchees', 'step-up'], dropTypes: ['interval'],
          leadBlocks: [one('jx2', 'hip-thrust', 120)] } }, // presse écartée (genou fléchi sous charge), maintien retiré (épaules)
      { date: '2026-10-22', sessionId: null, note: 'Dernier cours Hyrox avant la pause' },
      // Décidé avec le coach course le 26/10 (genou gauche, reprise de la course en cours) : dernière séance
      // jambes avant la pause, sans mouvement de descente/montée. Semaine lourde (100 %) × 0,8 ≈ 80 %.
      { date: '2026-10-26', sessionId: 'jambes',
        note: 'Sans fentes, step-up ni thrusters (genou). 3 séries à ~80 %, 3 reps en réserve, jamais à l\'échec : test de course demain. Si le genou parle : renfo fessier complet à la place',
        adjust: { loadFactor: 0.8, sets: 3, dropExercises: ['fentes-marchees', 'step-up'], dropTypes: ['interval'],
          leadBlocks: [one('jx2', 'hip-thrust', 120), one('jx3', 'sdt-roumain', 90)] } },
    ],
    overrides: {
      'traction-pronation': { sets: 4, repMin: 6, repMax: 8 },
      'developpe-barre': { sets: 4, repMin: 5, repMax: 7 },
      'ecarte-incline': { note: 'Même banc que le chest row, sans changer l\'inclinaison' },
    },
    sessions: [
      { id: 'jambes', name: 'Jambes', weekday: 1, fromBase: true },
      session('pec-dos', 'Pec / Dos', 3, 90, [
        anchor('pd1', 'traction-pronation'),
        anchor('pd2', 'dc-incline-halteres'),
        ss('pd3', 'chest-row-incline', 'ecarte-incline'),
        // Poulies souvent prises : tout aux haltères sur le même banc (choix de Benjamin, 15/10)
        ss('pd4', 'ecarte-banc', 'tirage-un-bras', 75),
        one('pd5', 'reverse-crunch', 45),
      ]),
      session('epaule-bras', 'Épaule / Bras', 5, 75, [
        anchor('eb1', 'developpe-barre'),
        ss('eb2', 'elevation-laterale-poulie', 'face-pull'),
        ss('eb3', 'barre-front-ez', 'curl-incline'),
        ss('eb4', 'pushdown-corde', 'curl-marteau-cable', 60),
      ]),
    ],
    challenge: { tests: [
      // Défi jambes du 26/10 (fentes et step-up à battre) retiré le 26/10 : ces mouvements sont écartés pour le genou gauche.
      { id: 'b1-traction', date: '2026-10-28', sessionId: 'pec-dos', exerciseId: 'traction-pronation', kind: 'maxReps', target: { reps: 11 },
        label: 'Tractions pronation : 11 reps en une série, poids du corps' },
      { id: 'b1-developpe', date: '2026-10-30', sessionId: 'epaule-bras', exerciseId: 'developpe-barre', kind: 'loadForReps', target: { load: 32.5, reps: 6, sets: 4 },
        label: 'Développé debout 32,5 kg × 6 sur 4 séries' },
    ] },
  },
  {
    // L'id reste 'b2-atlas' : les séances déjà enregistrées le référencent.
    id: 'b2-atlas', name: 'Reprise',
    intent: 'Reprendre la salle après le Maroc, laisser le genou récupérer.',
    start: '2026-11-02', end: '2026-11-22',
    weeks: [
      { index: 1, start: '2026-11-02', label: 'S16' },
      { index: 2, start: '2026-11-09', label: 'S17' },
      { index: 3, start: '2026-11-16', label: 'S18' },
    ],
    sessions: [],
    borrow: [
      // Jambes toujours listées (kiné du 13/11) : charges pilotées par les reps, exclusions genou ajoutées au démarrage.
      { sessionId: 'jambes', from: 'b3-fondations', adjust: LEG_RAMP },
      { sessionId: 'epaule-bras', from: 'b1-derniere-charge' },
      { sessionId: 'pec-dos', from: 'b1-derniere-charge' },
    ],
    schedule: [
      { date: '2026-11-02', sessionId: null, note: 'Maroc' },
      { date: '2026-11-04', sessionId: null, note: 'Maroc' },
      { date: '2026-11-06', sessionId: null, note: 'Maroc' },
      { date: '2026-11-09', sessionId: null, note: 'Maroc' },
      { date: '2026-11-11', sessionId: null, note: 'Voyage retour' },
      { date: '2026-11-12', sessionId: null, note: 'Cours Hyrox adapté, à la place de la sortie de course : sans wall balls, thrusters, fentes, burpees broad jump, sled push lourd, rameur ni course. Arrêt à la première sensation au genou' },
      { date: '2026-11-13', sessionId: 'epaule-bras', from: 'b1-derniere-charge', adjust: { loadFactor: 0.9 }, note: 'Charges du bloc 1 moins 10 %, RIR 2-3' },
      { date: '2026-11-14', sessionId: 'jambes', from: 'b3-fondations',
        adjust: { ...LEG_RAMP, loads: { 'hip-thrust': 45, 'sdt-roumain': 24, 'leg-curl': 55, 'mollet-presse': 140 } },
        note: `Reprise des jambes avec l'accord du kiné (13/11). Leg extension légère en plus, à la place de la presse : 3 séries, charge facile (30 kg proposés, à régler), de 90° à 30° environ, descente en 3 s, 3 reps en réserve. ${RAMP_NOTE}` },
      { date: '2026-11-16', sessionId: null, note: 'Jambes faites samedi 14/11, repos de course et de salle' },
      { date: '2026-11-18', sessionId: 'pec-dos', from: 'b1-derniere-charge' },
      { date: '2026-11-20', sessionId: 'epaule-bras', from: 'b1-derniere-charge' },
    ],
  },
  {
    // Phase « Physique », décidée avec Benjamin le 16/11 : sèche jusqu'à début janvier (abandonnée le 11/12, la phase reste orientée physique). On garde le lourd sur les
    // exercices de base, séries en plus sur épaules et bras, exercices connus pour suivre les charges. Id conservé.
    id: 'b3-fondations', name: 'Physique',
    intent: 'Garder la force, mettre en avant épaules et bras. Le genou d\'abord côté jambes.',
    start: '2026-11-23', end: '2026-12-20',
    weeks: [
      { index: 1, start: '2026-11-23', legs: 'normale', note: 'Jambes : charges décidées par les reps du 14/11' },
      // Reprise pilotée par les reps (voir RAMP_RULE). Repli : 60 % si le genou parle ou si le kiné le demande.
      // Exclusions genou : voir KNEE_GUARD.
      { index: 2, start: '2026-11-30', legs: 'normale', note: 'Jambes : charges décidées par les reps de la séance précédente' },
      { index: 3, start: '2026-12-07', legs: 'normale', note: 'Jambes : retour du squat barre, léger',
        sessionAdjust: { jambes: LEG_SQUAT({ sets: 3, repMin: 8, repMax: 8 }) } },
      { index: 4, start: '2026-12-14', legs: 'normale', factor: 1, isChallenge: true, note: 'Jambes : squat lourd suspendu (genou), squat léger à charge égale',
        // Squat lourd suspendu le 08/12 par le coach course (sensation côté intérieur du genou gauche) :
        // retour seulement si plus rien pendant 48 h et après l'avoir signalé au kiné. Pas de hausse de charge.
        // Épaule / Bras (bilan du 11/12) : élévation latérale à 5 kg bloquée à 7-8 reps pour 12-20,
        // retour à 3,75 kg ; face pull à 22,5 kg qui lâche en 3e série, retour à 20 kg.
        sessionAdjust: { jambes: LEG_SQUAT({ sets: 3, repMin: 8, repMax: 10 }),
          'epaule-bras': { loads: { 'elevation-laterale-poulie': 3.75, 'face-pull': 20 } } } },
    ],
    overrides: {
      'traction-pronation': { sets: 4, repMin: 6, repMax: 8, note: 'Poids du corps tant que les 4 séries n\'atteignent pas 8 reps, puis lest de 2,5 kg (ceinture ou haltère entre les pieds)' },
      'dc-incline-halteres': { sets: 4, repMin: 6, repMax: 10 },
      // Increment 3 : pas de 34,5 kg possible, la charge suivante de Benjamin après 32 kg est 35 kg (11/12).
      // Plafond à 10 reps : le saut de 32 à 35 kg (+9 %) coûte environ 3 reps. Monter à 35 kg après
      // 4 × 10 à 32 kg fait retomber vers 6-7 reps, dans la fourchette. Après 4 × 8, ce serait 4-5.
      'developpe-barre': { sets: 4, repMin: 6, repMax: 10, increment: 3 },
      'elevation-laterale-poulie': { sets: 4, repMin: 12, repMax: 20 },
      'face-pull': { sets: 3, repMin: 12, repMax: 15 },
      'barre-front-ez': { sets: 4 },
      'curl-incline': { sets: 4 },
      'ecarte-incline': { note: 'Même banc que le chest row, sans changer l\'inclinaison' },
      'mollet-presse': { sets: 3 },
    },
    sessions: [
      session('jambes', 'Jambes', 1, 90, [
        one('j1', 'fentes-marchees', 120),
        one('j2', 'leg-extension', 90),
        one('j2b', 'mollet-presse', 60),
        // Leg curl machine en panne (coach, 14/12) : Benjamin choisit l'option du coach, une 4e série de SDT roumain
        // (réglée dans l'ajustement de semaine). Le leg curl reprend sa place s'il retrouve une machine.
        one('j4', 'hip-thrust', 75),
        // Abduction et marche latérale : faites à la maison, 2 fois par semaine hors jambes (coach, 14/12).
        wallball('j6', 75),
      ]),
      session('pec-dos', 'Pec / Dos', 3, 90, [
        anchor('pd1', 'traction-pronation'),
        anchor('pd2', 'dc-incline-halteres'),
        ss('pd3', 'chest-row-incline', 'ecarte-incline'),
        ss('pd4', 'ecarte-banc', 'tirage-un-bras', 75),
        one('pd5', 'reverse-crunch', 45),
      ]),
      session('epaule-bras', 'Épaule / Bras', 5, 75, [
        { ...anchor('eb1', 'developpe-barre'), rest: 180 },
        ss('eb2', 'elevation-laterale-poulie', 'face-pull'),
        ss('eb3', 'barre-front-ez', 'curl-incline'),
        ss('eb4', 'pushdown-corde', 'curl-marteau-cable', 60),
      ]),
      maison(6),
      chrono('wallball-chrono-50', 'wallball-50'),
    ],
    schedule: [
      { date: '2026-11-23', sessionId: 'jambes', adjust: { ...LEG_RAMP_STEP, loads: { 'step-up': 8 } },
        note: `${RAMP_NOTE} Step-up lesté haltères en plus, seulement si la leg extension du 14/11 n'a rien donné au genou pendant 48 h : 8 kg par main, marche basse, genou d'appui dans l'axe du pied, 3 × 8-12 par jambe. Charge montée d'un cran si la dernière série du 14/11 a dépassé la fourchette. Courbature de plus de 48 h : garder les charges du 14/11 et prévenir le coach course` },
      { date: '2026-11-26', sessionId: null, note: 'Cours Hyrox allégé ou sauté, à la sensation' },
      { date: '2026-11-28', sessionId: null, note: 'Wall balls en pause jusqu\'à l\'avis du kiné' },
      { date: '2026-11-30', sessionId: 'jambes', adjust: LEG_RAMP_STEP,
        note: `${RAMP_NOTE} Les reps de la séance précédente décident de la charge. Genou à surveiller, retour à 60 % s'il parle` },
      { date: '2026-12-07', sessionId: 'jambes', adjust: LEG_SQUAT({ sets: 3, repMin: 8, repMax: 8 }),
        note: `Squat barre en tête, à la place du step-up : barre à vide pour l'échauffement, puis 3 × 8 à 50-60 % de ta charge de travail habituelle (sans référence : une charge facile, 3 reps en réserve). Séance complète ensuite, charges reprises du 14/11. ${KNEE_STOP}` },
      { date: '2026-12-14', sessionId: 'jambes', adjust: LEG_SQUAT({ sets: 3, repMin: 8, repMax: 10 }),
        note: `Squat lourd suspendu (sensation côté intérieur du genou gauche le 08/12). Squat seulement si plus aucune sensation depuis 48 h : 3 × 8, même charge que le 08/12, sans la monter. Sinon, passer l'exercice. Ni step-down ni pelvic drop. ${KNEE_STOP}` },
      { date: '2026-12-19', sessionId: 'wallball-chrono-50' },
    ],
    challenge: { tests: [
      { id: 'b3-fentes', date: '2026-12-14', exerciseId: 'fentes-marchees', kind: 'loadForReps', target: { load: 40, reps: 12, sets: 3 },
        label: 'Fentes marchées : retrouver 40 kg × 3 × 12, RIR 1 au plus bas' },
      { id: 'b3-traction', date: '2026-12-16', sessionId: 'pec-dos', exerciseId: 'traction-pronation', kind: 'maxReps', target: { reps: 13 },
        label: 'Tractions pronation : 13 reps en une série, poids du corps' },
      // Prévu le 18/12, séance sautée avant les vacances : reporté au 29/12 (Benjamin).
      { id: 'b3-developpe', date: '2026-12-29', sessionId: 'epaule-bras', exerciseId: 'developpe-barre', kind: 'loadForReps', target: { load: 32, reps: 7, sets: 4 },
        label: 'Développé debout 32 kg × 7 sur 4 séries' },
      { id: 'b3-wallball', date: '2026-12-19', exerciseId: 'wallball-50', kind: 'time', label: 'Premier chrono : 50 wall balls 6 kg' },
    ] },
  },
  {
    id: 'treve', name: 'Trêve',
    intent: 'Une semaine sans salle à Noël, une semaine de reprise.',
    start: '2026-12-21', end: '2027-01-03',
    weeks: [
      { index: 1, start: '2026-12-21', note: 'Sans salle, dates provisoires' },
      { index: 2, start: '2026-12-28', sessionsFrom: 'b3-fondations', adjust: { loadFactor: 0.9 }, note: 'Reprise : séances Fondations à 90 %, RIR 3',
        // Décision du coach course le 14/12, après 75 kg × 12 au squat le 14/12 (hors cadre, faute de référence) :
        // 4 × 5 à 80 kg pour démarrer ; plafond et condition genou levés le 15/12 (coach) : progression normale.
        sessionAdjust: { jambes: { ...LEG_SQUAT({ sets: 4, repMin: 5, repMax: 5,
          note: '4 × 5 à 80 kg, 2 reps en réserve, descente en 3 s, parallèle. +2,5 à 5 kg quand les 4 séries passent avec 2 reps en réserve. Jamais à l\'échec.' },
          // 4e série de SDT roumain à la place du leg curl (machine en panne, choix de Benjamin le 14/12)
          { 'sdt-roumain': { ...RAMP_RULE['sdt-roumain'], sets: 4 } }),
          // Fentes et wall balls levées le 15/12, mais pas la semaine du retour du squat lourd (« ne pas tout augmenter
          // la même semaine », coach) et séance à ~75 min sinon : elles reviennent avec les séances de janvier.
          dropExercises: ['hip-thrust', 'fentes-marchees'], dropTypes: ['interval'],
          loads: { 'squat-barre': 80 } },
          // Défi développé reporté : charge pleine sur le développé, charges du bilan du 11/12 en épaules, le reste à 90 %.
          'epaule-bras': DEFI_DEVELOPPE } },
    ],
    schedule: [
      { date: '2026-12-29', sessionId: 'epaule-bras', note: 'Défi développé, reporté du 18/12', adjust: DEFI_DEVELOPPE },
      { date: '2026-12-30', sessionId: null, note: 'Hyrox, Pec / Dos décalée au 31/12' },
      { date: '2026-12-31', sessionId: 'pec-dos', note: 'Décalée du 30/12 (Hyrox la veille)' },
      { date: '2027-01-01', sessionId: null, note: 'Épaule / Bras avancée au 29/12' },
    ],
    sessions: [
      session('treve-a', 'Trêve A (sans salle)', 3, 60, [...atlasA, one('t2', 'fentes-bulgares-pdc', 60)], { home: true }),
      session('treve-b', 'Trêve B (sans salle)', 5, 60, [...atlasB, one('t2', 'squat-elastique', 60), one('t3', 'fentes-pdc', 60)], { home: true }),
    ],
  },
  {
    id: 'b4-moteur', name: 'Moteur', relative: 'moteur',
    intent: 'Les charges les plus hautes de l\'hiver, tenues dans la fatigue.',
    // Jambes de janvier décidées par le coach course le 15/12 : squat en tête, fentes, SDT + mollets,
    // puis tapis enchaîné avec des thrusters (pas de wall balls en salle). Le tapis est la seule course du lundi.
    weeks: [
      { index: 1, legs: 'normale', note: 'Jambes en maintenance : charges stables, circuit tapis + thrusters',
        // Jambes en maintenance (coach, 30/12) : gênes au genou gauche quelques heures après l'effort. Aucune hausse de charge.
        // Face pull : 17,5 kg partout, la 1re série du 29/12 était à 20 kg avec le dos qui compensait.
        sessionAdjust: { jambes: { loads: { 'squat-barre': 80, 'fentes-marchees': 20, 'sdt-roumain': 24, 'mollet-presse': 170, 'thruster-circuit': 20 } },
          'epaule-bras': { loads: { 'face-pull': 17.5, 'barre-front-ez': 20 } } } },
      { index: 2, legs: 'normale', note: 'Jambes en maintenance : squat et fentes, sans défi',
        sessionAdjust: { jambes: { dropTypes: ['circuit', 'superset'], loads: { 'squat-barre': 80, 'fentes-marchees': 20 },
          exercises: { 'squat-barre': { sets: 3, repMin: 5, repMax: 5, note: 'Maintenance : 80 kg, sans hausse' } } } } },
    ],
    overrides: {
      'squat-barre': { sets: 4, repMin: 5, repMax: 5, note: 'Avant : 5 min de tapis facile. Maintenance : 80 kg, sans hausse, jamais à l\'échec' },
      'sdt-roumain': { sets: 3, repMin: 8, repMax: 10 },
      'mollet-presse': { sets: 3, repMin: 12, repMax: 15 },
      'course-tapis': { sets: 3, repMin: 400, repMax: 400, note: '11 km/h (5\'27/km), puis les thrusters sans pause. Ta seule course du lundi' },
      'thruster-circuit': { sets: 3, repMin: 15, repMax: 15 },
      'traction-pronation': { sets: 5, repMin: 3, repMax: 5 },
      'developpe-barre': { sets: 5, repMin: 3, repMax: 5 },
      'dc-incline-halteres': { sets: 4, repMin: 6, repMax: 8 },
      'fentes-marchees': { sets: 3, repMin: 12, repMax: 12 },
      'rowing-poulie-basse': { sets: 3 },
      'farmer-carry': { sets: 3, repMin: 50, repMax: 50 },
      'suitcase-carry': { sets: 2, repMin: 40, repMax: 40 },
      'pompes': { sets: 3, repMin: 15, repMax: 15 },
      'face-pull': { repMin: 12, repMax: 15 },
      'elevation-laterale-poulie': { repMin: 12, repMax: 15 },
      'wallball-reel': { repMin: 25, repMax: 25 }, // maintenance, ni reps ni poids en plus (coach, 30/12)
    },
    sessions: [
      session('jambes', 'Jambes', 1, 90, [
        one('j1', 'squat-barre', 150),
        one('j2', 'fentes-marchees', 120),
        ss('j3', 'sdt-roumain', 'mollet-presse', 75),
        { id: 'j4', type: 'circuit', rounds: 3, restBetween: 0, rest: 120, exercises: ['course-tapis', 'thruster-circuit'] },
      ]),
      session('pec-dos', 'Pec / Dos', 3, 90, [
        anchor('pd1', 'traction-pronation'),
        anchor('pd2', 'dc-incline-halteres'),
        ss('pd3', 'rowing-poulie-basse', 'pompes'),
        one('pd4', 'traction-neutre', 60),
        one('pd5', 'suitcase-carry', 45),
      ]),
      session('epaule-bras', 'Épaule / Bras', 5, 75, [
        { ...anchor('eb1', 'developpe-barre'), rest: 180 },
        ss('eb2', 'elevation-laterale-poulie', 'face-pull'),
        ss('eb3', 'curl-incline', 'barre-front-ez'),
        ss('eb4', 'pushdown-corde', 'curl-marteau-cable', 60),
        one('eb5', 'burpees', 60),
      ]),
      maison(6),
      chrono('wallball-chrono-100', 'wallball-100'),
    ],
    schedule: [
      { week: 'last', weekday: 6, sessionId: 'wallball-chrono-100' },
    ],
    challenge: { week: 'last', tests: [
      // Défis fentes (36 kg × 3 × 12 et 100 m chrono) retirés le 30/12 : jambes en maintenance (coach).
      { id: 'b4-traction', weekday: 3, exerciseId: 'traction-pronation', kind: 'maxReps', target: { reps: 16 },
        // 16 et non 14 : 14 déjà faites au défi du 16/12. Validé par Benjamin le 16/12.
        label: 'Tractions pronation : 16 reps en une série, poids du corps' },
      { id: 'b4-developpe', weekday: 5, exerciseId: 'developpe-barre', kind: 'loadForReps', target: { load: 38, reps: 3, sets: 1 },
        // 38 et non 37,5 : ses disques font 32, 35 puis 38 kg (Benjamin, 16/12, à confirmer à la salle).
        label: 'Développé debout 38 kg × 3' },
      { id: 'b4-wallball', weekday: 6, exerciseId: 'wallball-100', kind: 'time', label: '100 wall balls 6 kg, chrono' },
    ] },
  },
  {
    id: 'b5-duo', name: 'Duo', relative: 'duo',
    intent: 'Enchaîner course et stations comme le jour J, arriver frais.',
    weeks: [
      { index: 1, legs: 'normale', sessionAdjust: { jambes: { loads: { 'squat-barre': 80, 'thruster-circuit': 20 } } } },
      { index: 2, legs: 'normale', isChallenge: true, note: 'Répétition générale lundi' },
      // Affûtage (coach, 15/12) : squat 2 × 5 vers 70 kg, rien d'autre de lourd, pas de circuit.
      { index: 3, legs: 'normale', adjust: { volume: 0.5, dropTypes: ['circuit'] }, note: 'Affûtage : volume divisé par deux',
        sessionAdjust: { jambes: { volume: 0.5, dropTypes: ['circuit'], loads: { 'squat-barre': 70 },
          exercises: { 'squat-barre': { sets: 2, repMin: 5, repMax: 5, note: 'Affûtage : environ 70 kg, facile' } } } } },
    ],
    overrides: {
      'squat-barre': { sets: 3, repMin: 5, repMax: 5, note: 'Avant : 5 min de tapis facile. Même charge qu\'au 11/01, sans hausse' },
      'course-tapis': { sets: 4, repMin: 500, repMax: 500, note: '11,3 km/h (5\'20/km), puis les stations sans pause. Ta seule course du lundi' },
      'traction-pronation': { sets: 3, repMin: 4, repMax: 6 },
      'developpe-barre': { sets: 3, repMin: 4, repMax: 6 },
      'dc-incline-halteres': { sets: 3, repMin: 6, repMax: 8 },
      'fentes-marchees': { sets: 3, repMin: 12, repMax: 12 },
      'presse': { sets: 3, repMin: 6, repMax: 8 },
      'rowing-poulie-basse': { sets: 3, repMin: 10, repMax: 10 },
      'pompes': { sets: 3, repMin: 15, repMax: 15 },
      'suitcase-carry': { sets: 2, repMin: 40, repMax: 40 },
      'face-pull': { repMin: 12, repMax: 15 },
      'elevation-laterale-poulie': { repMin: 12, repMax: 15 },
      'wallball-reel': { repMin: 25, repMax: 25 }, // maintenance, ni reps ni poids en plus (coach, 30/12)
    },
    sessions: [
      session('jambes', 'Jambes', 1, 90, [
        one('j1', 'squat-barre', 150),
        // Tapis + thrusters seulement : choix de Benjamin le 15/12 (pas la place pour marcher en salle ; le coach
        // proposait 4 stations sur place avec farmer hold et fentes arrière, gardées dans le catalogue).
        { id: 'j3', type: 'circuit', rounds: 4, restBetween: 0, rest: 120, exercises: ['course-tapis', 'thruster-circuit'] },
      ]),
      session('pec-dos', 'Pec / Dos', 3, 90, [
        anchor('pd1', 'traction-pronation'),
        anchor('pd2', 'dc-incline-halteres'),
        ss('pd3', 'rowing-poulie-basse', 'pompes'),
        one('pd4', 'suitcase-carry', 45),
        one('pd5', 'burpees', 60),
      ]),
      session('epaule-bras', 'Épaule / Bras', 5, 75, [
        anchor('eb1', 'developpe-barre'),
        ss('eb2', 'elevation-laterale-poulie', 'face-pull'),
        ss('eb3', 'curl-marteau-cable', 'pushdown-corde', 60),
      ]),
      maison(6),
      session('repetition-generale', 'Répétition générale', 1, 0, [
        one('r1', 'rg-fentes', 0), one('r2', 'rg-farmer', 0), one('r3', 'rg-thrusters', 0), one('r4', 'rg-burpees', 0),
      ], { scheduledOnly: true, note: '4 × (1 km sur tapis + 1 station), chrono total' }),
      chrono('wallball-chrono-100', 'wallball-100'),
    ],
    schedule: [
      // Le premier remplacement trouvé pour une date l'emporte : la course d'abord.
      { daysBeforeEvent: [0], sessionId: null, note: 'Hyrox duo mixte' },
      { daysBeforeEvent: [1, 2], sessionId: null, note: 'Rien les 2 jours avant la course' },
      { week: 2, weekday: 1, sessionId: 'repetition-generale', note: 'Répétition générale, remplace la séance jambes' },
      // Chrono des 100 retiré à 5 jours de la course (coach, 30/12)
      { week: 2, weekday: 6, sessionId: 'wallball-maison', note: '2 × 25 faciles, sans chrono',
        adjust: { exercises: { 'wallball-reel': { sets: 2, repMin: 25, repMax: 25, note: 'Facile, sans chrono. Cible à 3 m' } } } },
      { week: 3, weekday: 6, sessionId: null, note: 'Pas de wall balls maison' },
    ],
    challenge: { week: 2, tests: [
      { id: 'b5-repetition', weekday: 1, exerciseIds: ['rg-fentes', 'rg-farmer', 'rg-thrusters', 'rg-burpees'], kind: 'time',
        label: 'Répétition générale : 4 × (1 km + station), chrono total' },
      { id: 'b5-hyrox', race: true, kind: 'event', label: 'Hyrox duo mixte' },
    ] },
  },
  {
    id: 'apres', name: 'Après le Hyrox', relative: 'apres', sessionsFrom: 'b4-moteur',
    intent: 'Cycle terminé. Séances du bloc Moteur en attendant le prochain cycle.',
  },
];
