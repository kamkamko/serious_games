/* La clinique de la mémoire : dictée → image-mémoire → tour de la pièce → révisions espacées.
 * Ni chrono, ni score à battre, ni pénalité si l'on ne joue pas. */
const CLE = 'clinique-memoire-v1';
const DELAIS = [0, 2, 5, 14, 30, 60]; // jours avant de revoir un mot, selon son niveau
const TAILLE_RONDE = 15;
const JOUR = 86400000;

/* ---------- Sauvegarde ---------- */
const vide = () => ({ mots: {}, images: {}, finies: {}, visite: null, sansSon: false });
let etat = vide();

function entierEntre(v, min, max) { return Number.isInteger(v) && v >= min && v <= max ? v : null; }

/* Ne garde que ce qui a la bonne forme : la sauvegarde peut venir d'un lien. */
function nettoyer(brut) {
  const e = vide();
  if (!brut || typeof brut !== 'object') return e;
  for (const id in brut.mots || {}) {
    const m = brut.mots[id];
    if (!Object.hasOwn(MOTS, id) || !m) continue;
    const n = entierEntre(m.n, 1, 5), vu = entierEntre(m.vu, 0, 9e6), rate = entierEntre(m.rate, 0, 1e6);
    if (n !== null && vu !== null) e.mots[id] = { n, vu, rate: rate || 0 };
  }
  for (const id in brut.images || {}) {
    if (Object.hasOwn(MOTS, id) && typeof brut.images[id] === 'string') e.images[id] = brut.images[id].slice(0, 300);
  }
  PIECES.forEach(p => { if (brut.finies && brut.finies[p.id] === true) e.finies[p.id] = true; });
  e.sansSon = brut.sansSon === true;
  const v = brut.visite;
  if (v && Array.isArray(v.file) && v.file.length && v.file.every(id => Object.hasOwn(MOTS, id))
      && ['mot', 'tour'].includes(v.phase) && entierEntre(v.i, 0, v.file.length - 1) !== null
      && (v.type === 'ronde' || PIECES.some(p => p.id === v.piece))) {
    e.visite = {
      type: v.type === 'ronde' ? 'ronde' : 'piece', piece: v.piece, file: v.file, i: v.i, phase: v.phase,
      rates: Array.isArray(v.rates) ? v.rates.filter(id => Object.hasOwn(MOTS, id)) : [],
      etape: ['dictee', 'image', 'memoire', 'exact'].includes(v.etape) ? v.etape : 'dictee',
      total: v.file.length
    };
  }
  return e;
}
function charger() {
  try { etat = nettoyer(JSON.parse(localStorage.getItem(CLE))); } catch (e) { etat = vide(); }
}
let sauvegardeOk = true;
function sauver() {
  try { localStorage.setItem(CLE, JSON.stringify(etat)); sauvegardeOk = true; } catch (e) { sauvegardeOk = false; }
}

/* ---------- Mémoire espacée ---------- */
function aujourdhui() { const d = new Date(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / JOUR); }
function noter(id, reussi) {
  const m = etat.mots[id];
  if (!m) etat.mots[id] = { n: reussi ? 2 : 1, vu: aujourdhui(), rate: reussi ? 0 : 1 };
  else if (!reussi) { m.n = 1; m.vu = aujourdhui(); m.rate++; }
  else if (m.vu !== aujourdhui()) { m.n = Math.min(5, m.n + 1); m.vu = aujourdhui(); } // refaire un mot le même jour ne compte pas
}
function aRevoir() {
  const j = aujourdhui();
  return Object.keys(etat.mots)
    .filter(id => j - etat.mots[id].vu >= DELAIS[etat.mots[id].n])
    .sort((a, b) => etat.mots[a].n - etat.mots[b].n || etat.mots[a].vu - etat.mots[b].vu);
}

