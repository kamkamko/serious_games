/* La clinique de la mémoire : dictée → image-mémoire → tour de la pièce → révisions espacées.
 * Le rythme des révisions est celui d'Anki (voir clinique-rythme.js).
 * Ni chrono, ni score à battre, ni pénalité si l'on ne joue pas. */
const CLE = Parties.cle('clinique-memoire-v1');
const TAILLE_RONDE = 20;
const ANCRE = 21; // un mot est « ancré » quand sa stabilité atteint 21 jours, comme les cartes mûres d'Anki
const JOUR = 86400000;

/* ---------- Sauvegarde ---------- */
const vide = () => ({ mots: {}, images: {}, finies: {}, visite: null, sansSon: false, main: 'clavier' });
let etat = vide();

function entierEntre(v, min, max) { return Number.isInteger(v) && v >= min && v <= max ? v : null; }

/* Ne garde que ce qui a la bonne forme : la sauvegarde peut venir d'un lien. */
function nettoyer(brut) {
  const e = vide();
  if (!brut || typeof brut !== 'object') return e;
  for (const id in brut.mots || {}) {
    const m = brut.mots[id];
    if (!Object.hasOwn(MOTS, id) || !m) continue;
    const vu = entierEntre(m.vu, 0, 9e6), rate = entierEntre(m.rate, 0, 1e6);
    if (m.s > 0 && m.s <= 36500 && m.d >= 1 && m.d <= 10 && vu !== null) e.mots[id] = { s: m.s, d: m.d, vu, rate: rate || 0 };
  }
  for (const id in brut.images || {}) {
    if (Object.hasOwn(MOTS, id) && typeof brut.images[id] === 'string') e.images[id] = brut.images[id].slice(0, 300);
  }
  PIECES.forEach(p => { if (brut.finies && brut.finies[p.id] === true) e.finies[p.id] = true; });
  e.sansSon = brut.sansSon === true;
  if (brut.main === 'ardoise') e.main = 'ardoise';
  const v = brut.visite;
  if (v && Array.isArray(v.file) && v.file.length && v.file.length < 200 && v.file.every(id => Object.hasOwn(MOTS, id))
      && ['mot', 'tour'].includes(v.phase) && entierEntre(v.i, 0, v.file.length - 1) !== null
      && (v.type === 'ronde' || PIECES.some(p => p.id === v.piece))) {
    e.visite = {
      type: v.type === 'ronde' ? 'ronde' : 'piece', piece: v.piece, file: v.file, i: v.i, phase: v.phase,
      rates: Array.isArray(v.rates) ? v.rates.filter(id => Object.hasOwn(MOTS, id)) : [],
      etape: ['dictee', 'image', 'memoire', 'exact'].includes(v.etape) ? v.etape : 'dictee',
      note: ['aide', 'libre'].includes(v.note) ? v.note : null,
      total: entierEntre(v.total, 1, 1000) || v.file.length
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
/* note : 1 raté, 2 hésitant, 3 su, 4 trop facile. Réussir un mot deux fois le même jour ne l'espace pas davantage. */
function noter(id, note) {
  const m = etat.mots[id], j = aujourdhui();
  if (m && m.vu === j) {
    if (note === 1) { Object.assign(m, Rythme.suivant(m, 0, 1)); m.rate++; }
    return;
  }
  etat.mots[id] = Object.assign(Rythme.suivant(m, m ? Math.max(0, j - m.vu) : 0, note), { vu: j, rate: (m ? m.rate : 0) + (note === 1 ? 1 : 0) });
}
const echeance = id => etat.mots[id].vu + Rythme.intervalle(etat.mots[id].s);
/* Dans combien de jours le mot reviendrait-il avec cette note ? */
function prevoir(id, note) {
  const m = etat.mots[id];
  return Rythme.intervalle(Rythme.suivant(m, m ? Math.max(0, aujourdhui() - m.vu) : 0, note).s);
}
/* Les mots arrivés à échéance, en commençant par ceux qui risquent le plus d'être oubliés. */
function aRevoir() {
  const j = aujourdhui(), souvenir = id => Rythme.souvenir(etat.mots[id].s, Math.max(0, j - etat.mots[id].vu));
  return Object.keys(etat.mots).filter(id => echeance(id) <= j).sort((a, b) => souvenir(a) - souvenir(b));
}
const enJours = n => n <= 1 ? 'demain' : n < 60 ? `dans ${n} jours` : n < 700 ? `dans ${Math.round(n / 30)} mois` : `dans ${Math.round(n / 365)} ans`;

/* ---------- Petits outils d'affichage (jamais de HTML venant d'une saisie) ---------- */
const app = document.getElementById('app');
function h(nom, props, ...enfants) {
  const e = document.createElement(nom);
  for (const k in props || {}) {
    if (k === 'clic') e.addEventListener('click', props[k]);
    else if (k === 'class') e.className = props[k];
    else e.setAttribute(k, props[k]);
  }
  enfants.flat().forEach(c => { if (c !== null && c !== undefined && c !== false) e.append(typeof c === 'string' ? insecables(c) : c); });
  return e;
}
let toucheClavier = null;
function afficher(...enfants) {
  toucheClavier = null;
  app.className = '';
  app.replaceChildren(...enfants.flat().filter(Boolean));
  window.scrollTo(0, 0);
}
/* Le mot avec ses lettres pièges en rouge ; l'image se pose juste au-dessus des premières. */
function motMarque(m) {
  let pose = false;
  return m.marque.split(/(\[[^\]]+\])/).filter(Boolean).map(s => {
    if (s[0] !== '[') return s;
    const e = h('span', pose ? { class: 'piege' } : { class: 'piege porte-image', 'data-image': m.image }, s.slice(1, -1));
    pose = true;
    return e;
  });
}
const petitArticle = a => a ? h('small', {}, a + (a.endsWith("'") ? '' : ' ')) : null;
const grandMot = m => h('div', { class: 'grand-mot', style: `--n:${m.mot.length + (m.article ? 2 : 0)}` }, petitArticle(m.article), motMarque(m));
const definir = m => h('details', { class: 'sens' }, h('summary', {}, 'Que veut dire ce mot ?'), h('p', {}, m.definition));
const monImage = m => etat.images[m.id] || m.aide;
function vignette(m) {
  const svg = svgEl('svg', { viewBox: '0 0 100 100', 'aria-hidden': 'true' });
  dessinerMeuble(svg, m.lieu, 0, 0, 100, m.image);
  return svg;
}
const pieceDe = m => PIECES.find(p => p.id === m.piece);
const couperPhrase = m => m.phrase.split(/\{[^}]+\}/);

/* ---------- Voix ---------- */
const synth = window.speechSynthesis;
let voixFr = null;
function choisirVoix() { const v = synth.getVoices().filter(x => /^fr/i.test(x.lang)); voixFr = v.find(x => /^fr[-_]FR/i.test(x.lang)) || v[0] || null; }
if (synth) { choisirVoix(); if (synth.addEventListener) synth.addEventListener('voiceschanged', choisirVoix); }
function dire(...textes) {
  if (!synth || etat.sansSon) return;
  synth.cancel();
  textes.filter(Boolean).forEach(t => {
    const u = new SpeechSynthesisUtterance(t);
    u.lang = 'fr-FR'; u.rate = .82; if (voixFr) u.voice = voixFr;
    synth.speak(u);
  });
}
const phraseEntiere = m => m.phrase.replace(/[{}]/g, '');
const dicter = m => dire(m.mot, phraseEntiere(m), m.mot);

/* ---------- Comparaison ---------- */
const propre = s => s.replace(/[’`´]/g, "'").replace(/œ/g, 'oe').replace(/Œ/g, 'Oe').replace(/\s+/g, ' ').trim().normalize('NFC');
function comparer(saisie, m) {
  const s = propre(saisie), mot = propre(m.mot), nomPropre = mot !== mot.toLowerCase();
  if (s === mot || (!nomPropre && s.toLowerCase() === mot)) return 'exact';
  return s.toLowerCase() === mot.toLowerCase() ? 'majuscule' : 'faux';
}
/* Lettres de la saisie qui ne sont pas à leur place (plus longue suite commune). */
function lettresFausses(saisie, mot) {
  const a = [...propre(saisie)], b = [...propre(mot)];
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
  if (Mission.nom) return Mission.nom;
  try { return (JSON.parse(localStorage.getItem(Parties.cle('veterinaire-en-herbe-save'))) || {}).prenom || ''; } catch (e) { return ''; }
}
const compter = mots => mots.filter(m => etat.mots[m.id]).length;
const ouverts = new Set([LISTES[0].id]); // les listes dépliées sur l'accueil
function tuile(p) {
  const vus = compter(p.mots);
  return h('button', { class: 'piece', style: `background:${p.mur}`, clic: () => ouvrirPiece(p) },
    h('span', { class: 'animal' }, p.animal), h('b', {}, p.nom), p.patient && h('small', {}, p.patient),
    h('small', {}, etat.finies[p.id] ? (p.libre ? 'Visitée ✓' : 'Guéri ✓') : `${vus} mot${vus > 1 ? 's' : ''} sur ${p.mots.length}`),
    h('div', { class: 'fil' }, h('i', { style: `width:${100 * vus / p.mots.length}%` })));
}
function etage(l) {
  const mots = l.pieces.flatMap(p => p.mots);
  const d = h('details', { class: 'etage' },
    h('summary', {}, h('span', {}, l.titre), h('small', {}, `${compter(mots)} / ${mots.length}`)),
    h('div', { class: 'pieces' }, l.pieces.map(tuile)));
  d.open = ouverts.has(l.id);
  d.addEventListener('toggle', () => { if (d.open) ouverts.add(l.id); else ouverts.delete(l.id); });
  return d;
}
function accueil() {
  if (synth) synth.cancel();
  if (Mission.rentrer()) return;
  const v = etat.visite, revoir = aRevoir(), qui = prenom();
  const neuve = PIECES.find(p => !etat.finies[p.id]);
  const blocs = [
    h('div', { class: 'barre' }, h('a', { class: 'bouton discret', href: 'index.html' }, '← Revenir au refuge')),
    h('h1', {}, 'La maison des mots'),
    h('p', { class: 'note' }, `Bonjour docteure${qui ? ' ' + qui : ''} ! Chaque pièce garde des mots, et chaque mot a son image.`)
  ];
  if (!sauvegardeOk) blocs.push(h('p', { class: 'carte' }, "Attention : ce navigateur n'enregistre pas la partie. Essaie sans la navigation privée."));
  if (v) {
    const p = PIECES.find(x => x.id === v.piece), ou = v.phase === 'tour' ? 'dernier tour, mot' : 'mot';
    blocs.push(h('div', { class: 'carte' },
      h('p', {}, h('b', {}, v.type === 'ronde' ? 'Ta ronde est en cours.' : `${p.animal} ${p.patient || p.nom} t'attend.`)),
      h('p', { class: 'note' }, `${v.type === 'ronde' ? 'La ronde' : p.nom}, ${ou} ${v.i + 1} sur ${v.file.length}.`),
      h('button', { class: 'principal', clic: reprendre }, 'Reprendre ma visite')));
  }
  if (revoir.length) {
    const n = Math.min(TAILLE_RONDE, revoir.length);
    blocs.push(h('div', { class: 'carte' },
      h('p', {}, h('b', {}, `La ronde du jour : ${n} mot${n > 1 ? 's' : ''} à revoir`)),
      h('p', { class: 'note' }, "C'est le bon moment : tu risques bientôt de les oublier."),
      h('button', { class: v ? '' : 'principal', clic: () => commencer('ronde', revoir.slice(0, TAILLE_RONDE)) }, 'Faire la ronde')));
  } else if (!v && neuve) {
    const dates = Object.keys(etat.mots).map(echeance);
    blocs.push(h('div', { class: 'carte' },
      h('p', {}, h('b', {}, `À découvrir : ${neuve.animal} ${neuve.nom}`)),
      dates.length > 0 && h('p', { class: 'note' }, `Tes mots sont bien rangés. Prochaine ronde ${enJours(Math.min(...dates) - aujourdhui())}.`),
      h('button', { class: 'principal', clic: () => ouvrirPiece(neuve) }, 'Ouvrir cette pièce')));
  }
  afficher(blocs, h('h2', {}, 'Les dictées et leurs histoires'), LISTES.map(etage),
    ['CE2', 'CM1', 'CM2'].flatMap(n => [h('h2', {}, `Le grand vocabulaire, niveau ${n}`), ...AILES.filter(a => a.niveau === n).map(etage)]),
    h('button', { class: 'discret', clic: parents }, 'Pour les parents'));
}

