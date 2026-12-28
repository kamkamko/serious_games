/* « L'expédition du temps » : les questions, les dessins et les écrans propres au jeu. Le moteur est dans francais-outils.js. */
(() => {
  const { h, dessin, hasard, melanger, bas, sansAccent, memes, remplir, corriger, corrige } = Fr;
  const { TEMPS, SUJETS, PHRASES, famille, avecEtre, participe, simple, ecrites, avant, pronom, accepte, maj, voyelle } = Verbes;
  const ACCENTS = ['éèêçàâîû'], ESCALES = Escales.LISTE, RECITS = Escales.RECITS, ordre = Object.keys(TEMPS);

  /* ---------- Dessins ---------- */
  const HEROINE = { peau: PEAUX[0], cheveux: CHEVEUX[1], coiffe: 0, habit: '#3f7f8c', bord: '#f2c14e', bas: '#5b4a6b' };
  const CIELS = { pr: ['#cfe8f3', '#f7f1d8', '#8db36b'], im: ['#e9cf9f', '#f6e7c4', '#a88f5c'], fu: ['#3b4a86', '#b79ccf', '#5f7fa8'], pc: ['#f3c9a5', '#fbe9cf', '#97a765'], ps: ['#8a6f8f', '#e8b98f', '#6f7a58'], pq: ['#54617a', '#c9b8a0', '#6b6a55'] };
  const machine = () => trait('M-30 44L-44 62M30 44L44 62', ENCRE, 9) + trait('M-30 44L-44 62M30 44L44 62', '#b98a4a', 4) + ovale(0, 4, 54, 48, '#d9a44c') + ovale(0, 0, 36, 32, '#dff1f4') + trait('M-54 6H-36M36 6H54', '#8a5f28', 5) + rond(0, -56, 17, '#fffaf0') + trait('M0-56V-67M0-56L8-51', ENCRE, 3) + trait('M-20 40H20', '#8a5f28', 5) + rond(-44, 22, 4, '#8a5f28', NU) + rond(44, 22, 4, '#8a5f28', NU);
  const robot = () => trait('M0-46V-60', ENCRE, 5) + rond(0, -64, 6, '#e0a43a') + rect(-30, -46, 60, 42, 12, '#b9c7cf') + rond(-12, -26, 7, '#fff') + rond(12, -26, 7, '#fff') + rond(-10, -25, 3, ENCRE, NU) + rond(10, -27, 3, ENCRE, NU) + trait('M-9-12Q0-16 9-12', ENCRE, 3) + rect(-24, 0, 48, 40, 9, '#9db0ba') + rect(-12, 10, 24, 14, 4, '#f2c14e') + trait('M-24 12L-40 28M24 12L40 4', ENCRE, 7);
  const svg = (vue, code, classe) => `<svg viewBox="${vue}" class="${classe}" aria-hidden="true" stroke="${ENCRE}" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" preserveAspectRatio="xMidYMid slice">${code}</svg>`;
  function decorDe(e, photo) {
    const t = e.temps.length > 2 ? 'pr' : e.temps[0], [a, b, sol] = CIELS[t], id = `ciel-${e.id}${photo ? '-p' : ''}`, [nom, o] = e.animal;
    return svg('0 0 400 180', `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>` + rect(-5, -5, 410, 190, 0, `url(#${id})`, NU)
      + (['fu', 'pq'].includes(t) ? [30, 92, 150, 214, 262, 340, 380].map((v, i) => rond(v, 16 + (i * 29) % 52, 1.8, '#fff', NU)).join('') : rond(346, 34, 17, '#fbe08a', NU))
      + forme('M-5 118Q90 88 190 112Q300 134 405 104V190H-5Z', sol, 'stroke="none" opacity=".55"') + forme('M-5 148Q120 128 230 146Q320 158 405 142V190H-5Z', sol, NU)
      + (photo ? '' : placer(machine(), 194, 96, .86)) + placer(personne({ ...HEROINE, leve: !photo }), photo ? 118 : 78, 104, .7) + Fr.poser(nom, o, photo ? 276 : 318, 166, photo ? 190 : 150, photo ? 140 : 112), photo ? 'photo' : 'decor');
  }
  const vignetteDe = e => Fr.vignette(e.animal[0], e.animal[1]);

  /* ---------- Fabriquer des questions ---------- */
  const phrasesPour = (v, s) => PHRASES[v].map((x, i) => i).filter(i => accepte(PHRASES[v][i][0], SUJETS[s]));
  /* Un sujet et une fin de phrase qui vont ensemble. */
  function tirer(v, personnes, evite = []) {
    const s = melanger(SUJETS.map((x, i) => i)).filter(i => (!personnes || personnes.includes(SUJETS[i].p)) && phrasesPour(v, i).length);
    const libre = s.filter(i => !evite.includes(i)), choix = libre.length ? libre : s;
    return { s: choix[0], f: hasard(phrasesPour(v, choix[0])) };
  }
  const phrase = (q, forme) => `${avant(SUJETS[q.s])}${forme} ${PHRASES[q.v][q.f][1]}`;
  const formeJuste = (v, t, s) => ecrites(v, t, SUJETS[s])[0];
  const conj = (v, t, pers, evite) => ({ t: 'conj', v, tp: t, ...tirer(v, pers, evite), m: Math.floor(Math.random() * TEMPS[t].repere.length) });
  function voyage(v, t, connus, pers) {
    const a = tirer(v, pers), p = SUJETS[a.s].p, autres = SUJETS.map((x, i) => i).filter(i => SUJETS[i].p !== p && accepte(PHRASES[v][a.f][0], SUJETS[i]));
    const source = connus.filter(x => x !== t);
    return { t: 'voyage', v, tp: t, ...a, s1: hasard(autres), tp1: source.length ? hasard(source) : t, m: Math.floor(Math.random() * TEMPS[t].repere.length) };
  }
  /* « Il finit » : présent ou passé simple ? On ne demande le temps que s'il n'y a qu'une réponse. */
  const double = (v, t, s, choix) => choix.some(x => x !== t && ecrites(v, x, SUJETS[s]).some(f => ecrites(v, t, SUJETS[s]).includes(f)));
  function enquete(v, t, choix, pers) {
    for (let i = 0; i < 12; i++) { const a = tirer(v, pers); if (!double(v, t, a.s, choix)) return { t: 'enquete', v, tp: t, ...a, ch: choix }; }
    return conj(v, t, pers);
  }
  /* Les erreurs du robot : ce qu'on n'entend pas. */
  function fausses(v, t, s) {
    const x = SUJETS[s], juste = formeJuste(v, t, s), r = [];
    const autre = p => { const f = simple(v, t, p); r.push(x.p === 0 ? (voyelle(f) ? 'j\'' : 'je ') + f : f); };
    if (t === 'pc' || t === 'pq') {
      if (/er$/.test(v)) r.push(juste.replace(/(é|ée|és|ées)$/, 'er'));
      if (avecEtre(v)) { if (x.p === 2 || x.p === 5) { const pp = participe(v), aux = simple('être', t === 'pc' ? 'pr' : 'im', x.p); ['', 'e', 's', 'es'].forEach(z => r.push(`${aux} ${pp}${z}`)); } }
      else { if (t === 'pc' && x.p === 2) r.push(juste.replace(/^a /, 'à ')); if (/[^é]$/.test(juste)) r.push(/s$/.test(juste) ? juste.replace(/s$/, 't') : juste + 't'); }
      if (t === 'pq' && x.p !== 3 && x.p !== 4) r.push(juste.replace(/(av|ét)(ais|ait|aient)/, (y, a, b) => a + (b === 'ait' ? 'ais' : 'ait')));
    } else {
      const groupes = t === 'im' ? [[0, 1, 2, 5]] : t === 'fu' ? [[0, 4], [1, 2], [3, 5]] : t === 'ps' ? [] : famille(v) === 'er' || famille(v) === 'gecer' || famille(v) === 'change' ? [[0, 1, 2, 5]] : [[0, 1, 2]];
      groupes.filter(g => g.includes(x.p)).flat().filter(p => p !== x.p).forEach(autre);
      if (t === 'ps') r.push(juste + (x.p === 2 && /a$/.test(juste) ? 't' : ''), /er$/.test(v) && x.p === 5 ? juste.replace(/èrent$/, 'aient') : juste);
    }
    return [...new Set(r)].filter(f => f !== juste && !ecrites(v, t, x).includes(f));
  }
  function chasse(verbes, temps, pers) {
    const l = []; let erreurs = 0; const but = 1 + Math.floor(Math.random() * 2);
    for (let i = 0; i < 3; i++) {
      const v = hasard(verbes.filter(x => !l.some(y => y.v === x))), t = hasard(temps), a = tirer(v, pers, l.map(y => y.s)), f = fausses(v, t, a.s), x = f.length && (erreurs < but) && (i >= 3 - but || Math.random() < .5) ? hasard(f) : '';
      if (x) erreurs++;
      l.push({ v, tp: t, ...a, x, m: Math.floor(Math.random() * TEMPS[t].repere.length) });
    }
    return erreurs ? { t: 'chasse', l } : chasse(verbes, temps, pers);
  }
  function fabriquer(e) {
    const V = melanger(e.verbes), T = e.temps, connus = [...new Set(ESCALES.slice(0, ESCALES.indexOf(e) + 1).flatMap(x => x.temps))].filter(t => T.length > 1 ? T.includes(t) : true), t = i => T[i % T.length], v = i => V[i % V.length], P = e.personnes;
    const stele = P ? null : { t: 'stele', v: hasard(e.verbes.filter(x => !['crier', 'étudier'].includes(x))), tp: hasard(T.filter(x => x !== 'ps')) };
    if (e.recits) return [...melanger(RECITS.map((x, k) => ({ t: 'recit', k }))).slice(0, 7), chasse(e.verbes, T, P), stele];
    const debut = [], vus = [];
    const TT = melanger(T);
    for (let i = 0; i < 4; i++) { const q = conj(v(i), TT[i % TT.length], P, vus); vus.push(q.s); debut.push(q); }
    const choix = connus.length > 1 ? ordre.filter(x => connus.includes(x)) : ['pr', 'im', 'fu', 'pc'];
    return [...debut, voyage(v(4), t(0), connus, P), enquete(v(5), t(1), choix, P), chasse(e.verbes, T, P), voyage(v(6), t(2), connus, P), voyage(v(7), t(3), connus, P), ...(e.id === 'mix-cm2' ? [conj(v(8), 'ps', [2, 5]), enquete(v(9), 'pq', choix)] : []), ...(P ? [conj(v(8), 'ps', P), conj(v(9), 'ps', P)] : [stele])].map(q => tropRare(q) ? conj(q.v, q.tp, [2, 5]) : q);
  }
  /* Le passé simple ne se travaille qu'avec il et ils. */
  const tropRare = q => ['conj', 'voyage', 'enquete'].includes(q.t) && q.tp === 'ps' && ![2, 5].includes(SUJETS[q.s].p);

  /* ---------- Aider ---------- */
  const TERMINAISONS = { im: '-ais, -ais, -ait, -ions, -iez, -aient', fu: '-ai, -as, -a, -ons, -ez, -ont' };
  function indice(saisie, v, t, s) {
    const x = SUJETS[s], n = Fr.net(saisie).toLowerCase();
    let f = n;
    if (x.p === 0) {
      if (!/^(je |j')/.test(n)) return 'Écris aussi le pronom, « je » ou « j\' ».';
      f = n.replace(/^(je |j')/, '');
      if (/^je /.test(n) && voyelle(f)) return 'Devant une voyelle, « je » devient « j\' ».';
    }
    const attendues = Verbes.formes(v, t, x), compose = t === 'pc' || t === 'pq';
    if (compose) {
      const [aux, ...reste] = f.split(' ');
      if (!reste.length) return `${maj(TEMPS[t].le)} s'écrit en deux mots.`;
      const bonAux = attendues[0].split(' ')[0];
      if (aux !== bonAux) return aux === 'à' ? 'Le verbe avoir s\'écrit sans accent : « a ».' : `Regarde le premier mot : c'est ${avecEtre(v) ? 'être' : 'avoir'} ${t === 'pc' ? 'au présent' : 'à l\'imparfait'}, avec « ${pronom(x)} ».`;
      if (avecEtre(v)) return `Avec « être », le participe s'accorde avec « ${pronom(x)} ».`;
      return /er$/.test(reste.join(' ')) ? 'Essaie avec prendre : on dirait « pris », donc c\'est le participe.' : 'Le premier mot est juste. Regarde la fin du participe.';
    }
    for (const u of ordre) for (let p = 0; p < 6; p++) if (u !== 'pc' && u !== 'pq' && simple(v, u, p) === f) {
      if (u !== t && !(simple(v, t, p) === f)) return `Tu as écrit ${TEMPS[u].le}. On demande ${TEMPS[t].le}.`;
    }
    for (let p = 0; p < 6; p++) if (simple(v, t, p) === f) return `Cette forme va avec « ${['je', 'tu', 'il', 'nous', 'vous', 'ils'][p]} ». Ici, qui fait l'action ?`;
    if (t === 'fu' && !Verbes.IRREGULIERS[v]) return `Au futur, garde ${Verbes.FORTS[v] ? 'le verbe renforcé' : 'l\'infinitif entier'}, puis ajoute la terminaison : ${TERMINAISONS.fu}.`;
    if (TERMINAISONS[t]) return `Les terminaisons sont ${TERMINAISONS[t]}. Regarde aussi le début du verbe.`;
    if (famille(v) === 'gecer' && f.startsWith(v.slice(0, -2))) return 'Il manque peut-être de quoi garder le son du « g » ou du « c ».';
    return `Le sujet est « ${pronom(x)} ». Regarde le début, puis la fin du verbe.`;
  }
  /* Une ligne d'explication dans la solution. */
  function raison(v, t, s) {
    const x = SUJETS[s], p = pronom(x), pers = `avec « ${p} »`;
    if (t === 'pc' || t === 'pq') return avecEtre(v) ? `${v} se conjugue avec être : le participe s'accorde avec « ${p} ».` : `avoir ${t === 'pc' ? 'au présent' : 'à l\'imparfait'}, puis le participe « ${participe(v)} ».`;
    return `${TEMPS[t].nom}, ${pers}${x.m !== p && x.p > 1 ? `, car on peut remplacer « ${x.m} » par « ${p} »` : ''}.`;
  }
  const reglesDe = q => [`${q.tp}-${avecEtre(q.v) && (q.tp === 'pc' || q.tp === 'pq') ? 'etre' : famille(q.v)}`];

  /* ---------- Les questions ---------- */
  const enGras = (q, avecRepere = true) => { const j = formeJuste(q.v, q.tp, q.s), a = avant(SUJETS[q.s]), debut = avecRepere ? `${TEMPS[q.tp].repere[q.m || 0]}, ${a}` : maj(a); return h('p', { class: 'phrase-juste' }, debut, h('b', { class: 'juste' }, avecRepere || a ? j : maj(j)), ` ${PHRASES[q.v][q.f][1]}.`); };
  const solutionSimple = q => h('div', {}, enGras(q), h('p', { class: 'sait' }, maj(raison(q.v, q.tp, q.s))));
  const trouDans = (q, etiquette) => cases => h('p', { class: 'phrase-trou' }, `${TEMPS[q.tp].repere[q.m]}, ${avant(SUJETS[q.s])}`, h('span', { class: 'bloc-trou' }, cases[0], etiquette && h('small', {}, etiquette)), ` ${PHRASES[q.v][q.f][1]}.`);
  const champDe = q => ({ accept: ecrites(q.v, q.tp, SUJETS[q.s]), indice: t => indice(t, q.v, q.tp, q.s) });
  const gras = t => h('b', { class: 'temps' }, t);

  const QUESTIONS = {
    conj(q, ctx) {
      const je = SUJETS[q.s].p === 0;
      return { consigne: ['Écris le verbe ', gras(TEMPS[q.tp].au), je ? ', avec son pronom.' : '.'], ...remplir(ctx, { champs: [champDe(q)], accents: ACCENTS, rendu: trouDans(q, je ? `(je, ${q.v})` : `(${q.v})`), solution: () => solutionSimple(q) }), regles: reglesDe(q) };
    },
    voyage(q, ctx) {
      const source = { ...q, s: q.s1, tp: q.tp1 }, je = SUJETS[q.s].p === 0, j = formeJuste(q.v, q.tp1, q.s1), a = avant(SUJETS[q.s1]);
      return { consigne: ['Fais voyager la phrase ', gras(TEMPS[q.tp].au), je ? ', avec « je ».' : '.'], ...remplir(ctx, { champs: [champDe(q)], accents: ACCENTS, rendu: cases => [h('p', { class: 'source' }, `${maj(a + j)} ${PHRASES[source.v][source.f][1]}.`), trouDans(q, '')(cases)], solution: () => solutionSimple(q) }), regles: reglesDe(q) };
    },
    enquete(q, ctx) {
      const m = ctx.memo; let rouge = false;
      const boutons = q.ch.map(t => h('button', { type: 'button', clic: () => { m.tp = t; rouge = false; ctx.sauver(); peindre(); } }, TEMPS[t].nom));
      const peindre = () => boutons.forEach((b, i) => { b.classList.toggle('pris', m.tp === q.ch[i]); b.classList.toggle('faux', rouge && m.tp === q.ch[i]); b.setAttribute('aria-pressed', String(m.tp === q.ch[i])); });
      peindre();
      return {
        consigne: 'Trouve le verbe conjugué. Écris son infinitif et choisis son temps.',
        ...remplir(ctx, {
          champs: [{ accept: [q.v], indice: t => /(er|ir|re|oir)$/.test(bas(t)) ? 'Le bon verbe est celui qui change quand on change de temps.' : 'L\'infinitif, c\'est le nom du verbe : il faut… quoi faire ?' }], accents: ACCENTS,
          rendu: cases => [h('p', { class: 'source' }, `${maj(phrase(q, formeJuste(q.v, q.tp, q.s)))}.`), h('p', { class: 'phrase-trou' }, 'Infinitif : ', cases[0]), h('div', { class: 'choix-temps' }, boutons)],
          autre: () => !m.tp ? { manque: 'Choisis aussi le temps.' } : { faux: m.tp === q.tp ? '' : 'Regarde le temps : l\'action est-elle passée, présente ou à venir ? En un mot ou en deux ?', montrer: () => { rouge = m.tp !== q.tp; peindre(); } },
          solution: () => h('div', {}, enGras(q, false), h('p', { class: 'sait' }, `C'est le verbe ${q.v}, ${TEMPS[q.tp].au}.`))
        }), regles: reglesDe(q)
      };
    },
    chasse(q, ctx) {
      const lignes = q.l.map(l => {
        const juste = formeJuste(l.v, l.tp, l.s), debut = `${TEMPS[l.tp].repere[l.m]}, ${avant(SUJETS[l.s])}`;
        const couper = t => t.match(/[^ ']+'?/g), j = couper(juste), f = couper(l.x || juste);
        const milieu = j.map((mot, i) => (f[i] === mot ? mot : `[${f[i]}|${mot}|${raison(l.v, l.tp, l.s)}]`) + (mot.endsWith('\'') ? '' : ' ')).join('');
        return `${debut}${milieu}${PHRASES[l.v][l.f][1]}.`;
      });
      return { consigne: 'Le robot a pris des notes, avec des erreurs. Touche un mot pour le corriger.', ...corriger(ctx, { lignes, accents: ACCENTS, papier: 'papier robot', solution: () => corrige(lignes) }), regles: q.l.filter(l => l.x).flatMap(reglesDe) };
    },
    recit(q, ctx) {
      const [texte, pourquoi] = RECITS[q.k], bouts = texte.split(/(\{[^}]+\})/), trous = bouts.filter(b => b[0] === '{').map(b => b.slice(1, -1).split('|'));
      const rendu = cases => { let i = 0; return h('p', { class: 'phrase-trou' }, bouts.map(b => b[0] === '{' ? h('span', { class: 'bloc-trou' }, cases[i], h('small', {}, `(${trous[i++][1]})`)) : b)); };
      return {
        consigne: 'Imparfait ou passé composé ? À toi de choisir.',
        ...remplir(ctx, { champs: trous.map(([r]) => ({ accept: [r], indice: t => (r.includes(' ')) !== Fr.net(t).includes(' ') ? 'Est-ce le décor qui dure, ou un événement ?' : 'Le bon temps, mais regarde la fin du verbe.' })), accents: ACCENTS, rendu, solution: () => { let i = 0; return h('div', {}, h('p', { class: 'phrase-juste' }, bouts.map(b => b[0] === '{' ? h('b', { class: 'juste' }, trous[i++][0]) : b)), h('p', { class: 'sait' }, pourquoi)); } }), regles: ['recit']
      };
    },
    stele(q, ctx) {
      const lignes = ['je', 'tu', 'elle', 'nous', 'vous', 'ils'].map(m => SUJETS.findIndex(s => s.m === m)), formes = lignes.map(s => Verbes.formes(q.v, q.tp, SUJETS[s]));
      const nom = i => i ? SUJETS[lignes[i]].m : voyelle(formes[0][0]) ? 'j\'' : 'je';
      const table = cases => h('div', { class: 'stele' }, cases.map((c, i) => h('div', {}, h('span', {}, nom(i)), c)));
      return { consigne: ['La stèle : grave ', h('b', {}, q.v), ' ', gras(TEMPS[q.tp].au), ', en entier.'], effacer: true, ...remplir(ctx, { champs: formes.map((f, i) => ({ accept: f, indice: t => indice(i ? t : nom(0) + (i || nom(0) === 'je' ? ' ' : '') + t, q.v, q.tp, lignes[i]) })), accents: ACCENTS, rendu: table, solution: () => table(formes.map(f => h('b', { class: 'juste' }, f[0]))) }), regles: reglesDe(q) };
    }
  };

  /* ---------- Vérifier une question venue de la sauvegarde ---------- */
  const entier = (n, max) => Number.isInteger(n) && n >= 0 && n < max;
  const base = q => typeof q.v === 'string' && Object.hasOwn(PHRASES, q.v) && typeof q.tp === 'string' && Object.hasOwn(TEMPS, q.tp);
  const action = q => base(q) && entier(q.s, SUJETS.length) && entier(q.f, PHRASES[q.v].length) && (q.m === undefined || entier(q.m, TEMPS[q.tp].repere.length));
  const valide = q => {
    if (q.t === 'conj') return action(q) && q.m !== undefined;
    if (q.t === 'voyage') return action(q) && q.m !== undefined && entier(q.s1, SUJETS.length) && typeof q.tp1 === 'string' && Object.hasOwn(TEMPS, q.tp1);
    if (q.t === 'enquete') return action(q) && Array.isArray(q.ch) && q.ch.length > 1 && q.ch.length < 7 && q.ch.includes(q.tp) && q.ch.every(t => typeof t === 'string' && Object.hasOwn(TEMPS, t));
    if (q.t === 'chasse') return Array.isArray(q.l) && q.l.length === 3 && q.l.every(l => l && action(l) && l.m !== undefined && (l.x === '' || fausses(l.v, l.tp, l.s).includes(l.x))) && q.l.some(l => l.x);
    if (q.t === 'stele') return base(q);
    return q.t === 'recit' && entier(q.k, RECITS.length);
  };
  const copie = q => { const r = { t: q.t }; ['v', 'tp', 's', 'f', 'm', 's1', 'tp1', 'k'].forEach(k => { if (q[k] !== undefined) r[k] = q[k]; }); if (q.ch) r.ch = [...q.ch]; if (q.l) r.l = q.l.map(l => ({ v: l.v, tp: l.tp, s: l.s, f: l.f, m: l.m, x: l.x })); return r; };
  const autre = q => q.t === 'conj' || q.t === 'voyage' || q.t === 'enquete' ? conj(q.v, q.tp, q.tp === 'ps' ? [2, 5] : null, [q.s]) : q.t === 'chasse' ? chasse([...new Set([...q.l.map(l => l.v), 'trouver', 'manger', 'prendre'])], q.l.map(l => l.tp), q.l.some(l => l.tp === 'ps') ? [2, 5] : null) : copie(q);

  /* ---------- Les points à réviser ---------- */
  const NOMS = { er: 'verbes en -er', gecer: 'nager, lancer', ir: 'finir et les verbes en -ir', change: 'appeler, jeter, nettoyer', etre: 'avec être (elle est venue)' };
  const REGLES = { recit: 'Imparfait ou passé composé' }, VERBES_DE = {};
  ESCALES.forEach(e => e.temps.forEach(tp => e.verbes.forEach(v => { const id = reglesDe({ v, tp })[0]; REGLES[id] = `${maj(TEMPS[tp].nom)} : ${NOMS[id.slice(3)] || id.slice(3)}`; (VERBES_DE[id] ??= new Set()).add(v); })));
  const revoir = dues => dues.filter(id => id === 'recit' || VERBES_DE[id]).slice(0, 10).map((id, i) => {
    if (id === 'recit') return { t: 'recit', k: Math.floor(Math.random() * RECITS.length) };
    const tp = id.slice(0, 2), v = hasard([...VERBES_DE[id]]), P = tp === 'ps' ? [2, 5] : null;
    return i % 3 === 2 && tp !== 'ps' ? voyage(v, tp, ['pr', 'im', 'fu', 'pc'], P) : conj(v, tp, P);
  });

  const tableau = (v, t) => { const s = ['je', 'tu', 'elle', 'nous', 'vous', 'ils'].map(m => SUJETS.find(x => x.m === m)); return h('div', { class: 'tableau' }, [0, 3, 1, 4, 2, 5].map(i => { const f = Verbes.formes(v, t, s[i])[0]; return h('span', {}, i ? s[i].m + ' ' : voyelle(f) ? 'j\'' : 'je ', h('b', {}, f)); })); };

  ESCALES.forEach(e => {
    e.fabriquer = () => fabriquer(e);
    e.lecon = () => [e.regle.map(r => h('p', {}, r)), e.modele && (e.personnes ? h('div', { class: 'tableau' }, h('span', {}, 'il ', h('b', {}, simple(e.modele[0], e.modele[1], 2))), h('span', {}, 'ils ', h('b', {}, simple(e.modele[0], e.modele[1], 5)))) : tableau(...e.modele))];
  });
  const photo = e => h('figure', { class: 'souvenir' }, dessin(decorDe(e, true)), h('figcaption', {}, h('b', {}, e.titre), h('p', {}, e.fait)));

  window.JEU = Fr.jeu({
    cle: Parties.cle('expedition-temps-v1'), titre: 'L\'expédition du temps', sousTitre: 'La machine est réparée. À toi de voyager, sans te tromper de temps.', retour: ['conjugaison.html', '← Les Aventuriers du Temps'],
    etapes: ESCALES, regles: REGLES, decor: e => decorDe(e), vignette: vignetteDe, valide, copie, autre, revoir,
    question: (q, ctx) => QUESTIONS[q.t](q, ctx), page: photo, recompense: photo,
    mots: { niveau: 'Voyage', etapes: 'Escales validées', commencer: 'Partir', suivante: 'Escale suivante', reprendre: 'Reprendre l\'escale', ronde: 'Le journal de bord', reprendreRonde: 'Reprendre le journal de bord', finRonde: 'Le journal est à jour', album: 'Mon album de voyage', reussi: 'Escale validée', presque: 'La machine tousse un peu', refaire: 'Il faut 70 % de réussite pour repartir. Relis la règle, puis retente l\'escale, aujourd\'hui ou demain : les phrases seront différentes.' },
    parents: () => [h('h2', {}, 'Ce qu\'on y travaille'), h('p', {}, 'CE2 : être, avoir, les verbes en -er et huit verbes irréguliers (faire, aller, dire, venir, pouvoir, voir, vouloir, prendre), au présent, à l\'imparfait, au futur et au passé composé. CM1 : les verbes comme finir, l\'accord du participe avec être, le choix entre imparfait et passé composé. CM2 : le passé simple et le plus-que-parfait.'),
      h('p', {}, 'Le découpage suit les programmes du ', h('a', { href: 'https://education.gouv.fr/sites/default/files/ensel135_annexe3.pdf', target: '_blank', rel: 'noopener' }, 'cycle 2'), ' et du ', h('a', { href: 'https://education.gouv.fr/sites/default/files/ensel620_annexe1.pdf', target: '_blank', rel: 'noopener' }, 'cycle 3'), '. Toutes les escales sont ouvertes : on peut prendre de l\'avance.')]
  });
  window.JEU.outils = { fausses, indice, formeJuste, tirer, fabriquer, valide, copie, revoir, decorDe };
})();