/* ---------- Petits outils d'affichage (jamais de HTML venant d'une saisie) ---------- */
const app = document.getElementById('app');
function h(nom, props, ...enfants) {
  const e = document.createElement(nom);
  for (const k in props || {}) {
    if (k === 'clic') e.addEventListener('click', props[k]);
    else if (k === 'class') e.className = props[k];
    else e.setAttribute(k, props[k]);
  }
  enfants.flat().forEach(c => { if (c !== null && c !== undefined && c !== false) e.append(c); });
  return e;
}
let toucheClavier = null;
function afficher(...enfants) {
  toucheClavier = null;
  app.className = '';
  app.replaceChildren(...enfants.filter(Boolean));
  window.scrollTo(0, 0);
}
function motMarque(m) {
  return m.marque.split(/(\[[^\]]+\])/).filter(Boolean)
    .map(s => s[0] === '[' ? h('span', { class: 'piege' }, s.slice(1, -1)) : s);
}
const petitArticle = a => a ? h('small', {}, a + (a.endsWith("'") ? '' : ' ')) : null;
function vignette(m) {
  const svg = svgEl('svg', { viewBox: '0 0 100 100', 'aria-hidden': 'true' });
  dessinerMeuble(svg, m.lieu, 0, 0, 100, m.image);
  return svg;
}

/* ---------- Voix ---------- */
const synth = window.speechSynthesis;
let voixFr = null;
function choisirVoix() { const v = synth.getVoices().filter(x => /^fr/i.test(x.lang)); voixFr = v.find(x => /^fr[-_]FR/i.test(x.lang)) || v[0] || null; }
if (synth) { choisirVoix(); if (synth.addEventListener) synth.addEventListener('voiceschanged', choisirVoix); }
function dire(...textes) {
  if (!synth || etat.sansSon) return;
  synth.cancel();
  textes.forEach(t => {
    const u = new SpeechSynthesisUtterance(t);
    u.lang = 'fr-FR'; u.rate = .82; if (voixFr) u.voice = voixFr;
    synth.speak(u);
  });
}
const phraseEntiere = m => m.phrase.replace(/[{}]/g, '');
const dicter = m => dire(m.mot, phraseEntiere(m), m.mot);