/* ---------- Une pièce ---------- */
function ouvrirPiece(p) {
  const v = etat.visite, enCours = v && v.piece === p.id && v.type === 'piece';
  const detail = h('div', {});
  const montrer = place => {
    const ranges = p.mots.filter(m => m.place === place && etat.mots[m.id]);
    detail.replaceChildren(...(ranges.length
      ? ranges.map(m => h('div', { class: 'carte' }, grandMot(m), h('p', {}, monImage(m)), definir(m)))
      : [h('p', { class: 'note' }, "Il n'y a pas encore d'image ici.")]));
  };
  afficher(
    h('div', { class: 'barre' }, h('button', { clic: accueil }, Mission.mode === 'suite' ? '← Refuge' : '← Retour'), h('span', { class: 'etape' }, p.liste)),
    h('h1', {}, `${p.animal} ${p.nom}`),
    !p.libre && h('p', {}, etat.finies[p.id] ? p.fin : p.intro),
    h('div', { class: 'actions' },
      enCours ? h('button', { class: 'principal', clic: reprendre }, 'Reprendre ma visite')
        : h('button', { class: 'principal', clic: () => commencer('piece', p.mots.map(m => m.id), p.id) }, etat.finies[p.id] ? 'Refaire la visite' : `Commencer la visite (${p.mots.length} mots)`),
      etat.finies[p.id] && h('button', { clic: () => histoire(p) }, p.libre ? 'Relire les phrases' : "Relire l'histoire")),
    dessinerPiece(p, imagesRangees(p), montrer), detail,
    h('p', { class: 'note' }, 'Touche un meuble pour revoir son image.'));
}
/* Une image est visible quand au moins un des mots de l'emplacement est rangé. */
function imagesRangees(p, actif = -1, cachees = []) {
  return place => {
    const ici = p.mots.filter(x => x.place === place), m = ici.find(x => etat.mots[x.id]);
    return { image: m && !ici.some(x => cachees.includes(x.id)) ? m.image : '', actif: place === actif };
  };
}
function commencer(type, file, piece, sansDemander) {
  if (etat.visite && !sansDemander) {
    afficher(h('div', { class: 'carte' }, h('p', {}, h('b', {}, 'Tu as déjà une visite en cours.')),
      h('p', {}, 'Si tu en commences une autre, les mots déjà rangés restent dans ta mémoire.'),
      h('div', { class: 'actions' },
        h('button', { class: 'principal', clic: reprendre }, 'Reprendre ma visite'),
        h('button', { clic: () => commencer(type, file, piece, true) }, 'En commencer une autre'))));
    return;
  }
  etat.visite = { type, piece, file, i: 0, phase: 'mot', rates: [], etape: 'dictee', note: null, total: file.length };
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
  const titre = v.phase === 'tour' ? 'Le dernier tour' : v.type === 'ronde' ? 'La ronde' : PIECES.find(p => p.id === v.piece).nom;
  return h('div', {},
    h('div', { class: 'barre' }, h('button', { clic: accueil }, 'Pause'), h('span', { class: 'etape' }, `${titre} · ${v.i + 1} / ${v.file.length}`)),
    h('div', { class: 'fil' }, h('i', { style: `width:${100 * v.i / v.file.length}%` })));
}
/* Sur grand écran, la pièce reste visible à côté du travail. L'image du mot demandé y est cachée. */
function afficherAvecPiece(m, ...contenu) {
  const v = etat.visite, p = pieceDe(m), ecrit = v.etape === 'dictee' || v.etape === 'memoire';
  const cachees = !ecrit ? [] : v.phase === 'tour' || v.type === 'ronde' ? v.file.slice(v.i) : [m.id];
  afficher(entete(), h('div', { class: 'duo' },
    h('div', { class: 'cote' }, dessinerPiece(p, imagesRangees(p, m.place, cachees))),
    h('div', {}, ...contenu)));
  app.className = 'large';
}

