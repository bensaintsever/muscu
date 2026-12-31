// Fiches d'aide : panneau ouvert depuis la séance, le repos ou la page de l'exercice.
// Générique : fiches-data.js. Personnel : kv 'fichesPerso' (textes, synchronisés avec le compte)
// et kv 'fichesPhotos' (photos, sur ce téléphone et dans l'export JSON seulement).
import * as db from './db.js';
import { FICHES } from './fiches-data.js';
import { esc, openModal } from './ui.js';

export const hasFiche = (exId) => Object.hasOwn(FICHES, exId);

const ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.5v.01"/></svg>';

// short : nom court de l'exercice sur le bouton, quand deux fiches se côtoient (superset)
export function ficheButtonHTML(exId, { short = false } = {}) {
  if (!hasFiche(exId)) return '';
  return `<button type="button" class="btn btn-sm btn-ghost fiche-btn" data-a="fiche" data-ex="${esc(exId)}">${ICON}${short ? esc(FICHES[exId].onglet) : 'Fiche'}</button>`;
}

const list = (items, tag = 'ul') => (items?.length ? `<${tag}>${items.map((x) => `<li>${esc(x)}</li>`).join('')}</${tag}>` : '');
const part = (title, body, cls = '') => (body ? `<section class="fiche-part ${cls}"><h3>${title}</h3>${body}</section>` : '');

function frDate(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
  return m ? `${m[3]}/${m[2]}/${m[1]}` : '';
}

export function ficheHTML(exId, name, perso, photo) {
  const f = FICHES[exId];
  const filmed = [frDate(perso?.date) && `Vidéo du ${frDate(perso.date)}`, perso?.charge].filter(Boolean).join(' · ');
  const mine = perso ? `${list(perso.rappels)}
    ${photo ? `<img class="fiche-photo" src="${esc(photo)}" alt="Ma photo annotée">` : ''}
    ${list(perso.legende, 'ol')}
    ${filmed ? `<p class="muted small">${esc(filmed)}</p>` : ''}` : '';
  return `<div class="fiche">
    <div class="h2">${esc(name)}</div>
    <div class="muted small">${esc(f.muscles)}</div>
    <div class="fiche-visuel">${f.visuel}</div>
    ${part('Mes rappels', mine, 'mine')}
    ${part('Tempo', `<p>${esc(f.tempo)}</p>`)}
    ${part('Réglage', `<p>${esc(f.reglage)}</p>`)}
    ${part('Exécution', list(f.execution, 'ol'))}
    ${part('Erreurs à éviter', list(f.erreurs), 'bad')}
  </div>
  <div class="fiche-close"><button class="btn btn-primary btn-lg btn-block" data-a="close">Fermer</button></div>`;
}

// Le retour d'Android ferme la fiche au lieu de quitter l'écran : une entrée d'historique est posée
// à l'ouverture (même adresse, donc sans changement de vue) et retirée à la fermeture.
let opening = false;
export async function openFiche(exId, name) {
  if (opening || !hasFiche(exId)) return;
  opening = true;
  const hash = location.hash;
  try {
    const [perso, photos] = await Promise.all([db.getSetting('fichesPerso', null), db.getSetting('fichesPhotos', null)])
      .catch((e) => { console.error(e); return []; });
    if (location.hash !== hash) return;
    const m = openModal(ficheHTML(exId, name, perso?.[exId], photos?.[exId]), (a, _b, close) => {
      if (a !== 'close' && a !== 'dismiss') return;
      close();
      window.removeEventListener('popstate', onBack);
      if (history.state?.fiche) history.back();
    });
    function onBack() {
      window.removeEventListener('popstate', onBack);
      m.close();
    }
    if (!history.state?.fiche) history.pushState({ fiche: true }, '');
    window.addEventListener('popstate', onBack);
  } finally {
    opening = false;
  }
}

// ---------- Import du fichier personnel ----------

const PHOTO = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+=*$/;
const texts = (v) => (Array.isArray(v) ? v.filter((x) => typeof x === 'string' && x.trim()) : []);
const text = (v) => (typeof v === 'string' ? v : '');

// Fichier { app: 'muscu-fiches', fiches: { <id exercice>: { date, charge, rappels, legende, photo } } } → { perso, photos }
export function parseFiches(data) {
  if (data?.app !== 'muscu-fiches' || !data.fiches || typeof data.fiches !== 'object') {
    throw new Error('ce n\'est pas un fichier de fiches');
  }
  const perso = {};
  const photos = {};
  for (const [id, f] of Object.entries(data.fiches)) {
    if (!hasFiche(id) || !f || typeof f !== 'object') continue;
    perso[id] = { date: text(f.date), charge: text(f.charge), rappels: texts(f.rappels), legende: texts(f.legende) };
    if (typeof f.photo === 'string' && PHOTO.test(f.photo)) photos[id] = f.photo;
  }
  if (!Object.keys(perso).length) throw new Error('aucune fiche connue dans ce fichier');
  return { perso, photos };
}

// Ajoute ou remplace les fiches du fichier ; celles qui n'y sont pas restent, ainsi que toutes les séances.
export async function importFiches(data) {
  const { perso, photos } = parseFiches(data);
  await db.setSetting('fichesPhotos', { ...(await db.getSetting('fichesPhotos', {})), ...photos });
  await db.setSetting('fichesPerso', { ...(await db.getSetting('fichesPerso', {})), ...perso });
  return { fiches: Object.keys(perso).length, photos: Object.keys(photos).length };
}