/* ---------- Comparaison ---------- */
const propre = s => s.replace(/[’`´]/g, "'").replace(/\s+/g, ' ').trim().normalize('NFC');
function comparer(saisie, m) {
  const s = propre(saisie);
  const nomPropre = m.mot !== m.mot.toLowerCase();
  if (s === m.mot || (!nomPropre && s.toLowerCase() === m.mot)) return 'exact';
  return s.toLowerCase() === m.mot.toLowerCase() ? 'majuscule' : 'faux';
}
/* Lettres de la saisie qui ne sont pas à leur place (plus longue suite commune). */
function lettresFausses(saisie, mot) {
  const a = [...propre(saisie)], b = [...mot];
  const t = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--)
    t[i][j] = a[i].toLowerCase() === b[j].toLowerCase() ? 1 + t[i + 1][j + 1] : Math.max(t[i + 1][j], t[i][j + 1]);
  const r = []; let i = 0, j = 0;
  while (i < a.length) {
    if (j < b.length && a[i].toLowerCase() === b[j].toLowerCase()) { r.push([a[i], false]); i++; j++; }
    else if (j < b.length && t[i][j + 1] >= t[i + 1][j]) j++;
    else { r.push([a[i], true]); i++; }
  }
  return r;
}

/* ---------- Accueil ---------- */
function prenom() {
  try { return (JSON.parse(localStorage.getItem('veterinaire-en-herbe-save')) || {}).prenom || ''; } catch (e) { return ''; }
}
function accueil() {
  if (synth) synth.cancel();
  const v = etat.visite, revoir = aRevoir(), qui = prenom();
  const blocs = [
    h('div', { class: 'barre' }, h('a', { class: 'bouton discret', href: 'index.html' }, '← Tous les jeux')),
    h('h1', {}, 'La clinique de la mémoire'),
    h('p', { class: 'note' }, `Bonjour docteure${qui ? ' ' + qui : ''} ! Chaque pièce garde des mots, et chaque mot a son image.`)
  ];
  if (!sauvegardeOk) blocs.push(h('p', { class: 'carte' }, "Attention : ce navigateur n'enregistre pas la partie. Essaie sans la navigation privée."));
  if (v) {
    const p = PIECES.find(x => x.id === v.piece);
    blocs.push(h('div', { class: 'carte' },
      h('p', {}, h('b', {}, v.type === 'ronde' ? 'Ta ronde est en cours.' : `${p.animal} ${p.patient} t'attend.`)),
      h('p', { class: 'note' }, v.phase === 'tour' ? 'Il reste le tour de la pièce.' : `${v.piece ? PIECES.find(x => x.id === v.piece).nom + ', mot' : 'Mot'} ${v.i + 1} sur ${v.file.length}.`),
      h('button', { class: 'principal', clic: reprendre }, 'Reprendre ma visite')));
  }
  if (revoir.length) {
    const n = Math.min(TAILLE_RONDE, revoir.length);
    blocs.push(h('div', { class: 'carte' },
      h('p', {}, h('b', {}, `La ronde : ${n} mot${n > 1 ? 's' : ''} à revoir`)),
      h('p', { class: 'note' }, 'Retourne voir tes images avant de découvrir une nouvelle pièce.'),
      h('button', { class: v ? '' : 'principal', clic: () => commencer('ronde', revoir.slice(0, TAILLE_RONDE)) }, 'Faire la ronde')));
  }
  LISTES.forEach(l => {
    blocs.push(h('h2', {}, l.titre), h('div', { class: 'pieces' }, l.pieces.map(p => {
      const vus = p.mots.filter(m => etat.mots[m.id]).length;
      const b = h('button', { class: 'piece', style: `background:${p.mur}`, clic: () => ouvrirPiece(p) },
        h('span', { class: 'animal' }, p.animal), h('b', {}, p.nom), h('small', {}, p.patient),
        h('small', {}, etat.finies[p.id] ? 'Guéri ✓' : `${vus} mot${vus > 1 ? 's' : ''} sur ${p.mots.length}`),
        h('div', { class: 'fil' }, h('i', { style: `width:${100 * vus / p.mots.length}%` })));
      return b;
    })));
  });
  blocs.push(h('button', { class: 'discret', clic: parents }, 'Pour les parents'));
  afficher(...blocs);
}

