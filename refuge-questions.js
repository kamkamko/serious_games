/* Du petit objet sauvegardé à la question complète : énoncé, champs à remplir, aide, solution.
 * `visuel`, `aideVisuel` et `solVisuel` sont des dessins fabriqués par le jeu, jamais du texte saisi. */
const pluriel = (n, un, plusieurs = un + 's') => `${N(n)} ${n > 1 ? plusieurs : un}`;
const LETTRES = { 2: ['demi', 'demis'], 3: ['tiers', 'tiers'], 4: ['quart', 'quarts'] };
const NOMS = { 5: 'cinquième', 6: 'sixième', 7: 'septième', 8: 'huitième', 9: 'neuvième', 10: 'dixième' };
const CARDINAUX = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf'];
const fractionEnLettres = (k, n) => `${CARDINAUX[k]} ${LETTRES[n] ? LETTRES[n][k > 1 ? 1 : 0] : NOMS[n] + (k > 1 ? 's' : '')}`;
const HISTOIRES = [['carottes', 'lapins'], ['poissons', 'chats'], ['graines', 'oiseaux'], ['os', 'chiens'], ['pommes', 'chevaux'], ['noisettes', 'écureuils']];

const TYPES = {
  estime({ a, b }) {
    const rond = n => { const p = 10 ** (String(n).length - 1); return Math.round(n / p) * p; };
    const [ra, rb] = [rond(a), rond(b)], juste = ra * rb, decalage = (a + b) % 3;
    return {
      consigne: `Sans poser : ${N(a)} × ${b}, c'est à peu près combien ?`, choix: [0, 1, 2].map(i => juste * 10 ** (i - decalage)), attendu: juste,
      aide: `Remplace par des nombres ronds : ${N(a)} est proche de ${N(ra)}, et ${b} est proche de ${N(rb)}.`,
      calcul: `${N(ra)} × ${N(rb)} = ${N(juste)}`, solution: 'Garde ce nombre en tête : le résultat exact doit être de la même taille.'
    };
  },
  morceaux({ a, b }) {
    const d = Math.floor(b / 10) * 10, u = b - d;
    return {
      consigne: `Combien font ${a} × ${b} ?`, visuel: aire(a, b),
      champs: [{ avant: `${a} × ${d} =`, attendu: a * d }, { avant: `${a} × ${u} =`, attendu: a * u }, { avant: 'En tout :', attendu: a * b }],
      aide: `${a} × ${d}, c'est ${d === 10 ? '' : `${a} × ${d / 10}, puis `}un zéro à droite. Pour ${a} × ${u}, multiplie les centaines, les dizaines, puis les unités.`,
      calcul: `${N(a * d)} + ${a * u} = ${N(a * b)}`, solution: `${a} × ${b} = ${a} × ${d} + ${a} × ${u}.`
    };
  },
  posem: ({ a, b, g }) => ({ consigne: `${N(a)} × ${b}`, plan: Calculs.planMultiplication(a, b, g) }),
  posed: ({ a, b, g, v }) => ({ consigne: v ? `${N(a)} ÷ ${b}, jusqu'au bout` : `${N(a)} ÷ ${b}`, plan: Calculs.planDivision(a, b, g, v ? 3 : 0) }),
  couper({ s, n, k }) {
    const quoi = s ? 'le carré' : 'la tarte', nom = fractionEnLettres(k, n);
    return {
      consigne: `Coupe ${quoi} en ${n} parts égales.`, consigne2: `Maintenant, colorie ${nom}.`, decoupe: { forme: s, n, k },
      calcul: `${k}/${n}`, solution: `${quoi[0].toUpperCase() + quoi.slice(1)} a ${n} parts égales, et ${k > 1 ? `${k} sont coloriées` : '1 est coloriée'} : ${nom}.${s && n === 4 ? ' Il y a plusieurs façons de couper un carré en quatre, en voici trois.' : ''}`,
      solVisuel: s && n === 4 ? carresEnQuatre(k) : figure(s, n, k)
    };
  },
  lire({ s, n, k }) {
    return {
      consigne: `Quelle fraction ${s ? 'du carré' : 'de la tarte'} est coloriée ?`, visuel: figure(s, n, k), fraction: true,
      champs: [{ attendu: k, nom: 'en haut' }, { attendu: n, nom: 'en bas' }], verifier: ([x, y]) => y > 0 && x * n === y * k,
      indice: ([x, y]) => x === n && y === k ? 'Tu as les bons nombres, mais à l\'envers. En bas, c\'est le nombre total de parts.' : null,
      aide: 'En bas : le nombre total de parts égales. En haut : les parts coloriées.', calcul: `${k}/${n}`, solution: `${n} parts égales, ${pluriel(k, 'coloriée')} : ${fractionEnLettres(k, n)}.`
    };
  },
  refaire({ n }) {
    return {
      consigne: 'Voici une seule part. Combien de parts comme celle-ci faut-il pour refaire la tarte entière ?', visuel: unePart(n, true),
      champs: [{ avant: 'Il faut', apres: 'parts', attendu: n }], aide: 'Fais tourner la part dans ta tête, tout autour du cercle, et compte.',
      calcul: `${n} × 1/${n} = 1`, solution: `Cette part est ${n === 3 ? 'un tiers' : 'un ' + (NOMS[n] || LETTRES[n][0])} de la tarte. Il en faut ${n}.`, solVisuel: figure(0, n, 1)
    };
  },
  manque({ s, n, k }) {
    return {
      consigne: `${pluriel(k, 'part')} sur ${n} ${k > 1 ? 'sont là' : 'est là'}. Quelle fraction manque-t-il pour avoir ${s ? 'le carré entier' : 'la tarte entière'} ?`, visuel: figure(s, n, k), fraction: true,
      champs: [{ attendu: n - k, nom: 'en haut' }, { attendu: n, nom: 'en bas' }], verifier: ([x, y]) => y > 0 && x * n === y * (n - k),
      indice: ([x, y]) => x === k && y === n ? 'Ça, c\'est la fraction qui est déjà là. On cherche ce qui manque.' : null,
      aide: `Entier, c'est ${n}/${n}. Compte les parts qui ne sont pas coloriées.`, calcul: `${k}/${n} + ${n - k}/${n} = 1`, solution: `Il manque ${fractionEnLettres(n - k, n)}.`
    };
  },
  part({ n, a, k }) {
    const p = a / n;
    return {
      consigne: `Un sac de graines pèse ${a} kg. Tu en prends ${fractionEnLettres(k, n)}. Combien de kilos ?`,
      champs: [{ avant: `${k}/${n} de ${a} =`, apres: 'kg', attendu: p * k }], indice: ([x]) => k > 1 && x === p ? `${p} kg, c'est une seule part. Tu en prends ${k}.` : null,
      aide: `Partage d'abord ${a} en ${n} parts égales.${k > 1 ? ` Puis prends ${k} de ces parts.` : ''}`, aideVisuel: barre(n, a, '?', k),
      calcul: k > 1 ? `${a} ÷ ${n} = ${p}, puis ${k} × ${p} = ${k * p}` : `${a} ÷ ${n} = ${p}`, solution: 'Prendre une fraction, c\'est d\'abord diviser.', solVisuel: barre(n, a, p, k)
    };
  },
  entier({ n, p }) {
    return {
      consigne: `${fractionEnLettres(1, n)[0].toUpperCase() + fractionEnLettres(1, n).slice(1)} du sac pèse ${p} kg. Combien pèse le sac entier ?`,
      champs: [{ avant: 'Le sac :', apres: 'kg', attendu: n * p }], aide: `Le sac entier, c'est ${n} parts comme celle-là.`, aideVisuel: barre(n, '?', p, 1),
      calcul: `${n} × ${p} = ${n * p}`, solution: 'Pour revenir au tout, on fait l\'inverse : on multiplie.', solVisuel: barre(n, n * p, p, 1)
    };
  },
  partage({ a, b, o, m, g, r }) {
    const [objets, animaux] = HISTOIRES[o], q = Math.floor(a / b), dessin = t => g ? dessinGroupes(a, b, t, o) : dessinPartage(a, b, t, o);
    const reste = { avant: 'Il en reste', attendu: a - b * q };
    return {
      consigne: g ? `Tu as ${a} ${objets}. Tu fais des paquets de ${b}. Combien de paquets ?` : `Tu partages ${a} ${objets} entre ${b} ${animaux}, en parts égales. Combien chacun en reçoit-il ?`,
      manip: m ? { dessin, max: q, bouton: g ? 'Faire un paquet' : 'Servir un tour', fin: a - b * q ? `Il en reste ${a - b * q} : pas assez pour ${g ? 'un paquet' : 'un tour'}.` : 'Il n\'en reste plus.' } : null,
      champs: [{ avant: g ? 'Paquets :' : 'Chacun :', attendu: q }, ...(r ? [reste] : [])], indice: r ? indiceReste(a, b) : null,
      aide: `Demande-toi : ${b} fois combien font ${r ? `presque ${a}` : a} ?`, aideVisuel: m ? null : dessin(q),
      calcul: r ? `${a} = ${b} × ${q} + ${a - b * q}` : `${a} ÷ ${b} = ${q}`, solution: r ? `Le quotient est ${q}, le reste est ${a - b * q}.` : `Parce que ${b} × ${q} = ${a}.`, solVisuel: dessin(q)
    };
  },
  fait({ a, b, f }) {
    const q = a / b;
    return {
      consigne: ['', 'Quel est le nombre caché ?', `En ${a}, combien de fois ${b} ?`][f], grand: true,
      champs: [[{ avant: `${a} ÷ ${b} =`, attendu: q }], [{ avant: `${b} ×`, apres: `= ${a}`, attendu: q }], [{ avant: '', apres: 'fois', attendu: q }]][f],
      aide: Calculs.astuce(a, b), calcul: `${a} ÷ ${b} = ${q}`, solution: `Parce que ${q} × ${b} = ${a}.`, solVisuel: famille(a, q, b), astuce: Calculs.astuce(a, b)
    };
  },
  reste({ a, b }) {
    const q = Math.floor(a / b), r = a % b;
    return {
      consigne: `${a} ÷ ${b}`, champs: [{ avant: 'Quotient :', attendu: q }, { avant: 'Reste :', attendu: r }], indice: indiceReste(a, b),
      aide: `Cherche dans la table de ${b} le nombre juste avant ${a}.`, aideTable: b, calcul: `${a} = ${b} × ${q} + ${r}`, solution: `${b} × ${q} = ${b * q}, et de ${b * q} à ${a}, il y a ${r}.`
    };
  },
  sens({ a, b, k }) {
    const q = Math.floor(a / b), r = a % b, h = SENS[k], rep = { plus: q + 1, quot: q, reste: r }[h.f];
    return {
      histoire: h.t(a, b), champs: [{ avant: 'Réponse :', attendu: rep }],
      indice: ([x]) => x === q || x === q + 1 || x === r ? `Ton calcul est bon : ${a} = ${b} × ${q} + ${r}. Mais relis la question : que fait-on du reste ?` : null,
      aide: `Calcule d'abord ${a} ÷ ${b}, avec le reste. Puis imagine la scène.`, aideTable: b, calcul: `${a} = ${b} × ${q} + ${r}`, solution: `${r === 1 ? h.s1 : h.s(r)} La réponse est ${rep}.`
    };
  },
  grand({ a, b, x }) {
    const d = Calculs.couperDividende(a, b), u = a - d;
    const total = { avant: x ? 'En tout :' : `${a} ÷ ${b} =`, attendu: a / b };
    return {
      consigne: x ? `${a} ÷ ${b}, en deux morceaux` : 'De tête, en coupant le nombre :', visuel: x ? deuxMorceaux(a, b) : null,
      champs: x ? [{ avant: `${d} ÷ ${b} =`, attendu: d / b }, { avant: `${u} ÷ ${b} =`, attendu: u / b }, total] : [total],
      aide: x ? `${d} ÷ ${b} : pense à ${d / 10} ÷ ${b}, puis ajoute un zéro.` : `Coupe ${a} en ${d} et ${u}.`, aideVisuel: x ? null : deuxMorceaux(a, b),
      calcul: `${d / b} + ${u / b} = ${a / b}`, solution: `Donc ${a} ÷ ${b} = ${a / b}. On vérifie : ${a / b} × ${b} = ${a}.`
    };
  },
  multiples({ b, l }) {
    const bons = l.filter(n => n % b === 0).sort((x, y) => x - y);
    return {
      consigne: `Touche tous les multiples de ${b} : ceux qui se partagent en ${b} sans reste.`, trier: l, bon: n => n % b === 0,
      aide: { 2: 'Regarde le dernier chiffre : 0, 2, 4, 6 ou 8.', 5: 'Regarde le dernier chiffre : 0 ou 5.', 10: 'Regarde le dernier chiffre : 0.' }[b] || `Enlève 10 × ${b} = ${10 * b} quand tu peux, puis regarde si le reste est dans la table de ${b}.`,
      calcul: bons.map(N).join(' · '), solution: `Par exemple, ${N(bons[0])} = ${b} × ${N(bons[0] / b)}.`
    };
  },
  dossier({ d, v, k }) {
    const doss = DOSSIERS.find(x => x.id === d), p = doss.v[v], q = doss.q[k], r = [].concat(q.r(p)), u = [].concat(q.u);
    return { dossier: doss, valeurs: p, histoire: q.t(p), long: true, champs: r.map((x, i) => ({ avant: i ? 'Reste :' : 'Réponse :', apres: u[i], attendu: x })), aide: q.a(p), calcul: q.s(p), solution: '' };
  }
};
function indiceReste(a, b) {
  return ([q, r]) => {
    if (q * b + r === a && r >= b) return `Il reste ${r}. C'est assez pour servir ${b} encore une fois !`;
    if (q * b > a) return `${q} × ${b} = ${q * b}. C'est plus que ${a}.`;
    if (a - q * b >= b) return `${q} × ${b} = ${q * b}. On peut encore en servir ${b}.`;
    return `Vérifie le reste : ${b} × ${q} = ${b * q}. Combien pour aller à ${a} ?`;
  };
}
/* Trois façons de couper un carré en quatre, avec k parts coloriées. */
function carresEnQuatre(k) {
  const parts = [
    ['M0 0H42V42H0Z', 'M42 0H84V42H42Z', 'M0 42H42V84H0Z', 'M42 42H84V84H42Z'],
    ['M0 0H21V84H0Z', 'M21 0H42V84H21Z', 'M42 0H63V84H42Z', 'M63 0H84V84H63Z'],
    ['M0 0L42 42L84 0Z', 'M84 0L42 42L84 84Z', 'M84 84L42 42L0 84Z', 'M0 84L42 42L0 0Z']
  ];
  return svg('0 0 300 92', parts.map((p, x) => `<g transform="translate(${4 + 104 * x} 4)">${p.map((d, i) => `<path d="${d}" fill="${i < k ? COULEURS.pris : COULEURS.libre}"/>`).join('')}</g>`).join(''), 'large', 'Trois carrés coupés en quatre de façons différentes');
}