function ecranEcrire(m) {
  const v = etat.visite, memoire = v.etape === 'memoire', connu = memoire || v.phase === 'tour' || v.type === 'ronde';
  const [avant, apres] = couperPhrase(m), auDoigt = etat.main === 'ardoise';
  const message = h('p', { class: 'message', 'aria-live': 'polite' }), indice = h('div', {});
  let aideVue = false, clavier = null;
  const juste = () => { v.note = !memoire && v.phase === 'mot' ? (aideVue ? 'aide' : 'libre') : null; aller('exact'); };
  const faux = texte => { if (!memoire) rater(m); v.etape = 'image'; sauver(); ecranImage(m, texte); };
  const montrerIndice = () => {
    aideVue = true;
    indice.replaceChildren(h('div', { class: 'illustration' }, vignette(m), h('p', {}, etat.images[m.id] || indiceSansReponse(m))));
  };
  const changer = h('button', { class: 'discret', clic: () => { etat.main = auDoigt ? 'clavier' : 'ardoise'; sauver(); ecranEcrire(m); } },
    auDoigt ? 'Écrire au clavier' : 'Écrire au doigt');

  const liens = h('div', { class: 'liens' }, changer,
    connu ? h('button', { class: 'discret', clic: montrerIndice }, 'Revoir mon image')
      : h('button', { class: 'discret', clic: () => { rater(m); aller('image'); } }, 'Je ne sais pas encore'));

  function outilClavier() {
    let texte = '';
    const zone = h('div', { class: 'saisie', 'aria-live': 'polite', 'aria-label': 'Ta réponse' });
    const maj = () => { ed.peindre(zone); zone.style.setProperty('--n', texte.length || 1); };
    const ed = Curseur.creer({ lire: () => texte, ecrire: t => { texte = t; message.textContent = ''; }, maj, max: 30 });
    ed.brancher(zone); maj();
    clavier = creerClavier(ed, () => {
      const r = comparer(texte, m);
      if (!propre(texte)) message.textContent = 'Écris le mot, puis touche Valider.';
      else if (r === 'majuscule') message.textContent = 'Les lettres sont bonnes. Attention aux majuscules !';
      else if (r === 'exact') juste();
      else faux(texte);
    });
    return h('div', {}, zone, message, clavier);
  }
  /* Au doigt, c'est l'enfant qui compare avec le modèle, comme on retourne une carte Anki. */
  function outilDoigt() {
    const a = creerArdoise(m, false), bloc = h('div', {});
    const comparerAuModele = () => {
      if (a.estVide()) { message.textContent = 'Écris le mot avec ton doigt.'; return; }
      a.figer(); liens.remove(); indice.remove();
      bloc.replaceChildren(a.toile, h('div', { class: 'modele' }, motMarque(m)),
        h('p', { class: 'message' }, 'Compare lettre par lettre. Est-ce pareil ?'),
        h('div', { class: 'outils' }, h('button', { clic: () => faux(null) }, 'Pas tout à fait'), h('button', { class: 'principal', clic: juste }, "C'est pareil")));
    };
    bloc.append(a.toile, message,
      h('div', { class: 'outils' }, h('button', { clic: a.annuler }, 'Annuler un trait'), h('button', { clic: a.effacer }, 'Tout effacer')),
      h('button', { class: 'principal', clic: comparerAuModele }, "J'ai fini, je compare"));
    return bloc;
  }

  afficherAvecPiece(m,
    connu && h('p', { class: 'lieu centre' }, `${v.type === 'ronde' ? pieceDe(m).nom + ' : ton' : 'Ton'} image est ${LIEUX[m.lieu]}.`),
    h('p', { class: 'phrase' }, avant, h('span', { class: 'trou' }, '\u00a0'), apres),
    etat.sansSon || !synth ? apercu(m) : h('div', { class: 'sons' },
      h('button', { clic: () => dire(m.mot) }, '🔊 Le mot'), h('button', { clic: () => dire(phraseEntiere(m)) }, '🔊 La phrase')),
    auDoigt ? outilDoigt() : outilClavier(),
    liens, indice, definir(m));
  if (clavier) toucheClavier = clavier.touche;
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
  noter(m.id, 1);
  if (v.phase === 'mot') { if (!v.rates.includes(m.id)) v.rates.push(m.id); }
  // Dans le dernier tour, un mot raté repasse à la fin (trois passages au plus).
  else if (v.file.filter(id => id === m.id).length < 3) v.file.push(m.id);
}

