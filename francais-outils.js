/* Outils communs aux deux jeux de français : « L'expédition du temps » (expedition-*.js) et « La gazette du refuge » (gazette-*.js).
 *
 * Chaque jeu décrit ses étapes et ses questions, puis appelle Fr.jeu(config). Ce fichier s'occupe du reste :
 * la sauvegarde, la reprise, l'enchaînement des questions, les révisions au rythme d'Anki (clinique-rythme.js) et les écrans communs.
 *
 * Règle commune de correction : 1re erreur, on dit seulement qu'il y en a une ; 2e, on montre où et on aide ; 3e, la solution. */
const Fr = (() => {
  const JOUR = 86400000, app = document.getElementById('app');

  /* ---------- Affichage (jamais de HTML venant d'une saisie) ---------- */
  function h(nom, props, ...enfants) {
    const e = document.createElement(nom);
    for (const k in props || {}) {
      if (k === 'clic') e.addEventListener('click', props[k]);
      else if (k === 'class') e.className = props[k];
      else if (props[k] !== null && props[k] !== undefined && props[k] !== false) e.setAttribute(k, props[k]);
    }
    enfants.flat(3).forEach(c => { if (c !== null && c !== undefined && c !== false && c !== '') e.append(typeof c === 'string' ? insecables(c) : c); });
    return e;
  }
  const insecables = t => t.replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0').replace(/(\d) (kg|g|km|m|cm|ans)(?!\p{L})/gu, '$1\u00a0$2');
  /* `code` vient toujours des dessins du jeu. */
  function dessin(code) { const d = document.createElement('div'); d.innerHTML = code; return d.firstElementChild; }
  /* Le cadre exact d'un dessin d'animal, mesuré une fois. */
  const cadres = {};
  function cadre(nom, o = {}) {
    if (!cadres[nom]) {
      const t = dessin(`<svg style="position:absolute;visibility:hidden" stroke-width="4"><g>${DESSINS[nom](o)}</g></svg>`);
      document.body.append(t); const b = t.firstElementChild.getBBox(); t.remove();
      cadres[nom] = { x: b.x - 4, y: b.y - 4, l: b.width + 8, h: b.height + 8 };
    }
    return cadres[nom];
  }
  function vignette(nom, o = {}, classe = 'vignette') {
    const b = cadre(nom, o), c = Math.max(b.l, b.h);
    return `<svg viewBox="${b.x + b.l / 2 - c / 2} ${b.y + b.h / 2 - c / 2} ${c} ${c}" class="${classe}" aria-hidden="true" stroke="${ENCRE}" stroke-width="${(4 * c / 170).toFixed(1)}" stroke-linejoin="round" stroke-linecap="round">${DESSINS[nom](o)}</svg>`;
  }
  /* L'animal posé au sol : centré sur x, les pattes sur y, dans une place donnée. */
  function poser(nom, o, x, y, large, haut) {
    const b = cadre(nom, o), t = Math.min(large / b.l, haut / b.h);
    return `<g transform="translate(${x - (b.x + b.l / 2) * t} ${y - (b.y + b.h) * t}) scale(${t})">${DESSINS[nom](o)}</g>`;
  }
  const pluriel = (n, un, des) => `${n} ${n > 1 ? des : un}`;
  const hasard = l => l[Math.floor(Math.random() * l.length)];
  const melanger = t => { const r = [...t]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };

  /* ---------- Voix ---------- */
  const synth = window.speechSynthesis;
  const voix = () => synth ? synth.getVoices().filter(v => v.lang.toLowerCase().startsWith('fr')) : [];
  function dire(texte) {
    if (!synth) return;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(texte), v = voix();
    u.lang = 'fr-FR'; u.rate = .8;
    const choix = v.find(x => x.lang.replace('_', '-') === 'fr-FR') || v[0];
    if (choix) u.voice = choix;
    synth.speak(u);
  }

  /* ---------- Comparer ---------- */
  const net = t => t.normalize('NFC').replace(/[’ʼ]/g, "'").replace(/\s+/g, ' ').replace(/' /g, "'").trim();
  const bas = t => net(t).toLowerCase().replace(/œ/g, 'oe');
  const sansAccent = t => bas(t).normalize('NFD').replace(/\p{M}/gu, '');
  const memes = (a, b) => bas(a) === bas(b);

  /* ---------- Clavier sans correcteur ni suggestions, qui donneraient la réponse ---------- */
  function clavier(rangsAccents, ed, valider) {
    const t = c => h('button', { type: 'button', clic: () => ed.taper(c) }, c), rang = (l, c) => h('div', { class: c }, [...l].map(t));
    const el = h('div', { class: 'lettres' }, rangsAccents.map(r => rang(r, 'accents')), rang('azertyuiop'), rang('qsdfghjklm'),
      h('div', {}, [..."wxcvbn'-"].map(t), h('button', { type: 'button', class: 'large', 'aria-label': 'Effacer', clic: () => ed.effacer() }, '⌫')),
      h('div', {}, Curseur.fleches(ed), h('button', { type: 'button', class: 'espace', clic: () => ed.taper(' ') }, 'espace'), h('button', { type: 'button', class: 'espace ok', clic: valider }, 'Valider')));
    el.touche = k => { if (k === 'Enter') valider(); else if (k === 'Backspace') ed.effacer(); else if (/^[\p{L}'’\- ]$/u.test(k)) ed.taper(k); else return Curseur.touche(ed, k); return true; };
    return el;
  }
  const espaces = t => t.replace(/^ +/, '').replace(/ {2,}/g, ' ');
  const TOUS_ACCENTS = ['éèêëàâ', 'îïôûùçœ'];

  const zoneMessage = () => h('p', { class: 'message', 'aria-live': 'polite' });
  const annoncer = (z, t) => { z.replaceChildren(insecables(t)); };
  const note = ctx => ctx.memo.e || ctx.memo.aide ? 2 : 3;
  const rater = ctx => { ctx.memo.e = (ctx.memo.e || 0) + 1; ctx.sauver(); return ctx.memo.e; };

  /* ---------- Des cases à remplir ----------
   * champs : [{ accept: [réponses justes], indice: saisie => aide, base: mot donné }]
   * rendu  : cases => ce qui s'affiche autour des cases ; solution : () => ce qui s'affiche à la fin. */
  function remplir(ctx, { champs, rendu, accents = TOUS_ACCENTS, solution, autre }) {
    const m = ctx.memo, message = zoneMessage(), seul = champs.length === 1;
    if (!Array.isArray(m.r) || m.r.length !== champs.length) m.r = champs.map(() => '');
    let actif = Math.max(0, m.r.findIndex(r => !r));
    const juste = i => champs[i].accept.some(a => memes(a, m.r[i]));
    const cases = champs.map((c, i) => h('button', { type: 'button', class: 'trou', clic: ev => { if (i === actif) ed.placer(ev); else { actif = i; peindre(); } } }));
    let faux = new Set();
    function peindre() {
      cases.forEach((b, i) => {
        if (i === actif) ed.peindre(b); else b.textContent = m.r[i];
        b.classList.toggle('actif', i === actif); b.classList.toggle('faux', faux.has(i));
        b.setAttribute('aria-label', `Case ${i + 1}${m.r[i] ? ', ' + m.r[i] : ', vide'}`);
      });
    }
    const ed = Curseur.creer({ lire: () => m.r[actif], ecrire: v => { m.r[actif] = v; faux.delete(actif); ctx.sauver(); }, maj: peindre, max: 40, propre: espaces, cle: () => actif });
    function valider() {
      const vide = m.r.findIndex(r => !r.trim());
      if (vide >= 0) {
        if (!m.r[actif].trim()) annoncer(message, seul ? 'Écris ta réponse, puis touche Valider.' : 'Il reste des cases vides.');
        actif = vide; peindre(); return;
      }
      const suite = autre ? autre() : null; // une condition de plus, comme le sujet à montrer
      if (suite && suite.manque) { annoncer(message, suite.manque); return; }
      const f = champs.map((c, i) => i).filter(i => !juste(i));
      if (!f.length && !(suite && suite.faux)) { ctx.fini(note(ctx), solution && solution()); return; }
      const e = rater(ctx);
      if (e >= 3) { ctx.fini(1, solution && solution()); return; }
      if (e === 1) { annoncer(message, seul && !suite ? 'Ce n\'est pas encore juste. Relis bien.' : 'Il y a au moins une erreur. Relis tout.'); return; }
      faux = new Set(f);
      if (f.length) { actif = f[0]; const s = m.r[actif], c = champs[actif]; annoncer(message, c.accept.some(a => sansAccent(a) === sansAccent(s)) ? 'Toutes les lettres y sont. Regarde les accents.' : c.indice ? c.indice(s) : 'Regarde la case rouge.'); }
      else annoncer(message, suite.faux);
      if (suite && suite.montrer) suite.montrer();
      peindre();
    }
    const cl = clavier(accents, ed, valider);
    peindre();
    return { haut: [rendu(cases), message], bas: cl, touche: cl.touche };
  }

  /* ---------- Un texte à corriger ----------
   * lignes : phrases où « [faux|juste|pourquoi] » marque une erreur. On touche un mot, puis on corrige la lettre qui ne va pas. */
  function lireErreurs(phrase) {
    return phrase.split(/(\[[^\]]+\])/).flatMap(s => {
      if (s[0] === '[') { const [f, j, p] = s.slice(1, -1).split('|'); return [{ mot: f, juste: j, pourquoi: p }]; }
      return (s.match(/aujourd'hui|[\p{L}]+(?:-[\p{L}]+)*['’]?|[^\p{L}]+/giu) || []).map(x => /\p{L}/u.test(x) ? { mot: x, juste: x } : { signe: x });
    });
  }
  function corriger(ctx, { lignes, accents = TOUS_ACCENTS, solution, papier = 'papier' }) {
    const m = ctx.memo, message = zoneMessage(), textes = lignes.map(lireErreurs), mots = textes.flat().filter(x => x.mot);
    if (!m.c || typeof m.c !== 'object' || Array.isArray(m.c)) m.c = {};
    let actif = -1, visibles = new Set();
    const ecrit = i => i in m.c ? m.c[i] : mots[i].mot;
    const juste = i => memes(ecrit(i), mots[i].juste);
    let n = 0;
    const boutons = [], blocs = textes.map(l => h('p', {}, l.map(x => {
      if (x.signe) return document.createTextNode(insecables(x.signe));
      const i = n++, b = h('button', { type: 'button', class: 'mot', clic: ev => { if (i === actif) ed.placer(ev); else choisir(i); } });
      boutons.push(b); x.i = i; return b;
    })));
    function peindre() {
      boutons.forEach((b, i) => { if (i === actif) ed.peindre(b); else b.textContent = ecrit(i) || '\u00a0'; b.classList.toggle('actif', i === actif); b.classList.toggle('change', i in m.c); });
      blocs.forEach((p, k) => p.classList.toggle('louche', visibles.has(k)));
    }
    const ranger = () => { if (actif >= 0 && actif in m.c && (!m.c[actif].trim() || m.c[actif] === mots[actif].mot)) delete m.c[actif]; };
    function choisir(i) { ranger(); actif = i; message.replaceChildren(); peindre(); }
    const personne = () => { if (actif < 0) annoncer(message, 'Touche d\'abord le mot que tu veux corriger.'); return actif < 0; };
    const ed = Curseur.creer({ lire: () => actif < 0 ? '' : ecrit(actif), ecrire: v => { m.c[actif] = v; ctx.sauver(); }, maj: peindre, max: 26, cle: () => actif, ferme: personne });
    function valider() {
      ranger(); actif = -1; peindre();
      const f = mots.map((x, i) => i).filter(i => !juste(i));
      if (!f.length) { ctx.fini(note(ctx), solution()); return; }
      if (!Object.keys(m.c).length) { annoncer(message, 'Tu n\'as encore rien corrigé. Il y a au moins une erreur.'); return; }
      const e = rater(ctx);
      if (e >= 3) { ctx.fini(1, solution()); return; }
      if (e === 1) { annoncer(message, 'Ce n\'est pas encore parfait. Relis tout, mot après mot.'); return; }
      visibles = new Set(textes.map((l, k) => l.some(x => x.mot && f.includes(x.i)) ? k : -1).filter(k => k >= 0));
      const gates = f.filter(i => memes(mots[i].mot, mots[i].juste)).length;
      annoncer(message, `Il reste ${pluriel(f.length, 'erreur', 'erreurs')}, dans ${visibles.size > 1 ? 'les phrases marquées' : 'la phrase marquée'}.${gates ? ' Attention, tu as changé un mot qui était juste.' : ''}`);
      peindre();
    }
    const cl = clavier(accents, ed, valider);
    peindre();
    return { haut: [h('div', { class: papier }, blocs), message], bas: cl, touche: cl.touche };
  }
  /* Le même texte, corrigé, avec les raisons. */
  function corrige(lignes, tout) {
    const textes = lignes.map(lireErreurs);
    return h('div', {}, h('div', { class: 'texte-juste' }, textes.map(l => h('p', {}, l.map(x => x.signe ? document.createTextNode(insecables(x.signe)) : x.pourquoi !== undefined || x.mot !== x.juste ? h('b', { class: 'juste' }, x.juste) : document.createTextNode(x.mot))))),
      tout !== false && h('ul', { class: 'raisons' }, textes.flat().filter(x => x.pourquoi).map(x => h('li', {}, h('b', {}, x.juste), ' : ' + x.pourquoi))));
  }

  /* ---------- Une phrase à écrire : dictée, ou copie de mémoire si l'appareil ne parle pas ---------- */
  function dictee(ctx, { phrase, solution }) {
    const m = ctx.memo, message = zoneMessage(), zone = h('div', { class: 'saisie phrase', 'aria-live': 'polite', 'aria-label': 'Ta phrase' });
    if (typeof m.p !== 'string') m.p = '';
    const mots = t => bas(t).replace(/[^\p{L}'\- ]/gu, ' ').split(/\s+/).filter(Boolean), but = mots(phrase);
    let rouges = [], minuteur = null; // rouges : un booléen par mot écrit
    const ecrits = t => t.split(/ +/).filter(Boolean);
    const peindre = () => {
      const l = [...m.p]; let k = -1;
      const motDe = l.map((c, i) => c === ' ' ? -1 : (!i || l[i - 1] === ' ') ? ++k : k);
      ed.peindre(zone, { classe: i => motDe[i] >= 0 && rouges[motDe[i]] ? 'faux' : '' });
    };
    /* Un mot corrigé n'est plus rouge ; les autres le restent, pour pouvoir y revenir. */
    const ecrire = v => {
      const a = ecrits(m.p), b = ecrits(v); let d = 0, f = 0;
      while (d < a.length && d < b.length && a[d] === b[d]) d++;
      while (f < a.length - d && f < b.length - d && a[a.length - 1 - f] === b[b.length - 1 - f]) f++;
      rouges = [...a.map((_, i) => !!rouges[i]).slice(0, d), ...Array(b.length - d - f).fill(false), ...a.map((_, i) => !!rouges[i]).slice(a.length - f)];
      m.p = v; ctx.sauver();
    };
    const ed = Curseur.creer({ lire: () => m.p, ecrire, maj: peindre, max: 160, propre: espaces });
    ed.brancher(zone);
    const cacher = () => { clearTimeout(minuteur); modele.hidden = true; cl.hidden = false; };
    const modele = h('div', { class: 'modele', hidden: '' }, h('p', {}, phrase), h('button', { type: 'button', class: 'discret', clic: () => cacher() }, 'Je l\'ai en tête, cache-la'));
    const lire = () => { m.vue = (m.vue || 0) + 1; if (m.vue > 1) m.aide = 1; ctx.sauver(); modele.hidden = false; cl.hidden = true; minuteur = setTimeout(cacher, 12000); };
    function valider() {
      const s = mots(m.p);
      if (!s.length) { annoncer(message, 'Écoute la phrase, puis écris-la en entier.'); return; }
      if (s.join(' ') === but.join(' ')) { ctx.fini(note(ctx), solution()); return; }
      const e = rater(ctx);
      if (e >= 3) { ctx.fini(1, solution()); return; }
      if (e === 1) { annoncer(message, s.length === but.length ? 'Ce n\'est pas encore juste. Relis chaque accord.' : `La phrase a ${but.length} mots. La tienne en a ${s.length}.`); return; }
      rouges = alignes(s, but).map(x => !x); peindre(); annoncer(message, 'Regarde les mots rouges, et ce qui manque autour.');
    }
    const cl = clavier(TOUS_ACCENTS, ed, valider);
    peindre();
    return { haut: [h('div', { class: 'sons' }, synth && h('button', { type: 'button', clic: () => dire(phrase) }, '🔊 Écouter'), h('button', { type: 'button', clic: lire }, '👁 Lire 12 secondes')), modele, zone, message], bas: cl, touche: k => modele.hidden ? cl.touche(k) : false };
  }
  /* Quels mots de `a` se retrouvent dans `b`, dans l'ordre ? */
  function alignes(a, b) {
    const t = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
    for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) t[i][j] = a[i] === b[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
    const r = []; let i = 0, j = 0;
    while (i < a.length) { if (j < b.length && a[i] === b[j]) { r.push(true); i++; j++; } else if (j < b.length && t[i][j + 1] >= t[i + 1][j]) j++; else { r.push(false); i++; } }
    return r;
  }

  /* ---------- Le moteur ---------- */
  function jeu(C) {
    const vide = () => ({ parties: {}, finis: {}, regles: {}, ronde: null });
    let etat = vide(), sauvegardeOk = true, touche = null;
    const ent = (n, a, b) => Number.isInteger(n) && n >= a && n <= b;
    const etape = id => C.etapes.find(e => e.id === id);
    const memoSur = (m, f = 0) => m === null || typeof m === 'number' || typeof m === 'string' && m.length < 170 || f < 3 && typeof m === 'object' && Object.keys(m).length < 90 && Object.values(m).every(x => memoSur(x, f + 1));
    const serie = s => s && typeof s === 'object' && Array.isArray(s.file) && s.file.length && s.file.length < 60 && s.file.every(q => q && typeof q === 'object' && C.valide(q)) && ent(s.i, 0, s.file.length - 1)
      ? { file: s.file.map(q => ({ ...C.copie(q), ...(q.r ? { r: 1 } : {}) })), i: s.i, memo: s.memo && typeof s.memo === 'object' && memoSur(s.memo) ? s.memo : {}, notes: Array.isArray(s.notes) ? s.notes.filter(n => ent(n, 1, 3)).slice(0, 60) : [] } : null;
    /* Ne garde que ce qui a la bonne forme : la sauvegarde peut venir d'un lien. */
    function nettoyer(b) {
      const e = vide();
      if (!b || typeof b !== 'object') return e;
      C.etapes.forEach(({ id }) => {
        if (b.finis && ent(b.finis[id], 1, 100)) e.finis[id] = b.finis[id];
        const s = b.parties && serie(b.parties[id]); if (s) e.parties[id] = s;
      });
      Object.keys(C.regles).forEach(id => { const m = b.regles && Object.hasOwn(b.regles, id) ? b.regles[id] : null; if (m && m.s > 0 && m.s <= 36500 && m.d >= 1 && m.d <= 10 && ent(m.vu, 0, 9e6)) e.regles[id] = { s: m.s, d: m.d, vu: m.vu }; });
      e.ronde = serie(b.ronde);
      return e;
    }
    const sauver = () => { try { localStorage.setItem(C.cle, JSON.stringify(etat)); sauvegardeOk = true; } catch (e) { sauvegardeOk = false; } };

    const aujourdhui = () => { const d = new Date(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / JOUR); };
    const echeance = m => m.vu + Rythme.intervalle(m.s);
    const dues = () => Object.keys(etat.regles).filter(id => echeance(etat.regles[id]) <= aujourdhui()).sort((a, b) => echeance(etat.regles[a]) - echeance(etat.regles[b]));
    /* Un seul effet par jour : réussir deux fois n'espace pas davantage, se tromper deux fois non plus. */
    function noter(id, n) {
      const m = etat.regles[id], j = aujourdhui();
      if (m && m.vu === j && (n > 1 || m.s < 1)) return;
      etat.regles[id] = { ...Rythme.suivant(m, m ? Math.max(0, j - m.vu) : 0, n), vu: j };
    }

    function afficher(classe, ...enfants) {
      touche = null; if (synth) synth.cancel();
      app.className = classe; app.replaceChildren(...enfants.flat(3).filter(Boolean)); window.scrollTo(0, 0);
    }
    document.addEventListener('keydown', e => {
      if (!touche || e.ctrlKey || e.metaKey || e.altKey || /^(TEXTAREA|INPUT)$/.test(e.target.tagName)) return;
      if (/^(Enter| )$/.test(e.key) && /^(BUTTON|A|SUMMARY)$/.test(e.target.tagName) && !e.target.closest('.lettres, .trou, .mot')) return;
      if (touche(e.key)) e.preventDefault();
    });

    /* ---------- Accueil ---------- */
    function accueil() {
      if (Mission.rentrer()) return;
      const enCours = C.etapes.find(e => etat.parties[e.id]), suivante = enCours || C.etapes.find(e => !etat.finis[e.id]), d = dues(), actions = [];
      if (suivante) {
        const s = etat.parties[suivante.id];
        actions.push(h('button', { class: 'principal', clic: () => ouvrir(suivante) }, h('b', {}, s ? C.mots.reprendre : Object.keys(etat.finis).length ? C.mots.suivante : C.mots.commencer), h('small', {}, `${C.etapes.indexOf(suivante) + 1}. ${suivante.titre}${s ? ` · question ${s.i + 1} sur ${s.file.length}` : ''}`)));
      }
      if (etat.ronde || d.length) actions.push(h('button', { class: suivante ? 'second' : 'principal', clic: ronde }, h('b', {}, etat.ronde ? C.mots.reprendreRonde : C.mots.ronde), h('small', {}, etat.ronde ? `Question ${etat.ronde.i + 1} sur ${etat.ronde.file.length}` : `${pluriel(d.length, 'point', 'points')} à revoir avant de l'oublier`)));
      const fait = Object.keys(etat.finis).length;
      afficher('accueil', h('div', { class: 'barre' }, h('a', { class: 'bouton discret', href: C.retour[0] }, C.retour[1])),
        dessin(C.decor(suivante || C.etapes[C.etapes.length - 1])), h('h1', {}, C.titre), h('p', { class: 'note' }, C.sousTitre),
        !sauvegardeOk && h('p', { class: 'carte' }, 'Attention : ce navigateur n\'enregistre pas la partie. Essaie sans la navigation privée.'),
        h('div', { class: 'actions' }, actions, fait > 0 && h('button', { clic: album }, `${C.mots.album} (${fait} sur ${C.etapes.length})`)),
        ['CE2', 'CM1', 'CM2'].map(n => [h('h2', {}, `${C.mots.niveau} ${n}`), h('div', { class: 'liste' }, C.etapes.filter(e => e.niveau === n).map(e => {
          const s = etat.parties[e.id], f = etat.finis[e.id];
          return h('button', { class: `pas${e === suivante ? ' conseil' : ''}`, clic: () => ouvrir(e) }, dessin(C.vignette(e)), h('b', {}, `${C.etapes.indexOf(e) + 1}. ${e.titre}`), h('small', {}, e.sous),
            h('span', { class: `etat${f ? ' fait' : ''}` }, f ? '✓' : s ? `${s.i} / ${s.file.length}` : ''));
        }))]),
        h('button', { class: 'discret', clic: parents }, 'Pour les parents'));
    }

    /* ---------- Une étape ---------- */
    const lecon = e => h('div', { class: 'lecon' }, e.lecon());
    function ouvrir(e) {
      if (etat.parties[e.id]) { question(e.id); return; }
      afficher('ouverture', h('div', { class: 'barre' }, h('button', { clic: accueil }, '← Retour'), h('span', { class: 'titre-etape' }, `${C.mots.niveau} ${e.niveau}`)),
        h('h1', {}, e.titre), lecon(e), h('button', { class: 'principal', clic: () => { etat.parties[e.id] = { file: e.fabriquer(), i: 0, memo: {}, notes: [] }; sauver(); question(e.id); } }, 'J\'y vais'));
    }
    function ronde() {
      if (!etat.ronde) { const file = C.revoir(dues()); if (!file.length) { accueil(); return; } etat.ronde = { file, i: 0, memo: {}, notes: [] }; sauver(); }
      question(null);
    }
    function question(id) {
      const s = id ? etat.parties[id] : etat.ronde, e = id && etape(id);
      if (!s) { accueil(); return; }
      const q = s.file[s.i];
      let termine = false;
      const ctx = { memo: s.memo, sauver, fini };
      const vue = C.question(q, ctx), haut = h('div', { class: 'haut' }, vue.haut), bas1 = h('div', { class: 'bas' }, vue.bas);
      const aide = e && h('details', { class: 'aide' }, h('summary', {}, 'Revoir la règle'), lecon(e));
      if (aide) aide.addEventListener('toggle', () => { if (aide.open && !termine) { s.memo.aide = 1; sauver(); } });
      afficher(`question t-${q.t}`, h('div', { class: 'barre' }, h('button', { clic: () => quitter(id) }, 'Quitter'), h('span', { class: 'titre-etape' }, e ? e.titre : C.mots.ronde)),
        h('div', { class: 'fil', role: 'img', 'aria-label': `Question ${s.i + 1} sur ${s.file.length}` }, h('i', { style: `width:${100 * s.i / s.file.length}%` })),
        h('p', { class: 'consigne' }, q.r && h('span', { class: 'retour' }, 'Deuxième chance'), vue.consigne), h('div', { class: 'plateau' }, haut, bas1), aide);
      touche = k => termine ? false : vue.touche(k);

      /* n : 3 du premier coup, 2 corrigé ou avec la règle, 1 solution montrée. */
      function fini(n, solution) {
        if (termine) return;
        termine = true;
        if (!q.r) s.notes.push(n);
        Mission.eclat([0, 0, .6, 1][n]);
        vue.regles.forEach(r => { if (Object.hasOwn(C.regles, r)) noter(r, n); });
        // Une question ratée revient une fois, à la fin, avec d'autres mots quand c'est possible.
        if (n === 1 && !q.r) s.file.push({ ...C.autre(q), r: 1 });
        // On avance tout de suite dans la sauvegarde : fermer la page ici ne refait pas la question.
        const fin = s.i + 1 >= s.file.length, points = s.notes.reduce((t, x) => t + [0, 0, .5, 1][x], 0) / s.notes.length;
        if (fin) { if (id) { if (points >= .7) etat.finis[id] = Math.max(etat.finis[id] || 0, Math.round(points * 100)); delete etat.parties[id]; } else etat.ronde = null; } else { s.i++; s.memo = {}; }
        sauver();
        const suite = () => { if (fin) (id ? bilan(e, s.notes, points >= .7) : finRonde(s.notes)); else question(id); };
        haut.inert = true; if (aide) aide.remove(); app.classList.add('finie');
        if (n > 1 || vue.effacer) haut.replaceChildren(); else haut.querySelectorAll('.message').forEach(x => x.remove());
        const carte = h('div', { class: `verdict n${n}`, tabindex: '-1' }, h('p', {}, h('b', {}, n === 1 ? 'Regarde la solution.' : n === 2 ? 'Tu as trouvé, en cherchant.' : ['C\'est juste.', 'Exact.', 'Oui, c\'est ça.'][s.i % 3])), solution,
          n === 1 && !q.r && h('p', { class: 'note' }, 'Cette question reviendra à la fin.'), h('button', { type: 'button', class: 'principal', clic: suite }, 'Continuer'));
        bas1.replaceChildren(carte); carte.scrollIntoView({ block: 'nearest' });
        setTimeout(() => { if (carte.isConnected) touche = k => k === 'Enter' && (suite(), true); }, 250);
      }
    }
    function quitter(id) {
      const s = id ? etat.parties[id] : etat.ronde;
      if (!s) { accueil(); return; }
      afficher('', h('h1', {}, 'Faire une pause ?'), h('p', { class: 'note' }, `${id ? etape(id).titre : C.mots.ronde} · question ${s.i + 1} sur ${s.file.length}`),
        h('div', { class: 'actions' }, h('button', { class: 'principal', clic: () => question(id) }, 'Continuer'), h('button', { clic: accueil }, 'Quitter et garder ma partie'),
          h('button', { clic: () => { if (id) delete etat.parties[id]; else etat.ronde = null; sauver(); accueil(); } }, 'Quitter et effacer cette partie')));
    }
    const compte = notes => { const p = notes.filter(n => n === 3).length, c = notes.filter(n => n === 2).length; return `${p} sur ${notes.length} du premier coup${c ? `, ${c} en cherchant` : ''}.`; };
    function bilan(e, notes, ok) {
      const suivante = C.etapes.find(x => !etat.finis[x.id]);
      afficher('bilan', h('h1', {}, ok ? C.mots.reussi : C.mots.presque), h('p', {}, compte(notes)), ok ? C.recompense(e) : h('p', { class: 'carte' }, C.mots.refaire),
        h('div', { class: 'actions' }, h('button', { class: 'principal', clic: accueil }, Mission.mode === 'suite' ? 'Rentrer au refuge' : 'Retour'), ok && suivante && h('button', { clic: () => ouvrir(suivante) }, `Continuer : ${suivante.titre}`), !ok && h('button', { clic: () => ouvrir(e) }, 'Rejouer maintenant')),
        ok && h('p', { class: 'note' }, 'C\'est un bon moment pour s\'arrêter. Tout est gardé.'));
    }
    function finRonde(notes) {
      afficher('bilan', h('h1', {}, C.mots.finRonde), h('p', {}, compte(notes)), h('p', { class: 'note' }, 'Ce que tu sais bien reviendra dans longtemps. Ce que tu as oublié reviendra très bientôt.'), h('button', { class: 'principal', clic: accueil }, 'Retour'));
    }
    function album() {
      afficher('album', h('div', { class: 'barre' }, h('button', { clic: accueil }, '← Retour')), h('h1', {}, C.mots.album), C.etapes.filter(e => etat.finis[e.id]).map(e => C.page(e)));
    }

    /* ---------- Changer d'appareil : la partie voyage dans l'adresse, après le « # », jamais vers un serveur ---------- */
    const flux = (octets, f) => new Response(new Blob([octets]).stream().pipeThrough(f)).arrayBuffer().then(b => new Uint8Array(b));
    async function versLien() {
      const leger = { ...etat, ronde: null, parties: Object.fromEntries(Object.entries(etat.parties).map(([k, s]) => [k, { ...s, memo: {} }])) };
      let octets = new TextEncoder().encode(JSON.stringify(leger, (k, x) => (k === 's' || k === 'd') && typeof x === 'number' ? Math.max(.01, Math.round(x * 100) / 100) : x)), c = 'partie', t = '';
      if (window.CompressionStream) { octets = await flux(octets, new CompressionStream('deflate')); c = 'partiez'; }
      octets.forEach(o => { t += String.fromCharCode(o); });
      return `${location.href.split('#')[0]}#${c}=${btoa(t).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')}`;
    }
    async function depuisLien() {
      const r = /^#partie(z?)=([\w-]+)$/.exec(location.hash);
      if (!r) return null;
      try {
        let octets = Uint8Array.from(atob(r[2].replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
        if (r[1]) octets = await flux(octets, new DecompressionStream('deflate'));
        const e = nettoyer(JSON.parse(new TextDecoder().decode(octets)));
        Object.values(e.parties).forEach(s => { s.memo = {}; });
        return Object.keys(e.regles).length || Object.keys(e.parties).length ? e : null;
      } catch (e) { return null; }
    }
    /* On garde le plus avancé des deux côtés : rien ne se perd. */
    function fusionner(a) {
      for (const id in a.regles) { const x = etat.regles[id], y = a.regles[id]; if (!x || y.vu > x.vu) etat.regles[id] = y; }
      for (const id in a.finis) etat.finis[id] = Math.max(etat.finis[id] || 0, a.finis[id]);
      for (const id in a.parties) if (!etat.parties[id] || a.parties[id].i > etat.parties[id].i) etat.parties[id] = a.parties[id];
      sauver();
    }

    /* ---------- Parents ---------- */
    function parents() {
      const retour = h('div', { class: 'message' });
      const partager = async () => {
        const url = await versLien();
        try { if (navigator.share) { await navigator.share({ title: C.titre, url }); return; } await navigator.clipboard.writeText(url); retour.textContent = 'Lien copié. Ouvrez-le sur l\'autre appareil.'; }
        catch (e) { if (e.name === 'AbortError') return; const champ = h('textarea', { readonly: '' }); champ.value = url; retour.replaceChildren('Copiez ce lien et ouvrez-le sur l\'autre appareil :', champ); champ.select(); }
      };
      const vues = Object.entries(etat.regles), fragiles = vues.filter(([, m]) => m.s < 2).slice(0, 12);
      afficher('parents', h('div', { class: 'barre' }, h('button', { clic: accueil }, '← Retour')), h('h1', {}, 'Pour les parents'),
        h('p', {}, `${C.mots.etapes} : ${Object.keys(etat.finis).length} sur ${C.etapes.length}. Points travaillés : ${vues.length} sur ${Object.keys(C.regles).length}, dont ${vues.filter(([, m]) => m.s >= 21).length} retenus pour trois semaines ou plus.`),
        fragiles.length > 0 && [h('h2', {}, 'Encore fragile'), h('ul', {}, fragiles.map(([id]) => h('li', {}, C.regles[id])))],
        C.parents(),
        h('h2', {}, 'Comment le jeu corrige'), h('p', {}, 'Votre enfant écrit toutes les réponses : aucune n\'est proposée. À la première erreur, le jeu dit seulement qu\'il y en a une. À la deuxième, il montre où et il aide. À la troisième, il donne la solution, et la question revient en fin de partie. Une étape est validée à partir de 70 %. Ouvrir la règle pendant une question est permis, mais compte pour une demi-réussite.'),
        h('p', {}, 'Les points travaillés reviennent ensuite, de plus en plus espacés, avec l\'algorithme d\'Anki. Il n\'y a ni chrono, ni série de jours à tenir.'),
        ...(Mission.actif ? [] : [h('h2', {}, 'Changer d\'appareil'), h('p', {}, 'La partie reste sur cet appareil. Envoyez-vous un lien pour la continuer sur un autre.'), h('button', { clic: partager }, 'Envoyer la partie'), retour]));
    }

    /* Depuis le refuge : l'étape en cours, les règles qui s'oublient, puis l'étape suivante. */
    function missionSuite() {
      const enCours = C.etapes.find(e => etat.parties[e.id]), suivante = C.etapes.find(e => !etat.finis[e.id]);
      if (enCours) question(enCours.id); else if (etat.ronde || dues().length >= 4 || !suivante && dues().length) ronde(); else ouvrir(suivante || hasard(C.etapes));
    }
    async function demarrer() {
      try { etat = nettoyer(JSON.parse(localStorage.getItem(C.cle))); } catch (e) { etat = vide(); }
      const a = await depuisLien();
      if (location.hash) history.replaceState(null, '', location.pathname + location.search);
      if (!a) { Mission.lancer({ suite: missionSuite, parents, accueil }); return; }
      afficher('', h('div', { class: 'carte' }, h('h1', {}, 'Une partie vient d\'un autre appareil'), h('p', {}, `${C.mots.etapes} : ${Object.keys(a.finis).length}. Rien de ce qui est déjà ici ne sera perdu.`),
        h('div', { class: 'actions' }, h('button', { class: 'principal', clic: () => { fusionner(a); accueil(); } }, 'Reprendre cette partie ici'), h('button', { clic: accueil }, 'Non merci'))));
    }
    window.addEventListener('hashchange', demarrer);
    demarrer();
    return { get etat() { return etat; }, set etat(e) { etat = e; }, sauver, accueil, ouvrir, question, ronde, album, parents, bilan, versLien, etape, C };
  }

  return { h, dessin, cadre, vignette, poser, pluriel, hasard, melanger, dire, net, bas, sansAccent, memes, remplir, corriger, corrige, lireErreurs, dictee, annoncer, zoneMessage, insecables, jeu };
})();
