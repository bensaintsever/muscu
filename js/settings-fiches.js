// Réglages : import des rappels et photos personnels des fiches d'aide (fichier privé, hors dépôt).
import { importFiches } from './fiches.js';

export async function fichesSection(ctx) {
  const count = Object.keys(await ctx.db.getSetting('fichesPerso', null) || {}).length;
  const s = document.createElement('section');
  s.className = 'card s-section';
  s.innerHTML = `<h2 class="h2">Mes fiches d'aide</h2>
    <p class="muted s-small">Mes rappels et mes photos, ajoutés aux fiches des exercices. Les séances ne sont pas touchées. Les photos restent sur ce téléphone et dans l'export JSON.</p>
    <p class="muted s-small">${count ? `${count} fiche${count > 1 ? 's' : ''} personnalisée${count > 1 ? 's' : ''}.` : 'Aucun rappel importé pour l\'instant.'}</p>
    <div class="s-actions"><button type="button" class="btn btn-ghost">Importer mes fiches</button></div>
    <input type="file" accept="application/json,.json" class="s-hidden" aria-hidden="true" tabindex="-1">`;
  const input = s.querySelector('input');
  s.querySelector('button').addEventListener('click', () => input.click());
  input.addEventListener('change', async () => {
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    try {
      const r = await importFiches(JSON.parse(await file.text()));
      ctx.toast(`${r.fiches} fiche${r.fiches > 1 ? 's' : ''} importée${r.fiches > 1 ? 's' : ''}, ${r.photos} photo${r.photos > 1 ? 's' : ''}`);
      ctx.refresh();
    } catch (e) {
      ctx.toast(`Import refusé : ${e instanceof SyntaxError ? 'fichier illisible' : e.message}`);
    }
  });
  return s;
}