function ecranImage(m, essai) {
  const texteAide = h('p', {}, monImage(m)), zoneImage = h('div', {}), ardoise = creerArdoise(m, true);
  const garder = t => {
    if (t) etat.images[m.id] = t; else delete etat.images[m.id];
    sauver(); texteAide.textContent = monImage(m); zoneImage.replaceChildren(boutonInventer);
  };
  const inventer = () => {
    const champ = h('textarea', { maxlength: '300', placeholder: 'Dans ma tête, je vois…', 'aria-label': 'Mon image à moi' });
    champ.value = etat.images[m.id] || '';
    zoneImage.replaceChildren(champ, h('div', { class: 'actions' }, h('button', { clic: () => garder(champ.value.trim()) }, 'Garder mon image')));
    champ.focus();
  };
  const boutonInventer = h('button', { class: 'discret', clic: inventer }, 'Inventer ma propre image');
  zoneImage.append(boutonInventer);
  afficherAvecPiece(m,
    h('div', { class: 'carte' },
      essai && h('p', { class: 'essai' }, 'Tu as écrit : ', lettresFausses(essai, m.mot).map(([c, faux]) => faux ? h('span', { class: 'faux' }, c) : c)),
      grandMot(m),
      h('p', { class: 'consigne' }, 'Repasse sur le mot, puis dessine ton image sur les lettres rouges.'),
      ardoise.toile, h('div', { class: 'liens' }, h('button', { class: 'discret', clic: ardoise.annuler }, 'Annuler un trait'), h('button', { class: 'discret', clic: ardoise.effacer }, 'Tout effacer'), synth && !etat.sansSon && h('button', { class: 'discret', clic: () => dire(m.mot, monImage(m)) }, '🔊 Écouter')),
      h('div', { class: 'illustration' }, vignette(m), h('div', {}, texteAide, h('p', { class: 'lieu' }, `Range ton image ${LIEUX[m.lieu]}.`))),
      zoneImage, definir(m)),
    h('p', { class: 'note' }, "Ferme les yeux et regarde ton image dans la pièce. Ensuite, tu écriras le mot sans le modèle."),
    h('button', { class: 'principal', clic: () => aller('memoire') }, "J'ai l'image en tête"));
}