/* ---------- Une pièce ---------- */
function ouvrirPiece(p) {
  const enCours = etat.visite && etat.visite.piece === p.id && etat.visite.type === 'piece';
  const detail = h('div', {});
  const montrer = place => {
    const ms = p.mots.filter(m => m.place === place);
    if (!ms.some(m => etat.mots[m.id])) { detail.replaceChildren(h('p', { class: 'note' }, "Il n'y a pas encore d'image ici.")); return; }
    detail.replaceChildren(...ms.filter(m => etat.mots[m.id]).map(m => h('div', { class: 'carte' },
      h('div', { class: 'grand-mot' }, petitArticle(m.article), motMarque(m)), h('p', {}, etat.images[m.id] || m.aide))));
  };
  afficher(
    h('div', { class: 'barre' }, h('button', { clic: accueil }, '← Clinique'), h('span', { class: 'etape' }, p.liste)),
    h('h1', {}, `${p.animal} ${p.nom}`),
    h('p', {}, etat.finies[p.id] ? p.fin : p.intro),
    h('div', { class: 'actions' },
      enCours ? h('button', { class: 'principal', clic: reprendre }, 'Reprendre ma visite')
        : h('button', { class: 'principal', clic: () => lancerPiece(p) }, etat.finies[p.id] ? 'Refaire la visite' : `Commencer la visite (${p.mots.length} mots)`),
      etat.finies[p.id] && h('button', { clic: () => histoire(p) }, "Relire l'histoire")),
    dessinerPiece(p, imagesRangees(p), montrer), detail,
    h('p', { class: 'note' }, 'Touche un meuble pour revoir son image.'));
}
/* Une image est visible quand au moins un des mots de l'emplacement est rangé. */
function imagesRangees(p, actif = -1, cachees = []) {
  return place => {
    const m = p.mots.find(x => x.place === place && etat.mots[x.id] && !cachees.includes(x.id));
    const cache = p.mots.some(x => x.place === place && cachees.includes(x.id));
    return { image: m && !cache ? m.image : '', actif: place === actif };
  };
}
function lancerPiece(p) {
  if (etat.visite && !confirmerRemplacement) { demanderRemplacement(() => lancerPiece(p)); return; }
  confirmerRemplacement = false;
  commencer('piece', p.mots.map(m => m.id), p.id);
}
let confirmerRemplacement = false;
function demanderRemplacement(suite) {
  afficher(h('div', { class: 'carte' }, h('p', {}, h('b', {}, 'Tu as déjà une visite en cours.')),
    h('p', {}, 'Si tu en commences une autre, les mots déjà rangés restent dans ta mémoire.'),
    h('div', { class: 'actions' },
      h('button', { class: 'principal', clic: reprendre }, 'Reprendre ma visite'),
      h('button', { clic: () => { confirmerRemplacement = true; suite(); } }, 'En commencer une autre'))));
}
function commencer(type, file, piece) {
  if (type === 'ronde' && etat.visite && !confirmerRemplacement) { demanderRemplacement(() => commencer(type, file)); return; }
  confirmerRemplacement = false;
  etat.visite = { type, piece, file, i: 0, phase: 'mot', rates: [], etape: 'dictee', total: file.length };
  sauver(); reprendre();
}

/* ---------- La visite ---------- */
function reprendre() {
  const v = etat.visite;
  if (!v) { accueil(); return; }
  const m = MOTS[v.file[v.i]];
  if (v.etape === 'image') ecranImage(m, null);
  else if (v.etape === 'exact') ecranExact(m);
  else ecranEcrire(m);
}
function aller(etape) { etat.visite.etape = etape; sauver(); reprendre(); }

function entete() {
  const v = etat.visite;
  const titre = v.type === 'ronde' ? 'La ronde' : v.phase === 'tour' ? 'Le tour de la pièce' : PIECES.find(p => p.id === v.piece).nom;
  return h('div', {},
    h('div', { class: 'barre' }, h('button', { clic: accueil }, 'Pause'), h('span', { class: 'etape' }, `${titre} · ${v.i + 1} / ${v.file.length}`)),
    h('div', { class: 'fil' }, h('i', { style: `width:${100 * v.i / v.file.length}%` })));
}
/* Sur grand écran, la pièce reste visible à côté du travail. */
function afficherAvecPiece(m, ...contenu) {
  const v = etat.visite, p = PIECES.find(x => x.id === m.piece);
  const cachees = v.etape === 'dictee' || v.etape === 'memoire' ? v.file.slice(v.phase === 'tour' || v.type === 'ronde' ? v.i : v.file.length) : [];
  afficher(entete(), h('div', { class: 'duo' },
    h('div', { class: 'cote' }, dessinerPiece(p, imagesRangees(p, m.place, v.etape === 'memoire' ? [m.id, ...cachees] : cachees))),
    h('div', {}, ...contenu)));
  app.className = 'large';
}

