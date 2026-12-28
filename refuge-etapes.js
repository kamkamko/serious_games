/* Le chemin du refuge : trois parties, de la grande multiplication à la grande division.
 * Une étape = une leçon d'un seul écran (`lecon`, avec un exemple facultatif) et une série de questions fabriquées par `serie()`.
 * `mini` : le nombre de retenues qu'exige chaque multiplication de l'étape.
 * Une question est un petit objet de nombres, que l'on peut sauvegarder et reprendre tel quel. */
const auHasard = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
const choisir = t => t[Math.floor(Math.random() * t.length)];
function melanger(t) { const r = [...t]; for (let i = r.length - 1; i > 0; i--) { const j = auHasard(0, i); [r[i], r[j]] = [r[j], r[i]]; } return r; }
/* n questions toutes différentes. */
function differentes(n, fabrique) {
  const vues = new Set(), r = [];
  for (let essai = 0; r.length < n && essai < 500; essai++) {
    const q = fabrique(r.length), cle = JSON.stringify(q);
    if (!vues.has(cle)) { vues.add(cle); r.push(q); }
  }
  return r;
}
const nombre = (...chiffres) => Number(chiffres.join(''));

/* ---------- Fabriques ---------- */
const poseM = (fa, fb) => ({ t: 'posem', a: fa(), b: fb() });
const poseD = (a, b, v = 0) => ({ t: 'posed', a, b, v });
/* Combien de produits de deux chiffres dépassent 9 : autant de retenues à gérer. */
const retenues = q => [...String(q.a)].reduce((n, x) => n + [...String(q.b)].filter(y => x * y > 9).length, 0);
function poseR(min, fa, fb) { for (;;) { const q = poseM(fa, fb); if (retenues(q) >= min) return q; } }
const gros = (c, d, u) => () => nombre(auHasard(c, 9), auHasard(d, 9), auHasard(u, 9));
const corse = () => nombre(auHasard(2, 9), auHasard(3, 9), auHasard(3, 9));
const COMPTES = [['carotte', 'lapin'], ['poisson', 'chat'], ['graine', 'oiseau'], ['os', 'chien'], ['pomme', 'cheval'], ['noisette', 'ecureuil']];
const partage = (max, m, g, avecReste) => {
  const b = auHasard(3, max > 40 ? 9 : 6), q = auHasard(3, Math.min(10, Math.floor(max / b))), r = avecReste ? auHasard(1, b - 1) : 0;
  return { t: 'partage', a: b * q + r, b, o: auHasard(0, COMPTES.length - 1), m, g, r: avecReste ? 1 : 0 };
};
const divisionAuHasard = (qmin, qmax, bs) => { const b = choisir(bs), q = auHasard(qmin, qmax); return [b * q + (Math.random() < .3 ? 0 : auHasard(1, b - 1)), b]; };

/* Les faits des tables : d'abord ceux que l'on n'a jamais vus, puis les plus fragiles. */
function faits(diviseurs, n) {
  const tous = melanger(diviseurs.flatMap(b => [2, 3, 4, 5, 6, 7, 8, 9, 10].map(q => [q * b, b])));
  const force = ([a, b]) => { const f = etat.faits[`${a}:${b}`]; return f ? f.s : 0; };
  return melanger(tous.sort((x, y) => force(x) - force(y)).slice(0, n)).map(([a, b], i) => ({ t: 'fait', a, b, f: i % 3 }));
}
const FAITS = [2, 3, 4, 5, 6, 7, 8, 9, 10].flatMap(b => [2, 3, 4, 5, 6, 7, 8, 9, 10].map(q => `${q * b}:${b}`));

const PARTIES = [
  { id: 'm', titre: 'Les grandes multiplications', note: 'De 3 chiffres × 2 chiffres, jusqu\'à 4 chiffres × 3 chiffres.' },
  { id: 't', titre: 'Le découpage', note: 'Couper en parts égales, puis faire l\'inverse.' },
  { id: 'd', titre: 'Les divisions', note: 'Du partage jusqu\'aux grandes divisions posées.' }
];

