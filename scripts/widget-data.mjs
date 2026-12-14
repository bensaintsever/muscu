// Génère widget-data.json : les défis à venir, lus par le widget iPhone (page publique, pas de donnée personnelle).
// Lancer après chaque changement de défi : node scripts/widget-data.mjs
import { writeFileSync } from 'node:fs';
import { resolveCycles, allTests } from '../js/cycles.js';
import { CYCLES_DEFAULTS } from '../js/cycles-data.js';

export function widgetData() {
  const challenges = allTests(resolveCycles())
    .filter((t) => t.kind !== 'event' && t.label && t.date)
    .sort((a, b) => (a.date < b.date ? -1 : 1))
    // Libellés raccourcis pour la place d'un widget (le détail reste dans l'app)
    .map((t) => ({ date: t.date, label: t.label.replace(' en une série', " d'affilée").replace(', poids du corps', '').replace(', en pleine sèche', '') }));
  return { app: 'https://bensaintsever.github.io/muscu/', race: { name: 'Hyrox', date: CYCLES_DEFAULTS.hyroxDate }, challenges };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  writeFileSync(new URL('../widget-data.json', import.meta.url), `${JSON.stringify(widgetData(), null, 1)}\n`);
  console.log('widget-data.json écrit');
}