function ecranEcrire(m) {
  const v = etat.visite, memoire = v.etape === 'memoire', connu = memoire || v.phase === 'tour' || v.type === 'ronde';
  const [avant, apres] = m.phrase.split(/\{[^}]+\}/);
  let texte = '', aideVue = false;
  const zone = h('div', { class: 'saisie', 'aria-live': 'polite', 'aria-label': 'Ta réponse' });
  const message = h('p', { class: 'message' });
  const indice = h('div', {});
  const maj = () => { zone.textContent = texte; };
  const valider = () => {
    if (!propre(texte)) { message.textContent = 'Écris le mot, puis touche Valider.'; return; }
    const r = comparer(texte, m);
    if (r === 'majuscule') { message.textContent = 'Les lettres sont bonnes. Attention aux majuscules !'; return; }
    if (r === 'exact') {
      if (!memoire) { if (v.phase === 'mot') noter(m.id, !aideVue); }
      aller('exact');
    } else {
      if (!memoire) rater(m);
      v.etape = 'image'; sauver();
      ecranImage(m, texte);
    }
  };
  const montrerIndice = () => {
    aideVue = true;
    indice.replaceChildren(h('div', { class: 'illustration' }, vignette(m), h('p', {}, etat.images[m.id] || (m.image + ' ' + indiceSansReponse(m)))));
  };
  const clavier = creerClavier({
    lettre: c => { if (texte.length < 30) texte += c; message.textContent = ''; maj(); },
    effacer: () => { texte = [...texte].slice(0, -1).join(''); maj(); }, valider
  });
  afficherAvecPiece(m,
    connu && h('p', { class: 'lieu', style: 'text-align:center;margin:8px 0 0' }, `Souviens-toi${v.type === 'ronde' ? ' (' + PIECES.find(p => p.id === m.piece).nom + ')' : ''} : ton image est ${LIEUX[m.lieu]}.`),
    h('p', { class: 'phrase' }, avant, h('span', { class: 'trou' }, '\u00a0'), apres),
    etat.sansSon || !synth ? apercu(m) : h('div', { class: 'sons' },
      h('button', { clic: () => dire(m.mot) }, '🔊 Le mot'), h('button', { clic: () => dire(phraseEntiere(m)) }, '🔊 La phrase')),
    zone, message, clavier,
    h('div', { style: 'text-align:center' },
      connu ? h('button', { class: 'discret', clic: montrerIndice }, 'Revoir mon image')
        : h('button', { class: 'discret', clic: () => { rater(m); aller('image'); } }, 'Je ne sais pas encore, montre-moi')),
    indice);
  toucheClavier = clavier.touche;
  dicter(m);
}
/* Sans la voix : le mot se montre trois secondes, puis se cache. */
function apercu(m) {
  const b = h('button', { clic: () => { b.textContent = m.mot; b.disabled = true; setTimeout(() => { b.textContent = 'Revoir le mot 3 secondes'; b.disabled = false; }, 3000); } }, 'Voir le mot 3 secondes');
  return h('div', { class: 'sons' }, b);
}
/* L'aide, avec le mot lui-même masqué. */
function indiceSansReponse(m) {
  return m.aide.replace(new RegExp(`(?<!\\p{L})${m.mot}(?!\\p{L})`, 'giu'), '…');
}
function rater(m) {
  const v = etat.visite;
  if (v.phase === 'mot') { noter(m.id, false); if (!v.rates.includes(m.id)) v.rates.push(m.id); }
  else noter(m.id, false);
}