const ETAPES = [
  /* ===== 1. Multiplications ===== */
  {
    id: 'm1', partie: 'm', nom: 'Avec des retenues', animal: 'poule', prenom: 'Plumette', sous: '478 × 37', niveau: 'CM1', mini: 4,
    lecon: { t: 'Un résultat dépasse 9 ? Écris les unités, et garde les dizaines en retenue. Pour la noter, touche une case de la rangée du haut.', exemple: { t: 'posem', a: 478, b: 37 } },
    serie: () => differentes(6, i => poseR(4, gros(2, 4, 6), () => nombre(auHasard(2, i < 3 ? 4 : 6), auHasard(7, 9))))
  },
  {
    id: 'm2', partie: 'm', nom: 'De plus en plus de retenues', animal: 'mouton', prenom: 'Bouclette', sous: '687 × 58', niveau: 'CM1', mini: 5,
    lecon: { t: 'On multiplie d\'abord, on ajoute la retenue ensuite. À chaque nouvelle ligne, les anciennes retenues ne servent plus.', exemple: { t: 'posem', a: 687, b: 58 } },
    serie: () => differentes(6, i => poseR(5, gros(3, 6, 6), () => nombre(auHasard(i < 3 ? 3 : 5, 8), auHasard(6, 9))))
  },
  {
    id: 'm3', partie: 'm', nom: 'Des retenues partout', animal: 'cochon', prenom: 'Truffe', sous: '789 × 68', niveau: 'CM1', mini: 6,
    lecon: { t: 'Presque chaque calcul a sa retenue. Avance sans te presser, et relis chaque ligne avant de valider.', exemple: { t: 'posem', a: 789, b: 68 } },
    serie: () => differentes(6, i => poseR(6, gros(6, 6, 7), () => nombre(auHasard(6, 9), auHasard(i < 3 ? 6 : 7, 9))))
  },
  {
    id: 'm4', partie: 'm', nom: 'Les zéros malins', animal: 'vache', prenom: 'Marguerite', sous: '405 × 36, 270 × 40', niveau: 'CM1', mini: 1,
    lecon: { t: 'Zéro fois un nombre, cela fait zéro. Mais la retenue, elle, est toujours là !', exemple: { t: 'posem', a: 405, b: 36 } },
    serie: () => differentes(6, i => poseR(1, () => i % 2 ? nombre(auHasard(2, 9), auHasard(2, 9), 0) : nombre(auHasard(2, 9), 0, auHasard(3, 9)), () => i === 1 || i === 4 ? auHasard(2, 9) * 10 : nombre(auHasard(2, 9), auHasard(3, 9))))
  },
  {
    id: 'm5', partie: 'm', nom: 'Les milliers', animal: 'cheval', prenom: 'Tonnerre', sous: '4 chiffres × 2 chiffres', niveau: 'CM2', mini: 4,
    lecon: { t: 'Un chiffre de plus en haut, et la même méthode.', exemple: { t: 'posem', a: 1352, b: 24 } },
    serie: () => differentes(5, i => poseR(4, () => auHasard(1123, i < 2 ? 4999 : 9876), () => nombre(auHasard(2, 9), auHasard(2, 9))))
  },
  {
    id: 'm6', partie: 'm', nom: 'Trois lignes', animal: 'cerf', prenom: 'Grand-Bois', sous: 'jusqu\'à 4 chiffres × 3 chiffres', niveau: 'CM2', mini: 4,
    lecon: { t: 'Trois chiffres en bas, donc trois lignes. À toi de bien les placer.', exemple: { t: 'posem', a: 324, b: 215 } },
    serie: () => differentes(4, i => poseR(4, () => i < 2 ? corse() : auHasard(1234, 6789), () => i % 2 ? nombre(auHasard(2, 7), 0, auHasard(2, 9)) : nombre(auHasard(1, 6), auHasard(2, 9), auHasard(2, 9))))
  },

  /* ===== 2. Découpage ===== */
  {
    id: 't1', partie: 't', nom: 'Couper en parts égales', animal: 'souris', prenom: 'Mirabelle', sous: 'la tarte en 6, le carré en 4…', niveau: 'CE2',
    lecon: { v: ['tarte', 6, 1], t: '6 parts égales : chaque part est un sixième, 1/6. En bas, en combien on a coupé. En haut, combien de parts on prend.' },
    serie: () => [[0, 6], [1, 4], [0, 8], [1, 9], [0, 5], [1, 8], [0, 10]].map(([s, n]) => ({ t: 'couper', s, n, k: auHasard(2, n - 1) }))
  },
  {
    id: 't2', partie: 't', nom: 'Faire l\'inverse', animal: 'ecureuil', prenom: 'Noisette', sous: 'retrouver la fraction, refaire la tarte', niveau: 'CE2',
    lecon: { v: ['tarte', 6, 5], t: 'Cette fois, on voit les parts et on cherche la fraction. Ici, il y a 5 parts sur 6 : 5/6.' },
    serie: () => {
      const [n1, n2, n3, n4] = melanger([3, 5, 6, 8, 10]), m = melanger([4, 6, 8, 9]);
      return [{ t: 'lire', s: 0, n: n1, k: auHasard(1, n1 - 1) }, { t: 'lire', s: 1, n: m[0], k: auHasard(1, m[0] - 1) }, { t: 'refaire', n: n2 }, { t: 'manque', s: 0, n: n3, k: auHasard(1, n3 - 1) },
        { t: 'lire', s: 1, n: m[1], k: auHasard(1, m[1] - 1) }, { t: 'refaire', n: n4 }, { t: 'manque', s: 1, n: m[2], k: auHasard(1, m[2] - 1) }];
    }
  },
  {
    id: 't3', partie: 't', nom: 'La part d\'un nombre', animal: 'lapin', prenom: 'Caramel', sous: 'un sixième de 42, puis l\'inverse', niveau: 'CM1',
    lecon: { v: ['barre', 6, 42, 7, 5], t: 'Un sixième de 42, c\'est 42 ÷ 6 = 7. Cinq sixièmes, c\'est 5 × 7 = 35.' },
    serie: () => {
      const part = (f, k1) => { const n = auHasard(3, 9), p = auHasard(3, 9); return f === 'e' ? { t: 'entier', n, p } : { t: 'part', n, a: n * p, k: k1 ? 1 : auHasard(2, n - 1) }; };
      return differentes(9, i => i < 3 ? part('p', true) : i < 5 ? part('e') : i < 8 ? part('p') : part('e'));
    }
  },

  /* ===== 3. Divisions ===== */
  {
    id: 'd1', partie: 'd', nom: 'Partager, grouper', animal: 'chat', prenom: 'Moustache', sous: 'les deux sens de la division', niveau: 'CE2',
    lecon: { v: ['partage', 12, 3, 4, 0], t: '12 carottes pour 3 lapins, ou 12 carottes par paquets de 3 : deux histoires, une seule opération, 12 ÷ 3 = 4.' },
    serie: () => [partage(24, 1, 0), partage(24, 1, 1), ...differentes(8, i => partage(54, 0, i % 2))]
  },
  {
    id: 'd2', partie: 'd', nom: 'Les tables à l\'envers', animal: 'oiseau', prenom: 'Azur', sous: 'diviser par 2, 5 et 10', niveau: 'CE2', tables: [2, 5, 10],
    lecon: { v: ['famille', 35, 7, 5], t: 'Pour trouver 35 ÷ 5, demande-toi : 5 fois combien font 35 ?' },
    serie: () => faits([2, 5, 10], 14)
  },
  {
    id: 'd3', partie: 'd', nom: 'Encore à l\'envers', animal: 'chien', prenom: 'Oslo', sous: 'diviser par 3, 4 et 6', niveau: 'CE2', tables: [3, 4, 6],
    lecon: { v: ['famille', 24, 6, 4], t: 'Diviser par 4, c\'est prendre la moitié, puis encore la moitié. 24, 12, 6.' },
    serie: () => faits([3, 4, 6], 14)
  },
  {
    id: 'd4', partie: 'd', nom: 'Les plus coriaces', animal: 'renard', prenom: 'Roussette', sous: 'diviser par 7, 8 et 9', niveau: 'CE2', tables: [7, 8, 9],
    lecon: { v: ['famille', 56, 7, 8], t: '5, 6, 7, 8 se suivent : 56 = 7 × 8.' },
    serie: () => faits([7, 8, 9], 14)
  },
  {
    id: 'd5', partie: 'd', nom: 'Quand il en reste', animal: 'herisson', prenom: 'Pic', sous: '17 ÷ 5 = 3, reste 2', niveau: 'CM1',
    lecon: { v: ['partage', 17, 5, 3, 0], t: '17 = 5 × 3 + 2. Le quotient est 3, le reste est 2. Le reste est toujours plus petit que le diviseur.' },
    serie: () => [partage(30, 1, 0, true), ...differentes(11, () => { const b = auHasard(3, 9); return { t: 'reste', a: b * auHasard(3, 9) + auHasard(1, b - 1), b }; })]
  },
  {
    id: 'd6', partie: 'd', nom: 'Que faire du reste ?', animal: 'hibou', prenom: 'Hugo', sous: 'bien lire l\'histoire', niveau: 'CM1',
    lecon: { t: '17 chatons, 5 par caisse : 17 ÷ 5 = 3, reste 2. Il faut pourtant 4 caisses ! C\'est l\'histoire qui dit quoi répondre.' },
    serie: () => melanger([0, 1, 2, 3, 4, 5, 6, 7]).map(k => { const b = auHasard(4, 9); return { t: 'sens', a: b * auHasard(3, 9) + auHasard(1, b - 1), b, k }; })
  },
  {
    id: 'd7', partie: 'd', nom: 'De tête, en deux fois', animal: 'canard', prenom: 'Colvert', sous: '96 ÷ 4 = 24', niveau: 'CM1',
    lecon: { v: ['deux', 96, 4], t: 'La table s\'arrête trop tôt ? Coupe le nombre en deux morceaux faciles à partager.' },
    serie: () => differentes(10, i => { const b = auHasard(3, 8); return { t: 'grand', a: b * (i < 4 ? auHasard(12, 19) : choisir([13, 14, 16, 17, 18, 21, 22, 23, 24, 25, 26, 27, 32, 34, 36])), b, x: i < 2 ? 1 : 0 }; })
  },
  {
    id: 'd8', partie: 'd', nom: 'Poser une division', animal: 'tortue', prenom: 'Shelly', sous: '2 chiffres ÷ 1 chiffre', niveau: 'CM1',
    lecon: { t: 'On partage d\'abord les dizaines, puis les unités. Toujours les mêmes gestes : combien de fois, je multiplie, je soustrais, j\'abaisse.', exemple: { t: 'posed', a: 97, b: 4, v: 0 } },
    serie: () => differentes(6, i => { const [a, b] = divisionAuHasard(12, 24, i < 3 ? [2, 3, 4] : [3, 4]); return poseD(a, b); })
  },
  {
    id: 'd9', partie: 'd', nom: 'Les centaines', animal: 'grenouille', prenom: 'Reinette', sous: '3 chiffres ÷ 1 chiffre', niveau: 'CM1',
    lecon: { t: 'Le premier chiffre est trop petit ? Prends-en deux. Dans 238 ÷ 7, on commence par partager 23.', exemple: { t: 'posed', a: 238, b: 7, v: 0 } },
    serie: () => differentes(6, i => { const [a, b] = divisionAuHasard(i < 3 ? 23 : 112, i < 3 ? 98 : 240, i < 3 ? [5, 6, 7, 8, 9] : [2, 3, 4]); return poseD(a, b); })
  },
  {
    id: 'd10', partie: 'd', nom: 'Les milliers', animal: 'flamant', prenom: 'Corail', sous: '4 chiffres, et des zéros au milieu', niveau: 'CM1',
    lecon: { t: 'Un chiffre abaissé, c\'est toujours un chiffre au quotient. Même quand c\'est zéro fois !', exemple: { t: 'posed', a: 624, b: 6, v: 0 } },
    serie: () => differentes(5, i => { const b = auHasard(3, 9), q = i % 2 ? auHasard(234, 999) : nombre(auHasard(1, 9), 0, auHasard(1, 9)); return poseD(b * q + auHasard(0, b - 1), b); })
  },
  {
    id: 'd11', partie: 'd', nom: 'Les multiples', animal: 'perroquet', prenom: 'Coco', sous: 'deviner s\'il y aura un reste', niveau: 'CM1',
    lecon: { t: 'Un multiple de 5 finit par 0 ou 5. Pour 3, 4 ou 6, coupe le nombre en morceaux que tu connais : 72, c\'est 60 + 12.' },
    serie: () => [2, 5, 10, 3, 4, 6, 7, 5].map((b, i) => {
      const grand = i < 3 || i === 7 ? 90 : 16, l = new Set(), bons = auHasard(2, 4);
      while (l.size < bons) l.add(b * auHasard(3, grand));
      while (l.size < 6) { const n = b * auHasard(3, grand) + auHasard(1, b - 1); l.add(n); }
      return { t: 'multiples', b, l: melanger([...l]) };
    })
  },
  {
    id: 'd12', partie: 'd', nom: 'Partager jusqu\'au bout', animal: 'zebre', prenom: 'Rayure', sous: 'le quotient à virgule', niveau: 'CM2',
    lecon: { t: '3 litres qui restent, cela se partage encore : ce sont 30 dixièmes. La virgule arrive à ce moment-là.', exemple: { t: 'posed', a: 27, b: 4, v: 1 } },
    serie: () => differentes(5, i => { const b = choisir(i < 2 ? [2, 5] : [4, 8, 5]), q = auHasard(i < 2 ? 12 : 11, i < 2 ? 45 : 60), r = b === 8 ? choisir([2, 4, 6]) : auHasard(1, b - 1); return poseD(b * q + r, b, 1); })
  },
  {
    id: 'd13', partie: 'd', nom: 'Diviser par un grand nombre', animal: 'elephant', prenom: 'Kali', sous: '864 ÷ 24', niveau: 'défi',
    lecon: { t: 'La même méthode, avec un plus grand diviseur. Écris d\'abord sur une feuille la table de ce nombre.', exemple: { t: 'posed', a: 864, b: 24, v: 0 } },
    serie: () => differentes(5, i => { const b = choisir(i < 2 ? [11, 12, 15, 21, 25] : [14, 18, 23, 24, 32, 36]); return poseD(b * auHasard(12, i < 2 ? 34 : 68) + (i % 2 ? auHasard(1, b - 1) : 0), b); })
  }
];
const etapeDe = id => ETAPES.find(e => e.id === id);

