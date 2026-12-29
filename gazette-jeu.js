/* « La gazette du refuge » : les questions, les dessins et les écrans propres au jeu. Les textes sont dans gazette-numeros.js, le moteur dans francais-outils.js. */
(() => {
  const { h, dessin, hasard, melanger, net, memes, remplir, corriger, corrige, dictee } = Fr;
  const NUMEROS = Gazette.LISTE, numero = id => NUMEROS.find(n => n.id === id), sources = NUMEROS.filter(n => !n.sources);

  /* ---------- Dessins ---------- */
  const HEROINE = { peau: PEAUX[0], cheveux: CHEVEUX[1], coiffe: 0, habit: '#a5503c', bord: '#f2c14e', bas: '#4a5568' };
  const svg = (vue, code, classe) => `<svg viewBox="${vue}" class="${classe}" aria-hidden="true" stroke="${ENCRE}" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" preserveAspectRatio="xMidYMid slice">${code}</svg>`;
  const page = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})">${rect(-17, -22, 34, 44, 2, '#fffdf6') + rect(-12, -10, 11, 12, 1, '#cfdccf', NU) + trait('M-12-16H12M3-8H12M3-2H12M-12 8H12M-12 14H8', '#8a8077', 2.2)}</g>`;
  const machine = () => rect(-26, -42, 52, 30, 3, '#fffdf6') + trait('M-18-34H18M-18-27H10', '#8a8077', 2.4) + forme('M-38-14H38L46 16H-46Z', '#5f7f86') + rect(-44, -20, 88, 9, 4, '#3e565c') + [-26, -13, 0, 13, 26].map(x => rond(x, -3, 4, '#fffaf0', 'stroke-width="2"') + rond(x * 1.12, 8, 4, '#fffaf0', 'stroke-width="2"')).join('');
  /* La salle de rédaction, avec l'animal du numéro à la fenêtre. */
  function decor(n) {
    const [nom, o] = n.animal;
    return svg('0 0 400 180', rect(-5, -5, 410, 190, 0, '#f0ddc2', NU) + rect(-5, 142, 410, 45, 0, '#c99f6d', NU)
      + rect(214, 14, 172, 116, 6, '#d5e9ee') + forme('M217 104Q300 86 383 106V127H217Z', '#a3c088', NU) + Fr.poser(nom, o, 300, 124, 140, 94) + rect(214, 14, 172, 116, 6, 'none') + rect(206, 128, 188, 9, 3, '#fffaf0')
      + trait('M14 26Q105 44 196 24', '#8a5f28', 3) + page(40, 54, -4) + page(172, 54, 5)
      + placer(personne({ ...HEROINE }), 106, 96, .72) + rect(20, 142, 184, 12, 4, '#8a5f3c') + trait('M36 154V178M188 154V178', ENCRE, 9) + trait('M36 154V178M188 154V178', '#8a5f3c', 4) + placer(machine(), 112, 132, .74), 'decor');
  }
  const CIEL = ['#d8e8ea', '#efe3cc', '#dfe6d2', '#e6dceb'];
  function photo(n) {
    const [nom, o] = n.animal, i = NUMEROS.indexOf(n);
    return svg('0 0 300 170', rect(-5, -5, 310, 180, 0, CIEL[i % 4], NU) + forme('M-5 126Q80 104 160 122T305 118V175H-5Z', '#b9c7a0', NU) + Fr.poser(nom, o, 150, 158, 220, 138), 'photo');
  }
  const une = n => h('article', { class: 'une' }, h('div', { class: 'titre-journal' }, h('span', {}, `N° ${NUMEROS.indexOf(n) + 1}`), 'La gazette du refuge', h('span', {}, n.niveau)), h('h2', {}, n.une), dessin(photo(n)), h('p', {}, n.article));

  /* ---------- Fabriquer un numéro ---------- */
  const tirer = (n, t, combien) => melanger(n.q[t].map((x, k) => ({ t, n: n.id, k }))).slice(0, combien);
  function fabriquer(n) {
    if (!n.sources) {
      const court = n.q.G.length ? 'G' : n.q.S.length ? 'S' : null;
      return [...(court ? tirer(n, court, 4) : []), ...tirer(n, 'T', court ? 3 : 6), ...tirer(n, 'C', court ? 2 : 3), ...tirer(n, 'D', 1)];
    }
    /* Un grand numéro : chaque règle revient, et rien ne dit laquelle. */
    const S = melanger(n.sources), prises = new Set(), une = (id, types) => {
      const libres = types.flatMap(t => tirer(numero(id), t, 20)).filter(q => !prises.has(JSON.stringify(q)));
      const q = hasard(libres); prises.add(JSON.stringify(q)); return q;
    };
    return [...S.slice(0, 6).map((id, i) => une(id, i % 2 && numero(id).q.G.length + numero(id).q.S.length ? ['G', 'S'] : ['T'])), ...melanger(n.sources).slice(0, 5).map(id => une(id, ['C'])), une(hasard(n.sources), ['D'])];
  }
  const contenu = q => numero(q.n).q[q.t][q.k];

  /* ---------- Aider ---------- */
  function indiceTrou(n, c) {
    let m;
    if ((m = /^(.+) (ms|mp|fs|fp)$/.exec(c.code))) return `Ce mot s'accorde avec « ${m[1]} ». Combien ? Masculin ou féminin ?`;
    if (/^>/.test(c.code)) return 'Regarde le petit mot qui annonce ce nom.';
    if (/ (il|elle|ils|elles)$/.test(c.code)) return 'Demande : qui est-ce qui fait l\'action ? Remplace par il, elle, ils ou elles.';
    return n.aide || c.pourquoi;
  }
  /* Le premier mot du groupe qui n'est pas juste. */
  function indiceGroupe(c, saisie) {
    const s = net(saisie).split(' '), b = c.accept.map(a => a.split(' ')).sort((x, y) => Math.abs(x.length - s.length) - Math.abs(y.length - s.length) || y.filter((w, i) => memes(w, s[i] || '')).length - x.filter((w, i) => memes(w, s[i] || '')).length)[0];
    if (s.length !== b.length) return `Le groupe a ${b.length} mots. Le tien en a ${s.length}.`;
    const i = b.findIndex((w, k) => !memes(w, s[k]));
    return `Regarde « ${s[i]} ». Combien ? Masculin ou féminin ?`;
  }

  /* ---------- Les questions ---------- */
  const fort = t => h('b', { class: 'juste' }, t);
  const raisons = l => h('ul', { class: 'raisons' }, l.map(([mot, p]) => h('li', {}, h('b', {}, mot), ' : ' + p)));
  const bloc = (c, etiquette) => h('span', { class: 'bloc-trou' }, c, h('small', {}, `(${etiquette})`));
  const MOTS = /[\p{L}]+(?:-[\p{L}]+)*['’]?|[^\p{L}]+/gu;

  const QUESTIONS = {
    G(c, q, ctx) {
      const table = { pluriel: 'au pluriel', singulier: 'au singulier', féminin: 'au féminin', masculin: 'au masculin' };
      return { consigne: ['Écris tout le groupe ', h('b', { class: 'temps' }, table[c.sens.slice(3)]), '.'], ...remplir(ctx, {
        champs: [{ accept: c.accept, indice: s => indiceGroupe(c, s) }],
        rendu: cases => [h('p', { class: 'source' }, c.source), h('p', { class: 'phrase-trou large' }, cases[0])],
        solution: () => h('div', {}, h('p', { class: 'phrase-juste' }, `${c.source} → `, fort(c.accept[0])), h('p', { class: 'sait' }, c.pourquoi))
      }) };
    },
    T(c, q, ctx) {
      const n = numero(q.n), trous = c.bouts.filter(b => b.accept);
      const phrase = f => { let i = 0; return h('p', { class: f ? 'phrase-trou' : 'phrase-juste' }, c.bouts.map(b => b.accept ? f ? bloc(f[i++], b.base) : fort(b.accept[0]) : b)); };
      return { consigne: n.consigne || 'Accorde les mots entre parenthèses.', ...remplir(ctx, {
        champs: trous.map(t => ({ accept: t.accept, indice: () => indiceTrou(n, t) })), rendu: phrase,
        solution: () => h('div', {}, phrase(), raisons(trous.map(t => [t.accept[0], t.pourquoi])))
      }) };
    },
    C(c, q, ctx) { return { consigne: 'Relis avant d\'imprimer. Touche les mots mal écrits et corrige-les.', ...corriger(ctx, { lignes: c.lignes, solution: () => corrige(c.lignes) }) }; },
    /* Montrer le chef du verbe, puis accorder. */
    S(c, q, ctx) {
      const m = ctx.memo, trou = c.bouts.find(b => b.accept), chefs = [], boutons = []; let rouge = false, i = 0;
      if (!Array.isArray(m.sj)) m.sj = [];
      const peindre = () => boutons.forEach((b, k) => { const pris = m.sj.includes(k); b.classList.toggle('chef', pris); b.classList.toggle('pas-chef', rouge && pris && !chefs.includes(k)); b.setAttribute('aria-pressed', String(pris)); });
      const mots = c.bouts.map(b => b.accept ? b : b.split('*').flatMap((s, k) => (s.match(MOTS) || []).map(x => {
        if (!/\p{L}/u.test(x)) return x;
        const n = i++; if (k % 2) chefs.push(n);
        const e = h('button', { type: 'button', class: 'mot', clic: () => { m.sj = m.sj.includes(n) ? m.sj.filter(y => y !== n) : [...m.sj, n].slice(-3); rouge = false; document.querySelector('.message').replaceChildren(); ctx.sauver(); peindre(); } }, x);
        boutons.push(e); return e;
      })));
      const bon = () => m.sj.length === chefs.length && chefs.every(k => m.sj.includes(k));
      const nomChefs = chefs.map(k => boutons[k].textContent.toLowerCase()).join(' et ');
      peindre();
      return { consigne: 'Touche le chef du verbe (il y en a parfois deux). Puis écris le verbe au présent.', ...remplir(ctx, {
        champs: [{ accept: trou.accept, indice: () => 'Remplace le sujet par il, elle, ils, elles, nous ou vous. Que devient le verbe ?' }],
        rendu: cases => h('p', { class: 'phrase-trou' }, mots.map(x => x.accept ? bloc(cases[0], x.base) : x)),
        autre: () => !m.sj.length ? { manque: 'Touche aussi le mot qui commande le verbe.' } : bon() ? null : { faux: 'Le verbe est juste, mais pas le chef. Demande : qui est-ce qui ? Et garde seulement le nom.', montrer: () => { rouge = true; peindre(); } },
        solution: () => h('div', {}, h('p', { class: 'phrase-juste' }, c.bouts.map(b => b.accept ? fort(b.accept[0]) : b.split('*').map((s, k) => k % 2 ? h('b', { class: 'souligne' }, s) : s))), h('p', { class: 'sait' }, `Le chef, c'est « ${nomChefs} ». On peut dire « ${trou.code} ».`))
      }) };
    },
    D(c, q, ctx) { return { consigne: 'La légende de la photo. Écoute-la, puis écris-la en entier.', ...dictee(ctx, { phrase: c.phrase, solution: () => h('p', { class: 'phrase-juste' }, fort(c.phrase)) }) }; }
  };

  /* ---------- Sauvegarde, révisions ---------- */
  const valide = q => typeof q.n === 'string' && sources.some(n => n.id === q.n) && typeof q.t === 'string' && Object.hasOwn(QUESTIONS, q.t) && Number.isInteger(q.k) && q.k >= 0 && q.k < numero(q.n).q[q.t].length;
  const copie = q => ({ t: q.t, n: q.n, k: q.k });
  const autre = q => tirer(numero(q.n), q.t, 20).find(x => x.k !== q.k) || copie(q);
  const revoir = dues => { const ids = dues.filter(id => sources.some(n => n.id === id)); return melanger(ids.flatMap(id => tirer(numero(id), hasard(['T', 'C']), 1).concat(tirer(numero(id), hasard(['C', 'T', 'D']), ids.length < 4 ? 2 : 1)))).slice(0, 10); };
  const lecon = n => [n.regle.map(r => h('p', {}, r)), n.exemples && h('ul', { class: 'exemples' }, n.exemples.map(x => h('li', {}, x.split('**').map((s, i) => i % 2 ? h('b', {}, s) : s))))];
  NUMEROS.forEach(n => { n.fabriquer = () => fabriquer(n).map(copie).filter((q, i, l) => l.findIndex(x => x.t === q.t && x.n === q.n && x.k === q.k) === i); n.lecon = () => lecon(n); });

  window.JEU = Fr.jeu({
    cle: Parties.cle('gazette-refuge-v1'), titre: 'La gazette du refuge', sousTitre: 'Tu es la rédactrice en chef. Rien ne part à l\'imprimerie avec une faute.', retour: ['index.html', '← Revenir au refuge'],
    etapes: NUMEROS, regles: Object.fromEntries(sources.map(n => [n.id, n.nom])), decor, vignette: n => Fr.vignette(n.animal[0], n.animal[1]), valide, copie, autre, revoir,
    question: (q, ctx) => ({ ...QUESTIONS[q.t](contenu(q), q, ctx), regles: [q.n] }), page: une, recompense: une,
    mots: { niveau: 'Édition', etapes: 'Numéros parus', commencer: 'Préparer le premier numéro', suivante: 'Numéro suivant', reprendre: 'Reprendre le numéro', ronde: 'Le courrier des lecteurs', reprendreRonde: 'Reprendre le courrier', finRonde: 'Le courrier est à jour', album: 'Les numéros parus', reussi: 'Le numéro est imprimé', presque: 'L\'imprimeur attend encore', refaire: 'Il faut 70 % de réussite pour imprimer. Relis la règle, puis retente le numéro, aujourd\'hui ou demain : beaucoup de phrases changeront.' },
    parents: () => [h('h2', {}, 'Ce qu\'on y travaille'), h('p', {}, 'CE2 : le pluriel et le féminin dans le groupe du nom, l\'accord du verbe avec son sujet. CM1 : le participe passé avec être, les sujets longs ou inversés, les homophones comme a et à. CM2 : l\'attribut du sujet et le participe passé avec avoir.'),
      h('p', {}, 'Votre enfant réécrit des groupes, cherche le sujet, corrige des articles et écrit une légende sous la dictée. Chercher les accords à voix haute, avec vous, aide aussi : dans une ', h('a', { href: 'https://frq.gouv.qc.ca/app/uploads/2021/06/pt_nadeaum_rapport-2014_dictee-impact-orthographique.pdf', target: '_blank', rel: 'noopener' }, 'étude menée dans 40 classes au Québec'), ', les élèves qui discutaient chaque doute pendant la dictée ont fait nettement moins d\'erreurs. Elle n\'avait pas de groupe témoin.'),
      h('p', {}, 'Le découpage suit les programmes du ', h('a', { href: 'https://education.gouv.fr/sites/default/files/ensel135_annexe3.pdf', target: '_blank', rel: 'noopener' }, 'cycle 2'), ' et du ', h('a', { href: 'https://education.gouv.fr/sites/default/files/ensel620_annexe1.pdf', target: '_blank', rel: 'noopener' }, 'cycle 3'), '. Tous les numéros sont ouverts : on peut prendre de l\'avance.')]
  });
  window.JEU.outils = { fabriquer, valide, copie, autre, revoir, contenu };
})();