function ecranImage(m, essai) {
  const aide = etat.images[m.id] || m.aide;
  const texteAide = h('p', {}, aide);
  const zoneImage = h('div', {});
  const inventer = () => {
    const champ = h('textarea', { maxlength: '300', placeholder: 'Dans ma tête, je vois…', 'aria-label': 'Mon image à moi' });
    champ.value = etat.images[m.id] || '';
    zoneImage.replaceChildren(champ, h('div', { class: 'actions' },
      h('button', { clic: () => { const t = champ.value.trim(); if (t) etat.images[m.id] = t; else delete etat.images[m.id]; sauver(); texteAide.textContent = t || m.aide; zoneImage.replaceChildren(boutonInventer); } }, 'Garder mon image')));
    champ.focus();
  };
  const boutonInventer = h('button', { class: 'discret', clic: inventer }, 'Inventer ma propre image');
  zoneImage.append(boutonInventer);
  afficherAvecPiece(m,
    h('div', { class: 'carte' },
      essai && h('p', { class: 'essai' }, 'Tu as écrit : ', lettresFausses(essai, m.mot).map(([c, faux]) => faux ? h('span', { class: 'faux' }, c) : c)),
      h('div', { class: 'grand-mot' }, petitArticle(m.article), motMarque(m)),
      h('div', { class: 'illustration' }, vignette(m), h('div', {}, texteAide, h('p', { class: 'lieu' }, `Range ton image ${LIEUX[m.lieu]}.`))),
      zoneImage),
    h('p', { class: 'note' }, 'Regarde bien les lettres rouges. Puis ferme les yeux et regarde ton image dans la pièce.'),
    h('div', { class: 'actions' },
      h('button', { class: 'principal', clic: () => aller('memoire') }, "J'ai l'image en tête"),
      synth && !etat.sansSon && h('button', { clic: () => dire(m.mot, aide) }, '🔊 Écouter')));
}

function ecranExact(m) {
  const suite = h('button', { class: 'principal', clic: motSuivant }, 'Continuer');
  afficherAvecPiece(m,
    h('div', { class: 'carte' },
      h('p', { style: 'text-align:center' }, h('b', {}, "C'est bien écrit.")),
      h('div', { class: 'grand-mot' }, petitArticle(m.article), motMarque(m)),
      h('div', { class: 'illustration' }, vignette(m), h('div', {}, h('p', {}, etat.images[m.id] || m.aide), h('p', { class: 'lieu' }, `Rangé ${LIEUX[m.lieu]}.`)))),
    suite);
  toucheClavier = e => { if (e.key === 'Enter' && document.activeElement !== suite) { e.preventDefault(); motSuivant(); } };
}

function motSuivant() {
  const v = etat.visite;
  if (!v) return;
  if (v.i + 1 < v.file.length) { v.i++; aller('dictee'); return; }
  if (v.phase === 'mot' && v.rates.length) {
    // Les mots difficiles reviennent dans l'ordre de la pièce : c'est la promenade du palais mental.
    Object.assign(v, { phase: 'tour', file: v.rates.slice(), rates: [], i: 0, etape: 'dictee' });
    sauver(); annonceTour(); return;
  }
  terminer();
}
function annonceTour() {
  const v = etat.visite, p = v.type === 'piece' ? PIECES.find(x => x.id === v.piece) : null, n = v.file.length;
  afficher(h('h1', {}, p ? 'Le tour de la pièce' : 'Encore un petit tour'),
    h('p', {}, `${n > 1 ? `${n} mots t'ont` : "Un mot t'a"} demandé une image. Promène-toi dans ta tête, de meuble en meuble, et écris ${n > 1 ? 'chaque mot' : 'le mot'}.`),
    p && dessinerPiece(p, imagesRangees(p)),
    h('div', { class: 'actions' }, h('button', { class: 'principal', clic: reprendre }, 'Commencer le tour'), h('button', { clic: accueil }, 'Faire une pause')));
}
function terminer() {
  const v = etat.visite;
  etat.visite = null;
  if (v.type === 'piece') {
    etat.finies[v.piece] = true; sauver();
    histoire(PIECES.find(p => p.id === v.piece), true);
    return;
  }
  sauver();
  afficher(h('h1', {}, 'La ronde est terminée'),
    h('p', {}, `Tu as revu ${v.total} mot${v.total > 1 ? 's' : ''}. Ceux que tu connais bien reviendront dans longtemps, les autres dans quelques jours.`),
    h('p', {}, "C'est un bon moment pour t'arrêter. Tout est gardé."),
    h('div', { class: 'actions' }, h('button', { class: 'principal', clic: accueil }, 'Retour à la clinique')));
}
function histoire(p, fin) {
  afficher(
    h('div', { class: 'barre' }, h('button', { clic: accueil }, '← Clinique')),
    h('h1', {}, `${p.animal} ${p.patient}`),
    h('p', { class: 'histoire' }, p.mots.flatMap(m => { const [a, b] = m.phrase.split(/\{[^}]+\}/); return [a, h('b', {}, m.mot), b + ' ']; }), p.fin),
    synth && !etat.sansSon && h('button', { clic: () => dire(...p.mots.map(phraseEntiere), p.fin) }, "🔊 Écouter l'histoire"),
    dessinerPiece(p, imagesRangees(p)),
    fin && h('p', {}, "La visite est finie, tout est gardé. Ce soir, ferme les yeux et refais le tour de la pièce dans ta tête."),
    fin && h('button', { class: 'principal', clic: accueil }, 'Retour à la clinique'));
}