function ecranExact(m) {
  const v = etat.visite, vuCeJour = etat.mots[m.id] && etat.mots[m.id].vu === aujourdhui();
  const choisir = note => { noter(m.id, note); motSuivant(); };
  let suite, entree;
  if (v.note === 'libre' && !vuCeJour) {
    entree = () => choisir(3);
    suite = h('div', {}, h('p', { class: 'consigne' }, 'Comment était ce mot ? Ta réponse décide quand il reviendra.'),
      h('div', { class: 'notes' }, [[2, "J'ai hésité"], [3, 'Je savais'], [4, 'Trop facile']].map(([note, texte]) =>
        h('button', { class: note === 3 ? 'principal' : '', clic: () => choisir(note) }, texte, h('small', {}, enJours(prevoir(m.id, note)))))));
  } else {
    entree = () => { if (v.note) choisir(v.note === 'aide' ? 2 : 3); else motSuivant(); };
    suite = h('button', { class: 'principal', clic: entree }, 'Continuer');
  }
  afficherAvecPiece(m,
    h('div', { class: 'carte' },
      h('p', { class: 'centre' }, h('b', {}, "C'est bien écrit.")), grandMot(m),
      h('div', { class: 'illustration' }, vignette(m), h('div', {}, h('p', {}, monImage(m)), h('p', { class: 'lieu' }, `Rangé ${LIEUX[m.lieu]}.`))),
      definir(m)),
    suite);
  toucheClavier = e => { if (e.key === 'Enter' && !/^(BUTTON|SUMMARY)$/.test(document.activeElement.tagName)) { e.preventDefault(); entree(); } };
}

