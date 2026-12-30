/* « La soigneuse des siècles » : le déroulement du jeu.
 * Chapitres (un monde à explorer, puis une veillée), niveaux et perles, veillées au rythme d'Anki (clinique-rythme.js).
 * Ni chrono, ni série de jours, ni pénalité si l'on ne joue pas. */
const CLE = Parties.cle('soigneuse-siecles-v1'), JOUR = 86400000;
const PAS_NIVEAU = 15; // points de savoir par niveau : 3 du premier coup, 2 corrigé, 1 après la solution ou une découverte
const VEILLEE = 6; // savoirs revus par veillée, au plus
const app = document.getElementById('app');

/* ---------- Sauvegarde ---------- */
const vide = () => ({ moi: null, chien: { nom: 'Brume', robe: 'sable' }, pts: 0, perles: [], chap: {}, finis: {}, savoirs: {}, veillee: null, fresque: [], ouvert: false, soins: {}, tresors: {}, souvenirs: {}, frises: 0, muet: false, refuge: Refuge.neuf() });
let etat = vide(), sauvegardeOk = true;
const ent = (n, a, b) => Number.isInteger(n) && n >= a && n <= b;
const NOM_VALIDE = /^[\p{L}][\p{L}' -]{0,13}$/u;
const chapitre = id => CHAPITRES.find(c => c.id === id);
/* L'époque d'un chapitre, et sa place dans cette époque. */
const epoqueDe = c => EPOQUES.find(e => e.chapitres && e.chapitres.includes(c.id)), rangDe = c => epoqueDe(c).chapitres.indexOf(c.id);

/* Ne garde que ce qui a la bonne forme : la sauvegarde peut venir d'un lien. */
function nettoyer(b) {
  const e = vide();
  if (!b || typeof b !== 'object') return e;
  if (b.moi && NOM_VALIDE.test(b.moi.nom)) e.moi = { nom: b.moi.nom, peau: ent(b.moi.peau, 0, 3) ? b.moi.peau : 0, cheveux: ent(b.moi.cheveux, 0, 3) ? b.moi.cheveux : 1, coiffe: ent(b.moi.coiffe, 0, 3) ? b.moi.coiffe : 0 };
  if (b.chien && NOM_VALIDE.test(b.chien.nom) && Object.hasOwn(ROBES, b.chien.robe)) e.chien = { nom: b.chien.nom, robe: b.chien.robe };
  if (ent(b.pts, 0, 1e6)) e.pts = b.pts;
  if (ent(b.frises, 0, 60)) e.frises = b.frises;
  if (Array.isArray(b.perles)) e.perles = b.perles.filter(p => typeof p === 'string' && Object.hasOwn(PERLES, p)).slice(0, 200);
  CHAPITRES.forEach(c => {
    if (b.finis && ent(b.finis[c.id], 1, 1e4)) e.finis[c.id] = b.finis[c.id];
    const s = b.chap && b.chap[c.id], n = s && typeof s === 'object' && (s.q ? chapitreSur(c, s) : ANCIENNES[c.id] && migrer(c, s));
    if (n) e.chap[c.id] = n;
  });
  Object.keys(SAVOIRS).forEach(id => { const m = b.savoirs && Object.hasOwn(b.savoirs, id) ? b.savoirs[id] : null; if (m && m.s > 0 && m.s <= 36500 && m.d >= 1 && m.d <= 10 && ent(m.vu, 0, 9e6)) e.savoirs[id] = { s: m.s, d: m.d, vu: m.vu }; });
  if (b.veillee && serieValide(b.veillee) && b.veillee.file.every(x => x.s && Object.hasOwn(SAVOIRS, x.s))) e.veillee = copieSerie(b.veillee);
  if (Array.isArray(b.fresque)) e.fresque = b.fresque.filter(t => Array.isArray(t) && ent(t[0], 0, 2) && Array.isArray(t[1]) && t[1].length >= 2 && t[1].length <= 260 && t[1].length % 2 === 0 && t[1].every(v => ent(v, 0, 400))).slice(0, 80);
  e.ouvert = b.ouvert === true; e.muet = b.muet === true;
  Object.keys(PATIENTS).forEach(id => { if (b.soins && b.soins[id] === 1) e.soins[id] = 1; });
  TRESORS.forEach(a => { if (b.tresors && b.tresors[a.id] === 1) e.tresors[a.id] = 1; });
  if (b.souvenirs && typeof b.souvenirs === 'object') Object.keys(b.souvenirs).filter(k => /^[a-z]{1,12}$/.test(k)).slice(0, 40).forEach(k => { if (/^[a-z]{1,12}$/.test(b.souvenirs[k])) e.souvenirs[k] = b.souvenirs[k]; });
  e.refuge = Refuge.nettoyer(b.refuge, e);
  return e;
}
const serieValide = s => Array.isArray(s.file) && s.file.length > 0 && s.file.length < 60 && s.file.every(x => x && typeof x === 'object') && ent(s.i, 0, s.file.length - 1);
/* Un chapitre en cours. q : les quêtes (0 acceptée, 1 finie) ; reprises : les épreuves ratées, redonnées à la veillée ; file : la veillée du chapitre. */
const nouveauChapitre = id => ({ q: {}, sac: [], vus: [], pos: [...MONDES[id].depart], memos: {}, reprises: [], notes: [], dire: null, file: null, i: 0, memo: {} });
const etapeDe = (c, n) => c.etapes.find(e => e.n === n);
const etapeValide = (c, x) => x && (x.s ? Object.hasOwn(SAVOIRS, x.s) : !!etapeDe(c, x.n) && ent(x.v, 0, 99));
const copieEtape = x => x.s ? { s: x.s } : { n: x.n, v: x.v, ...(x.r ? { r: 1 } : {}) };
function chapitreSur(c, s) {
  const def = MONDES[c.id], x = nouveauChapitre(c.id), ids = ['debut', ...def.quetes.map(q => q.id)], acteurs = def.acteurs.map(a => a.id), connus = t => Array.isArray(t) ? [...new Set(t.filter(i => acteurs.includes(i)))] : [];
  ids.forEach(i => { if (s.q[i] === 0 || s.q[i] === 1) x.q[i] = s.q[i]; });
  x.sac = connus(s.sac); x.vus = connus(s.vus);
  if (Array.isArray(s.pos) && ent(s.pos[0], 0, def.l) && ent(s.pos[1], 0, 620)) x.pos = [s.pos[0], s.pos[1]];
  if (s.memos && typeof s.memos === 'object') ids.forEach(i => { if (s.memos[i] && typeof s.memos[i] === 'object' && memoSur(s.memos[i])) x.memos[i] = s.memos[i]; });
  if (Array.isArray(s.reprises)) x.reprises = s.reprises.filter(y => etapeValide(c, y) && !y.s).slice(0, 30).map(copieEtape);
  x.notes = notesSures(s.notes); if (ids.includes(s.dire)) x.dire = s.dire;
  if (serieValide(s) && s.file.every(y => etapeValide(c, y))) { x.file = s.file.map(copieEtape); x.i = s.i; if (s.memo && typeof s.memo === 'object' && memoSur(s.memo)) x.memo = s.memo; }
  return x;
}
/* Une partie d'avant le monde à explorer : ce qui était fait reste fait. */
function migrer(c, s) {
  if (!serieValide(s)) return null;
  const x = nouveauChapitre(c.id), ids = ['debut', ...MONDES[c.id].quetes.map(q => q.id)], noms1 = ANCIENNES[c.id], nom1 = y => noms1[y.k], ici = s.file[s.i];
  (ici.s || ici.r ? noms1 : s.file.slice(0, s.i).filter(y => !y.s && !y.r).map(nom1)).forEach(n => { if (ids.includes(n)) x.q[n] = 1; });
  x.reprises = s.file.slice(s.i).filter(y => y.r).map(y => ({ n: nom1(y), v: y.v, r: 1 })).filter(y => etapeValide(c, y));
  x.notes = notesSures(s.notes);
  return x;
}
const notesSures = t => Array.isArray(t) ? t.filter(n => ent(n, 1, 3)).slice(0, 60) : [];
/* Le travail en cours est gardé tel quel sur l'appareil, mais seulement s'il ne contient que des nombres et de courts textes. */
const memoSur = (m, fond = 0) => m === null || typeof m === 'number' || typeof m === 'string' && m.length < 130 || fond < 4 && typeof m === 'object' && Object.keys(m).length < 80 && Object.values(m).every(x => memoSur(x, fond + 1));
const copieSerie = s => ({ file: s.file.map(copieEtape), i: s.i, memo: s.memo && typeof s.memo === 'object' && memoSur(s.memo) ? s.memo : {}, notes: notesSures(s.notes) });
function charger() { try { etat = nettoyer(JSON.parse(localStorage.getItem(CLE))); } catch (e) { etat = vide(); } }
function sauver() { try { localStorage.setItem(CLE, JSON.stringify(etat)); sauvegardeOk = true; } catch (e) { sauvegardeOk = false; } }

/* ---------- Niveaux et mémoire ---------- */
const niveau = () => 1 + Math.floor(etat.pts / PAS_NIVEAU);
const titre = n => TITRES[Math.min(n, TITRES.length) - 1];
const aujourdhui = () => { const d = new Date(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / JOUR); };
const echeance = m => m.vu + Rythme.intervalle(m.s);
const dus = () => Object.keys(etat.savoirs).filter(id => echeance(etat.savoirs[id]) <= aujourdhui()).sort((a, b) => echeance(etat.savoirs[a]) - echeance(etat.savoirs[b]));
/* note : 1 oublié, 2 avec de l'aide, 3 su. Réussir deux fois le même jour n'espace pas davantage. */
function noter(id, note) {
  const m = etat.savoirs[id], j = aujourdhui();
  if (m && m.vu === j && note > 1) return;
  etat.savoirs[id] = { ...Rythme.suivant(m, m ? Math.max(0, j - m.vu) : 0, note), vu: j };
}

/* ---------- Affichage ---------- */
let touche = null;
function afficher(classe, ...enfants) {
  touche = null; if (synth) synth.cancel();
  if (classe !== 'monde') Son.ambiance(null);
  app.className = classe; app.replaceChildren(...enfants.flat(2).filter(Boolean)); window.scrollTo(0, 0);
}
document.addEventListener('keydown', e => {
  if (!touche || e.ctrlKey || e.metaKey || e.altKey || /^(TEXTAREA|INPUT)$/.test(e.target.tagName)) return;
  if (/^(Enter| )$/.test(e.key) && /^(BUTTON|A|SUMMARY)$/.test(e.target.tagName) && !e.target.closest('.clavier, .lettres, .case, .trou')) return;
  if (touche(e.key)) e.preventDefault();
});
const moi = (plus = {}) => personne({ peau: PEAUX[etat.moi.peau], cheveux: CHEVEUX[etat.moi.cheveux], coiffe: etat.moi.coiffe, perles: etat.perles, ...plus });
const monPortrait = () => dessin(portrait({ peau: PEAUX[etat.moi.peau], cheveux: CHEVEUX[etat.moi.cheveux], coiffe: etat.moi.coiffe, perles: etat.perles }));
const chiot = (o = {}) => DESSINS.chiot({ c: ROBES[etat.chien.robe], ...o }), chiotCouche = (o = {}) => DESSINS.chiotCouche({ c: ROBES[etat.chien.robe], ...o });

/* Ce qui se pose sur les décors. */
const SUR = {
  camp: () => placer(DESSINS.peaux({}), 172, 166, .62) + placer(DESSINS.feu({}), 236, 226, .4) + placer(DESSINS.silex(), 118, 250, .3) + placer(moi(), 48, 236, .46) + placer(GENS.oumi(), 288, 246, .48),
  plainte: () => placer(moi(), 92, 196, .84) + `<g transform="translate(300 186)">${trait('M-18-20q-9 10 0 20M-32-28q-14 18 0 36', '#e9dcc0', 3.5)}${rond(24, -8, 4, '#f9d66b', NU)}${rond(38, -8, 4, '#f9d66b', NU)}</g>`,
  chiotMalade: () => placer(chiotCouche(), 215, 166, 1.5),
  chiotDebout: () => placer(moi({ leve: true }), 116, 192, .86) + placer(GENS.oumi(), 330, 176, .7) + placer(chiot({ langue: true }), 226, 214, .8),
  depart: () => placer(GENS.sira(), 306, 190, .8) + placer(moi(), 214, 204, .7) + placer(chiot(), 136, 236, .52) + placer(TRACES.renne, 60, 256, .22) + placer(TRACES.renne, 34, 230, .18),
  troupeau: () => [[60, 150, .3], [116, 146, .32], [172, 152, .34], [236, 146, .3], [294, 152, .36], [354, 148, .32]].map(([x, y, t]) => placer(DESSINS.renne({}), x, y, t)).join('') + placer(DESSINS.renne({}), 92, 200, .52) + placer(DESSINS.renne({ c: '#a58a6c' }), 208, 196, .46) + placer(moi(), 318, 224, .62) + placer(chiot(), 374, 246, .44),
  voyage: () => placer(DESSINS.peaux({}), 160, 166, .6) + placer(GENS.tao(), 246, 212, .66) + placer(moi(), 316, 220, .62) + placer(chiot(), 206, 250, .42),
  plage: () => placer(GENS.tao(), 84, 214, .7) + placer(moi({ leve: true }), 170, 222, .66) + placer(chiot({ langue: true }), 262, 226, .6, true) + placer(DESSINS.coquillage({}), 330, 256, .3) + placer(DESSINS.coquillage({ c: '#e8b9a0' }), 362, 240, .24),
  oumiCoud: () => placer(GENS.oumi(), 262, 176, .82) + placer(moi(), 140, 188, .76) + placer(DESSINS.aiguille(), 206, 246, .5) + placer(DESSINS.feu({}), 352, 196, .5),
  entree: () => `<rect width="400" height="280" fill="#17110e" opacity=".55" stroke="none"/>` + rond(214, 150, 120, '#f2b45a', NU + ' opacity=".28"') + rond(214, 150, 74, '#f9d66b', NU + ' opacity=".3"') + placer(GENS.oumi(), 300, 188, .8) + placer(moi({ leve: true }), 160, 192, .84) + placer(DESSINS.lampe({}), 214, 164, .5),
  neige: () => placer(DESSINS.feu({}), 226, 228, .5) + placer(GENS.oumi(), 160, 216, .62) + placer(moi(), 60, 226, .62) + placer(GENS.tao(), 284, 230, .56) + placer(chiotCouche({ eveil: true }), 352, 236, .5),
  adieu: () => placer(DESSINS.feu({}), 320, 226, .6) + placer(GENS.oumi(), 224, 196, .84) + placer(moi(), 118, 204, .8) + placer(chiot(), 44, 240, .5),
  maya: () => placer(DESSINS.vacheNeo({ gonfle: 1 }), 72, 220, .5) + placer(GENS.maya(), 296, 198, .78) + placer(moi({ habit: '#9fb06a' }), 196, 208, .74),
  retour: () => placer(GENS.ines(), 306, 176, .84) + placer(moi({ habit: '#6f9fb0', bord: '#e8f0f2', bas: '#50606e', ceinture: false }), 200, 186, .78) + placer(DESSINS.crane(), 122, 224, .26) + trait('M56 238Q76 230 98 238M60 238l-4-5M60 239l-4 5M96 238q8-6 14 0q-4 6-14 0', '#efe4cc', 5)
};

/* ---------- Début : le chantier de fouilles, puis le personnage ---------- */
function prologue() {
  const p = ['C\'est l\'été. Tu aides Inès, archéologue, sur un chantier de fouilles au bord de la Vézère.', 'Elle te montre une perle, taillée dans une dent de renne. « Quelqu\'un l\'a portée il y a 15 000 ans. Quelqu\'un qui soignait, je crois. »', 'Tu poses le doigt dessus, juste une seconde. Le soleil s\'éteint.'];
  afficher('recit', dessin(decor('fouille', placer(GENS.ines(), 300, 170, .86) + placer(DESSINS.feuille({ c: '#9dbb78' }), 40, 176, .3))), h('div', { class: 'pages' }, h('h1', {}, 'La soigneuse des siècles'), p.map(t => h('p', {}, t)), h('button', { class: 'principal', clic: () => creer() }, 'Ouvrir les yeux')));
}
function creer(retour) {
  const m = { ...(etat.moi || { nom: '', peau: 0, cheveux: 1, coiffe: 1 }) }, zone = h('div', { class: 'apercu' }), message = zoneMessage();
  const champ = h('input', { type: 'text', maxlength: '14', autocomplete: 'off', autocapitalize: 'words', spellcheck: 'false', id: 'nom', placeholder: 'Son prénom' }); champ.value = m.nom;
  const maj = () => { zone.replaceChildren(dessin(portrait({ peau: PEAUX[m.peau], cheveux: CHEVEUX[m.cheveux], coiffe: m.coiffe, perles: etat.perles.length ? etat.perles : ['dent'] }))); rangs.forEach(([c, bs]) => bs.forEach((b, i) => { b.classList.toggle('pris', m[c] === i); b.setAttribute('aria-pressed', String(m[c] === i)); })); };
  const pastilles = (c, l, coul) => [c, l.map((t, i) => h('button', { type: 'button', class: coul ? 'pastille' : 'choix-coiffe', 'aria-label': `${t}`, style: coul ? `background:${coul[i]}` : null, clic: () => { m[c] = i; maj(); } }, coul ? null : t))];
  const rangs = [pastilles('peau', ['Peau 1', 'Peau 2', 'Peau 3', 'Peau 4'], PEAUX), pastilles('cheveux', ['Cheveux noirs', 'Cheveux bruns', 'Cheveux roux', 'Cheveux blonds'], CHEVEUX), pastilles('coiffe', ['Longs', 'Tresses', 'Chignon', 'Courts'])];
  const valider = () => { const n = net(champ.value); if (!NOM_VALIDE.test(n)) { annoncer(message, 'Choisis un prénom, avec des lettres seulement.', true); champ.focus(); return; } m.nom = n[0].toUpperCase() + n.slice(1); etat.moi = m; sauver(); if (retour) retour(); else jouer('abri'); };
  champ.addEventListener('keydown', e => { if (e.key === 'Enter') valider(); });
  afficher('creer', h('h1', {}, retour ? 'Changer ton personnage' : 'Qui es-tu, ici ?'), zone, h('label', { for: 'nom' }, 'Comment t\'appelle le clan ?'), champ,
    h('div', { class: 'rang' }, h('span', {}, 'Peau'), rangs[0][1]), h('div', { class: 'rang' }, h('span', {}, 'Cheveux'), rangs[1][1]), h('div', { class: 'rang' }, h('span', {}, 'Coiffure'), rangs[2][1]), message, h('button', { class: 'principal', clic: valider }, retour ? 'Enregistrer' : 'Entrer dans l\'histoire'));
  maj();
}
/* Une étape du chapitre 2 : adopter le chiot. */
EPREUVES.chien = (q, ctx) => {
  const c = { ...etat.chien }, zone = h('div', { class: 'apercu' }), message = zoneMessage(), champ = h('input', { type: 'text', maxlength: '14', autocomplete: 'off', autocapitalize: 'words', spellcheck: 'false', id: 'nom-chien' }); champ.value = c.nom;
  const robes = Object.keys(ROBES).map(r => h('button', { type: 'button', class: 'pastille', 'aria-label': `Robe ${r}`, style: `background:${ROBES[r]}`, clic: () => { c.robe = r; maj(); } }));
  const maj = () => { zone.replaceChildren(dessin(vignette('chiotCouche', { c: ROBES[c.robe], couvert: 1, eveil: 1 }))); robes.forEach((b, i) => { const p = Object.keys(ROBES)[i] === c.robe; b.classList.toggle('pris', p); b.setAttribute('aria-pressed', String(p)); }); };
  const valider = () => { const n = net(champ.value); if (!NOM_VALIDE.test(n)) { annoncer(message, 'Choisis un nom, avec des lettres seulement.', true); return; } etat.chien = { nom: n[0].toUpperCase() + n.slice(1), robe: c.robe }; ctx.fini(null); };
  champ.addEventListener('keydown', e => { if (e.key === 'Enter') valider(); });
  maj();
  return { haut: [h('p', { class: 'histoire' }, 'Tu le couvres d\'une peau chaude. Il entrouvre un œil. Quel nom lui donnes-tu ?'), zone, h('label', { for: 'nom-chien' }, 'Son nom'), champ, h('div', { class: 'rang' }, h('span', {}, 'Sa robe'), robes), message], bas: h('button', { type: 'button', class: 'principal', clic: valider }, 'C\'est son nom') };
};
EPREUVES.recit = (q, ctx) => ({ haut: h('div', { class: 'pages' }, q.p.map(t => h('p', {}, noms(t)))), bas: h('button', { type: 'button', class: 'principal', clic: () => ctx.fini(null) }, 'Continuer'), touche: k => k === 'Enter' && (ctx.fini(null), true) });

/* ---------- L'écran d'ouverture : un seul jeu, on reprend là où l'on en était ---------- */
function ecranTitre() {
  const r = etat.refuge, c = chapitre(r.lieu), chap = c && etat.chap[c.id], P = r.cours && HABITANTS[r.cours], soir = r.lieu === 'veillee' && etat.veillee;
  const bouton = (t, sous, clic, classe = 'principal') => h('button', { type: 'button', class: classe, clic }, h('b', {}, t), sous && h('small', {}, sous));
  const suite = !etat.moi ? bouton('Commencer', 'Ton premier voyage t\'attend', prologue)
    : P ? bouton('Continuer', P.quoi, () => { Monde.entrer('refuge'); Refuge.ouvrir(r.cours, 'suite'); })
      : chap ? bouton('Continuer', `${c.titre} · ${ouEnEst(c.id)}`, () => etape(c.id))
        : soir ? bouton('Continuer', 'La veillée au coin du feu', veillee) : bouton('Continuer', 'Au refuge', accueil);
  // En largeur, la maison à gauche et les boutons à droite ; en hauteur, tout au milieu.
  const L = MONDES.refuge.l, large = window.innerWidth > window.innerHeight * 1.1, W = Math.round(690 * window.innerWidth / window.innerHeight), vue = `<svg class="paysage" aria-hidden="true" viewBox="${large ? `${Math.round(980 - W * .3)} -40 ${W} 690` : '640 -34 720 920'}" preserveAspectRatio="xMidYMax slice" stroke="${ENCRE}" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round">${DecorRefuge.loin(L)}${DecorRefuge.mi(L)}${DecorRefuge.sol(L)}${etat.moi ? placer(moi(MONDES.refuge.habit), 960, 520, .74) : placer(GENS.ines(), 960, 516, .74)}${MONDES.refuge.chien() ? placer(DESSINS.chienDebout({ c: ROBES[etat.chien.robe], langue: 1 }), 1062, 552, .56) : ''}</svg>`;
  afficher('ouverture', dessin(vue), h('div', { class: 'enseigne' }, h('h1', {}, 'La soigneuse des siècles'), h('p', {}, etat.moi ? `${etat.moi.nom}, niveau ${niveau()}. ${titre(niveau())}.` : 'Soigne les animaux, voyage dans le temps, et rallume la perle.')),
    h('div', { class: 'portes' }, !sauvegardeOk && h('p', { class: 'carte' }, 'Attention : ce navigateur n\'enregistre pas la partie. Essaie sans la navigation privée.'), suite, etat.moi && (P || chap || soir) && bouton('Aller au refuge', '', () => { r.cours = null; sauver(); accueil(); }, 'second'),
      h('div', { class: 'petites' }, Parties.bouton('discret'), h('button', { type: 'button', class: 'discret', clic: parents }, 'Pour les parents'))));
}
/* Chez soi : le refuge. Tout le reste du jeu y revient. */
function accueil() {
  if (!etat.moi) { ecranTitre(); return; }
  Frises.recolter(); Monde.entrer('refuge');
}

/* ---------- La carte des voyages : ce que montre la perle ---------- */
const cheminCarte = P => `M${P.map(([x, y], i) => i ? `C${P[i - 1][0] + (i % 2 ? 90 : -90)} ${P[i - 1][1] - 10} ${x + (i % 2 ? -90 : 90)} ${y + 10} ${x} ${y}` : `${x} ${y}`).join('')}`;
function fondCarte() {
  const chemin = cheminCarte(EPOQUES[0].places);
  return `<svg viewBox="0 0 400 640" aria-hidden="true" stroke="${ENCRE}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
<rect width="400" height="640" fill="#c9c79a" stroke="none"/><path d="M-5-5H405V128Q300 96 200 122Q90 150-5 116Z" fill="#a9c07c" stroke="none"/><path d="M-5 116Q90 150 200 122Q300 96 405 128V250Q300 222 190 250Q80 276-5 246Z" fill="#e6ecea" stroke="none"/><path d="M-5 246Q80 276 190 250Q300 222 405 250V390Q300 360 200 384Q90 410-5 380Z" fill="#d3bf92" stroke="none"/>
<path d="M405 6Q350 40 372 90Q396 150 340 170Q240 200 214 260Q196 312 236 340Q250 372 200 392Q150 420 186 470Q220 540 190 645" fill="none" stroke="#6f9fb0" stroke-width="20"/><path d="M405 6Q350 40 372 90Q396 150 340 170Q240 200 214 260Q196 312 236 340Q250 372 200 392Q150 420 186 470Q220 540 190 645" fill="none" stroke="#a9cad4" stroke-width="3" stroke-dasharray="16 26"/>
<path d="${chemin}" fill="none" stroke="#fff8e6" stroke-width="6" stroke-dasharray="1 13"/>
${placer(DESSINS.hutte(), 196, 62, .26)}${placer(DESSINS.arbre({ c: '#6c9a55' }), 48, 40, .24)}${placer(DESSINS.arbre({ c: '#7aa65c' }), 80, 56, .2)}${bouleau(36, 232, .42)}${bouleau(196, 216, .36)}${placer(DESSINS.renne({}), 34, 384, .22)}${placer(DESSINS.renne({}), 206, 446, .2)}${placer(DESSINS.mammouth({}), 368, 452, .22)}${placer(DESSINS.caillou({}), 26, 520, .3)}${bouleau(372, 588, .44)}${placer(DESSINS.lagopede(), 196, 176, .22)}</svg>`;
}
/* Un nouveau chapitre s'ouvre quand le précédent est fini et que la perle a sa lumière (Refuge). */
const ouvertChap = i => etat.ouvert || i === 0 || !!etat.finis[CHAPITRES[i].id] || !!etat.chap[CHAPITRES[i].id] || !!etat.finis[CHAPITRES[i - 1].id] && Refuge.prete();
let epoqueVue = null; // l'époque que l'on regarde sur la carte, si ce n'est pas celle du chapitre en cours
function carteVoyages() {
  if (!etat.moi) { prologue(); return; }
  Frises.recolter();
  if (etat.perles.length < niveau() - 1) { choisirPerle(carteVoyages); return; }
  const n = niveau(), dansNiveau = etat.pts % PAS_NIVEAU, suivant = CHAPITRES.find(c => etat.chap[c.id]) || CHAPITRES.find(c => !etat.finis[c.id]), E = epoqueVue || epoqueDe(suivant || CHAPITRES[CHAPITRES.length - 1]), places = E.places, chaps = E.chapitres.map(chapitre), i = suivant ? rangDe(suivant) : 0, ici = suivant && epoqueDe(suivant) === E, s = suivant && etat.chap[suivant.id], d = dus().length;
  const collier = etat.perles.length ? h('div', { class: 'collier', role: 'img', 'aria-label': `Collier de ${pluriel(etat.perles.length, 'perle', 'perles')}` }, etat.perles.slice(-12).map(p => dessin(perle(p)))) : null;
  const actions = [];
  if (suivant && !Refuge.enRoute()) actions.push(h('p', { class: 'carte' }, `Prochain voyage : « ${noms(suivant.titre)} ». La perle est encore pâle. Aide les gens du refuge, et elle retrouvera sa lumière.`));
  else if (suivant) actions.push(h('button', { class: 'principal', clic: () => jouer(suivant.id) }, h('b', {}, s ? 'Reprendre l\'histoire' : i ? 'Chapitre suivant' : suivant === CHAPITRES[0] ? 'Commencer l\'histoire' : `Partir en voyage : ${epoqueDe(suivant).nom}`), h('small', {}, `${i + 1}. ${suivant.titre}${s ? ` · ${ouEnEst(suivant.id)}` : ''}`)));
  if (etat.veillee || d) actions.push(h('button', { class: suivant ? 'second' : 'principal', clic: veillee }, h('b', {}, etat.veillee ? 'Reprendre la veillée' : 'La veillée au coin du feu'), h('small', {}, etat.veillee ? 'Le feu t\'attend' : `${pluriel(Math.min(d, VEILLEE), 'savoir à raconter', 'savoirs à raconter')} avant de l'oublier`)));
  const carte = h('div', { class: 'vallee' }, dessin(E.fond()), chaps.map((c, k) => {
    const [x, y] = places[k], ouvert = ouvertChap(CHAPITRES.indexOf(c)), fait = !!etat.finis[c.id];
    return h('button', { class: `lieu${ouvert ? '' : ' ferme'}${fait ? ' fait' : ''}${c === suivant ? ' ici' : ''}`, style: `left:${x / 4}%;top:${y / 6.4}%`, 'aria-label': `Chapitre ${k + 1}, ${c.titre}${fait ? ', terminé' : ouvert ? '' : ', pas encore ouvert'}`, 'aria-disabled': ouvert ? null : 'true', clic: () => { if (ouvert) ouvrir(c); } }, h('span', { class: 'rond' }, dessin(vignette(c.image, c.image === 'chiotCouche' ? { c: ROBES[etat.chien.robe] } : {}))), h('span', { class: 'nom' }, `${k + 1}. ${c.titre}`));
  }), ici && h('div', { class: 'pion', style: `left:${(places[i][0] + (places[i][0] > 200 ? -62 : 62)) / 4}%;top:${(places[i][1] - 12) / 6.4}%` }, monPortrait()));
  afficher('accueil', h('div', { class: 'barre' }, h('button', { clic: accueil }, '← Revenir au refuge')),
    !sauvegardeOk && h('p', { class: 'carte' }, 'Attention : ce navigateur n\'enregistre pas la partie. Essaie sans la navigation privée.'),
    h('div', { class: 'heros' }, h('button', { class: 'moi', 'aria-label': 'Changer ton personnage', clic: () => creer(carteVoyages) }, monPortrait()), h('div', {}, h('h1', {}, etat.moi.nom), h('p', {}, h('b', {}, `Niveau ${n}`), ` · ${titre(n)}`), h('div', { class: 'fil', role: 'img', 'aria-label': `${dansNiveau} points sur ${PAS_NIVEAU} vers le niveau suivant` }, h('i', { style: `width:${100 * dansNiveau / PAS_NIVEAU}%` })), collier)),
    Frises.merci(),
    h('div', { class: 'actions' }, actions, !suivant && h('p', { class: 'carte' }, 'Tu as terminé tous les voyages. Les veillées continuent, et chaque chapitre peut se rejouer avec d\'autres nombres.')),
    h('div', { class: 'epoques' }, EPOQUES.filter(e => e.chapitres).map(e => h('button', { class: e === E ? 'pris' : '', 'aria-pressed': String(e === E), clic: () => { const y = window.scrollY; epoqueVue = e; carteVoyages(); window.scrollTo(0, y); } }, e.titre))), carte, Frises.bouton(E, revenir),
    h('h2', {}, E.memoire.titre), h('p', { class: 'note' }, chaps.some(c => c.savoirs.some(x => etat.savoirs[x])) ? `${E.memoire.texte} Touche une image, et essaie de te souvenir avant de lire.` : 'Chaque savoir que tu gagnes viendra se poser ici.'), murDeMemoire(E),
    Object.keys(etat.soins).length > 0 && pagesPatients(),
    h('h2', {}, 'Le voyage dans le temps'), h('p', { class: 'note' }, 'Fais glisser les siècles, et regarde la carte changer.'), Frises.deux(revenir), h('ol', { class: 'frise' }, EPOQUES.map(e => h('li', { class: e.chapitres ? 'la' : '' }, h('b', {}, e.nom), h('span', { class: 'classe' }, e.classe), h('p', {}, e.chapitres ? e.sous : `${e.sous}. Bientôt.`)))));
}
/* Après une frise : la même époque, avec les points gagnés. */
const revenir = () => carteVoyages();
/* Le palais mental du jeu : une place fixe pour chaque savoir. */
function murDeMemoire(E) {
  const fiche = h('div', { class: 'decouverte', hidden: '' }), sus = E.chapitres.flatMap(id => chapitre(id).savoirs);
  return h('div', {}, h('div', { class: `paroi ${E.memoire.classe}` }, sus.map(id => {
    const su = etat.savoirs[id], ch = CHAPITRES.find(c => c.savoirs.includes(id));
    if (!su) return h('span', { class: 'peinture vide' });
    return h('button', { class: `peinture${echeance(su) <= aujourdhui() ? ' palit' : ''}`, 'aria-label': `Peinture du chapitre ${ch.titre}`, clic: () => { fiche.hidden = false; fiche.replaceChildren(h('p', {}, SAVOIRS[id][0]), h('button', { clic: ev => ev.currentTarget.replaceWith(h('p', {}, h('b', { class: 'juste' }, SAVOIRS[id][1][0]), `. ${SAVOIRS[id][2]}`)) }, 'Voir la réponse')); fiche.scrollIntoView({ block: 'nearest' }); } }, dessin(vignette(SAVOIRS[id][3])));
  })), fiche);
}
function ouvrir(c) {
  if (etat.chap[c.id] || !etat.finis[c.id]) { jouer(c.id); return; }
  afficher('', h('div', { class: 'barre' }, h('button', { clic: carteVoyages }, '← Carte')), h('div', { class: 'fiche-chapitre' }, dessin(vignette(c.image)), h('div', {}, h('h1', {}, c.titre), h('p', { class: 'note' }, `${c.date}. ${c.lieu}.`))), savants(c),
    h('div', { class: 'actions' }, h('button', { class: 'principal', clic: () => jouer(c.id) }, 'Revivre ce chapitre, avec d\'autres nombres')));
}
const savants = c => h('div', { class: 'carte' }, h('p', {}, h('b', {}, 'Ce que l\'on sait. '), c.sait[0]), h('p', {}, h('b', {}, 'Avec prudence. '), c.sait[1]));

/* ---------- Jouer : le monde d'un chapitre (siecles-monde.js), puis sa veillée ---------- */
const PAS_DE_REPRISE = ['patient', 'pister', 'coudre'];
/* La veillée d'un chapitre : ses savoirs, un ou deux anciens, puis la fin de l'histoire. */
function fileDuSoir(id) {
  const c = chapitre(id), anciens = dus().filter(s => !c.savoirs.includes(s)).slice(0, 2);
  return [...[...c.savoirs, ...anciens].map(s => ({ s })), { n: 'fin', v: etat.finis[id] || 0 }];
}
const ouEnEst = id => { const s = etat.chap[id], l = MONDES[id].quetes; return s.file ? 'la veillée' : `${l.filter(q => s.q[q.id] === 1).length} quêtes sur ${l.length}`; };
function veillee() { etat.refuge.lieu = 'veillee'; if (!etat.veillee) { const l = dus().slice(0, VEILLEE); if (!l.length) { accueil(); return; } etat.veillee = { file: l.map(s => ({ s })), i: 0, memo: {}, notes: [] }; sauver(); } etape(null); }
function jouer(id) { if (!etat.chap[id]) { if (!etat.finis[id]) Refuge.partir(); etat.chap[id] = nouveauChapitre(id); etat.refuge.lieu = id; sauver(); } etape(id); }

/* Une étape de veillée. Tant que le chapitre se passe dehors, c'est le monde qui s'ouvre. */
function etape(id) {
  const s = id ? etat.chap[id] : etat.veillee, c = id && chapitre(id);
  if (!s) { accueil(); return; }
  if (!s.file) { Monde.entrer(id); return; }
  if (etat.perles.length < niveau() - 1) { choisirPerle(() => etape(id)); return; }
  if (id) etat.refuge.lieu = id;
  let fin = false;
  epreuve({
    c, x: s.file[s.i], memo: s.memo, part: [s.i, s.file.length], quitter: () => quitter(id), serie: s,
    // On avance tout de suite dans la sauvegarde : fermer la page ici ne refait pas l'épreuve.
    fait: () => { fin = s.i + 1 >= s.file.length; if (!fin) { s.i++; s.memo = {}; } else if (id) { etat.finis[id] = (etat.finis[id] || 0) + 1; delete etat.chap[id]; etat.refuge.retour = id; etat.refuge.lieu = 'refuge'; } else { etat.veillee = null; etat.refuge.lieu = 'refuge'; } },
    suite: () => { if (fin) (id ? halte(c, s.notes) : finVeillee(s.notes)); else etape(id); }
  });
}

/* Une épreuve, dans le monde ou à la veillée. x : { s: savoir } ou { n: nom de l'étape, v: série de nombres, r: deuxième essai }.
 * serie garde les notes ; monde, s'il est donné, garde aussi l'épreuve ratée pour la veillée. */
function epreuve({ c, x, memo, part, retour = 'Quitter', quitter: sortir, serie, monde, fait, suite }) {
  const q = x.s ? { t: 'savoir', id: x.s } : etapeDe(c, x.n), recit = q.t === 'recit', garde = monde || serie;
  let termine = false;
  const ctx = { memo, v: x.v || 0, sauver, fini };
  const vue = EPREUVES[q.t](q, ctx), haut = h('div', { class: 'haut' }, vue.haut), bas1 = h('div', { class: 'bas' }, vue.bas);
  const matiere = x.s ? 'La veillée' : MATIERES[q.m];
  afficher(`etape t-${q.t}${recit ? ' recit' : ''}`,
    recit && dessin(decor(q.d, typeof q.sur === 'function' ? q.sur() : SUR[q.sur] ? SUR[q.sur]() : '')),
    h('div', { class: 'barre' }, h('button', { clic: sortir }, retour), h('span', { class: 'titre-chap' }, c ? c.titre : 'La veillée')),
    part && h('div', { class: 'fil', role: 'img', 'aria-label': `Étape ${part[0] + 1} sur ${part[1]}` }, h('i', { style: `width:${100 * part[0] / part[1]}%` })),
    matiere && h('p', { class: `matiere m-${q.m || 'veillee'}` }, matiere, x.r ? ' · deuxième essai' : ''), q.c && typeof q.c === 'string' && q.t !== 'patient' && h('p', { class: 'consigne' }, noms(q.c)),
    h('div', { class: 'plateau' }, haut, bas1));
  touche = k => termine ? false : (typeof vue.touche === 'function' ? vue.touche(k) : false);

  /* note : 3 du premier coup, 2 corrigé, 1 solution montrée, 0 découverte, null simple récit. */
  function fini(note, solution) {
    if (termine) return;
    termine = true;
    const avant = niveau(), revient = !!monde && note === 1 && !PAS_DE_REPRISE.includes(q.t);
    if (note !== null) { etat.pts += x.r && note ? 1 : note === 0 ? 1 : note; if (note) garde.notes.push(note); }
    if (x.s) noter(x.s, note);
    if (x.s && !c) Refuge.lumiere('savoirs', [0, .2, .35, .5][note], false); // raconter au coin du feu réchauffe aussi la perle
    // Une épreuve ratée revient une fois, avec d'autres nombres, au début de la veillée.
    if (revient) monde.reprises.push({ n: x.n, v: ctx.v + 1, r: 1 });
    fait && fait(); sauver();
    if (note === null) { suite(); return; }
    haut.inert = true; bas1.replaceChildren(); app.classList.add('finie');
    if (['probleme', 'mot', 'copie', 'savoir'].includes(q.t)) haut.querySelectorAll('.discret, .poser-op, .jetons').forEach(e => e.remove());
    if (q.t === 'trous' || q.t === 'copie' && note === 3) haut.replaceChildren();
    const verdict = q.t === 'patient' ? ['', 'Ton patient va mieux, avec de l\'aide.', 'Bien soigné.', 'Bien soigné, et sans une erreur.'][note] : note === 0 ? 'Ta peinture restera ici.' : note === 1 ? 'Regarde la solution.' : note === 2 ? 'Tu as trouvé, en cherchant.' : ['C\'est juste.', 'Exact.', 'Oui, c\'est ça.'][garde.notes.length % 3];
    const carte = h('div', { class: `verdict n${note}`, tabindex: '-1' }, h('p', {}, h('b', {}, verdict)), solution && (typeof solution === 'string' ? h('p', { class: 'solution-texte' }, solution) : solution), q.sait && h('p', { class: 'sait' }, noms(q.sait)),
      revient && h('p', { class: 'note' }, 'Cette épreuve reviendra ce soir, à la veillée.'), niveau() > avant && h('p', { class: 'note' }, 'Tu passes un niveau : une perle t\'attend.'), h('button', { type: 'button', class: 'principal', clic: suite }, 'Continuer'));
    bas1.append(carte); carte.scrollIntoView({ block: 'nearest' });
    setTimeout(() => { if (carte.isConnected) touche = k => k === 'Enter' && (suite(), true); }, 250);
  }
}
function quitter(id) {
  const s = id ? etat.chap[id] : etat.veillee;
  if (!s) { accueil(); return; }
  afficher('', h('h1', {}, 'Faire une pause ?'), h('p', { class: 'note' }, id ? `${chapitre(id).titre} · ${ouEnEst(id)}` : `La veillée · étape ${s.i + 1} sur ${s.file.length}`),
    h('div', { class: 'actions' }, h('button', { class: 'principal', clic: () => etape(id) }, 'Continuer à jouer'), h('button', { clic: accueil }, 'Rentrer au refuge'), h('button', { clic: () => { if (id) { delete etat.chap[id]; if (!etat.finis[id]) Refuge.partir(1); } else etat.veillee = null; sauver(); accueil(); } }, id ? 'Quitter et recommencer ce chapitre plus tard' : 'Arrêter cette veillée')),
    h('p', { class: 'note' }, 'Recommencer un chapitre ne retire ni niveau, ni perle, ni peinture.'));
}
/* Chaque niveau offre une perle, au choix. */
function choisirPerle(suite) {
  const n = etat.perles.length + 2, cles = Object.keys(PERLES), trois = [0, 1, 2].map(i => cles[(n * 2 + i * (n % 2 ? 1 : 2)) % cles.length]), offre = [...new Set(trois)];
  afficher('perles', monPortrait(), h('h1', {}, `Niveau ${n}`), h('p', { class: 'consigne' }, `On t'appelle maintenant : ${titre(n)}.`), h('p', {}, 'Choisis la perle de ce niveau pour ton collier.'),
    h('div', { class: 'offre' }, offre.map(p => h('button', { clic: () => { etat.perles.push(p); sauver(); suite(); } }, dessin(perle(p)), PERLES[p][0]))));
}
const bilanNotes = notes => { const t = notes.length, p = notes.filter(n => n === 3).length; return !t ? '' : p === t ? 'Tout était juste du premier coup.' : p ? `${p} réponse${p > 1 ? 's' : ''} sur ${t} du premier coup. Les autres, tu les as cherchées.` : 'C\'était difficile, et tu es allée jusqu\'au bout.'; };
function halte(c, notes) {
  if (etat.perles.length < niveau() - 1) { choisirPerle(() => halte(c, notes)); return; }
  const i = rangDe(c), E = epoqueDe(c), dernier = i === E.chapitres.length - 1; epoqueVue = null;
  afficher('halte', h('p', { class: 'note' }, `Chapitre ${i + 1} terminé`), h('h1', {}, dernier ? E.fin : 'La halte'), h('p', {}, bilanNotes(notes)),
    h('div', { class: `gagnes ${E.memoire.classe}` }, c.savoirs.map(s => dessin(vignette(SAVOIRS[s][3])))), h('p', { class: 'note' }, `${pluriel(c.savoirs.length, E.memoire.une, E.memoire.des)} ${E.memoire.ou}.`),
    savants(c), h('div', { class: 'carte dehors' }, h('p', {}, h('b', {}, 'Et sans écran ? '), c.dehors)),
    dernier && Frises.bouton(E), h('button', { class: 'principal', clic: accueil }, 'Rentrer au refuge'), h('p', { class: 'note' }, dernier ? E.apres : 'C\'est un bon moment pour s\'arrêter. Tout est gardé.'));
}
function finVeillee(notes) {
  if (etat.perles.length < niveau() - 1) { choisirPerle(() => finVeillee(notes)); return; }
  afficher('halte', h('h1', {}, 'Le feu baisse'), dessin(vignette('feu')), h('p', {}, bilanNotes(notes)), h('p', { class: 'note' }, 'Ce que tu sais bien reviendra dans longtemps. Ce que tu as oublié reviendra très bientôt.'), h('button', { class: 'principal', clic: accueil }, 'Rentrer au refuge'));
}

/* ---------- Les anciens liens d'un appareil à l'autre (« #partie… ») se lisent encore. Le reste passe par un fichier, voir parties.js ---------- */
const flux = (octets, f) => new Response(new Blob([octets]).stream().pipeThrough(f)).arrayBuffer().then(b => new Uint8Array(b));
async function depuisLien() {
  const r = /^#partie(z?)=([\w-]+)$/.exec(location.hash);
  if (!r) return null;
  try {
    let octets = Uint8Array.from(atob(r[2].replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
    if (r[1]) octets = await flux(octets, new DecompressionStream('deflate'));
    const e = nettoyer(JSON.parse(new TextDecoder().decode(octets)));
    [...Object.values(e.chap), e.veillee].forEach(s => { if (s) { s.memo = {}; if (s.memos) s.memos = {}; } }); // le travail en cours ne voyage pas
    return e.moi ? e : null;
  } catch (e) { return null; }
}
/* On garde le plus avancé des deux côtés : rien ne se perd. */
function fusionner(a) {
  if (a.pts >= etat.pts) { etat.moi = a.moi; etat.chien = a.chien; etat.pts = a.pts; etat.perles = a.perles; }
  for (const id in a.savoirs) { const x = etat.savoirs[id], y = a.savoirs[id]; if (!x || y.vu > x.vu) etat.savoirs[id] = y; }
  for (const id in a.finis) etat.finis[id] = Math.max(etat.finis[id] || 0, a.finis[id]);
  const avance = s => (s.file ? 1000 + s.i : 0) + Object.values(s.q).filter(v => v === 1).length;
  for (const id in a.chap) if (!etat.chap[id] || avance(a.chap[id]) > avance(etat.chap[id])) etat.chap[id] = a.chap[id];
  Object.assign(etat.soins, a.soins); Object.assign(etat.tresors, a.tresors); etat.souvenirs = { ...a.souvenirs, ...etat.souvenirs };
  CHAPITRES.forEach(c => { if (etat.finis[c.id] && !a.chap[c.id] && a.finis[c.id]) delete etat.chap[c.id]; });
  etat.ouvert = etat.ouvert || a.ouvert; etat.frises = Math.max(etat.frises, a.frises);
  ['mots', 'savoirs', 'total', 'betes'].forEach(k => { etat.refuge[k] = Math.max(etat.refuge[k], a.refuge[k]); }); sauver();
}
function proposerImport(a) {
  afficher('', h('div', { class: 'carte' }, h('h1', {}, 'Une partie vient d\'un autre appareil'), h('p', {}, `C'est celle de ${a.moi.nom}, niveau ${1 + Math.floor(a.pts / PAS_NIVEAU)}, avec ${pluriel(Object.keys(a.finis).length, 'chapitre terminé', 'chapitres terminés')}.`),
    h('div', { class: 'actions' }, h('button', { class: 'principal', clic: () => { fusionner(a); accueil(); } }, 'Reprendre cette partie ici'), h('button', { clic: accueil }, 'Non merci'))));
}

/* ---------- Parents ---------- */
function parents() {
  const retour = h('div', { class: 'message', role: 'status' }), tous = CHAPITRES.flatMap(c => c.etapes), compte = m => tous.filter(q => q.m === m).length;
  const envoyer = async () => { const r = await Parties.envoyer(); retour.textContent = r === 'fichier' ? 'Le fichier est dans les téléchargements. Envoyez-le sur l\'autre appareil, puis ouvrez-le ici, sur cette même page.' : r === 'partage' ? 'Fichier envoyé. Sur l\'autre appareil, ouvrez-le depuis cette même page.' : ''; };
  const choix = h('input', { type: 'file', accept: '.txt,.json,text/plain,application/json', hidden: '' });
  choix.addEventListener('change', async () => { const e = choix.files[0] && await Parties.recevoir(choix.files[0]); if (e) retour.textContent = e; choix.value = ''; });
  const suivi = (nom, page) => h('button', { clic: () => Cadre.ouvrir(`${page}.html?mission=parents`, nom) }, nom);
  const ouvre = h('button', { clic: () => { etat.ouvert = !etat.ouvert; sauver(); parents(); } }, etat.ouvert ? 'Remettre les chapitres dans l\'ordre' : 'Ouvrir tous les chapitres');
  const l = (t, u) => h('li', {}, h('a', { href: u, target: '_blank', rel: 'noopener' }, t));
  afficher('parents', h('div', { class: 'barre' }, h('button', { clic: ecranTitre }, '← Retour')), h('h1', {}, 'Pour les parents'),
    h('h2', {}, 'Un seul jeu'), h('p', {}, 'Votre enfant voyage dans le temps, puis rentre au refuge. Là, chacun a besoin d\'aide dans son métier : l\'orthographe avec Colombe, la conjugaison avec Zélie, les accords avec Samir, les opérations posées et les fractions avec Nour, les tables avec Malo, la mémoire visuelle avec Rosalie, les dates et les cartes avec Inès.'),
    h('p', {}, 'Chaque bonne réponse rend de la lumière à la perle. Pour ouvrir un nouveau chapitre, il lui faut la lumière des mots et celle des savoirs. Le français ne peut donc pas être laissé de côté. Un chapitre commencé, lui, se reprend toujours librement.'),
    h('h2', {}, 'Suivre ses progrès'), h('div', { class: 'suivis' }, suivi('Orthographe', 'orthographe'), suivi('Conjugaison', 'expedition'), suivi('Accords', 'gazette'), suivi('Opérations et fractions', 'refuge'), suivi('Tables', 'multiplication'), suivi('Mémoire visuelle', 'memoire'), suivi('Frises', 'frises')),
    h('h2', {}, 'Les voyages'),
    h('p', {}, `Chapitres terminés : ${Object.keys(etat.finis).length} sur ${CHAPITRES.length}. Savoirs peints : ${Object.keys(etat.savoirs).length} sur ${Object.keys(SAVOIRS).length}, dont ${Object.values(etat.savoirs).filter(m => m.s >= 21).length} bien ancrés.`),
    h('h2', {}, 'Ce qu\'on y travaille'), h('p', {}, 'La Préhistoire, la Gaule romaine et le royaume de France sont les trois thèmes d\'histoire du CE2. La vie quotidienne au Moyen Âge et le temps des rois, de François Ier à Louis XIV, sont au programme du CM1. Les autres matières suivent les programmes du CE2 et du CM1. Quelques notions vont jusqu\'au CM2, comme le climat, les changements d\'état de la matière ou la division par un nombre à deux chiffres.'),
    h('table', {}, Object.keys(MATIERES).filter(compte).map(m => h('tr', {}, h('th', {}, MATIERES[m]), h('td', {}, pluriel(compte(m), 'épreuve ou découverte', 'épreuves ou découvertes'))))),
    h('h2', {}, 'Comment le jeu corrige'), h('p', {}, 'Dans un problème, rien n\'indique l\'opération à faire. Votre enfant la choisit, puis la pose avec ses retenues. À la première erreur, le jeu dit seulement qu\'il y en a une. Il aide à la deuxième et montre la solution à la troisième. L\'épreuve ratée revient alors à la veillée du chapitre, avec d\'autres nombres s\'il s\'agit d\'un calcul.'),
    h('p', {}, `Dans chaque lieu, votre enfant se promène, parle aux gens et choisit dans quel ordre les aider. Les ${Object.keys(PATIENTS).length} patients se soignent en vrai raisonnement : examiner, compter le cœur, trouver la cause, choisir les gestes. Le chien aide à retrouver son chemin.`),
    h('p', {}, 'La Gaule romaine laisse de côté deux sujets difficiles : l\'esclavage et les combats des amphithéâtres. À vous de choisir quand en parler. Au royaume de France, la bataille de Bouvines est racontée sans violence, et le jeune Louis vient de perdre son grand-père, le roi. Au Moyen Âge, on parle de la religion comme d\'un fait d\'histoire, des impôts des paysans et d\'un très vieux cheval que l\'on ne peut pas guérir. Il ne meurt pas. Le servage et les croisades sont laissés de côté. Au temps des rois, on parle des guerres de Religion et de l\'édit de Nantes, sans scène de violence, puis de la laïcité, de l\'inégalité entre les trois ordres, du travail très dur sur un chantier et des animaux gardés captifs pour le plaisir du roi. L\'esclavage, les combats d\'animaux et l\'assassinat d\'Henri IV sont laissés de côté.'),
    h('p', {}, 'Un chapitre dure plus longtemps qu\'une séance : on peut s\'arrêter à tout moment, la partie reprend au même endroit. Les savoirs reviennent ensuite « à la veillée », de plus en plus espacés, avec l\'algorithme d\'Anki.'),
    h('p', {}, 'Les frises du temps s\'ouvrent à la table d\'Inès et depuis la carte des voyages. Elles parlent aussi de sujets difficiles, en une ou deux phrases sobres : les guerres, l\'Occupation, les colonies, la mort des peuples d\'Amérique. Chaque nouvelle date trouvée dans leurs défis donne un point dans l\'aventure.'),
    h('h2', {}, 'Le vrai et l\'inventé'), h('p', {}, 'Les personnages, leurs paroles, les quantités et les distances des problèmes sont inventés. Les objets, les lieux, les dates et les découvertes sont réels. Les soins montrés sont simplifiés : pour un vrai animal, on appelle un vétérinaire. Chaque chapitre se termine par ce que l\'on sait et ce qui reste incertain. Quelques sources :'),
    h('ul', {}, l('Le programme d\'histoire-géographie du CE2', 'https://www.education.gouv.fr/sites/default/files/document/annexe-3-programme-d-histoire-geographie-cycle-2-516776.pdf'), l('Le chien malade de Bonn-Oberkassel', 'https://www.ucl.ac.uk/human-evolution/news/bonn-oberkassel-dog-death-disease-feb-2018'), l('Les chiens préhistoriques de France', 'https://hominides.com/des-chiens-en-france-il-y-a-11-500-a-15-000-ans'), l('Les animaux du Magdalénien', 'https://archeologie.culture.gouv.fr/sculpture-prehistoire/en/fauna-1'), l('La grotte de Rouffignac', 'https://www.dordogne-perigord-tourisme.fr/offres/grotte-de-rouffignac-rouffignac-saint-cernin-de-reilhac-fr-2940755/'), l('Le crâne de vache de Champ-Durand', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5908843/'),
      l('Le cœur des chauves-souris en hiver', 'https://www.futura-sciences.com/planete/questions-reponses/chauve-souris-hibernation-chauves-souris-ralentissent-leur-coeur-tenir-6-mois-23438/'), l('Un phoque sur la plage : que faire ?', 'https://sousateuszii.org/wp-content/uploads/2020/12/Fiche-3-RNE-HD-Phoque-vivant.pdf'), l('Un oiseau blessé : que faire ?', 'https://sarthe.lpo.fr/wp-content/uploads/2018/11/Fiche-conseil-LPO72_Oiseaux-blessés-que-faire.pdf'), l('Une vache gonflée : que faire ?', 'https://www.reussir.fr/lait/que-faire-si-une-vache-est-gonflee-des-deux-cotes')),
    h('p', {}, 'Pour la Gaule romaine :'),
    h('ul', {}, l('Le pont du Gard et l\'aqueduc de Nîmes', 'https://pontdugard.fr/'), l('Les villas romaines', 'https://archeologie.culture.gouv.fr/villa/fr'), l('Les fers et les hipposandales', 'https://www.universalis.fr/encyclopedie/ferrure-de-cheval/'), l('Une femme médecin à Nîmes', 'https://dossierstorique.over-blog.com/article-35639563.html'), l('Le cœur au repos des animaux', 'https://www.msdvetmanual.com/multimedia/table/resting-heart-rates'), l('La naissance des chatons', 'https://www.santevet.com/articles/la-gestation-chez-le-chat'), l('L\'arrivée des chats en Europe', 'https://www.lmu.de/en/newsroom/news-overview/news/later-than-expected-domestic-cats-arrived-in-europe-only-2000-years-ago.html'), l('Les coliques du cheval', 'https://extension.umn.edu/horse-health/colic-your-horse')),
    h('p', {}, 'Pour le royaume de France, en 1223 :'),
    h('ul', {}, l('Philippe Auguste', 'https://www.larousse.fr/encyclopedie/personnage/wd/137967'), l('Le mur de Paris', 'https://www.paris.fr/pages/sur-la-piste-de-l-enceinte-medievale-philippe-auguste-rive-droite-episode-1-2-20729'), l('Le sacre de 1223', 'https://www.herodote.net/14_juillet_1223-evenement-12230714.php'), l('Notre-Dame de Paris', 'https://en.wikipedia.org/wiki/Notre-Dame_de_Paris'), l('L\'asthme du cheval', 'https://www.merckvetmanual.com/en-pr/horse-owners/lung-and-airway-disorders-of-horses/recurrent-airway-obstruction-heaves-in-horses'), l('La fourbure', 'https://www.merckvetmanual.com/musculoskeletal-system/lameness-in-horses/laminitis-in-horses'), l('Réparer une plume', 'https://audubon.org/news/an-introduction-imping-ancient-art-feather-mending'), l('Un produit qui brûle la peau : que faire ?', 'https://veterinarypartner.vin.com/doc/?id=4951348')),
    h('p', {}, 'Pour le Moyen Âge, vers 1150 :'),
    h('ul', {}, l('L\'abbaye de Cluny', 'https://passerelles.essentiels.bnf.fr/fr/audio/0622f462-08ee-40f7-a3d9-6184822accfc-abbaye-cluny'), l('La vie des paysans', 'https://fr.vikidia.org/wiki/Vie_des_paysans_au_Moyen_Âge'), l('La fabrication d\'un manuscrit', 'https://www.bnf.fr/sites/default/files/2023-08/medieval_book_production_manufacturing_manuscripts.pdf'), l('Hildegarde de Bingen et son livre sur la nature', 'https://en.wikipedia.org/wiki/Physica_(Hildegard)'), l('Gerbert et l\'abaque', 'https://en.wikipedia.org/wiki/Pope_Sylvester_II'), l('Al-Idrisi, le géographe de Palerme', 'https://en.wikipedia.org/wiki/Al_Idrisi'), l('Un hérisson en difficulté : que faire ?', 'https://aveyron.lpo.fr/wp-content/uploads/2019/08/FM_Herisson-dEurope-2019_Web.pdf'), l('Le piétin des brebis', 'https://merckvetmanual.com/musculoskeletal-system/lameness-in-sheep/contagious-footrot-in-sheep'), l('Les épillets', 'https://www.santevet.com/articles/epillet-chez-le-chien-quels-dangers'), l('La vache qui gonfle', 'https://www.merckvetmanual.com/digestive-system/diseases-of-the-ruminant-forestomach/bloat-in-ruminants'), l('Les dents du cheval', 'https://merckvetmanual.com/horse-owners/digestive-disorders-of-horses/dental-disorders-of-horses'), l('Le programme d\'histoire-géographie du CM1', 'https://www.education.gouv.fr/sites/default/files/document/annexe-4-programme-d-histoire-geographie-cycle-3-524652.pdf')),
    h('p', {}, 'Pour le temps des rois :'),
    h('ul', {}, l('Le château de Chambord', 'https://fr.wikipedia.org/wiki/Château_de_Chambord'), l('L\'ordonnance de Villers-Cotterêts', 'https://fr.wikipedia.org/wiki/Ordonnance_de_Villers-Cotterêts'), l('Charlotte Guillard, imprimeuse', 'https://fr.wikipedia.org/wiki/Charlotte_Guillard'), l('Olivier de Serres et la soie', 'https://fr.wikipedia.org/wiki/Olivier_de_Serres'), l('Le canal du Midi', 'https://fr.wikipedia.org/wiki/Canal_du_Midi'), l('La Ménagerie de Versailles', 'https://fr.wikipedia.org/wiki/Ménagerie_royale_de_Versailles'), l('La galerie des Glaces', 'https://fr.wikipedia.org/wiki/Galerie_des_Glaces'), l('Le perroquet qui s\'arrache les plumes', 'https://en.wikipedia.org/wiki/Feather-plucking')),
    h('h2', {}, 'Réglages'), h('p', {}, 'Les chapitres s\'ouvrent l\'un après l\'autre, quand la perle a sa lumière. Vous pouvez aussi tous les ouvrir : la perle ne demande alors plus rien.'), ouvre,
    h('h2', {}, 'Changer d\'appareil'), h('p', {}, 'La partie reste sur cet appareil, rien n\'est envoyé sur Internet. Pour la continuer ailleurs, enregistrez-la dans un fichier, puis ouvrez ce fichier sur l\'autre appareil. Il contient toute la partie, activités comprises.'), h('div', { class: 'suivis' }, h('button', { clic: envoyer }, 'Envoyer la partie'), h('button', { clic: () => choix.click() }, 'Ouvrir un fichier de partie')), choix, retour);
}

async function demarrer() {
  charger();
  const autre = await depuisLien();
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  if (autre) proposerImport(autre); else ecranTitre();
}
window.addEventListener('hashchange', demarrer);
window.addEventListener('resize', () => { if (app.className === 'ouverture' && !app.inert) ecranTitre(); });
demarrer();