/* Les petites histoires où il faut décider quoi faire du reste. */
const SENS = [
  { f: 'plus', t: (a, b) => `${a} chatons voyagent. Une caisse contient ${b} chatons au plus. Combien de caisses faut-il pour les emmener tous ?`, s: r => `Les ${r} derniers ont besoin d'une caisse, eux aussi.`, s1: 'Le dernier a besoin d\'une caisse, lui aussi.' },
  { f: 'quot', t: (a, b) => `Un nichoir se construit avec ${b} planches. Tu as ${a} planches. Combien de nichoirs peux-tu finir ?`, s: r => `Avec les ${r} planches qui restent, on ne finit pas un nichoir.`, s1: 'Avec la planche qui reste, on ne finit pas un nichoir.' },
  { f: 'reste', t: (a, b) => `Tu ranges ${a} œufs dans des boîtes de ${b}. Tu remplis le plus de boîtes possible. Combien d'œufs restent hors des boîtes ?`, s: r => `On demande ce qui reste : ${r} œufs.`, s1: 'On demande ce qui reste : 1 œuf.' },
  { f: 'plus', t: (a, b) => `Il faut ${a} litres d'eau pour le bassin. Ton seau contient ${b} litres. Combien de voyages dois-tu faire ?`, s: r => `Il faut un voyage de plus pour les ${r} derniers litres.`, s1: 'Il faut un voyage de plus pour le dernier litre.' },
  { f: 'quot', t: (a, b) => `Un pansement mesure ${b} cm. Ton rouleau mesure ${a} cm. Combien de pansements entiers peux-tu couper ?`, s: r => `Les ${r} cm qui restent sont trop courts.`, s1: 'Le centimètre qui reste est trop court.' },
  { f: 'reste', t: (a, b) => `Tu partages ${a} pommes entre ${b} chevaux. Chacun en reçoit autant, le plus possible. Combien de pommes reste-t-il dans le seau ?`, s: r => `On demande ce qui reste : ${r} pommes.`, s1: 'On demande ce qui reste : 1 pomme.' },
  { f: 'plus', t: (a, b) => `${a} élèves visitent le refuge, par groupes de ${b} au plus. Combien de groupes faut-il prévoir ?`, s: r => `Les ${r} derniers élèves forment un groupe, eux aussi.`, s1: 'Le dernier élève fait la visite, lui aussi.' },
  { f: 'quot', t: (a, b) => `Un cochon d'Inde mange ${b} granulés par repas. Il reste ${a} granulés. Combien de repas complets peux-tu servir ?`, s: r => `Les ${r} granulés qui restent ne font pas un repas complet.`, s1: 'Le granulé qui reste ne fait pas un repas complet.' }
];