function motSuivant() {
  const v = etat.visite;
  if (!v) return;
  // Un mot su éclaire plus la perle qu'un mot aidé ou recopié.
  Mission.eclat(v.note === 'libre' ? .5 : v.note === 'aide' ? .3 : .2);
  v.note = null;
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
    h('p', {}, `Tu as revu ${v.total} mot${v.total > 1 ? 's' : ''}. Ceux que tu connais bien reviendront dans longtemps, les autres très bientôt.`),
    h('p', {}, "Tout est gardé. Tu peux t'arrêter là, ou découvrir une nouvelle pièce."),
    h('button', { class: 'principal', clic: accueil }, Mission.mode === 'suite' ? 'Rentrer au refuge' : 'Retour à la clinique'));
}
function histoire(p, fin) {
  afficher(
    h('div', { class: 'barre' }, h('button', { clic: accueil }, Mission.mode === 'suite' ? '← Refuge' : '← Retour')),
    h('h1', {}, `${p.animal} ${p.patient || p.nom}`),
    p.libre
      ? h('ul', { class: 'histoire' }, p.mots.map(m => { const [a, b] = couperPhrase(m); return h('li', {}, a, h('b', {}, m.phrase.match(/\{([^}]+)\}/)[1]), b); }))
      : h('p', { class: 'histoire' }, p.mots.flatMap(m => { const [a, b] = couperPhrase(m); return [a, h('b', {}, m.mot), b + ' ']; }), p.fin),
    synth && !etat.sansSon && h('button', { clic: () => dire(...p.mots.map(phraseEntiere), p.fin) }, p.libre ? '🔊 Écouter les phrases' : "🔊 Écouter l'histoire"),
    dessinerPiece(p, imagesRangees(p)),
    fin && h('p', {}, "La visite est finie, tout est gardé. Ce soir, ferme les yeux et refais le tour de la pièce dans ta tête."),
    fin && h('button', { class: 'principal', clic: accueil }, Mission.mode === 'suite' ? 'Rentrer au refuge' : 'Retour à la clinique'));
}