/* ---------- Clavier (sans correcteur ni suggestions, qui donneraient la réponse) ---------- */
function creerClavier({ lettre, effacer, valider }) {
  let majuscule = false;
  const touches = [];
  const boutonMaj = h('button', { class: 'l2', type: 'button', 'aria-pressed': 'false', clic: () => basculer(!majuscule) }, 'Maj');
  const basculer = v => {
    majuscule = v; boutonMaj.classList.toggle('actif', v); boutonMaj.setAttribute('aria-pressed', String(v));
    touches.forEach(([b, c]) => { b.textContent = v ? c.toUpperCase() : c; });
  };
  const touche = c => {
    const b = h('button', { type: 'button', clic: () => { lettre(majuscule ? c.toUpperCase() : c); if (majuscule) basculer(false); } }, c);
    touches.push([b, c]); return b;
  };
  const el = h('div', { class: 'clavier' },
    h('div', { class: 'accents' }, [...'éèêàâôîçùû'].map(touche)),
    h('div', {}, [...'azertyuiop'].map(touche)), h('div', {}, [...'qsdfghjklm'].map(touche)),
    h('div', {}, boutonMaj, [...'wxcvbn'].map(touche), h('button', { class: 'l2', type: 'button', 'aria-label': 'Effacer', clic: effacer }, '⌫')),
    h('div', {}, touche("'"), touche('-'), h('button', { class: 'espace', type: 'button', clic: () => lettre(' ') }, 'espace'),
      h('button', { class: 'espace principal', type: 'button', clic: valider }, 'Valider')));
  el.touche = e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Enter') { e.preventDefault(); valider(); }
    else if (e.key === 'Backspace') { e.preventDefault(); effacer(); }
    else if (/^[\p{L}'’\- ]$/u.test(e.key)) { e.preventDefault(); lettre(e.key); }
  };
  return el;
}
document.addEventListener('keydown', e => { if (toucheClavier && !/^(TEXTAREA|INPUT)$/.test(e.target.tagName)) toucheClavier(e); });

/* ---------- Parents ---------- */
function versLien() {
  const { mots, images, finies, visite, sansSon } = etat;
  const octets = new TextEncoder().encode(JSON.stringify({ mots, images, finies, visite, sansSon }));
  let s = ''; octets.forEach(o => { s += String.fromCharCode(o); });
  return location.href.split('#')[0] + '#partie=' + btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function depuisLien() {
  const r = /^#partie=([\w-]+)$/.exec(location.hash);
  if (!r) return null;
  try {
    const s = atob(r[1].replace(/-/g, '+').replace(/_/g, '/'));
    return nettoyer(JSON.parse(new TextDecoder().decode(Uint8Array.from(s, c => c.charCodeAt(0)))));
  } catch (e) { return null; }
}
/* On garde, pour chaque mot, la version la plus récente : rien ne se perd. */
function fusionner(autre) {
  for (const id in autre.mots) {
    const a = etat.mots[id], b = autre.mots[id];
    if (!a || b.vu > a.vu || (b.vu === a.vu && b.n > a.n)) etat.mots[id] = b;
  }
  etat.images = Object.assign({}, etat.images, autre.images);
  Object.assign(etat.finies, autre.finies);
  if (autre.visite) etat.visite = autre.visite;
  sauver();
}
function proposerImport(autre) {
  const n = Object.keys(autre.mots).length;
  afficher(h('div', { class: 'carte' }, h('h1', {}, "Une partie vient d'un autre appareil"),
    h('p', {}, `Elle contient ${n} mot${n > 1 ? 's' : ''} déjà vu${n > 1 ? 's' : ''}. Elle s'ajoutera à la partie de cet appareil.`),
    h('div', { class: 'actions' }, h('button', { class: 'principal', clic: () => { fusionner(autre); accueil(); } }, 'Reprendre cette partie ici'),
      h('button', { clic: accueil }, 'Non merci'))));
}
function parents() {
  const difficiles = Object.keys(etat.mots).filter(id => etat.mots[id].rate).sort((a, b) => etat.mots[b].rate - etat.mots[a].rate);
  const solides = Object.values(etat.mots).filter(m => m.n >= 4).length;
  const total = Object.keys(MOTS).length, retour = h('p', { class: 'message' });
  const partager = async () => {
    const url = versLien();
    try {
      if (navigator.share) { await navigator.share({ title: 'La clinique de la mémoire', url }); return; }
      await navigator.clipboard.writeText(url); retour.textContent = "Lien copié. Ouvre-le sur l'autre appareil.";
    } catch (e) {
      if (e.name === 'AbortError') return;
      const champ = h('textarea', { readonly: '' }); champ.value = url;
      retour.replaceChildren("Copie ce lien et ouvre-le sur l'autre appareil :", champ); champ.select();
    }
  };
  const son = h('button', { clic: () => { etat.sansSon = !etat.sansSon; sauver(); parents(); } }, etat.sansSon ? 'Remettre la voix' : 'Jouer sans la voix');
  afficher(
    h('div', { class: 'barre' }, h('button', { clic: accueil }, '← Clinique')),
    h('h1', {}, 'Pour les parents'),
    h('p', {}, `Mots vus : ${Object.keys(etat.mots).length} sur ${total}, dont ${solides} bien ancrés (réussis à plusieurs jours d'écart).`),
    h('h2', {}, "Réviser sans écran"),
    h('p', {}, 'Imprime les cartes : une image et une phrase à trou devant, le mot et son aide derrière.'),
    h('a', { class: 'bouton', href: 'cartes.html' }, 'Ouvrir les cartes à imprimer'),
    h('h2', {}, "Changer d'appareil"),
    h('p', {}, "La partie reste sur cet appareil. Envoie-toi un lien pour la continuer sur un autre. Il contient sa progression et les images qu'elle a inventées."),
    h('button', { clic: partager }, 'Envoyer la partie'), retour,
    h('h2', {}, 'La voix'),
    h('p', {}, "Si l'appareil ne parle pas, le mot s'affiche trois secondes à la place."), son,
    h('h2', {}, 'Mots qui résistent'),
    difficiles.length ? h('table', {}, h('tr', {}, h('th', {}, 'Mot'), h('th', {}, 'Erreurs'), h('th', {}, 'Son image')),
      difficiles.slice(0, 30).map(id => h('tr', {}, h('td', {}, MOTS[id].mot), h('td', {}, String(etat.mots[id].rate)), h('td', {}, etat.images[id] || MOTS[id].image))))
      : h('p', { class: 'note' }, 'Aucun pour le moment.'));
}

/* ---------- Démarrage ---------- */
charger();
function demarrer() {
  const recu = depuisLien();
  if (location.hash.startsWith('#partie=')) history.replaceState(null, '', location.pathname + location.search);
  if (recu && Object.keys(recu.mots).length) proposerImport(recu); else accueil();
}
window.addEventListener('hashchange', () => { if (location.hash.startsWith('#partie=')) demarrer(); });
demarrer();