/* ---------- Une question sauvegardée est-elle utilisable ? ---------- */
const ent = (v, min, max) => Number.isInteger(v) && v >= min && v <= max;
const CONTROLES = {
  estime: q => ent(q.a, 100, 99999) && ent(q.b, 10, 999), morceaux: q => ent(q.a, 100, 999) && ent(q.b, 11, 99) && q.b % 10 > 0,
  posem: q => ent(q.a, 100, 99999) && ent(q.b, 10, 999) && ent(q.g, 0, 2), posed: q => ent(q.b, 2, 99) && ent(q.a, Math.max(10, q.b), 99999) && ent(q.g, 0, 2) && ent(q.v, 0, 1),
  couper: q => ent(q.s, 0, 1) && [4, 6, 8].includes(q.n) && ent(q.k, 1, q.n - 1), lire: figureValide, manque: figureValide, refaire: q => ent(q.n, 3, 10) && q.n !== 7,
  part: q => ent(q.n, 2, 10) && ent(q.a, q.n, 999) && q.a % q.n === 0 && ent(q.k, 1, q.n - 1), entier: q => ent(q.n, 2, 10) && ent(q.p, 1, 99),
  partage: q => ent(q.b, 2, 9) && ent(q.a, q.b, 60) && ent(q.o, 0, COMPTES.length - 1) && ent(q.m, 0, 1) && ent(q.g, 0, 1) && ent(q.r, 0, 1),
  fait: q => ent(q.b, 2, 10) && ent(q.a / q.b, 2, 10) && ent(q.f, 0, 2), reste: q => ent(q.b, 2, 9) && ent(q.a, q.b, 99),
  sens: q => ent(q.b, 2, 9) && ent(q.a, q.b, 99) && q.a % q.b > 0 && ent(q.k, 0, SENS.length - 1), grand: q => ent(q.b, 2, 9) && ent(q.a, 11 * q.b, 999) && q.a % q.b === 0 && ent(q.x, 0, 1) && q.a > Calculs.couperDividende(q.a, q.b),
  multiples: q => ent(q.b, 2, 10) && Array.isArray(q.l) && q.l.length === 6 && q.l.every(n => ent(n, 1, 9999)) && q.l.some(n => n % q.b === 0),
  dossier: q => { const d = DOSSIERS.find(x => x.id === q.d); return !!d && ent(q.v, 0, d.v.length - 1) && ent(q.k, 0, d.q.length - 1); }
};
function figureValide(q) { return ent(q.s, 0, 1) && ent(q.n, 3, 10) && (q.s ? !!FORMES_CARRE[q.n] : q.n !== 7) && ent(q.k, 1, q.n - 1); }
const questionValide = q => !!q && typeof q === 'object' && Object.hasOwn(CONTROLES, q.t) && CONTROLES[q.t](q) === true && (q.e === undefined || !!etapeDe(q.e));