/* ---------- Clavier (sans correcteur ni suggestions, qui donneraient la réponse) ---------- */
function creerClavier(ed, valider) {
  let majuscule = false;
  const touches = [];
  const boutonMaj = h('button', { class: 'l2', type: 'button', 'aria-pressed': 'false', clic: () => basculer(!majuscule) }, 'Maj');
  const basculer = v => {
    majuscule = v; boutonMaj.classList.toggle('actif', v); boutonMaj.setAttribute('aria-pressed', String(v));
    touches.forEach(([b, c]) => { b.textContent = v ? c.toUpperCase() : c; });
  };
  const touche = c => {
    const b = h('button', { type: 'button', clic: () => { ed.taper(majuscule ? c.toUpperCase() : c); if (majuscule) basculer(false); } }, c);
    touches.push([b, c]); return b;
  };
  const el = h('div', { class: 'clavier' },
    h('div', { class: 'accents' }, [...'éèêëàâ'].map(touche)), h('div', { class: 'accents' }, [...'îïôùûçœ'].map(touche)),
    h('div', {}, [...'azertyuiop'].map(touche)), h('div', {}, [...'qsdfghjklm'].map(touche)),
    h('div', {}, boutonMaj, [...'wxcvbn'].map(touche), h('button', { class: 'l2', type: 'button', 'aria-label': 'Effacer', clic: () => ed.effacer() }, '⌫')),
    h('div', {}, touche("'"), touche('-'), Curseur.fleches(ed), h('button', { class: 'espace', type: 'button', clic: () => ed.taper(' ') }, 'espace'),
      h('button', { class: 'espace principal', type: 'button', clic: valider }, 'Valider')));
  el.touche = e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Enter') { e.preventDefault(); valider(); }
    else if (e.key === 'Backspace') { e.preventDefault(); ed.effacer(); }
    else if (/^[\p{L}'’\- ]$/u.test(e.key)) { e.preventDefault(); ed.taper(e.key); }
    else if (Curseur.touche(ed, e.key)) e.preventDefault();
  };
  return el;
}
document.addEventListener('keydown', e => { if (toucheClavier && !/^(TEXTAREA|INPUT|SELECT)$/.test(e.target.tagName)) toucheClavier(e); });

/* ---------- Changer d'appareil ---------- */
/* La partie voyage dans l'adresse, après le « # » : elle n'est envoyée à aucun serveur. */
const passer = (octets, flux) => new Response(new Blob([octets]).stream().pipeThrough(flux)).arrayBuffer().then(b => new Uint8Array(b));
async function versLien() {
  const court = (k, x) => k === 's' || k === 'd' ? Math.max(.01, Math.round(x * 100) / 100) : x;
  let octets = new TextEncoder().encode(JSON.stringify(etat, court)), cle = 'partie';
  if (window.CompressionStream) { octets = await passer(octets, new CompressionStream('deflate')); cle = 'partiez'; }
  let s = ''; octets.forEach(o => { s += String.fromCharCode(o); });
  return `${location.href.split('#')[0]}#${cle}=${btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')}`;
}
async function depuisLien() {
  const r = /^#partie(z?)=([\w-]+)$/.exec(location.hash);
  if (!r) return null;
  try {
    let octets = Uint8Array.from(atob(r[2].replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
    if (r[1]) octets = await passer(octets, new DecompressionStream('deflate'));
    return nettoyer(JSON.parse(new TextDecoder().decode(octets)));
  } catch (e) { return null; }
}
/* On garde, pour chaque mot, la version la plus récente : rien ne se perd. */
function fusionner(autre) {
  for (const id in autre.mots) {
    const a = etat.mots[id], b = autre.mots[id];
    if (!a || b.vu > a.vu || (b.vu === a.vu && b.s > a.s)) etat.mots[id] = b;
  }
  Object.assign(etat.images, autre.images);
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

/* ---------- Parents ---------- */
function parents() {
  const difficiles = Object.keys(etat.mots).filter(id => etat.mots[id].rate).sort((a, b) => etat.mots[b].rate - etat.mots[a].rate);
  const solides = Object.values(etat.mots).filter(m => m.s >= ANCRE).length, retour = h('div', { class: 'message' });
  const partager = async () => {
    const url = await versLien();
    try {
      if (navigator.share) { await navigator.share({ title: 'La clinique de la mémoire', url }); return; }
      await navigator.clipboard.writeText(url); retour.textContent = "Lien copié. Ouvre-le sur l'autre appareil.";
    } catch (e) {
      if (e.name === 'AbortError') return;
      const champ = h('textarea', { readonly: '' }); champ.value = url;
      retour.replaceChildren("Copie ce lien et ouvre-le sur l'autre appareil :", champ); champ.select();
    }
  };
  afficher(
    h('div', { class: 'barre' }, h('button', { clic: accueil }, Mission.mode === 'suite' ? '← Refuge' : '← Retour')),
    h('h1', {}, 'Pour les parents'),
    h('p', {}, `Mots vus : ${Object.keys(etat.mots).length} sur ${Object.keys(MOTS).length}. Bien ancrés (retenus trois semaines ou plus) : ${solides}.`),
    h('h2', {}, 'La dictée sans écran'),
    h('p', {}, "Vous gardez le téléphone et vous lisez les phrases. Votre enfant écrit sur un cahier ou une ardoise. Vous touchez « Juste » ou « Faux », et les révisions s'adaptent."),
    h('button', { clic: choisirDictee }, 'Préparer une dictée'),
    ...(Mission.actif ? [] : [h('h2', {}, "Changer d'appareil"),
    h('p', {}, "La partie reste sur cet appareil. Envoyez-vous un lien pour la continuer sur un autre. Il contient la progression et les images inventées."),
    h('button', { clic: partager }, 'Envoyer la partie'), retour]),
    h('h2', {}, 'La voix'),
    h('p', {}, "Si l'appareil ne parle pas, le mot peut s'afficher trois secondes à la place."),
    h('button', { clic: () => { etat.sansSon = !etat.sansSon; sauver(); parents(); } }, etat.sansSon ? 'Remettre la voix' : 'Jouer sans la voix'),
    h('h2', {}, 'Mots qui résistent'),
    difficiles.length ? h('table', {}, h('tr', {}, h('th', {}, 'Mot'), h('th', {}, 'Erreurs'), h('th', {}, 'Son image')),
      difficiles.slice(0, 30).map(id => h('tr', {}, h('td', {}, MOTS[id].mot), h('td', {}, String(etat.mots[id].rate)), h('td', {}, etat.images[id] || MOTS[id].image))))
      : h('p', { class: 'note' }, 'Aucun pour le moment.'));
}

/* ---------- La dictée sans écran : le parent tient l'appareil, l'enfant écrit sur papier ---------- */
function choisirDictee() {
  const revoir = aRevoir().slice(0, TAILLE_RONDE);
  const choix = h('select', { 'aria-label': 'Choisir une pièce' }, [...LISTES, ...AILES].map(l =>
    h('optgroup', { label: l.titre }, l.pieces.map(p => h('option', { value: p.id }, `${p.nom} (${p.mots.length} mots)`)))));
  afficher(h('div', { class: 'barre' }, h('button', { clic: parents }, '← Parents')),
    h('h1', {}, 'La dictée sans écran'),
    revoir.length > 0 && h('div', { class: 'carte' }, h('p', {}, h('b', {}, "Les mots à revoir aujourd'hui")),
      h('button', { class: 'principal', clic: () => dicteePapier(revoir) }, `Dicter ${revoir.length} mot${revoir.length > 1 ? 's' : ''}`)),
    h('div', { class: 'carte' }, h('p', {}, h('b', {}, 'Une pièce au choix')), choix,
      h('div', { class: 'actions' }, h('button', { clic: () => dicteePapier(PIECES.find(p => p.id === choix.value).mots.map(m => m.id)) }, 'Dicter cette pièce'))));
}
function dicteePapier(file) {
  const rates = []; let i = 0, reprise = false;
  const suivant = () => {
    if (++i < file.length) { montrer(); return; }
    if (!reprise && rates.length) { reprise = true; file = rates.slice(); i = 0; montrer(); return; }
    afficher(h('h1', {}, 'La dictée est finie'),
      rates.length ? [h('p', {}, 'Ces mots reviendront demain :'), h('ul', {}, rates.map(id => h('li', {}, MOTS[id].mot)))]
        : h('p', {}, 'Tous les mots étaient justes.'),
      h('button', { class: 'principal', clic: accueil }, Mission.mode === 'suite' ? 'Rentrer au refuge' : 'Retour à la clinique'));
  };
  const montrer = () => {
    const m = MOTS[file[i]], [a, b] = couperPhrase(m), zone = h('div', {});
    const juste = () => { if (!reprise) { noter(m.id, 3); sauver(); } suivant(); };
    const faux = () => {
      noter(m.id, 1); sauver();
      if (!reprise) rates.push(m.id);
      zone.replaceChildren(
        h('div', { class: 'carte' }, h('p', {}, h('b', {}, "L'image à raconter")), h('p', {}, monImage(m)),
          h('p', { class: 'note' }, "Votre enfant copie le mot, dessine l'image sur les lettres rouges, cache tout, puis réécrit le mot.")),
        h('button', { class: 'principal', clic: suivant }, 'Mot suivant'));
    };
    zone.append(h('div', { class: 'outils' }, h('button', { clic: faux }, 'Faux'), h('button', { class: 'principal', clic: juste }, 'Juste')));
    afficher(
      h('div', { class: 'barre' }, h('button', { clic: parents }, 'Arrêter'), h('span', { class: 'etape' }, `${reprise ? 'Les mots ratés' : 'Dictée'} · ${i + 1} / ${file.length}`)),
      h('p', { class: 'note' }, 'À lire à voix haute :'),
      h('p', { class: 'phrase' }, a, h('b', {}, m.mot), b), grandMot(m),
      h('p', { class: 'note centre' }, m.definition), zone);
  };
  montrer();
}

/* ---------- Démarrage ---------- */
/* Depuis le refuge : reprendre la visite, revoir les mots qui s'effacent, ou ouvrir la prochaine pièce. */
function missionSuite() {
  const revoir = aRevoir(), neuve = PIECES.find(p => !etat.finies[p.id]);
  if (etat.visite) reprendre();
  else if (revoir.length >= 8 || revoir.length && !neuve) commencer('ronde', revoir.slice(0, TAILLE_RONDE));
  else if (neuve) ouvrirPiece(neuve);
  else { const p = PIECES[Math.floor(Math.random() * PIECES.length)]; commencer('piece', p.mots.map(m => m.id), p.id); }
}
charger();
async function demarrer() {
  const recu = await depuisLien();
  if (location.hash.startsWith('#partie')) history.replaceState(null, '', location.pathname + location.search);
  if (recu && Object.keys(recu.mots).length) proposerImport(recu); else Mission.lancer({ suite: missionSuite, parents, accueil });
}
window.addEventListener('hashchange', () => { if (location.hash.startsWith('#partie')) demarrer(); });
demarrer();
