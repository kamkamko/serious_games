/* Le chemin du refuge : trois parties, de la grande multiplication à la grande division.
 * Une étape = une leçon courte (`lecon`) et une série de questions fabriquées par `serie()`.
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
const poseM = (g, fa, fb) => ({ t: 'posem', a: fa(), b: fb(), g });
const poseD = (g, a, b, v = 0) => ({ t: 'posed', a, b, g, v });
const avecEstime = q => [{ t: 'estime', a: q.a, b: q.b }, q];
const doux = () => nombre(auHasard(1, 3), auHasard(1, 3), auHasard(1, 3));
const corse = () => nombre(auHasard(2, 9), auHasard(3, 9), auHasard(3, 9));
const COMPTES = [['carotte', 'lapin'], ['poisson', 'chat'], ['graine', 'oiseau'], ['os', 'chien'], ['pomme', 'cheval'], ['noisette', 'ecureuil']];
const partage = (max, m, g, avecReste) => {
  const b = auHasard(3, 6), q = auHasard(3, Math.floor(max / b)), r = avecReste ? auHasard(1, b - 1) : 0;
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
    id: 'm1', partie: 'm', nom: 'Par morceaux', animal: 'poule', prenom: 'Plumette', sous: '213 × 12, en deux rectangles', niveau: 'CE2',
    lecon: [
      { v: ['aire', 213, 12], t: 'Combien font 213 × 12 ? Imagine un grand rectangle : 213 d\'un côté, 12 de l\'autre. On coupe 12 en 10 et 2 : chaque morceau devient facile.' },
      { t: '213 × 10 = 2 130, puis 213 × 2 = 426. On rassemble : 2 130 + 426 = 2 556.' }
    ],
    serie: () => differentes(6, i => ({ t: 'morceaux', a: i < 3 ? doux() : nombre(auHasard(1, 4), auHasard(0, 5), auHasard(1, 5)), b: i < 3 ? auHasard(11, 13) : choisir([12, 13, 14, 15, 21, 22, 23]) }))
  },
  {
    id: 'm2', partie: 'm', nom: 'Poser en colonnes', animal: 'mouton', prenom: 'Bouclette', sous: '3 chiffres × 2 chiffres, sans retenue', niveau: 'CM1',
    lecon: [
      { t: 'Poser une multiplication, c\'est ranger ces mêmes morceaux dans des lignes. Regarde-la se faire, pas à pas.' },
      { demo: { t: 'posem', a: 213, b: 12, g: 0, v: 0 } },
      { t: 'À retenir : la deuxième ligne commence toujours par un zéro, parce que l\'on multiplie par des dizaines.' }
    ],
    serie: () => differentes(5, i => poseM(i < 3 ? 0 : 1, doux, () => nombre(auHasard(1, 3), auHasard(1, 3)))).flatMap((q, i) => i % 2 ? [q] : avecEstime(q))
  },
  {
    id: 'm3', partie: 'm', nom: 'Avec des retenues', animal: 'cochon', prenom: 'Truffe', sous: '3 chiffres × 2 chiffres', niveau: 'CM1',
    lecon: [
      { t: 'Quand un résultat dépasse 9, on pose les unités et on garde les dizaines en retenue. La retenue s\'ajoute au calcul suivant.' },
      { demo: { t: 'posem', a: 247, b: 36, g: 0, v: 0 } },
      { t: 'À retenir : on multiplie d\'abord, on ajoute la retenue ensuite.' }
    ],
    serie: () => differentes(5, i => poseM(i < 2 ? 0 : 1, corse, () => nombre(auHasard(2, i < 2 ? 5 : 9), auHasard(3, 9)))).flatMap((q, i) => i % 2 ? [q] : avecEstime(q))
  },
  {
    id: 'm4', partie: 'm', nom: 'Les zéros malins', animal: 'vache', prenom: 'Marguerite', sous: '405 × 36, 270 × 40', niveau: 'CM1',
    lecon: [
      { t: 'Zéro fois un nombre, cela fait zéro. Mais attention : la retenue, elle, est toujours là.' },
      { demo: { t: 'posem', a: 405, b: 36, g: 0, v: 0 } },
      { t: 'Et quand le nombre du bas finit par zéro, comme 40, une seule ligne suffit.' }
    ],
    serie: () => differentes(5, i => poseM(i < 1 ? 0 : 1, () => i % 2 ? nombre(auHasard(2, 9), auHasard(2, 9), 0) : nombre(auHasard(2, 9), 0, auHasard(3, 9)), () => i === 1 || i === 4 ? auHasard(2, 9) * 10 : nombre(auHasard(2, 9), auHasard(2, 9)))).flatMap((q, i) => i % 2 ? avecEstime(q) : [q])
  },
  {
    id: 'm5', partie: 'm', nom: 'Les milliers', animal: 'cheval', prenom: 'Tonnerre', sous: '4 chiffres × 2 chiffres', niveau: 'CM2',
    lecon: [
      { t: 'Un chiffre de plus en haut, et rien d\'autre ne change : la même méthode, une case plus loin.' },
      { demo: { t: 'posem', a: 1352, b: 24, g: 1, v: 0 } },
      { t: 'Avant de poser, estime toujours. 1 352 × 24, c\'est à peu près 1 000 × 20 = 20 000, et un peu plus.' }
    ],
    serie: () => differentes(4, i => poseM(i < 2 ? 1 : 2, () => auHasard(1123, i < 2 ? 4999 : 9876), () => nombre(auHasard(2, 9), auHasard(2, 9)))).flatMap((q, i) => i % 2 ? [q] : avecEstime(q))
  },
  {
    id: 'm6', partie: 'm', nom: 'Trois lignes', animal: 'cerf', prenom: 'Grand-Bois', sous: 'jusqu\'à 4 chiffres × 3 chiffres', niveau: 'CM2',
    lecon: [
      { t: 'Le nombre du bas a trois chiffres ? Il y aura trois lignes. La troisième commence par deux zéros : on multiplie par des centaines.' },
      { demo: { t: 'posem', a: 324, b: 215, g: 1, v: 0 } },
      { t: 'Avec cette méthode, tu peux multiplier n\'importe quels nombres, même immenses.' }
    ],
    serie: () => differentes(3, i => poseM(i < 1 ? 1 : 2, () => i < 2 ? corse() : auHasard(1234, 6789), () => i === 1 ? nombre(auHasard(2, 7), 0, auHasard(2, 9)) : nombre(auHasard(1, 6), auHasard(2, 9), auHasard(2, 9)))).flatMap(avecEstime)
  },

  /* ===== 2. Découpage ===== */
  {
    id: 't1', partie: 't', nom: 'Couper en parts égales', animal: 'souris', prenom: 'Mirabelle', sous: 'la tarte en 6, le carré en 4…', niveau: 'CE2',
    lecon: [
      { v: ['tarte', 6, 1], t: 'Une tarte coupée en 6 parts égales : chaque part est un sixième. On écrit 1/6.' },
      { v: ['carre', 4, 3], t: 'Un carré coupé en 4 parts égales : chaque part est un quart. Ici, 3 parts sont coloriées : 3/4.' },
      { t: 'Le nombre du bas dit en combien on a coupé. Le nombre du haut dit combien de parts on prend.' }
    ],
    serie: () => [{ t: 'couper', s: 0, n: 4, k: 1 }, { t: 'couper', s: 1, n: 4, k: 3 }, { t: 'couper', s: 0, n: 6, k: auHasard(2, 5) }, { t: 'couper', s: 1, n: 6, k: auHasard(2, 5) }, { t: 'couper', s: 0, n: 8, k: choisir([3, 5, 7]) }, { t: 'couper', s: 1, n: 8, k: choisir([3, 5, 7]) }]
  },
  {
    id: 't2', partie: 't', nom: 'Faire l\'inverse', animal: 'ecureuil', prenom: 'Noisette', sous: 'retrouver la fraction, refaire la tarte', niveau: 'CE2',
    lecon: [
      { v: ['tarte', 6, 5], t: 'À l\'envers : on voit les parts, et on cherche la fraction. 6 parts égales, 5 sont là : 5/6.' },
      { v: ['part', 6], t: 'On peut aussi partir d\'une seule part. Si c\'est un sixième, il en faut 6 pour refaire la tarte entière : 6 × 1/6 = 1.' }
    ],
    serie: () => {
      const [n1, n2, n3, n4] = melanger([3, 5, 6, 8, 10]), m = melanger([4, 6, 8, 9]);
      return [{ t: 'lire', s: 0, n: n1, k: auHasard(1, n1 - 1) }, { t: 'lire', s: 1, n: m[0], k: auHasard(1, m[0] - 1) }, { t: 'refaire', n: n2 }, { t: 'manque', s: 0, n: n3, k: auHasard(1, n3 - 1) },
        { t: 'lire', s: 1, n: m[1], k: auHasard(1, m[1] - 1) }, { t: 'refaire', n: n4 }, { t: 'manque', s: 1, n: m[2], k: auHasard(1, m[2] - 1) }];
    }
  },
  {
    id: 't3', partie: 't', nom: 'La part d\'un nombre', animal: 'lapin', prenom: 'Caramel', sous: 'un sixième de 42, puis l\'inverse', niveau: 'CM1',
    lecon: [
      { v: ['barre', 6, 42, 7, 1], t: 'Un sixième de 42, c\'est 42 partagé en 6 parts égales : 42 ÷ 6 = 7.' },
      { v: ['barre', 6, 42, 7, 5], t: 'Pour cinq sixièmes, on prend 5 de ces parts : 5 × 7 = 35.' },
      { t: 'Et l\'inverse : si un sixième pèse 7 kg, le tout pèse 6 × 7 = 42 kg. Couper, c\'est déjà diviser !' }
    ],
    serie: () => {
      const part = (f, k1) => { const n = auHasard(3, 9), p = auHasard(3, 9); return f === 'e' ? { t: 'entier', n, p } : { t: 'part', n, a: n * p, k: k1 ? 1 : auHasard(2, n - 1) }; };
      return differentes(9, i => i < 3 ? part('p', true) : i < 5 ? part('e') : i < 8 ? part('p') : part('e'));
    }
  },

  /* ===== 3. Divisions ===== */
  {
    id: 'd1', partie: 'd', nom: 'Partager, grouper', animal: 'chat', prenom: 'Moustache', sous: 'les deux sens de la division', niveau: 'CE2',
    lecon: [
      { v: ['partage', 12, 3, 4, 0], t: 'Partager : 12 carottes pour 3 lapins. Chacun en reçoit 4. On écrit 12 ÷ 3 = 4.' },
      { v: ['groupes', 12, 3, 4, 0], t: 'Grouper : 12 carottes par paquets de 3. Cela fait 4 paquets. C\'est aussi 12 ÷ 3 = 4 !' },
      { t: 'Deux histoires différentes, une seule opération.' }
    ],
    serie: () => [...differentes(2, () => partage(24, 1, 0)), ...differentes(2, () => partage(24, 1, 1)), ...differentes(4, i => partage(40, 0, i % 2))]
  },
  {
    id: 'd2', partie: 'd', nom: 'Les tables à l\'envers', animal: 'oiseau', prenom: 'Azur', sous: 'diviser par 2, 5 et 10', niveau: 'CE2', tables: [2, 5, 10],
    lecon: [
      { t: 'Tu connais 7 × 5 = 35. Alors tu connais déjà 35 ÷ 5 = 7 et 35 ÷ 7 = 5. C\'est une famille de nombres.' },
      { v: ['famille', 35, 7, 5], t: 'Pour trouver 35 ÷ 5, demande-toi : 5 fois combien font 35 ?' }
    ],
    serie: () => faits([2, 5, 10], 14)
  },
  {
    id: 'd3', partie: 'd', nom: 'Encore à l\'envers', animal: 'chien', prenom: 'Oslo', sous: 'diviser par 3, 4 et 6', niveau: 'CE2', tables: [3, 4, 6],
    lecon: [
      { v: ['famille', 24, 6, 4], t: '24 ÷ 4 ? Prends la moitié de 24, c\'est 12, puis encore la moitié : 6.' },
      { t: 'Diviser par 6, c\'est prendre la moitié, puis partager en 3. Une astuce te sera proposée si tu bloques.' }
    ],
    serie: () => faits([3, 4, 6], 14)
  },
  {
    id: 'd4', partie: 'd', nom: 'Les plus coriaces', animal: 'renard', prenom: 'Roussette', sous: 'diviser par 7, 8 et 9', niveau: 'CE2', tables: [7, 8, 9],
    lecon: [
      { v: ['famille', 56, 7, 8], t: 'Une image pour s\'en souvenir : 5, 6, 7, 8 se suivent. 56 = 7 × 8.' },
      { t: 'Et dans la table de 9, regarde le chiffre des dizaines et ajoute 1 : 63 ÷ 9, c\'est 6 + 1 = 7.' }
    ],
    serie: () => faits([7, 8, 9], 14)
  },
  {
    id: 'd5', partie: 'd', nom: 'Quand il en reste', animal: 'herisson', prenom: 'Pic', sous: '17 ÷ 5 = 3, reste 2', niveau: 'CM1',
    lecon: [
      { v: ['partage', 17, 5, 3, 0], t: '17 carottes pour 5 lapins : chacun en reçoit 3, et il en reste 2.' },
      { t: 'On écrit 17 = 5 × 3 + 2. Le quotient est 3, le reste est 2.' },
      { t: 'La règle d\'or : le reste est toujours plus petit que le nombre de lapins. Sinon, on peut refaire un tour !' }
    ],
    serie: () => [...differentes(3, i => partage(30, 1, i % 2, true)), ...differentes(7, () => { const b = auHasard(3, 9); return { t: 'reste', a: b * auHasard(2, 9) + auHasard(1, b - 1), b }; })]
  },
  {
    id: 'd6', partie: 'd', nom: 'Que faire du reste ?', animal: 'hibou', prenom: 'Hugo', sous: 'bien lire l\'histoire', niveau: 'CM1',
    lecon: [
      { t: '17 chatons voyagent, 5 par caisse. 17 ÷ 5 = 3, reste 2. Combien de caisses faut-il ? 4 ! Les 2 derniers voyagent aussi.' },
      { t: 'Mais avec 17 planches et 5 planches par nichoir, on ne finit que 3 nichoirs.' },
      { t: 'Le calcul est le même. C\'est l\'histoire qui dit quoi répondre.' }
    ],
    serie: () => melanger([0, 1, 2, 3, 4, 5, 6, 7]).map(k => { const b = auHasard(4, 9); return { t: 'sens', a: b * auHasard(3, 9) + auHasard(1, b - 1), b, k }; })
  },
  {
    id: 'd7', partie: 'd', nom: 'De tête, en deux fois', animal: 'canard', prenom: 'Colvert', sous: '96 ÷ 4 = 24', niveau: 'CM1',
    lecon: [
      { t: '96 ÷ 4 : la table s\'arrête trop tôt. Alors on coupe 96 en deux nombres faciles à partager.' },
      { v: ['deux', 96, 4], t: '80 ÷ 4 = 20 et 16 ÷ 4 = 4. En tout : 24.' }
    ],
    serie: () => differentes(8, i => { const b = auHasard(3, 7); return { t: 'grand', a: b * (i < 4 ? auHasard(12, 19) : choisir([13, 14, 16, 17, 18, 21, 22, 23, 24, 25, 26, 27])), b, x: i < 5 ? 1 : 0 }; })
  },
  {
    id: 'd8', partie: 'd', nom: 'Poser une division', animal: 'tortue', prenom: 'Shelly', sous: '2 chiffres ÷ 1 chiffre', niveau: 'CM1',
    lecon: [
      { t: 'Poser une division, c\'est partager d\'abord les dizaines, puis les unités. Regarde-la se faire.' },
      { demo: { t: 'posed', a: 97, b: 4, g: 0, v: 0 } },
      { t: 'Toujours les mêmes gestes : combien de fois, je multiplie, je soustrais, j\'abaisse.' }
    ],
    serie: () => differentes(5, i => { const [a, b] = divisionAuHasard(12, 24, [2, 3, 4]); return poseD(i < 2 ? 0 : i < 4 ? 1 : 2, a, b); })
  },
  {
    id: 'd9', partie: 'd', nom: 'Les centaines', animal: 'grenouille', prenom: 'Reinette', sous: '3 chiffres ÷ 1 chiffre', niveau: 'CM1',
    lecon: [
      { t: 'Si le premier chiffre est trop petit, on en prend deux. 238 ÷ 7 : 2 est trop petit, on partage 23.' },
      { demo: { t: 'posed', a: 238, b: 7, g: 0, v: 0 } },
      { t: 'Avant de commencer, compte les chiffres du quotient : tu sauras tout de suite si tu en oublies un.' }
    ],
    serie: () => differentes(5, i => { const [a, b] = divisionAuHasard(i < 2 ? 23 : 112, i < 2 ? 98 : 240, i < 2 ? [5, 6, 7, 8, 9] : [2, 3, 4]); return poseD(i < 1 ? 0 : i < 3 ? 1 : 2, a, b); })
  },
  {
    id: 'd10', partie: 'd', nom: 'Les milliers', animal: 'flamant', prenom: 'Corail', sous: '4 chiffres, et des zéros au milieu', niveau: 'CM1',
    lecon: [
      { t: '624 ÷ 6 : après les centaines, on abaisse 2. En 2, combien de fois 6 ? Zéro fois ! On écrit 0 au quotient, et on abaisse encore.' },
      { demo: { t: 'posed', a: 624, b: 6, g: 0, v: 0 } },
      { t: 'Ce zéro garde la place des dizaines. Sans lui, 104 deviendrait 14.' }
    ],
    serie: () => differentes(4, i => { const b = auHasard(3, 9), q = i % 2 ? auHasard(234, 999) : nombre(auHasard(1, 9), 0, auHasard(1, 9)); return poseD(i < 1 ? 0 : i < 3 ? 1 : 2, b * q + auHasard(0, b - 1), b); })
  },
  {
    id: 'd11', partie: 'd', nom: 'Les multiples', animal: 'perroquet', prenom: 'Coco', sous: 'deviner s\'il y aura un reste', niveau: 'CM1',
    lecon: [
      { t: 'Un multiple de 5 se partage en 5 sans reste. On le reconnaît sans calculer : il finit par 0 ou 5.' },
      { t: 'Un multiple de 2 finit par 0, 2, 4, 6 ou 8. Un multiple de 10 finit par 0.' },
      { t: 'Pour 3, 4 ou 6, pas de dernier chiffre magique ici : coupe le nombre en morceaux que tu connais. 72, c\'est 60 + 12.' }
    ],
    serie: () => [2, 5, 10, 3, 4, 6, 7, 5].map((b, i) => {
      const grand = i < 3 || i === 7 ? 90 : 16, l = new Set(), bons = auHasard(2, 4);
      while (l.size < bons) l.add(b * auHasard(3, grand));
      while (l.size < 6) { const n = b * auHasard(3, grand) + auHasard(1, b - 1); l.add(n); }
      return { t: 'multiples', b, l: melanger([...l]) };
    })
  },
  {
    id: 'd12', partie: 'd', nom: 'Partager jusqu\'au bout', animal: 'zebre', prenom: 'Rayure', sous: 'le quotient à virgule', niveau: 'CM2',
    lecon: [
      { t: '27 ÷ 4 = 6, reste 3. Mais 3 litres, cela se partage encore ! 3 unités, ce sont 30 dixièmes.' },
      { demo: { t: 'posed', a: 27, b: 4, g: 0, v: 1 } },
      { t: 'On met la virgule au moment où l\'on commence à partager les dixièmes.' }
    ],
    serie: () => differentes(4, i => { const b = choisir(i < 2 ? [2, 5] : [4, 8, 5]), q = auHasard(i < 2 ? 12 : 11, i < 2 ? 45 : 60), r = b === 8 ? choisir([2, 4, 6]) : auHasard(1, b - 1); return poseD(i < 1 ? 0 : 1, b * q + r, b, 1); })
  },
  {
    id: 'd13', partie: 'd', nom: 'Diviser par un grand nombre', animal: 'elephant', prenom: 'Kali', sous: '864 ÷ 24', niveau: 'défi',
    lecon: [
      { t: 'Diviser par 24, c\'est la même méthode. Pour chercher combien de fois 24, pense à un nombre rond : 24, c\'est presque 25 ou 20.' },
      { demo: { t: 'posed', a: 864, b: 24, g: 0, v: 0 } },
      { t: 'La table du diviseur est toujours là si tu en as besoin. Même les grands s\'en servent !' }
    ],
    serie: () => differentes(4, i => { const b = choisir(i < 2 ? [11, 12, 15, 21, 25] : [14, 18, 23, 24, 32, 36]); return poseD(i < 2 ? 0 : 1, b * auHasard(12, i < 2 ? 34 : 68) + (i % 2 ? auHasard(1, b - 1) : 0), b); })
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
