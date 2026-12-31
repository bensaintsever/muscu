// Fiches d'aide par exercice (clé = id de l'exercice) : contenu générique, sans rien de personnel.
// Le dépôt est public : rappels, charges et photos de Benjamin n'y entrent jamais, ils s'importent depuis Réglages (fiches.js).
// Ajouter une fiche = ajouter une entrée ici. visuel : schéma départ / arrivée aux couleurs du thème (var(--dim), var(--acc)).

export const FICHES = {
  'dc-incline-halteres': {
    onglet: 'Développé',
    muscles: 'Haut des pectoraux, avant d\'épaule, triceps',
    reglage: 'Banc à 15°. Pieds à plat, fesses et haut du dos collés, omoplates serrées.',
    tempo: 'Descente 2 à 3 s · pause 1 s · montée 1 à 2 s',
    execution: [
      'Haltères au-dessus des épaules, poignets alignés sur les avant-bras',
      'Descendre jusqu\'au niveau de la poitrine, avant-bras verticaux',
      'Coudes à environ 45 à 60° du buste',
      'Pousser en arc vers l\'intérieur, sans cogner les haltères',
    ],
    erreurs: [
      'Cambrer pour soulever la poitrine',
      'Coudes ouverts à 90°',
      'Rebondir en bas',
    ],
    visuel: '<svg viewBox="0 0 360 200" width="100%" role="img" aria-label="Développé incliné vu de face, départ bras tendus, arrivée coudes sous les mains" xmlns="http://www.w3.org/2000/svg"><g transform="translate(0,0)"><rect x="66" y="80" width="48" height="84" rx="10" fill="var(--dim)" opacity=".25"/><circle cx="90" cy="86" r="14" fill="var(--dim)"/><path d="M62 112 Q90 100 118 112 L108 160 L72 160 Z" fill="var(--dim)"/><polyline points="64,115 65,76 67,38" fill="none" stroke="var(--acc)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><g fill="var(--acc)"><rect x="50" y="28" width="7" height="20" rx="3"/><rect x="77" y="28" width="7" height="20" rx="3"/><rect x="55" y="35.5" width="24" height="5"/></g><polyline points="116,115 115,76 113,38" fill="none" stroke="var(--acc)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><g fill="var(--acc)"><rect x="96" y="28" width="7" height="20" rx="3"/><rect x="123" y="28" width="7" height="20" rx="3"/><rect x="101" y="35.5" width="24" height="5"/></g></g><g transform="translate(180,0)"><rect x="66" y="80" width="48" height="84" rx="10" fill="var(--dim)" opacity=".25"/><circle cx="90" cy="86" r="14" fill="var(--dim)"/><path d="M62 112 Q90 100 118 112 L108 160 L72 160 Z" fill="var(--dim)"/><polyline points="64,115 34,132 34,94" fill="none" stroke="var(--acc)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><g fill="var(--acc)"><rect x="17" y="84" width="7" height="20" rx="3"/><rect x="44" y="84" width="7" height="20" rx="3"/><rect x="22" y="91.5" width="24" height="5"/></g><polyline points="116,115 146,132 146,94" fill="none" stroke="var(--acc)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><g fill="var(--acc)"><rect x="129" y="84" width="7" height="20" rx="3"/><rect x="156" y="84" width="7" height="20" rx="3"/><rect x="134" y="91.5" width="24" height="5"/></g></g><text x="90" y="192" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13" font-weight="600" fill="var(--dim)">Haut : bras tendus</text><text x="270" y="192" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13" font-weight="600" fill="var(--dim)">Bas : avant-bras verticaux</text></svg>',
  },
  'chest-row-incline': {
    onglet: 'Row 45°',
    muscles: 'Haut du dos, dorsaux, arrière d\'épaule, biceps',
    reglage: 'Banc 45°. Poitrine collée au dossier, pieds stables, nuque dans l\'axe.',
    tempo: 'Tirage 1 s · pause 1 s · descente 2 à 3 s',
    execution: [
      'Partir bras tendus, omoplates écartées',
      'Tirer avec les coudes, puis serrer les omoplates',
      'Dorsaux : coudes à 30 à 45° du buste, vers les hanches',
      'Haut du dos : coudes plus ouverts, vers la ligne de la poitrine basse',
    ],
    erreurs: [
      'Décoller la poitrine',
      'Hausser les épaules vers les oreilles',
      'Raccourcir les dernières reps',
    ],
    visuel: '<svg viewBox="0 0 360 200" width="100%" role="img" aria-label="Chest row vu de profil, départ bras tendus, arrivée coudes tirés vers les hanches" xmlns="http://www.w3.org/2000/svg"><g transform="translate(0,0)"><polyline points="34,148 118,78" fill="none" stroke="var(--dim)" stroke-width="9" opacity=".35" stroke-linecap="round" stroke-linejoin="round"/><polyline points="78,112 78,170 48,170 110,170" fill="none" stroke="var(--dim)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><polyline points="22,170 30,134 58,112" fill="none" stroke="var(--dim)" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/><polyline points="58,112 116,64" fill="none" stroke="var(--dim)" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/><circle cx="134" cy="52" r="13" fill="var(--dim)"/><polyline points="116,66 118,100 120,134" fill="none" stroke="var(--acc)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><g fill="var(--acc)"><rect x="103" y="124" width="7" height="20" rx="3"/><rect x="130" y="124" width="7" height="20" rx="3"/><rect x="108" y="131.5" width="24" height="5"/></g></g><g transform="translate(180,0)"><polyline points="34,148 118,78" fill="none" stroke="var(--dim)" stroke-width="9" opacity=".35" stroke-linecap="round" stroke-linejoin="round"/><polyline points="78,112 78,170 48,170 110,170" fill="none" stroke="var(--dim)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><polyline points="22,170 30,134 58,112" fill="none" stroke="var(--dim)" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/><polyline points="58,112 116,64" fill="none" stroke="var(--dim)" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/><circle cx="134" cy="52" r="13" fill="var(--dim)"/><polyline points="116,66 92,48 110,86" fill="none" stroke="var(--acc)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><g fill="var(--acc)"><rect x="93" y="76" width="7" height="20" rx="3"/><rect x="120" y="76" width="7" height="20" rx="3"/><rect x="98" y="83.5" width="24" height="5"/></g></g><text x="90" y="192" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13" font-weight="600" fill="var(--dim)">Bas : bras tendus</text><text x="270" y="192" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13" font-weight="600" fill="var(--dim)">Haut : coudes au buste</text></svg>',
  },
  'ecarte-incline': {
    onglet: 'Écarté incl.',
    muscles: 'Pectoraux (surtout le haut)',
    reglage: 'Banc 30 à 45°. Omoplates serrées, paumes face à face.',
    tempo: 'Descente 2 à 3 s · pause 1 s · montée 2 s',
    execution: [
      'Coudes légèrement fléchis, angle fixe',
      'Ouvrir en arc jusqu\'aux coudes au niveau du buste',
      'Refermer comme pour enlacer un gros tronc',
      'Stopper avec 20 à 30 cm entre les mains',
    ],
    erreurs: [
      'Plier les coudes à la montée (devient un développé)',
      'Descendre trop bas, épaules en tension',
      'Se reposer en haut, haltères en contact',
    ],
    visuel: '<svg viewBox="0 0 372 200" width="100%" role="img" aria-label="Écarté incliné vu de face, départ mains au-dessus, arrivée bras ouverts coudes à peine fléchis" xmlns="http://www.w3.org/2000/svg"><g transform="translate(0,0)"><rect x="66" y="80" width="48" height="84" rx="10" fill="var(--dim)" opacity=".25"/><circle cx="90" cy="86" r="14" fill="var(--dim)"/><path d="M62 112 Q90 100 118 112 L108 160 L72 160 Z" fill="var(--dim)"/><polyline points="64,115 59,76 69,40" fill="none" stroke="var(--acc)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><g fill="var(--acc)"><rect x="52" y="30" width="7" height="20" rx="3"/><rect x="79" y="30" width="7" height="20" rx="3"/><rect x="57" y="37.5" width="24" height="5"/></g><polyline points="116,115 121,76 111,40" fill="none" stroke="var(--acc)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><g fill="var(--acc)"><rect x="94" y="30" width="7" height="20" rx="3"/><rect x="121" y="30" width="7" height="20" rx="3"/><rect x="99" y="37.5" width="24" height="5"/></g></g><g transform="translate(180,0)"><rect x="66" y="80" width="48" height="84" rx="10" fill="var(--dim)" opacity=".25"/><circle cx="90" cy="86" r="14" fill="var(--dim)"/><path d="M62 112 Q90 100 118 112 L108 160 L72 160 Z" fill="var(--dim)"/><polyline points="64,115 32,124 8,104" fill="none" stroke="var(--acc)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><g fill="var(--acc)"><rect x="-9" y="94" width="7" height="20" rx="3"/><rect x="18" y="94" width="7" height="20" rx="3"/><rect x="-4" y="101.5" width="24" height="5"/></g><polyline points="116,115 148,124 172,104" fill="none" stroke="var(--acc)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><g fill="var(--acc)"><rect x="155" y="94" width="7" height="20" rx="3"/><rect x="182" y="94" width="7" height="20" rx="3"/><rect x="160" y="101.5" width="24" height="5"/></g></g><text x="90" y="192" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13" font-weight="600" fill="var(--dim)">Haut : mains écartées</text><text x="270" y="192" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13" font-weight="600" fill="var(--dim)">Bas : même angle de coude</text></svg>',
  },
  'ecarte-banc': {
    onglet: 'Écarté plat',
    muscles: 'Pectoraux',
    reglage: 'Banc à plat. Pieds au sol, fesses et haut du dos posés, omoplates serrées.',
    tempo: 'Descente 2 à 3 s · pause 1 s · montée 2 s',
    execution: [
      'Coudes légèrement fléchis, angle fixe',
      'Ouvrir en arc sur les côtés',
      'Arrêter quand les coudes arrivent au niveau du buste',
      'Refermer en gardant 20 à 30 cm entre les mains',
    ],
    erreurs: [
      'Descendre les coudes loin sous le banc',
      'Cambrer en bas',
      'Plier les coudes pour transformer en développé',
    ],
    visuel: '<svg viewBox="0 0 372 200" width="100%" role="img" aria-label="Écarté à plat vu de face, départ mains au-dessus, arrivée bras ouverts coudes à peine fléchis" xmlns="http://www.w3.org/2000/svg"><g transform="translate(0,0)"><rect x="66" y="80" width="48" height="84" rx="10" fill="var(--dim)" opacity=".25"/><circle cx="90" cy="86" r="14" fill="var(--dim)"/><path d="M62 112 Q90 100 118 112 L108 160 L72 160 Z" fill="var(--dim)"/><polyline points="64,115 59,76 69,40" fill="none" stroke="var(--acc)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><g fill="var(--acc)"><rect x="52" y="30" width="7" height="20" rx="3"/><rect x="79" y="30" width="7" height="20" rx="3"/><rect x="57" y="37.5" width="24" height="5"/></g><polyline points="116,115 121,76 111,40" fill="none" stroke="var(--acc)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><g fill="var(--acc)"><rect x="94" y="30" width="7" height="20" rx="3"/><rect x="121" y="30" width="7" height="20" rx="3"/><rect x="99" y="37.5" width="24" height="5"/></g></g><g transform="translate(180,0)"><rect x="66" y="80" width="48" height="84" rx="10" fill="var(--dim)" opacity=".25"/><circle cx="90" cy="86" r="14" fill="var(--dim)"/><path d="M62 112 Q90 100 118 112 L108 160 L72 160 Z" fill="var(--dim)"/><polyline points="64,115 32,124 8,104" fill="none" stroke="var(--acc)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><g fill="var(--acc)"><rect x="-9" y="94" width="7" height="20" rx="3"/><rect x="18" y="94" width="7" height="20" rx="3"/><rect x="-4" y="101.5" width="24" height="5"/></g><polyline points="116,115 148,124 172,104" fill="none" stroke="var(--acc)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><g fill="var(--acc)"><rect x="155" y="94" width="7" height="20" rx="3"/><rect x="182" y="94" width="7" height="20" rx="3"/><rect x="160" y="101.5" width="24" height="5"/></g></g><text x="90" y="192" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13" font-weight="600" fill="var(--dim)">Haut : mains écartées</text><text x="270" y="192" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13" font-weight="600" fill="var(--dim)">Bas : même angle de coude</text></svg>',
  },
  'tirage-un-bras': {
    onglet: 'Tirage',
    muscles: 'Dorsaux, haut du dos, arrière d\'épaule, biceps',
    reglage: 'Main et genou du même côté sur le banc, autre pied au sol. Dos plat, main sous l\'épaule.',
    tempo: 'Tirage 1 s · pause 1 s · descente 2 à 3 s',
    execution: [
      'Partir bras tendu, omoplate qui s\'écarte',
      'Tirer le coude vers la hanche',
      'Monter le coude jusqu\'au niveau du buste',
      'Garder épaules et bassin face au sol',
    ],
    erreurs: [
      'Arrondir le dos',
      'Relever la tête ou tendre la nuque',
      'Tourner le buste pour monter la charge',
    ],
    visuel: '<svg viewBox="0 0 360 200" width="100%" role="img" aria-label="Tirage un bras vu de profil, appui sur le banc" xmlns="http://www.w3.org/2000/svg"><g transform="translate(0,0)"><polyline points="26,128 154,128" fill="none" stroke="var(--dim)" stroke-width="9" opacity=".35" stroke-linecap="round" stroke-linejoin="round"/><polyline points="44,132 44,170 136,170 136,132" fill="none" stroke="var(--dim)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><polyline points="22,120 52,120 60,82" fill="none" stroke="var(--dim)" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/><polyline points="60,82 120,70" fill="none" stroke="var(--dim)" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/><circle cx="141" cy="65" r="13" fill="var(--dim)"/><polyline points="124,72 138,120" fill="none" stroke="var(--dim)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><polyline points="106,74 104,108 108,142" fill="none" stroke="var(--acc)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><g fill="var(--acc)"><rect x="91" y="132" width="7" height="20" rx="3"/><rect x="118" y="132" width="7" height="20" rx="3"/><rect x="96" y="139.5" width="24" height="5"/></g></g><g transform="translate(180,0)"><polyline points="26,128 154,128" fill="none" stroke="var(--dim)" stroke-width="9" opacity=".35" stroke-linecap="round" stroke-linejoin="round"/><polyline points="44,132 44,170 136,170 136,132" fill="none" stroke="var(--dim)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><polyline points="22,120 52,120 60,82" fill="none" stroke="var(--dim)" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/><polyline points="60,82 120,70" fill="none" stroke="var(--dim)" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/><circle cx="141" cy="65" r="13" fill="var(--dim)"/><polyline points="124,72 138,120" fill="none" stroke="var(--dim)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><polyline points="106,74 68,56 84,96" fill="none" stroke="var(--acc)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><g fill="var(--acc)"><rect x="67" y="86" width="7" height="20" rx="3"/><rect x="94" y="86" width="7" height="20" rx="3"/><rect x="72" y="93.5" width="24" height="5"/></g></g><text x="90" y="192" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13" font-weight="600" fill="var(--dim)">Bas : bras tendu</text><text x="270" y="192" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13" font-weight="600" fill="var(--dim)">Haut : coude vers la hanche</text></svg>',
  },
};
