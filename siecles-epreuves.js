/* « La soigneuse des siècles » : les types d'épreuves.
 * EPREUVES[type](q, ctx) rend { haut, bas, touche } : ce qui s'affiche, le clavier, et la réaction au clavier physique.
 * ctx.memo garde le travail en cours (sauvegardé) ; ctx.v est la série de nombres ; ctx.fini(note, solution) termine.
 * Règle commune : 1re erreur, on dit seulement qu'il y en a ; 2e, on aide et on montre où ; 3e, la solution. */

/* ---------- Petits outils d'affichage ---------- */
function h(nom, props, ...enfants) {
  const e = document.createElement(nom);
  for (const k in props || {}) {
    if (k === 'clic') e.addEventListener('click', props[k]);
    else if (k === 'class') e.className = props[k];
    else if (props[k] !== null && props[k] !== undefined && props[k] !== false) e.setAttribute(k, props[k]);
  }
  enfants.flat(2).forEach(c => { if (c !== null && c !== undefined && c !== false && c !== '') e.append(typeof c === 'string' ? insecables(c) : c); });
  return e;
}
/* Pas de retour à la ligne avant « ? », « : », ni entre un nombre et son unité. */
function insecables(t) { return t.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0').replace(/ ([?!:;»÷×=−])/g, '\u00a0$1').replace(/([«÷×−]) /g, '$1\u00a0').replace(/(\d) (kg|g|km|m|ans|mètres)(?![\p{L}])/gu, '$1\u00a0$2').replace(/av\. J/g, 'av.\u00a0J'); }
/* `code` vient toujours des dessins du jeu, jamais d'une saisie. */
function dessin(code) { const d = document.createElement('div'); d.innerHTML = code; return d.firstElementChild; }
/* Les noms choisis par l'enfant, avec l'élision : « le chemin d'Iris ». */
function noms(t) {
  return t.replace(/\b([dD])e \{(moi|chien)\}/g, (x, d, q) => /^[aeiouyhàâéèêëîïôû]/i.test(etat[q].nom) ? `${d}'${etat[q].nom}` : `${d}e ${etat[q].nom}`).replace(/\{(moi|chien)\}/g, (x, q) => etat[q].nom);
}
const pluriel = (n, un, des) => `${n} ${n > 1 ? des : un}`;
const melanger = t => { const r = [...t]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
/* Un ordre mélangé, gardé dans la partie pour que rien ne bouge quand on revient. */
function ordreGarde(ctx, cle, n) {
  const o = ctx.memo[cle];
  if (Array.isArray(o) && o.length === n && [...o].sort((a, b) => a - b).every((x, i) => x === i)) return o;
  let m; do m = melanger([...Array(n).keys()]); while (n > 2 && m.every((x, i) => x === i));
  ctx.memo[cle] = m; ctx.sauver(); return m;
}

/* ---------- Voix ---------- */
const synth = window.speechSynthesis;
function dire(texte, langue = 'fr') {
  if (!synth) return;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(texte), v = synth.getVoices().filter(x => x.lang.toLowerCase().startsWith(langue));
  u.lang = langue === 'en' ? 'en-GB' : 'fr-FR'; u.rate = .88;
  const voix = v.find(x => x.lang.replace('_', '-') === u.lang) || v[0];
  if (voix) u.voice = voix;
  synth.speak(u);
}

/* ---------- Claviers ---------- */
function clavierNombres(taper, effacer, valider, libelle = 'Valider') {
  const b = (t, clic, plus = {}) => h('button', { type: 'button', clic, ...plus }, t);
  const el = h('div', { class: 'clavier' }, [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => b(String(n), () => taper(String(n)))), b('⌫', effacer, { 'aria-label': 'Effacer' }), b('0', () => taper('0')), b(libelle, valider, { class: 'ok' }));
  el.touche = k => { if (/^\d$/.test(k)) taper(k); else if (k === 'Backspace') effacer(); else if (k === 'Enter') valider(); else return false; return true; };
  return el;
}
/* Sans correcteur ni suggestions, qui donneraient la réponse. */
function clavierLettres(lettre, effacer, valider, phrase) {
  let maj = false;
  const touches = [], bMaj = h('button', { type: 'button', class: 'large', 'aria-pressed': 'false', clic: () => basculer(!maj) }, 'Maj');
  const basculer = v => { maj = v; bMaj.classList.toggle('actif', v); bMaj.setAttribute('aria-pressed', String(v)); touches.forEach(([b, c]) => { b.textContent = v ? c.toUpperCase() : c; }); };
  const t = c => { const b = h('button', { type: 'button', clic: () => { lettre(maj ? c.toUpperCase() : c); if (maj) basculer(false); } }, c); if (/\p{L}/u.test(c)) touches.push([b, c]); return b; };
  const r = (l, c) => h('div', { class: c }, [...l].map(t));
  const el = h('div', { class: 'lettres' }, r('éèêëàâîïôûùçœ', 'accents'), r('azertyuiop'), r('qsdfghjklm'),
    h('div', {}, bMaj, [...'wxcvbn'].map(t), h('button', { type: 'button', class: 'large', 'aria-label': 'Effacer', clic: effacer }, '⌫')),
    h('div', {}, [...(phrase ? '\'-,:.' : '\'-')].map(t), h('button', { type: 'button', class: 'espace', clic: () => lettre(' ') }, 'espace'), h('button', { type: 'button', class: 'espace ok', clic: valider }, 'Valider')));
  el.touche = k => { if (k === 'Enter') valider(); else if (k === 'Backspace') effacer(); else if (/^[\p{L}'’\-,:. ]$/u.test(k)) lettre(k); else return false; return true; };
  return el;
}

/* ---------- Comparer des réponses écrites ---------- */
const net = t => t.normalize('NFC').replace(/[’ʼ]/g, '\'').replace(/\s+/g, ' ').trim();
const bas = t => net(t).toLowerCase().replace(/œ/g, 'oe');
const sansAccent = t => bas(t).normalize('NFD').replace(/\p{M}/gu, '');
function distance(a, b) {
  let l = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) { const m = [i]; for (let j = 1; j <= b.length; j++) m[j] = Math.min(l[j] + 1, m[j - 1] + 1, l[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); l = m; }
  return l[b.length];
}
const zoneMessage = () => h('p', { class: 'message', 'aria-live': 'polite' });
const annoncer = (z, t, attention) => { z.replaceChildren(insecables(noms(t))); z.classList.toggle('attention', !!attention); };
/* Compte les essais ; rend true s'il en reste. */
const encore = (ctx, max = 3) => { ctx.memo.e = (ctx.memo.e || 0) + 1; ctx.sauver(); return ctx.memo.e < max; };
const noteDe = ctx => ctx.memo.e || ctx.memo.aide ? 2 : 3;

/* ---------- Opérations posées ---------- */
/* Addition et soustraction, sur le même modèle que les feuilles de refuge-calculs.js. */
function feuilleSimple(a, b, op) {
  const res = op === '+' ? a + b : a - b, cols = Math.max(String(a).length, String(b).length, String(res).length) + 1, fixes = [[2, 0, op]];
  [a, b].forEach((n, i) => [...String(n)].forEach((c, k, t) => fixes.push([1 + i, cols - t.length + k, c])));
  return { sorte: 'mult', rangs: 4, cols, fixes, traits: [2], retenues: { nom: 'retenue', r: 0, c0: 1, c1: cols - 1, sens: -1 }, zones: [{ nom: 'resultat', r: 3, c0: 1, c1: cols - 1, sens: -1 }] };
}
function corrigerSimple(a, b, op, ecrit) {
  const f = feuilleSimple(a, b, op), juste = String(op === '+' ? a + b : a - b).padStart(f.cols - 1, ' '), cases = [];
  let vide = true;
  for (let c = 1; c < f.cols; c++) { const lu = ecrit[`3,${c}`] || ' ', j = juste[c - 1]; if (lu !== ' ') vide = false; if (lu !== j && !(j === ' ' && lu === '0')) cases.push(`3,${c}`); }
  return { ok: !cases.length, cases, vide };
}
const calculer = (a, op, b) => op === '+' ? a + b : op === '−' ? a - b : op === '×' ? a * b : Math.floor(a / b);

/* La feuille : rien n'est montré ni corrigé avant que tout soit validé. `fin(aidee)` est appelée quand c'est juste. */
function poser(ctx, { a, op, b }, fin) {
  const f = op === '×' ? Calculs.feuilleMultiplication(a, b) : op === '÷' ? Calculs.feuilleDivision(a, b) : feuilleSimple(a, b, op), ecrit = ctx.memo.ecrit || (ctx.memo.ecrit = {});
  const corriger = () => op === '×' ? Calculs.corrigerMultiplication(a, b, ecrit) : op === '÷' ? Calculs.corrigerDivision(a, b, ecrit, 0) : corrigerSimple(a, b, op, ecrit);
  const cases = {}, message = zoneMessage(), zones = f.retenues ? [f.retenues, ...f.zones] : f.zones, zoneDe = (r, c) => zones.find(z => z.r === r && c >= z.c0 && c <= z.c1), debut = z => z.sens < 0 ? z.c1 : z.c0;
  let z = f.zones[0], col = debut(z), rouges = [], quitte = null, err = 0;
  const el = h('div', { class: `poser feuille ${f.sorte}`, style: `--c:${f.cols};--r:${f.rangs}` });
  for (let r = 0; r < f.rangs; r++) for (let c = 0; c < f.cols; c++) {
    const libre = zoneDe(r, c), e = h('span', { style: `grid-area:${r + 1} / ${c + 1}`, class: libre ? `libre ${libre.nom}` : '', 'data-case': libre ? `${r},${c}` : null });
    cases[`${r},${c}`] = e; el.append(e);
    if (f.traits.includes(r)) e.classList.add('dessous');
    if (f.sorte === 'div') { if (c === f.barre) e.classList.add('potence'); if (r === 0 && c >= f.barre) e.classList.add('dessous'); if (libre && libre.nom === 'travail' && r % 2) e.classList.add('filet'); }
  }
  f.fixes.forEach(([r, c, t]) => { cases[`${r},${c}`].textContent = t; if (!/\d/.test(t)) cases[`${r},${c}`].classList.add('signe'); });
  if (f.zones.some(x => x.nom === 'reste')) el.append(h('small', { style: `grid-area:4 / ${f.barre + 1} / 5 / ${f.cols + 1}` }, 'reste'));
  if (f.retenues && op === '×') el.append(h('small', { class: 'nom', style: 'grid-area:1 / 1 / 2 / 3' }, 'retenues'));
  const derniere = () => op === '÷' || z.nom === 'resultat';
  const maj = () => {
    zones.forEach(x => { for (let c = x.c0; c <= x.c1; c++) { const id = `${x.r},${c}`, e = cases[id]; e.textContent = ecrit[id] || ''; e.classList.toggle('ici', x === z && c === col); e.classList.toggle('faux', rouges.includes(id)); } });
    pav.querySelector('.ok').textContent = derniere() ? 'Valider' : 'Ligne suivante';
  };
  const aller = (nz, c) => { if (nz !== f.retenues) quitte = null; else if (z !== nz) quitte = [z, col]; z = nz; col = c; maj(); };
  el.addEventListener('click', ev => { const c = ev.target.closest('[data-case]'); if (c) { const [r, x] = c.dataset.case.split(',').map(Number); aller(zoneDe(r, x), x); } });
  const bouger = d => { if (col + d >= z.c0 && col + d <= z.c1) col += d; };
  const change = () => { rouges = rouges.filter(id => id !== `${z.r},${col}`); ctx.sauver(); };
  const taper = c => { ecrit[`${z.r},${col}`] = c; change(); if (quitte) aller(...quitte); else { bouger(z.sens); maj(); } };
  const effacer = () => { if (!ecrit[`${z.r},${col}`]) bouger(-z.sens); delete ecrit[`${z.r},${col}`]; change(); maj(); };
  const valider = () => {
    if (!derniere()) { const n = f.zones[f.zones.indexOf(z) + 1]; aller(n, debut(n)); return; }
    const c = corriger();
    if (c.ok) { fin(err > 3); return; }
    if (op === '÷' ? c.vide : !Object.keys(ecrit).some(id => !id.startsWith('0,'))) { annoncer(message, op === '÷' ? 'Écris le quotient et le reste, même si le reste est 0.' : 'Écris d\'abord ton calcul.'); return; }
    err++;
    if (err === 1) annoncer(message, op === '÷' ? `Il y a une erreur. Fais la preuve : ${b} × ton quotient + ton reste doit redonner ${N(a)}.` : 'Il y a une erreur. Relis tout ton calcul, et trouve-la.', true);
    else if (err === 2) annoncer(message, op === '×' ? (c.oubli ? 'Une de tes lignes est mal placée. Que vaut vraiment chaque chiffre du bas ?' : c.lignes.some(i => i < String(b).length) ? `Regarde la ligne du ${c.lignes.filter(i => i < String(b).length).map(i => c.chiffre(i)).join(' et celle du ')}.` : 'Tes lignes sont justes. Revois l\'addition.') : op === '÷' ? (c.quotientOk ? 'Le quotient est juste. Revois le reste.' : c.grandReste ? `Ton reste n'est pas plus petit que ${b} : on peut encore partager.` : `Regarde le ${c.rang === 1 ? '1er' : c.rang + 'e'} chiffre du quotient.`) : op === '+' ? 'As-tu pensé aux retenues ?' : 'Vérifie : ton résultat plus le nombre du bas doit redonner celui du haut.', true);
    else { rouges = c.cases; annoncer(message, 'Les cases en rouge sont à refaire.', true); }
    maj();
  };
  const pav = clavierNombres(taper, effacer, valider);
  pav.touche = (avant => k => { if (k === 'ArrowLeft' || k === 'ArrowRight') { bouger(k === 'ArrowLeft' ? -1 : 1); maj(); return true; } return avant(k); })(pav.touche);
  maj();
  return { haut: [el, message], bas: pav };
}

const EPREUVES = {
  /* ---------- Un problème : elle choisit elle-même les opérations, puis les pose ---------- */
  probleme(q, ctx) {
    const v = q.v[ctx.v % q.v.length], attendus = q.r(v), unites = q.champs || q.u, m = ctx.memo, message = zoneMessage();
    m.vals = Array.isArray(m.vals) && m.vals.length === attendus.length ? m.vals : attendus.map(() => ''); m.calculs = m.calculs || [];
    const haut = h('div', {}), basZone = h('div', {}), sortie = { haut, bas: basZone };
    const texte = () => h('p', { class: 'histoire' }, noms(q.c(...v)));
    const nomCalcul = c => `${N(c[0])} ${c[1]} ${N(c[2])} = ${N(c[3])}${c[4] ? `, reste ${c[4]}` : ''}`;
    const jetons = clic => m.calculs.length ? h('div', { class: 'jetons' }, m.calculs.map(c => h('button', { type: 'button', clic: () => clic(c[3]) }, nomCalcul(c)))) : null;
    const reponse = () => {
      let actif = Math.max(0, m.vals.findIndex(x => !x));
      const cases = m.vals.map((x, i) => h('button', { type: 'button', class: 'case', 'aria-label': `Réponse : ${unites[i]}`, clic: () => { actif = i; maj(); } }));
      const maj = () => cases.forEach((c, i) => { c.textContent = m.vals[i] ? N(m.vals[i]) : '\u00a0'; c.classList.toggle('actif', i === actif); });
      const taper = c => { if (m.vals[actif].length < 6) m.vals[actif] = m.vals[actif] === '0' ? c : m.vals[actif] + c; ctx.sauver(); maj(); };
      const effacer = () => { m.vals[actif] = m.vals[actif].slice(0, -1); ctx.sauver(); maj(); };
      const valider = () => {
        const manque = m.vals.findIndex(x => !x);
        if (manque >= 0) { if (m.vals[actif]) actif = manque; else annoncer(message, 'Écris ta réponse, puis touche Valider.'); maj(); return; }
        const bons = m.vals.map((x, i) => Number(x) === attendus[i]);
        if (bons.every(Boolean)) { ctx.fini(noteDe(ctx), q.sol(...v)); return; }
        if (!encore(ctx)) { ctx.fini(1, q.sol(...v)); return; }
        const justes = bons.filter(Boolean).length;
        annoncer(message, m.e === 1 ? `Ce n'est pas ça.${justes ? ` ${justes} réponse${justes > 1 ? 's' : ''} sur ${bons.length} ${justes > 1 ? 'sont justes' : 'est juste'}.` : ''} Relis bien la question, et vérifie tes calculs.` : q.indice(...v), true);
        bons.forEach((ok, i) => { if (!ok) m.vals[i] = ''; }); actif = bons.indexOf(false); ctx.sauver(); maj();
      };
      const pav = clavierNombres(taper, effacer, valider);
      haut.replaceChildren(texte(), ...(q.figure ? [dessin(q.figure(v))] : []), jetons(n => { m.vals[actif] = String(n); ctx.sauver(); maj(); }) || '',
        h('div', { class: `champs${cases.length === 2 ? ' deux' : ''}` }, cases.map((c, i) => h('div', { class: 'champ' }, c, h('span', { class: 'apres' }, unites[i])))), message,
        h('button', { type: 'button', class: 'poser-op', clic: choisirOperation }, m.calculs.length ? 'Poser une autre opération' : 'Poser une opération'));
      basZone.replaceChildren(pav); sortie.touche = pav.touche; maj();
    };
    const choisirOperation = () => {
      const n = ['', ''], ops = ['+', '−', '×', '÷'], alerte = zoneMessage();
      let op = '', actif = 0;
      const cases = n.map((x, i) => h('button', { type: 'button', class: 'case', 'aria-label': i ? 'Deuxième nombre' : 'Premier nombre', clic: () => { actif = i; maj(); } }));
      const signes = ops.map(o => h('button', { type: 'button', 'aria-label': { '+': 'plus', '−': 'moins', '×': 'fois', '÷': 'divisé par' }[o], clic: () => { op = o; if (n[0]) actif = 1; maj(); } }, o));
      const signe = h('b', { class: 'signe-op' });
      const maj = () => { cases.forEach((c, i) => { c.textContent = n[i] ? N(n[i]) : '\u00a0'; c.classList.toggle('actif', i === actif); }); signes.forEach((b, i) => b.classList.toggle('pris', ops[i] === op)); signe.textContent = op || '?'; };
      const taper = c => { if (n[actif].length < 5) n[actif] = n[actif] === '0' ? c : n[actif] + c; maj(); };
      const effacer = () => { n[actif] = n[actif].slice(0, -1); maj(); };
      const lancer = () => {
        let [a, b] = n.map(Number);
        if (n[0] && !n[1] && op && actif === 0) { actif = 1; maj(); return; }
        if (!n[0] || !n[1] || !op) { annoncer(alerte, 'Il faut deux nombres et une opération.'); return; }
        if (op === '×' && b > a) [a, b] = [b, a];
        if (op === '×' && b > 999 || op === '×' && !b) { annoncer(alerte, 'Cette multiplication ne sert à rien ici. Choisis d\'autres nombres.'); return; }
        if ((op === '−' || op === '÷') && b > a) { annoncer(alerte, 'Écris le plus grand nombre en premier.'); return; }
        if (op === '÷' && (b < 2 || b > 99)) { annoncer(alerte, 'Choisis un diviseur entre 2 et 99.'); return; }
        m.pose = { a, op, b }; m.ecrit = {}; ctx.sauver(); feuille();
      };
      const pav = clavierNombres(taper, effacer, lancer, 'Poser');
      haut.replaceChildren(texte(), ...(q.figure ? [dessin(q.figure(v))] : []), jetons(x => { n[actif] = String(x); if (op && !n[1 - actif]) actif = 1 - actif; maj(); }) || '', h('div', { class: 'operation' }, cases[0], signe, cases[1]), h('div', { class: 'signes' }, signes), alerte, h('button', { type: 'button', class: 'discret', clic: reponse }, 'Revenir à ma réponse'));
      basZone.replaceChildren(pav); sortie.touche = pav.touche; maj();
    };
    const feuille = () => {
      const p = poser(ctx, m.pose, aidee => {
        const { a, op, b } = m.pose; if (aidee) m.aide = 1;
        m.calculs = [...m.calculs.slice(-4), [a, op, b, calculer(a, op, b), op === '÷' ? a % b : 0]]; delete m.pose; delete m.ecrit; ctx.sauver();
        annoncer(message, 'Ton opération est juste. Est-ce la réponse, ou faut-il encore calculer ?'); reponse();
      });
      const enonce = h('details', { class: 'enonce' }, h('summary', {}, 'Relire la question'), texte());
      haut.replaceChildren(enonce, ...p.haut, h('button', { type: 'button', class: 'discret', clic: () => { delete m.pose; delete m.ecrit; ctx.sauver(); choisirOperation(); } }, 'Changer d\'opération'));
      basZone.replaceChildren(p.bas); sortie.touche = p.bas.touche;
    };
    if (m.pose && m.pose.a >= 0) feuille(); else reponse();
    return sortie;
  },

  /* ---------- Écrire un mot ---------- */
  mot(q, ctx) {
    const m = ctx.memo, message = zoneMessage(), saisie = h('div', { class: 'saisie', 'aria-live': 'off' }), n = [...q.mot].length;
    m.txt = m.txt || '';
    const maj = () => { saisie.textContent = m.txt; };
    const valider = () => {
      const lu = net(m.txt);
      if (!lu) { annoncer(message, 'Écris le mot, puis touche Valider.'); return; }
      if (lu === q.mot || (/^\p{Ll}/u.test(q.mot) && lu.toLowerCase() === q.mot)) { ctx.fini(noteDe(ctx), q.astuce); return; }
      if (lu.toLowerCase() === q.mot.toLowerCase()) { annoncer(message, 'Toutes les lettres sont justes. Il manque la majuscule.'); return; }
      if (!encore(ctx)) { ctx.fini(1, h('div', {}, h('p', { class: 'grand-mot' }, q.mot), h('p', {}, q.astuce))); return; }
      const l = [...lu].length;
      annoncer(message, m.e === 1 ? (sansAccent(lu) === sansAccent(q.mot) ? 'Tu y es presque : regarde les accents.' : `Pas encore. Tu as écrit ${pluriel(l, 'lettre', 'lettres')}, il en faut ${n}.`) : q.astuce, true);
    };
    const pav = clavierLettres(c => { if ([...m.txt].length < 24) m.txt += c; ctx.sauver(); maj(); }, () => { m.txt = [...m.txt].slice(0, -1).join(''); ctx.sauver(); maj(); }, valider);
    maj();
    return { haut: [h('div', { class: 'a-ecrire' }, dessin(vignette(q.img)), h('p', { class: 'histoire' }, noms(q.def))), synth && h('button', { class: 'discret', type: 'button', clic: () => dire(q.mot) }, '🔊 Écouter le mot'), saisie, message], bas: pav, touche: pav.touche };
  },

  /* ---------- Copie différée : lire, cacher, écrire de mémoire ---------- */
  copie(q, ctx) {
    const m = ctx.memo, message = zoneMessage(), haut = h('div', {}), basZone = h('div', {}), sortie = { haut, bas: basZone }, saisie = h('div', { class: 'saisie phrase' });
    m.txt = m.txt || '';
    const mots = t => bas(t).replace(/[.,:;!?]/g, ' ').split(/\s+/).filter(Boolean), attendus = mots(q.p);
    const maj = () => { saisie.textContent = m.txt; };
    /* Les mots attendus qui ne se retrouvent pas, dans l'ordre, dans la phrase écrite. */
    const manques = lus => {
      const T = attendus.map(() => []), n = attendus.length, k = lus.length, L = (i, j) => i >= n || j >= k ? 0 : T[i][j] ?? (T[i][j] = attendus[i] === lus[j] ? 1 + L(i + 1, j + 1) : Math.max(L(i + 1, j), L(i, j + 1)));
      const r = []; let i = 0, j = 0;
      while (i < n) { if (j < k && attendus[i] === lus[j]) { i++; j++; } else if (j < k && L(i, j + 1) >= L(i + 1, j)) j++; else r.push(i++); }
      return r;
    };
    const lire = () => {
      m.cache = 0;
      haut.replaceChildren(h('p', { class: 'cursive' }, q.p), h('p', { class: 'note' }, 'Lis-la. Ferme les yeux et redis-la. Regarde les mots difficiles. Quand tu la sais, cache-la.'), synth ? h('button', { class: 'discret', type: 'button', clic: () => dire(q.p) }, '🔊 Écouter') : '');
      const suite = () => { m.cache = 1; ctx.sauver(); ecrire(); };
      basZone.replaceChildren(h('button', { type: 'button', class: 'principal', clic: suite }, 'Je la sais : cacher la phrase')); sortie.touche = k => k === 'Enter' && (suite(), true);
    };
    const ecrire = () => {
      const valider = () => {
        const t = net(m.txt), lus = mots(t);
        if (!lus.length) { annoncer(message, 'Écris la phrase, puis touche Valider.'); return; }
        const faux = manques(lus), trop = lus.length - (attendus.length - faux.length);
        if (!faux.length && !trop) {
          if (!/^\p{Lu}/u.test(t) || !/\.$/.test(t)) { annoncer(message, 'Tous les mots sont justes. Il reste la majuscule et le point.'); return; }
          ctx.fini(noteDe(ctx), h('p', { class: 'cursive' }, q.p)); return;
        }
        if (!encore(ctx)) { ctx.fini(1, h('p', { class: 'cursive' }, q.p.split(' ').map((w, i, l) => { const k = l.slice(0, i).flatMap(mots).length; return [faux.includes(k) && mots(w).length ? h('b', { class: 'piege' }, w) : w, i < l.length - 1 ? ' ' : '']; }))); return; }
        const nb = Math.max(faux.length, trop);
        annoncer(message, m.e === 1 || !faux.length ? `Il y a ${pluriel(nb, 'mot', 'mots')} à revoir. Relis tout, puis corrige.` : `Cherche du côté de : ${faux.map(i => attendus[i][0] + '…').join(', ')}`, true);
      };
      const pav = clavierLettres(c => { if (m.txt.length < 110) m.txt += c; ctx.sauver(); maj(); }, () => { m.txt = [...m.txt].slice(0, -1).join(''); ctx.sauver(); maj(); }, valider, true);
      haut.replaceChildren(saisie, message, h('button', { type: 'button', class: 'discret', clic: () => { m.aide = 1; ctx.sauver(); lire(); } }, 'Revoir la phrase'));
      basZone.replaceChildren(pav); sortie.touche = pav.touche; maj();
    };
    if (m.cache) ecrire(); else lire();
    return sortie;
  },

  /* ---------- Texte à trous ---------- */
  trous(q, ctx) {
    const m = ctx.memo, message = zoneMessage(), morceaux = noms(q.texte).split(/(\[[^\]]+\])/), trous = [];
    const texte = h('p', { class: 'texte-trous' }, morceaux.map(s => {
      if (s[0] !== '[') return s;
      const i = trous.length, k = s.lastIndexOf(':'), b = h('button', { type: 'button', class: 'trou', clic: () => { actif = i; maj(); } });
      trous.push({ base: s.slice(1, k), justes: s.slice(k + 1, -1).split('|'), b });
      return h('span', { class: 'bloc-trou' }, b, h('small', {}, `(${s.slice(1, k)})`));
    }));
    if (!Array.isArray(m.vals) || m.vals.length !== trous.length) m.vals = trous.map(() => '');
    let actif = Math.max(0, m.vals.findIndex(x => !x)), faux = [];
    const maj = () => trous.forEach((t, i) => { t.b.textContent = m.vals[i] || '\u00a0'; t.b.classList.toggle('actif', i === actif); t.b.classList.toggle('faux', faux.includes(i)); t.b.setAttribute('aria-label', `${t.base} : ${m.vals[i] || 'à écrire'}`); });
    const valider = () => {
      const manque = m.vals.findIndex(x => !net(x));
      if (manque >= 0) { const suivant = m.vals.findIndex((x, i) => i > actif && !net(x)); actif = net(m.vals[actif]) ? (suivant >= 0 ? suivant : manque) : actif; annoncer(message, 'Il reste des mots à écrire.'); maj(); return; }
      const f = trous.map((t, i) => t.justes.some(j => bas(j) === bas(m.vals[i])) ? -1 : i).filter(i => i >= 0);
      const corrige = () => h('p', { class: 'texte-trous' }, morceaux.map((s, k) => s[0] === '[' ? h('b', { class: f.includes(morceaux.slice(0, k).filter(x => x[0] === '[').length) ? 'piege' : 'juste' }, s.slice(s.lastIndexOf(':') + 1, -1).split('|')[0]) : s));
      if (!f.length) { faux = []; maj(); ctx.fini(noteDe(ctx), corrige()); return; }
      if (!encore(ctx)) { ctx.fini(1, corrige()); return; }
      if (m.e === 1) annoncer(message, `${pluriel(f.length, 'réponse est à revoir', 'réponses sont à revoir')}. Relis chaque phrase et trouve ${f.length > 1 ? 'lesquelles' : 'laquelle'}.`, true);
      else { faux = f; actif = f[0]; annoncer(message, q.indice, true); }
      maj();
    };
    const pav = clavierLettres(c => { if (m.vals[actif].length < 20) m.vals[actif] += c; faux = faux.filter(x => x !== actif); ctx.sauver(); maj(); }, () => { m.vals[actif] = [...m.vals[actif]].slice(0, -1).join(''); ctx.sauver(); maj(); }, valider);
    maj();
    return { haut: [texte, message], bas: pav, touche: k => { if (k === 'Tab') { actif = (actif + 1) % trous.length; maj(); return true; } return pav.touche(k); } };
  },

  /* ---------- Classer dans des colonnes ---------- */
  trier(q, ctx) {
    const m = ctx.memo, message = zoneMessage(), ordre = ordreGarde(ctx, 'o', q.items.length);
    if (!Array.isArray(m.vals) || m.vals.length !== q.items.length) m.vals = q.items.map(() => -1);
    const lignes = ordre.map(i => { const it = q.items[i], bs = q.bacs.map((b, k) => h('button', { type: 'button', 'aria-pressed': 'false', clic: () => { m.vals[i] = k; ctx.sauver(); el.classList.remove('faux'); maj(); } }, b)); const el = h('div', { class: `tri${q.bacs.length > 2 ? ' trois' : ''}` }, h('div', { class: 'tri-texte' }, it[2] ? dessin(vignette(it[2])) : null, h('span', {}, noms(it[0]))), h('div', { class: 'tri-bacs' }, bs)); return { i, el, bs }; });
    const maj = () => lignes.forEach(({ i, bs }) => bs.forEach((b, k) => { b.classList.toggle('pris', m.vals[i] === k); b.setAttribute('aria-pressed', String(m.vals[i] === k)); }));
    const valider = () => {
      if (m.vals.includes(-1)) { annoncer(message, 'Il en reste à classer.'); return; }
      const f = q.items.map((it, i) => m.vals[i] === it[1] ? -1 : i).filter(i => i >= 0);
      if (!f.length || !encore(ctx)) { q.items.forEach((it, i) => { m.vals[i] = it[1]; }); lignes.forEach(l => l.el.classList.toggle('faux', f.includes(l.i))); maj(); ctx.fini(f.length ? 1 : noteDe(ctx), f.length ? 'Voici le bon classement. Les lignes marquées étaient à revoir.' : null); return; }
      if (m.e === 2) lignes.forEach(l => l.el.classList.toggle('faux', f.includes(l.i)));
      annoncer(message, m.e === 1 ? `${pluriel(f.length, 'erreur', 'erreurs')} dans ton classement. Relis tout.` : q.indice, true);
    };
    maj();
    return { haut: [h('div', { class: 'tris' }, lignes.map(l => l.el)), message], bas: h('button', { type: 'button', class: 'principal', clic: valider }, 'Valider') };
  },

  /* ---------- Toucher toutes les bonnes réponses ---------- */
  toucher(q, ctx) {
    const m = ctx.memo, message = zoneMessage(), ordre = ordreGarde(ctx, 'o', q.items.length);
    m.pris = Array.isArray(m.pris) ? m.pris : [];
    const bs = ordre.map(i => ({ i, b: h('button', { type: 'button', class: 'reponse', clic: () => { m.pris = m.pris.includes(i) ? m.pris.filter(x => x !== i) : [...m.pris, i]; ctx.sauver(); maj(); } }, noms(q.items[i][0])) }));
    const maj = () => bs.forEach(({ i, b }) => { b.classList.toggle('pris', m.pris.includes(i)); b.setAttribute('aria-pressed', String(m.pris.includes(i))); });
    const valider = () => {
      if (!m.pris.length) { annoncer(message, 'Touche au moins une réponse.'); return; }
      const bons = q.items.map((x, i) => x[1] ? i : -1).filter(i => i >= 0), trop = m.pris.filter(i => !bons.includes(i)).length, manque = bons.filter(i => !m.pris.includes(i)).length;
      if (!trop && !manque || !encore(ctx)) { m.pris = bons; maj(); ctx.fini(trop + manque ? 1 : noteDe(ctx), trop + manque ? 'Les bonnes réponses sont en couleur.' : null); return; }
      annoncer(message, m.e === 1 ? 'Ce n\'est pas encore ça. Relis chaque phrase, et demande-toi : est-ce vrai ?' : `${trop ? `${trop} en trop` : ''}${trop && manque ? ', ' : ''}${manque ? `${manque} oubliée${manque > 1 ? 's' : ''}` : ''}. ${q.indice}`, true);
    };
    maj();
    return { haut: [q.texte && h('div', { class: 'document' }, q.img && dessin(vignette(q.img)), h('p', {}, q.texte)), h('div', { class: 'reponses' }, bs.map(x => x.b)), message], bas: h('button', { type: 'button', class: 'principal', clic: valider }, 'Valider') };
  },

  /* ---------- Relier deux à deux ---------- */
  relier(q, ctx) {
    const m = ctx.memo, message = zoneMessage(), n = q.paires.length, droite = ordreGarde(ctx, 'o', n), gauche = ordreGarde(ctx, 'g', n);
    if (!Array.isArray(m.lien) || m.lien.length !== n) m.lien = Array(n).fill(-1);
    let choisi = gauche.find(i => m.lien[i] < 0) ?? -1, faux = [];
    const G = gauche.map((i, rang) => ({ i, rang, b: h('button', { type: 'button', class: 'lien', clic: () => { if (m.lien[i] >= 0) m.lien[i] = -1; choisi = i; faux = faux.filter(x => x !== i); if (q.lang) dire(q.paires[i][0], q.lang); ctx.sauver(); maj(); } }, h('i', {}, String.fromCharCode(65 + rang)), q.images === 'traces' ? dessin(trace(q.paires[i][0])) : q.paires[i][0]) }));
    const D = droite.map(k => { const i = h('i', {}); return { k, i, b: h('button', { type: 'button', class: 'lien', clic: () => { if (choisi < 0) { const de = m.lien.indexOf(k); if (de >= 0) { m.lien[de] = -1; choisi = de; } ctx.sauver(); maj(); return; } m.lien = m.lien.map(x => x === k ? -1 : x); m.lien[choisi] = k; faux = faux.filter(x => x !== choisi); choisi = gauche.find(x => m.lien[x] < 0) ?? -1; ctx.sauver(); maj(); } }, i, q.paires[k][1]) }; });
    const maj = () => {
      G.forEach(({ i, b }) => { b.classList.toggle('actif', i === choisi); b.classList.toggle('pris', m.lien[i] >= 0); b.classList.toggle('faux', faux.includes(i)); });
      D.forEach(({ k, i, b }) => { const de = m.lien.indexOf(k), g = G.find(x => x.i === de); i.textContent = g ? String.fromCharCode(65 + g.rang) : ''; b.classList.toggle('pris', !!g); b.classList.toggle('faux', !!g && faux.includes(de)); });
    };
    const valider = () => {
      if (m.lien.includes(-1)) { annoncer(message, 'Touche un élément à gauche, puis celui qui va avec à droite.'); return; }
      const f = m.lien.map((k, i) => k === i ? -1 : i).filter(i => i >= 0);
      if (!f.length || !encore(ctx)) { m.lien = m.lien.map((x, i) => i); faux = f; choisi = -1; maj(); ctx.fini(f.length ? 1 : noteDe(ctx), f.length ? 'Les lettres montrent maintenant les bonnes paires.' : null); return; }
      if (m.e === 2) faux = f;
      annoncer(message, m.e === 1 ? `${n - f.length} sur ${n} ${n - f.length > 1 ? 'sont justes' : 'est juste'}. Cherche lesquelles changer.` : q.indice, true); maj();
    };
    maj();
    return { haut: [h('div', { class: `paires${q.images ? ' images' : ''}` }, h('div', {}, G.map(x => x.b)), h('div', {}, D.map(x => x.b))), message], bas: h('button', { type: 'button', class: 'principal', clic: valider }, 'Valider') };
  },

  /* ---------- Remettre dans l'ordre ---------- */
  ordre(q, ctx) {
    const m = ctx.memo, message = zoneMessage(), n = q.items.length, ordre = ordreGarde(ctx, 'o', n);
    m.suite = Array.isArray(m.suite) ? m.suite : [];
    let faux = [];
    const bs = ordre.map(i => { const r = h('i', {}); return { i, r, b: h('button', { type: 'button', class: 'lien', clic: () => { m.suite = m.suite.includes(i) ? m.suite.filter(x => x !== i) : [...m.suite, i]; faux = []; ctx.sauver(); maj(); } }, r, q.items[i][1] && dessin(vignette(q.items[i][1])), h('span', {}, noms(q.items[i][0]))) }; });
    const maj = () => bs.forEach(({ i, r, b }) => { const k = m.suite.indexOf(i); r.textContent = k >= 0 ? String(k + 1) : ''; b.classList.toggle('pris', k >= 0); b.classList.toggle('faux', faux.includes(i)); });
    const valider = () => {
      if (m.suite.length < n) { annoncer(message, 'Touche-les tous, dans l\'ordre. Touche encore pour enlever un numéro.'); return; }
      const f = m.suite.filter((x, i) => x !== i), sol = () => q.lien ? q.items.map(x => x[0]).join(` → `) : null;
      if (!f.length || !encore(ctx)) { m.suite = q.items.map((_, i) => i); bs.sort((a, b) => a.i - b.i).forEach(x => liste.append(x.b)); maj(); ctx.fini(f.length ? 1 : noteDe(ctx), sol() || (f.length ? 'Voici le bon ordre.' : null)); return; }
      if (m.e === 2) faux = f;
      annoncer(message, m.e === 1 ? 'Ce n\'est pas le bon ordre. Relis ta suite depuis le début.' : q.indice, true); maj();
    };
    const liste = h('div', { class: 'suite' }, bs.map(x => x.b));
    maj();
    return { haut: [liste, message], bas: h('button', { type: 'button', class: 'principal', clic: valider }, 'Valider') };
  },

  /* ---------- Explorer un décor : on regarde tout, puis on continue ---------- */
  explorer(q, ctx) {
    const m = ctx.memo, vus = m.vus = Array.isArray(m.vus) ? m.vus : [], fiche = h('div', { class: 'decouverte', 'aria-live': 'polite' }, h('p', { class: 'note' }, 'Touche un cercle.'));
    const suite = h('button', { type: 'button', class: 'principal', hidden: '', clic: () => ctx.fini(0) }, 'J\'ai tout regardé');
    const points = q.lieux.map(([x, y, nom], i) => h('button', { type: 'button', class: 'point', style: `left:${x / 4}%;top:${y / 2.8}%`, 'aria-label': nom, clic: () => { if (!vus.includes(i)) vus.push(i); ctx.sauver(); fiche.replaceChildren(h('b', {}, nom), h('p', {}, noms(q.lieux[i][3]))); maj(i); } }));
    const maj = ici => { points.forEach((p, i) => { p.classList.toggle('vu', vus.includes(i)); p.classList.toggle('ici', i === ici); }); suite.hidden = vus.length < points.length; };
    maj(-1);
    return { haut: [h('div', { class: 'scene' }, dessin(decor(q.d, SUR[q.sur] ? SUR[q.sur]() : '')), points), fiche], bas: suite, touche: k => k === 'Enter' && !suite.hidden && (ctx.fini(0), true) };
  },

  /* ---------- Placer sur la carte ---------- */
  carte(q, ctx) {
    const m = ctx.memo, message = zoneMessage(), consigne = h('p', { class: 'invite' }), zone = h('div', { class: 'scene' });
    m.i = m.i || 0; m.rate = m.rate || 0; m.e2 = m.e2 || 0;
    const maj = () => {
      const poses = q.lieux.slice(0, m.i).map(([id]) => { const [x, y] = LIEUX[id]; return `<g transform="translate(${x} ${y})"><circle r="7" fill="#2f6f7e" stroke="#fff" stroke-width="2"/><path d="M-3 0L-1 3L4-3" fill="none" stroke="#fff" stroke-width="2"/></g>`; }).join('');
      zone.replaceChildren(dessin(carteFrance(poses)));
      if (m.i < q.lieux.length) { const [, nom] = q.lieux[m.i]; consigne.replaceChildren('Touche ', h('b', {}, nom), '.'); }
    };
    zone.addEventListener('click', ev => {
      if (m.i >= q.lieux.length) return;
      const r = zone.firstChild.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width * 318, y = (ev.clientY - r.top) / r.height * 268;
      const [id, nom, info] = q.lieux[m.i], [lx, ly, rayon] = LIEUX[id], d = Math.hypot(x - lx, y - ly);
      if (d <= rayon + 6 || m.e2 >= 2) {
        const donne = d > rayon + 6;
        m.i++; m.e2 = 0; ctx.sauver(); annoncer(message, `${donne ? `C'était ici. ` : ''}${nom[0].toUpperCase() + nom.slice(1)}. ${info}`); maj();
        if (m.i >= q.lieux.length) { consigne.textContent = 'Tout est placé.'; ctx.fini(!m.rate ? 3 : m.rate <= 3 ? 2 : 1); }
      } else {
        m.rate++; m.e2++; ctx.sauver();
        const dir = `${Math.abs(y - ly) > 26 ? (y > ly ? 'au nord' : 'au sud') : ''}${Math.abs(x - lx) > 26 ? ` ${x > lx ? 'à l\'ouest' : 'à l\'est'}` : ''}`.trim().replace(/ à/, ' et à');
        annoncer(message, m.e2 === 1 ? 'Ce n\'est pas là. Cherche encore.' : `Regarde plutôt plus ${dir.replace(/^à/, 'à') || 'près d\'ici'}.`, true);
      }
    });
    maj();
    return { haut: [consigne, zone, message] };
  },

  /* ---------- La grotte dans le noir : la lampe suit le doigt ---------- */
  lampe(q, ctx) {
    const m = ctx.memo, vus = m.vus = Array.isArray(m.vus) ? m.vus : [], message = zoneMessage();
    const figs = q.items.map(([n, x, y, t]) => peinture(n, x, y, t, n === 'main' ? '#a5432c' : ['#a5432c', '#4a3a30', '#8a5a2b'][x % 3])).join('');
    const scene = dessin(decor('grotte', `${figs}<defs><radialGradient id="halo"><stop offset="0" stop-color="#000"/><stop offset=".62" stop-color="#000" stop-opacity=".9"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient><mask id="nuit"><rect width="400" height="280" fill="#fff"/><circle class="halo" cx="200" cy="262" r="58" fill="url(#halo)"/></mask></defs><rect class="noir" width="400" height="280" fill="#17110e" stroke="none" mask="url(#nuit)"/>`));
    const halo = scene.querySelector('.halo'), suite = h('button', { type: 'button', class: 'principal', hidden: '', clic: () => ctx.fini(0) }, 'Je les ai bien en tête');
    const compte = () => { suite.hidden = vus.length < q.items.length; };
    const bouger = ev => {
      const r = scene.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width * 400, y = (ev.clientY - r.top) / r.height * 280;
      halo.setAttribute('cx', x); halo.setAttribute('cy', y);
      q.items.forEach((it, i) => { if (!vus.includes(i) && Math.hypot(x - it[1], y - it[2]) < 26) { vus.push(i); ctx.sauver(); annoncer(message, `Tu découvres ${it[4]}. ${vus.length < q.items.length ? `Encore ${q.items.length - vus.length}.` : 'Tu les as toutes. Regarde-les encore, puis ferme les yeux.'}`); compte(); } });
    };
    scene.classList.add('tactile');
    scene.addEventListener('pointerdown', ev => { scene.setPointerCapture(ev.pointerId); bouger(ev); }); scene.addEventListener('pointermove', bouger);
    if (vus.length) annoncer(message, `${vus.length} sur ${q.items.length}.`); compte();
    return { haut: [h('div', { class: 'scene' }, scene), message], bas: suite };
  },

  /* ---------- Symétrie sur quadrillage ---------- */
  symetrie(q, ctx) {
    const m = ctx.memo, message = zoneMessage(), L = q.moitie[0].length, H = q.moitie.length, plein = (l, c) => q.moitie[l][c] === '1';
    m.pris = Array.isArray(m.pris) ? m.pris : [];
    let faux = [];
    const grille = h('div', { class: 'quadrillage', style: `--l:${2 * L}` }), cases = [];
    for (let l = 0; l < H; l++) for (let c = 0; c < 2 * L; c++) {
      if (c < L) { grille.append(h('span', { class: `carreau${plein(l, c) ? ' peint' : ''}${c === L - 1 ? ' axe' : ''}` })); continue; }
      const id = l * L + (c - L), b = h('button', { type: 'button', class: 'carreau', 'aria-label': `Ligne ${l + 1}, colonne ${c + 1}`, clic: () => { m.pris = m.pris.includes(id) ? m.pris.filter(x => x !== id) : [...m.pris, id]; faux = faux.filter(x => x !== id); ctx.sauver(); maj(); } });
      cases.push([id, b]); grille.append(b);
    }
    const attendus = []; for (let l = 0; l < H; l++) for (let c = 0; c < L; c++) if (plein(l, L - 1 - c)) attendus.push(l * L + c);
    const maj = () => cases.forEach(([id, b]) => { b.classList.toggle('peint', m.pris.includes(id)); b.classList.toggle('faux', faux.includes(id)); });
    const valider = () => {
      if (!m.pris.length) { annoncer(message, 'Touche les cases à peindre, à droite de l\'axe.'); return; }
      const f = [...m.pris.filter(x => !attendus.includes(x)), ...attendus.filter(x => !m.pris.includes(x))];
      if (!f.length || !encore(ctx)) { m.pris = attendus; faux = f; maj(); ctx.fini(f.length ? 1 : noteDe(ctx)); return; }
      if (m.e === 2) faux = f;
      annoncer(message, m.e === 1 ? `${pluriel(f.length, 'case est à revoir', 'cases sont à revoir')}. Compte toujours à partir de l'axe rouge.` : 'Les cases marquées sont à changer.', true); maj();
    };
    maj();
    return { haut: [grille, message], bas: h('button', { type: 'button', class: 'principal', clic: valider }, 'Valider') };
  },

  /* ---------- Programmer un trajet ---------- */
  parcours(q, ctx) {
    const g = q.grilles[ctx.v % q.grilles.length], m = ctx.memo, message = zoneMessage(), D = [[0, -1], [1, 0], [0, 1], [-1, 0]];
    const NOMS = { a: ['↑', 'Avance'], g: ['↰', 'Tourne à gauche'], d: ['↱', 'Tourne à droite'] };
    m.prog = typeof m.prog === 'string' ? m.prog.replace(/[^agd]/g, '').slice(0, 30) : '';
    let pos = [...g.dep], enMarche = false, trace1 = [];
    const eau = (x, y) => g.eau.some(e => e[0] === x && e[1] === y), T = 60;
    const zone = h('div', { class: 'scene plan' }), liste = h('div', { class: 'programme', 'aria-label': 'Ton programme' });
    const maj = () => {
      let s = '';
      for (let y = 0; y < g.l; y++) for (let x = 0; x < g.l; x++) s += `<rect x="${x * T}" y="${y * T}" width="${T}" height="${T}" fill="${eau(x, y) ? '#7fb0c2' : (x + y) % 2 ? '#d5cc99' : '#ddd5a8'}" stroke="#b5ab78" stroke-width="1.5"/>${eau(x, y) ? `<path d="M${x * T + 12} ${y * T + 24}q9-6 18 0t18 0M${x * T + 12} ${y * T + 40}q9-6 18 0t18 0" fill="none" stroke="#dff0f5" stroke-width="3"/>` : ''}`;
      trace1.forEach(([x, y]) => { s += `<circle cx="${x * T + 30}" cy="${y * T + 30}" r="5" fill="#a5432c"/>`; });
      s += placer(DESSINS.coquillage({}), g.but[0] * T + 30, g.but[1] * T + 30, .42);
      s += `<g transform="translate(${pos[0] * T + 30} ${pos[1] * T + 30})"><path d="M0-28L9-14H-9Z" transform="rotate(${pos[2] * 90})" fill="#a5432c" stroke="#fff" stroke-width="1.5"/>${placer(DESSINS.chiot({ c: ROBES[etat.chien.robe] }), 0, 2, .24)}</g>`;
      zone.innerHTML = `<svg viewBox="-4 -4 ${g.l * T + 8} ${g.l * T + 8}" role="img" aria-label="Le marais vu du dessus" stroke="${ENCRE}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${s}</svg>`;
      liste.replaceChildren(...(m.prog ? [...m.prog].map((c, i) => h('button', { type: 'button', 'aria-label': `${NOMS[c][1]}, toucher pour enlever`, clic: () => { if (enMarche) return; m.prog = m.prog.slice(0, i) + m.prog.slice(i + 1); ctx.sauver(); maj(); } }, NOMS[c][0])) : [h('span', { class: 'note' }, 'Ton programme s\'écrit ici.')]));
    };
    const chemin = prog => { const p = [...g.dep], r = [[...p]]; let ok = true; for (const c of prog) { if (c === 'a') { const x = p[0] + D[p[2]][0], y = p[1] + D[p[2]][1]; if (x < 0 || y < 0 || x >= g.l || y >= g.l || eau(x, y)) { ok = false; break; } p[0] = x; p[1] = y; } else p[2] = (p[2] + (c === 'd' ? 1 : 3)) % 4; r.push([...p]); } return { r, ok, arrive: ok && p[0] === g.but[0] && p[1] === g.but[1] }; };
    /* Un trajet juste, pour la solution : recherche en largeur. */
    const solution = () => { const vus = new Set([g.dep.join()]), file = [[g.dep, '']]; while (file.length) { const [p, s] = file.shift(); if (p[0] === g.but[0] && p[1] === g.but[1]) return s; for (const c of 'agd') { const n = c === 'a' ? [p[0] + D[p[2]][0], p[1] + D[p[2]][1], p[2]] : [p[0], p[1], (p[2] + (c === 'd' ? 1 : 3)) % 4]; if (n[0] < 0 || n[1] < 0 || n[0] >= g.l || n[1] >= g.l || eau(n[0], n[1]) || vus.has(n.join())) continue; vus.add(n.join()); file.push([n, s + c]); } } return ''; };
    const lancer = () => {
      if (enMarche) return;
      if (!m.prog) { annoncer(message, 'Prépare d\'abord les instructions.'); return; }
      const c = chemin(m.prog); let i = 0; enMarche = true; trace1 = []; annoncer(message, '');
      const pas = () => {
        if (!zone.isConnected) return;
        pos = [...c.r[i]]; trace1.push([pos[0], pos[1]]); maj();
        if (++i < c.r.length) { setTimeout(pas, 330); return; }
        enMarche = false;
        if (c.arrive) { ctx.fini(noteDe(ctx)); return; }
        if (!encore(ctx, 5)) { m.prog = solution(); trace1 = chemin(m.prog).r; pos = [...trace1[trace1.length - 1]]; maj(); ctx.fini(1, 'Voici un programme qui marche. Suis-le du doigt.'); return; }
        annoncer(message, !c.ok ? `{chien} s'arrête : l'instruction ${c.r.length} le mène ${c.r.length ? 'dans l\'eau ou hors du plan' : ''}. Corrige ton programme.` : 'Le programme est fini, mais {chien} n\'est pas arrivé. Que manque-t-il ?', true);
        setTimeout(() => { if (zone.isConnected && !enMarche) { pos = [...g.dep]; maj(); } }, 1400);
      };
      pas();
    };
    maj();
    return { haut: [zone, liste, message], bas: h('div', {}, h('div', { class: 'commandes' }, 'agd'.split('').map(c => h('button', { type: 'button', clic: () => { if (enMarche || m.prog.length >= 30) return; m.prog += c; ctx.sauver(); maj(); } }, h('b', {}, NOMS[c][0]), NOMS[c][1]))), h('button', { type: 'button', class: 'principal', clic: lancer }, 'Lancer le programme')) };
  },

  /* ---------- Rejouer une mélodie ---------- */
  melodie(q, ctx) {
    const m = ctx.memo, message = zoneMessage(), F = [523.25, 587.33, 698.46, 783.99, 880], TOURS = [3, 4, 5];
    m.tour = m.tour || 0; m.rate = m.rate || 0;
    if (!Array.isArray(m.air)) { m.air = []; while (m.air.length < 5) { const n = Math.floor(Math.random() * 5); if (n !== m.air[m.air.length - 1]) m.air.push(n); } ctx.sauver(); }
    let joue2 = false, i = 0, audio = null;
    const son = n => {
      try {
        audio = audio || new (window.AudioContext || window.webkitAudioContext)(); if (audio.state === 'suspended') audio.resume();
        const t = audio.currentTime, g = audio.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.22, t + .05); g.gain.setValueAtTime(.2, t + .3); g.gain.linearRampToValueAtTime(0, t + .48); g.connect(audio.destination);
        [[1, 1, 'sine'], [2, .18, 'sine'], [3, .06, 'triangle']].forEach(([k, v, type]) => { const o = audio.createOscillator(), a = audio.createGain(); o.type = type; o.frequency.value = F[n] * k; a.gain.value = v; o.connect(a); a.connect(g); o.start(t); o.stop(t + .5); });
      } catch (e) { /* pas de son : les trous de la flûte s'allument quand même */ }
      trousF[n].classList.add('ici'); setTimeout(() => trousF[n].classList.remove('ici'), 380);
    };
    const ecouter = () => { if (joue2) return; joue2 = true; i = 0; annoncer(message, 'Écoute…'); const notes = m.air.slice(0, TOURS[m.tour]); notes.forEach((n, k) => setTimeout(() => { if (message.isConnected) son(n); }, 250 + k * 620)); setTimeout(() => { joue2 = false; if (message.isConnected) annoncer(message, 'À toi.'); }, 250 + notes.length * 620); };
    const trousF = F.map((_, n) => h('button', { type: 'button', class: 'trou-flute', 'aria-label': `Note ${n + 1}`, clic: () => {
      if (joue2) return;
      son(n);
      if (m.tour >= TOURS.length) return;
      if (n !== m.air[i]) { m.rate++; ctx.sauver(); i = 0; annoncer(message, m.rate >= 6 ? 'Ce n\'est pas cet air. Tu peux le réécouter, ou continuer l\'aventure.' : 'Ce n\'est pas cet air. Réécoute-le, puis recommence.', true); passer.hidden = m.rate < 6; return; }
      if (++i < TOURS[m.tour]) return;
      m.tour++; i = 0; ctx.sauver();
      if (m.tour === TOURS.length) { ctx.fini(!m.rate ? 3 : 2); return; }
      annoncer(message, `Oui ! L'air continue, avec ${TOURS[m.tour]} notes. Écoute-le.`);
    } }, h('span', {}, String(n + 1))));
    const passer = h('button', { type: 'button', class: 'discret', hidden: '', clic: () => ctx.fini(1) }, 'Continuer l\'aventure');
    annoncer(message, `Trois mélodies : 3, 4, puis 5 notes. Tu en es à la ${['première', 'deuxième', 'troisième'][m.tour] || 'dernière'}.`);
    return { haut: [h('div', { class: 'flute' }, trousF), message], bas: h('div', { class: 'actions' }, h('button', { type: 'button', class: 'principal', clic: ecouter }, 'Écouter l\'air'), passer), touche: k => /^[1-5]$/.test(k) && (trousF[k - 1].click(), true) };
  },

  /* ---------- Peindre librement ---------- */
  peindre(q, ctx) {
    const COUL = [['#a5432c', 'Ocre rouge'], ['#c98a2b', 'Ocre jaune'], ['#33302f', 'Charbon']], zone = h('div', { class: 'scene' }), F = etat.fresque;
    let c = 0, courant = null;
    const svgTraits = () => F.map(t => t[1].length === 2 ? `<circle cx="${t[1][0]}" cy="${t[1][1]}" r="5" fill="${COUL[t[0]][0]}" stroke="none"/>` : `<path d="M${t[1].reduce((s, v, i) => s + (i ? i % 2 ? ' ' : 'L' : '') + v, '')}" fill="none" stroke="${COUL[t[0]][0]}" stroke-width="9" opacity=".9"/>`).join('');
    const maj = () => { zone.replaceChildren(dessin(decor('grotte', svgTraits()))); };
    const xy = ev => { const r = zone.getBoundingClientRect(); return [Math.round(Math.min(400, Math.max(0, (ev.clientX - r.left) / r.width * 400))), Math.round(Math.min(280, Math.max(0, (ev.clientY - r.top) / r.height * 280)))]; };
    zone.classList.add('tactile');
    zone.addEventListener('pointerdown', ev => { if (F.length >= 80) { annoncer(message, 'La paroi est pleine. Efface un trait pour continuer.'); return; } zone.setPointerCapture(ev.pointerId); courant = [c, xy(ev)]; F.push(courant); maj(); });
    zone.addEventListener('pointermove', ev => { if (!courant || courant[1].length >= 240) return; const [x, y] = xy(ev), p = courant[1]; if (Math.hypot(x - p[p.length - 2], y - p[p.length - 1]) < 4) return; p.push(x, y); maj(); });
    ['pointerup', 'pointercancel'].forEach(n => zone.addEventListener(n, () => { courant = null; ctx.sauver(); }));
    const message = zoneMessage(), couleurs = COUL.map(([v, nom], i) => h('button', { type: 'button', class: 'couleur', clic: () => { c = i; choix(); } }, h('i', { style: `background:${v}` }), nom)), choix = () => couleurs.forEach((b, i) => b.classList.toggle('pris', i === c));
    maj(); choix();
    return { haut: [zone, h('div', { class: 'couleurs' }, couleurs), message], bas: h('div', { class: 'actions' }, h('button', { type: 'button', class: 'principal', clic: () => { ctx.sauver(); ctx.fini(0); } }, 'Ma peinture est finie'), h('button', { type: 'button', class: 'discret', clic: () => { F.pop(); ctx.sauver(); maj(); } }, 'Effacer le dernier trait')) };
  },

  /* ---------- La veillée : retrouver un savoir de mémoire ---------- */
  savoir(q, ctx) {
    const m = ctx.memo, message = zoneMessage(), saisie = h('div', { class: 'saisie' }), [, justes, info] = SAVOIRS[q.id];
    m.txt = m.txt || '';
    const maj = () => { saisie.textContent = m.txt; }, rate = () => ctx.fini(1, h('div', {}, h('p', { class: 'grand-mot' }, justes[0]), h('p', {}, info)));
    const valider = () => {
      const lu = bas(m.txt);
      if (!lu) { annoncer(message, 'Cherche dans ta tête, puis écris.'); return; }
      if (justes.some(j => bas(j) === lu)) { ctx.fini(noteDe(ctx), info); return; }
      const proche = justes.some(j => distance(sansAccent(j), sansAccent(lu)) <= (j.length > 6 ? 3 : 2));
      if (!encore(ctx)) { rate(); return; }
      annoncer(message, proche ? 'Tu as la bonne idée ! Regarde l\'orthographe.' : m.e === 1 ? 'Ce n\'est pas ce mot. Relis la question, et repense à l\'image.' : `Il commence par « ${justes[0][0]} ».`, true);
    };
    const pav = clavierLettres(c => { if (m.txt.length < 26) m.txt += c; ctx.sauver(); maj(); }, () => { m.txt = [...m.txt].slice(0, -1).join(''); ctx.sauver(); maj(); }, valider);
    maj();
    return { haut: [h('p', { class: 'histoire' }, SAVOIRS[q.id][0]), saisie, message, h('button', { type: 'button', class: 'discret', clic: rate }, 'Je ne sais plus')], bas: pav, touche: pav.touche };
  }
};
