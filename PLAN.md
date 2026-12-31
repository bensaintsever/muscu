# Muscu — app de suivi d'entraînement (PWA)

## Objectif

Une app installable sur Pixel 8 Pro (Chrome Android) qui :
1. guide la séance en cours (quel exo, quelle série, quelle charge viser, minuteur de repos) ;
2. enregistre chaque série (charge, reps) sans friction, avec le pouce, entre deux séries ;
3. montre où j'en suis : progression par exercice, historique des séances ;
4. applique le calendrier jambes : la charge de la séance jambes ondule (lourde / moyenne / légère) jusqu'au 22/11/2026, puis reprise pilotée par les reps.

## Choix techniques

- **PWA statique**, HTML + CSS + JS en modules ES, **aucune étape de build, aucune dépendance CDN** (doit marcher hors ligne en salle).
- Données dans **IndexedDB** (local au téléphone) + `navigator.storage.persist()` + **export/import JSON** + **sauvegarde en ligne Supabase** facultative (voir la section dédiée).
- Hébergement : GitHub Pages.
- Thème sombre, gros boutons (usage à une main, mains moites), viewport 412 px de large (Pixel 8 Pro).
- Minuteur de repos : basé sur un timestamp de fin (survit à la mise en veille / changement d'onglet), vibration + bip à la fin, Wake Lock pour garder l'écran allumé pendant la séance.
- Une séance en cours est sauvegardée à chaque série validée : si l'app est tuée, on reprend où on en était.

## Arborescence et propriétaires

| Fichier | Rôle | Propriétaire |
|---|---|---|
| `PLAN.md` | ce document, contrats | orchestrateur |
| `js/program.js` | programme initial + séance de référence | orchestrateur |
| `CYCLES.md` | cycles d'entraînement validés (fait foi) | orchestrateur |
| `js/cycles-data.js` | données des cycles : blocs, séances, exercices nouveaux, remplacements, défis | orchestrateur |
| `js/cycles.js` | pur : dates des blocs (`resolveCycles`), séance du jour (`dayPlan`), défis, comptes à rebours | orchestrateur |
| `js/layers.js` | pur : programme actif d'un bloc par couches (`buildProgram`), rangement des réglages (`splitEdits`), ajustements (`applyAdjust`) | orchestrateur |
| `js/plan.js` | lien cycles ↔ base : programme du jour, séance d'un log, verdicts des défis, enregistrement des réglages | orchestrateur |
| `js/records.js` | pur : records annoncés à la validation d'une série | orchestrateur |
| `js/clock.js` | date du jour centralisée (`today()`, `todayISO()`), simulation par `?today=` | orchestrateur |
| `tests/cycles.test.mjs` | tests Node des cycles, des couches, de la migration, des records | orchestrateur |
| `js/db.js` | stockage IndexedDB | agent **Data** |
| `js/progression.js` | calendrier d'ondulation, suggestions de charge (fonctions pures) | agent **Data** |
| `tests/progression.test.mjs` | tests Node de `progression.js` | agent **Data** |
| `index.html` | coquille, nav, conteneur des vues | agent **Séance** |
| `css/app.css` | styles (tokens de couleur sur `:root`) | agent **Séance** |
| `js/app.js` | point d'entrée : démarrage, routeur par hash, `ctx`, toast, nav | agent **Séance** |
| `js/ui.js` | helpers partagés : `esc`, formats (`fmt*`), `ICONS`, modales (`openModal`, `confirmDialog`), `errorCard` | agent **Séance** |
| `js/views/home.js` | vue Accueil, démarrage d'une séance | agent **Séance** |
| `js/views/recap.js` | récap de fin de séance, verdict du défi | agent **Séance** |
| `js/views/cycle-card.js` | accueil : carte du bloc (comptes à rebours), carte des défis de la semaine | agent **Séance** |
| `js/session/view.js` | vue Séance en cours : état, validation, navigation entre séries, maintien wall ball | agent **Séance** |
| `js/session/steps.js` | logique pure de la séance : `buildSteps`, reprise, dernière série d'un exo, groupe affiché au repos | agent **Séance** |
| `js/session/prefill.js` | logique pure du pré-remplissage (séance précédente série par série, ondulation, charge modifiée) | agent **Séance** |
| `js/session/cards.js` | HTML de l'écran de séance (carte d'exo, steppers, cible, offre « + 1 série ») | agent **Séance** |
| `js/session/dialogs.js` | steppers, modales de correction d'une série et de vue d'ensemble | agent **Séance** |
| `js/session/rest.js` | écran de repos, ±15 s, bip programmé, offre de garder le repos ajusté | agent **Séance** |
| `tests/session.test.mjs` | tests Node de `steps.js`, `prefill.js` et des migrations | agent **Séance** |
| `js/timer.js` | minuteur de repos, wake lock, vibration, son | agent **Séance** |
| `js/media.js` | illustrations des exercices | agent **Séance** |
| `js/fiches-data.js` | fiches d'aide : contenu générique et schémas, par id d'exercice (dépôt public : rien de personnel ici) | agent **Séance** |
| `js/fiches.js` | panneau de la fiche (séance, repos, page de l'exercice), fusion avec le contenu personnel, import | agent **Séance** |
| `js/settings-fiches.js` | Réglages : import des rappels et photos personnels | agent **Suivi** |
| `js/history.js` | vues Historique (liste des séances, détail) et Progression (graphe par exo) | agent **Suivi** |
| `js/settings.js` | vue Réglages : édition du programme du bloc en cours, type de semaine forcé, export/import | agent **Suivi** |
| `js/settings-cycles.js` | Réglages : date du Hyrox (provisoire par défaut) | agent **Suivi** |
| `manifest.webmanifest`, `sw.js`, `icons/` | installabilité, hors ligne | agent **Suivi** |
| `js/backup.js` | export / import JSON (réexportés par `db.js`) | agent **Data** |
| `js/cloud-config.js` | URL du projet Supabase et clé publishable | orchestrateur |
| `js/cloud.js` | client Supabase maison (fetch) : auth e-mail + mot de passe, session, upsert et lecture PostgREST | orchestrateur |
| `js/sync.js` | pur : fusion, lignes, file d'attente, textes d'état, moteur de synchro (stockage et cloud injectés) | orchestrateur |
| `js/sync-store.js` | IndexedDB de la synchro : session, file, instantané local, application des données du cloud | orchestrateur |
| `js/sync-run.js` | branchement : quand pousser, quand récupérer, état pour Réglages | orchestrateur |
| `js/settings-cloud.js` | Réglages : section « Sauvegarde en ligne » | agent **Suivi** |
| `tests/sync.test.mjs` | tests Node de la fusion, de la file, du moteur et du client (fetch simulé) | orchestrateur |

Chaque agent n'écrit **que** ses fichiers. Les interfaces ci-dessous sont le contrat.

## Modèle de données

### Programme (`js/program.js`, copié en base au premier lancement, éditable ensuite)

```js
{
  version: 1,
  exercises: {
    [id]: {
      id, name,
      sets,               // nombre de séries prévues
      repMin, repMax,     // fourchette de double progression
      increment,          // pas de charge en kg
      loadType,           // 'dumbbell' | 'barbell' | 'cable' | 'machine' | 'bodyweight'
      undulates,          // true = suit l'ondulation lourde/moyenne/légère
      unit: 'kg' | 'reps' // 'reps' pour les exos sans charge suivie (crunch)
      note?               // consigne courte affichée pendant la séance
    }
  },
  sessions: [
    {
      id: 'pec-dos' | 'epaule-bras' | 'jambes',
      name, weekday,      // 1 = lundi … 7 = dimanche (jour par défaut)
      rest,               // repos par défaut en secondes
      blocks: [
        { id, type: 'single',   exercises: [exId] },
        { id, type: 'superset', exercises: [exA, exB] },  // A puis B sans repos, puis repos
        { id, type: 'interval', exercises: [exId], holdSec, rest } // wall ball : maintien puis thrusters puis repos
      ]
    }
  ]
}
```

### Séance enregistrée (store `logs`)

```js
{
  id,                 // string unique
  sessionId,          // 'pec-dos' | ...
  date,               // 'YYYY-MM-DD'
  startedAt, endedAt, // ms epoch (endedAt null tant qu'en cours)
  status,             // 'in-progress' | 'done'
  weekType,           // 'lourde' | 'moyenne' | 'legere' | 'aucune' | 'normale'
  isReference?,       // true pour la séance saisie à la main au départ
  sets: [ { exerciseId, setIndex, load, reps, ts } ], // load en kg (0 si poids du corps)
  note?
}
```

## Contrat `js/db.js` (toutes les fonctions sont async, export nommé)

- `init()` : ouvre la base `muscu` (version 2 : stores `logs`, `kv`, `sync`), seed le programme et les séances de référence au premier lancement, demande `navigator.storage.persist()`.
- `getProgram()` / `saveProgram(program)`
- `resetProgram()` : remet le programme de `program.js`.
- `startLog(sessionId, weekType)` → log neuf `in-progress` (enregistré).
- `saveLog(log)` : put complet.
- `getActiveLog()` → log `in-progress` le plus récent ou `null`.
- `finishLog(id)` → passe en `done`, pose `endedAt`.
- `listLogs({ sessionId, limit } = {})` → logs `done`, plus récents d'abord.
- `getLog(id)`, `deleteLog(id)`
- `getExerciseHistory(exerciseId)` → `[{ logId, date, weekType, isReference, sets: [{ load, reps }] }]`, **plus anciens d'abord**, logs `done` seulement.
- `getSetting(key, fallback)` / `setSetting(key, value)` (store `kv`)
- `exportAll()` → `{ app: 'muscu', schema: 1, exportedAt, program, logs, settings }` (dans `backup.js`, réexporté)
- `importAll(data)` : remplace tout après validation minimale ; lève une erreur lisible sinon.

Réglages connus : `weekTypeOverride` (null ou un type), `soundOn` (bool, défaut true), `hyroxDate` (null = date provisoire), `cycleEdits` (retouches faites pendant un bloc, voir Cycles).

`startLog(sessionId, weekType, extra)` : `extra` fige dans le log le contexte du cycle (`cycleId` = bloc dont vient la définition de la séance, `blockId`, `legFactor` pour la rampe, `adjust` pour les ajustements du jour). `getExerciseHistory` remonte `legFactor` et `loadFactor` (= `adjust.loadFactor`) quand ils sont < 1.

## Contrat `js/progression.js` (pur, sans DOM ni IndexedDB, export nommé)

- `WEEK_TYPES` : `{ lourde: {label:'Lourde', factor:1}, moyenne: {label:'Moyenne', factor:0.85}, legere: {label:'Légère', factor:0.6}, aucune: {label:'Pas de jambes', factor:0}, normale: {label:'Normale', factor:1} }`
- `weekInfo(date)` → `{ week: 'S12' | null, type, label, note }` d'après le calendrier jambes (S1 = lundi 20/07/2026, S6 = 24/08) :
  - lourde : S5, S6, S9, S12, S15 ; moyenne : S7, S10, S13 ; légère : S8, S11, S14 ;
  - aucune : S16, S17 (Maroc), S18 (reprise du genou) ;
  - à partir du lundi 23/11/2026 et avant S5 : `normale`.
  - `note` : une phrase courte (ex. « Reprise du genou, pas de jambes avant le 30/11 »).
- `sessionForDate(date, program)` → id de séance dont `weekday` correspond, sinon `null`.
- `roundLoad(load, increment)` → arrondi au pas inférieur le plus proche (jamais au-dessus).
- `e1rm(load, reps)` → Epley `load * (1 + reps / 30)`, 0 si load = 0.
- `suggest(exercise, history, weekType)` → `{ load, reps: number[], action, reason }`
  - `action` ∈ `'first' | 'increase' | 'hold' | 'undulate'`, `reason` = phrase française courte.
  - **Base** = dernière entrée d'historique faite à pleine charge (`weekType` ∈ lourde/normale, ou `isReference`). Les semaines moyennes/légères ne font pas progresser.
  - Pas d'historique → `first`, load null, reps = `repMin` par série.
  - **Double progression** : si toutes les séries de la base ≥ `repMax` → `increase` : load + increment, reps = `repMin` partout. Sinon `hold` : même charge, objectif = reps de la base + 1 sur chaque série sous `repMax` (plafonné à `repMax`), séries manquantes complétées à `repMin`.
  - Si `exercise.undulates` et `weekType` ∈ moyenne/légère → `undulate` : load = `roundLoad(baseLoad * factor, increment)`, reps = reps de la base (pas d'objectif de reps en plus).
  - `bodyweight` : load reste celui de la base (lest éventuel), seule la progression de reps s'applique ; si toutes ≥ repMax, `increase` propose + increment de lest.
- `sessionVolume(log)` → somme load × reps.

## Écrans

1. **Accueil** : type de semaine (badge + note), séance suggérée du jour en gros, les deux autres en dessous, bouton « Reprendre » si une séance est en cours, dernière séance de chaque type (date + volume).
2. **Séance** : en-tête (nom, chrono total, progression « bloc 2/4 »). Carte de l'exercice courant : nom, série « 2/3 », **cible** (charge × reps) avec la raison de la suggestion, **dernière fois** (charges/reps de la séance précédente). Steppers charge (± increment) et reps (± 1) préremplis avec la cible, très gros. Bouton « Valider la série ». Superset : alterne A1 → B1 → repos → A2 → B2 … Intervalle wall ball : compte à rebours du maintien, puis saisie des reps de thrusters, puis repos. Après validation, le **minuteur de repos** prend tout l'écran (temps restant énorme, +15 s / −15 s, Passer), vibre à la fin. Possibilité de revenir sur une série saisie et de la corriger, de sauter un exercice, d'ajouter une série.
3. **Récap de fin** : durée, volume, comparaison à la séance précédente du même type, records (meilleur e1RM par exo), note libre.
4. **Historique** : liste des séances (date, type, durée, volume), détail d'une séance, suppression.
5. **Progression** : choix d'un exercice, graphe SVG (meilleur e1RM par séance, et charge max), tableau des dernières séances ; les semaines moyennes/légères marquées différemment.
6. **Réglages** : édition du programme (séries, fourchette, pas, repos, ondulation), forcer le type de semaine, son on/off, export JSON (téléchargement), import JSON, réinitialisation.

Navigation basse : Accueil · Historique · Progression · Réglages (masquée pendant la séance).

## Cycles d'entraînement (depuis le 06/10/2026)

Contenu : `CYCLES.md` (fait foi). Code : `js/cycles-data.js` + `js/cycles.js` + `js/layers.js` + `js/plan.js`.

- **Le programme actif dépend de la date.** `resolveCycles(CYCLES, { hyroxDate })` calcule les dates de tous les blocs ; Moteur et Duo sont calés à rebours sur la date du Hyrox (réglage `hyroxDate`, provisoire 13/02/2027). `dayPlan(resolved, date)` donne le bloc, la semaine, la séance prévue (remplacement ponctuel `schedule` d'abord, sinon jour par défaut des séances du bloc), le type de semaine jambes et les ajustements du jour.
- **Avant le 12/10**, le bloc actif est « Programme actuel » (`base: true`) : le programme enregistré, tel quel. Jusqu'au 22/11, la séance jambes est celle du programme enregistré (`fromBase`) et le type de semaine vient de `weekInfo()` (ondulation inchangée). Ensuite : `weeks[].legs` et `weeks[].factor`. Reprise des jambes des 30/11 et 07/12 : `adjust.loads` (charges de départ) et `adjust.exercises` (fourchette, pas, `raiseOnLast` : un cran de plus si la dernière série dépasse le haut de la fourchette).
- **Ids stables.** Les séances équivalentes gardent `pec-dos`, `epaule-bras`, `jambes` ; les ancres gardent leur id d'exercice (historique, graphes, pré-remplissage continus). Les nouveaux exercices ont un id fixe dans `EXERCISES`.
- **Réglages par couches** (`layers.js`), du plus faible au plus fort : catalogue (`program.js` + `EXERCISES`) → programme enregistré (`kv 'program'`, réglages globaux : nom, pas, note, séries… d'un exercice, valables dans tous les blocs) → format du bloc (`overrides`, ex. traction 4 × 6-8 au bloc 1) → retouches faites pendant ce bloc (`kv 'cycleEdits'[blocId]`). Repos d'un bloc de séance : retouche du bloc > repos prescrit par le cycle > repos réglé à la main sur le même groupe d'exercices dans le programme enregistré > repos de la séance. À l'enregistrement, `splitEdits` range chaque champ modifié : champ fixé par le format du bloc ou repos → retouches du bloc ; sinon → programme enregistré. Avant le 12/10 et pour la séance jambes reprise, tout va dans le programme enregistré, comme avant.
- **Pas de migration de données** : le programme enregistré et les logs existants sont lus tels quels (aucun champ ne change de sens). Un log sans `cycleId` (fait avant la mise à jour) est rattaché au bloc de sa date, donc au « Programme actuel ». Les tests de `tests/cycles.test.mjs` vérifient qu'un programme modifié à la main reste appliqué et n'est jamais réécrit par la lecture.
- **Types de bloc de séance** en plus de single / superset / interval : `circuit` (exos enchaînés, `restBetween` entre deux exos, `rest` en fin de tour) et `emom` (une étape par minute ; le repos court jusqu'à la minute suivante, l'EMOM démarre par un bouton).
- **Motivation** : carte du bloc sur l'accueil (nom, intention, semaine n/N, défi et course à venir), carte défi pendant la semaine défi (cible sur l'exercice, verdict dans le récap et sur l'accueil), records annoncés à la validation (`records.js`, hors semaines allégées des exos qui ondulent, hors rampe et reprise).

### Simuler une date (tests au navigateur)

Ajouter `?today=AAAA-MM-JJ` avant le `#` : `http://localhost:8771/?today=2026-10-12#/`. Seule `today()` de `js/clock.js` le lit : accueil, Réglages, Historique et date des séances démarrées suivent la date simulée ; l'heure reste réelle. Sans paramètre, rien ne change. Les séances créées en simulation sont de vraies données : utiliser une base de test et la supprimer ensuite.

## Sauvegarde en ligne (depuis le 06/10/2026)

Supabase, projet dédié. Table `public.muscu_items(user_id, kind 'log'|'kv', key, data jsonb, deleted, updated_at)`, clé primaire `(user_id, kind, key)`, RLS : chacun ne voit que ses lignes. Pas de supabase-js : `js/cloud.js` parle à GoTrue et PostgREST avec `fetch`.

- **Compte** : e-mail + mot de passe, confirmation d'adresse obligatoire (lien envoyé par Supabase, qui ramène sur l'app ; les jetons du lien sont lus au démarrage et connectent directement ce navigateur). Le mot de passe n'est jamais stocké ; la session (jetons, expiration, id, e-mail) est dans le store IndexedDB `sync`, hors export JSON, rafraîchie quand il reste moins d'une minute ou après un 401.
- **Ce qui est synchronisé** : chaque log (`kind 'log'`, `key` = id, `data` = log) et les réglages `SYNCED_KV` de `sync.js` : `program`, `cycleEdits`, `weekTypeOverride`, `soundOn`, `hyroxDate`, `fichesPerso` (`data` = `{ value, updatedAt }`). Restent locaux : `seeded`, `migrations`, `lastExportAt`, `fichesPhotos` (photos personnelles, présentes aussi dans l'export JSON), et tout le store `sync`.
- **Horodatage** : `saveLog` pose `log.updatedAt` (ms) ; `setSetting`/`saveProgram` d'une clé synchronisée posent `sync['stamp:<clé>']` (les valeurs kv sont parfois des booléens, d'où un horodatage à côté). Seed et migrations ne sont pas horodatés (0) : sur un téléphone neuf, tout ce qui vient du cloud gagne. Un log d'avant la synchro vaut `endedAt` ou `startedAt`. L'horodatage voyage dans `data.updatedAt` et dans `updated_at`, envoyé explicitement.
- **Fusion** (`decide`, `planSync`) : la version la plus récente gagne ; contenu identique, rien ; même horodatage et contenus différents, le cloud tranche (tous les appareils convergent). Suppression = pierre tombale (`sync['tomb:<id>']` en local, ligne `deleted = true` au cloud), propagée, et battue seulement par une modification plus récente. **La séance en cours de ce téléphone n'est jamais modifiée ni supprimée par le cloud** (elle est repoussée telle quelle) ; une séance en cours venue d'ailleurs n'est pas importée tant qu'une séance est active ici. Tout est revérifié dans la transaction d'écriture (une écriture locale faite entre-temps gagne). Un programme reçu repasse par les migrations (idempotentes).
- **File d'attente** : chaque écriture synchronisée pose `sync['out:<kind>:<clé>']` = jeton neuf, dans la même transaction (une entrée par élément). L'envoi relit la version courante de chaque élément, fait un upsert `POST /rest/v1/muscu_items?on_conflict=user_id,kind,key` avec `Prefer: resolution=merge-duplicates`, puis ne retire que les entrées dont le jeton n'a pas changé pendant l'envoi. `user_id` est envoyé (id de session) : toutes les colonnes de la clé de conflit sont dans la charge, et RLS refuse toute ligne qui ne serait pas à l'utilisateur.
- **Quand** : envoi groupé 2,5 s après chaque écriture (série validée, fin de séance, réglage), immédiat à l'ouverture des Réglages, au retour du réseau (`online`) et quand l'app passe en arrière-plan ; réessai à attente croissante (30 s → 10 min) après une erreur. Synchro complète (lecture de tout, fusion, envoi des différences et de la file) au démarrage si connecté, à la connexion et sur « Sauvegarder maintenant ». Rien n'est attendu par l'écran de séance ; les erreurs sont silencieuses et visibles dans Réglages.
- **Premier branchement** : cloud vide → tout le local part ; les deux remplis → fusion ; téléphone neuf (seed seul) → tout revient. Après une récupération, l'écran courant est redessiné, sauf en séance ou pendant une saisie.
- **Import JSON** : écriture comme une autre, tout ce qu'il pose est horodaté maintenant et part au cloud ; les séances qu'il fait disparaître reçoivent une pierre tombale.
- **Déconnexion** : oublie la session, ne touche à aucune donnée locale.
- `sw.js` n'intercepte ni les requêtes hors GET ni les autres origines (`*.supabase.co`) : jamais mises en cache.

## Étapes

1. Orchestrateur : `PLAN.md`, `js/program.js`. ✅
2. En parallèle : agent Data, agent Séance, agent Suivi.
3. Orchestrateur : intégration, tests au navigateur en taille Pixel 8 Pro (412 × 915), correction des écarts.
4. Décision d'hébergement (GitHub Pages) avec Benjamin.
