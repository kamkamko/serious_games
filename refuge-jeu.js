/* Le refuge des grands nombres : le déroulement du jeu.
 * On découvre une étape (leçon, puis série), et les révisions reviennent au rythme d'Anki (clinique-rythme.js).
 * Ni chrono, ni score à battre, ni pénalité si l'on ne joue pas. */
const CLE = Parties.cle('refuge-nombres-v1');
const JOUR = 86400000;
const TOURNEE = 12; // faits des tables par tournée, au plus
const REUSSITE = .7; // part de réussite demandée pour finir une étape (une réponse corrigée seule compte pour 0,7)
const ANCRE = 21; // jours : un calcul est « ancré » au-delà, comme les cartes mûres d'Anki
const RAPIDES = ['fait', 'reste', 'part', 'entier', 'lire', 'manque', 'grand', 'sens']; // types glissés dans les autres séries
const app = document.getElementById('app');

/* ---------- Sauvegarde ---------- */
/* faits et etapes : { s, d, vu, rate } comme dans la clinique ; series : une partie en cours par étape ou dossier. */
const vide = () => ({ faits: {}, etapes: {}, dossiers: {}, series: {}, derniere: null });
let etat = vide(), sauvegardeOk = true;
const cleValide = c => c === 'tournee' || !!etapeDe(c) || DOSSIERS.some(d => `dossier-${d.id}` === c);

/* Ne garde que ce qui a la bonne forme : la sauvegarde peut venir d'un lien. */
function nettoyer(brut) {
  const e = vide();
  if (!brut || typeof brut !== 'object') return e;
  const memoire = (source, cles) => {
    const r = {};
    cles.forEach(c => {
      const m = source && Object.hasOwn(source, c) ? source[c] : null;
      if (m && m.s > 0 && m.s <= 36500 && m.d >= 1 && m.d <= 10 && ent(m.vu, 0, 9e6)) r[c] = { s: m.s, d: m.d, vu: m.vu, rate: ent(m.rate, 0, 1e6) ? m.rate : 0 };
    });
    return r;
  };
  e.faits = memoire(brut.faits, FAITS);
  e.etapes = memoire(brut.etapes, ETAPES.map(x => x.id));
  DOSSIERS.forEach(d => { const n = brut.dossiers && brut.dossiers[d.id]; if (ent(n, 1, 1e6)) e.dossiers[d.id] = n; });
  for (const c in brut.series || {}) {
    const s = brut.series[c];
    if (!cleValide(c) || !s || !Array.isArray(s.file) || !s.file.length || s.file.length > 60 || !s.file.every(questionValide) || !ent(s.i, 0, s.file.length - 1)) continue;
    // Une série commencée avec des nombres devenus trop faciles est abandonnée : l'étape en refera une.
    const mini = (etapeDe(c) || {}).mini;
    if (mini && s.file.some(q => q.t === 'posem' && !q.e && retenues(q) < mini)) continue;
    e.series[c] = { file: s.file, i: s.i, lecon: s.lecon === true, notes: Array.isArray(s.notes) ? s.notes.filter(n => ent(n, 1, 3)).slice(0, 60) : [], ecrit: ecritValide(s.ecrit), virgule: ent(s.virgule, 0, 12) ? s.virgule : 0, err: ent(s.err, 0, 9) ? s.err : 0 };
  }
  if (typeof brut.derniere === 'string' && Object.hasOwn(e.series, brut.derniere)) e.derniere = brut.derniere;
  return e;
}
/* Les chiffres déjà écrits dans une opération en cours : { 'rang,colonne': chiffre }. */
function ecritValide(e) {
  const r = {};
  if (e && typeof e === 'object') Object.keys(e).slice(0, 200).forEach(c => { if (/^\d{1,2},\d{1,2}$/.test(c) && /^\d$/.test(e[c])) r[c] = e[c]; });
  return r;
}
function charger() { try { etat = nettoyer(JSON.parse(localStorage.getItem(CLE))); } catch (e) { etat = vide(); } }
function sauver() { try { localStorage.setItem(CLE, JSON.stringify(etat)); sauvegardeOk = true; } catch (e) { sauvegardeOk = false; } }

/* ---------- Mémoire espacée ---------- */
function aujourdhui() { const d = new Date(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / JOUR); }
/* note : 1 raté, 2 avec de l'aide, 3 su. Réussir deux fois le même jour n'espace pas davantage. */
function noter(ou, id, note) {
  const m = ou[id], j = aujourdhui();
  if (m && m.vu === j) { if (note === 1) { Object.assign(m, Rythme.suivant(m, 0, 1)); m.rate++; } return; }
  ou[id] = Object.assign(Rythme.suivant(m, m ? Math.max(0, j - m.vu) : 0, note), { vu: j, rate: (m ? m.rate : 0) + (note === 1 ? 1 : 0) });
}
const echeance = m => m.vu + Rythme.intervalle(m.s);
const dus = ou => Object.keys(ou).filter(id => echeance(ou[id]) <= aujourdhui()).sort((a, b) => echeance(ou[a]) - echeance(ou[b]));
const etapesDues = () => dus(etat.etapes).filter(id => !etapeDe(id).tables); // les tables reviennent fait par fait
const enJours = n => n <= 1 ? 'demain' : n < 60 ? `dans ${n} jours` : `dans ${Math.round(n / 30)} mois`;

/* ---------- Petits outils d'affichage ---------- */
function h(nom, props, ...enfants) {
  const e = document.createElement(nom);
  for (const k in props || {}) {
    if (k === 'clic') e.addEventListener('click', props[k]);
    else if (k === 'class') e.className = props[k];
    else if (props[k] !== null && props[k] !== undefined) e.setAttribute(k, props[k]);
  }
  enfants.flat().forEach(c => { if (c !== null && c !== undefined && c !== false && c !== '') e.append(...(typeof c === 'string' ? ecrire(c) : [c])); });
  return e;
}
/* Un texte du jeu, avec ses fractions écrites comme en classe : l'une au-dessus de l'autre. */
function ecrire(t) {
  return insecables(t).split(/(\d+\/\d+)/).filter(Boolean).map(m => {
    if (!/^\d+\/\d+$/.test(m)) return m;
    const [a, b] = m.split('/');
    return h('span', { class: 'frac', role: 'img', 'aria-label': `${a} sur ${b}` }, h('i', {}, a), h('i', {}, b));
  });
}
/* Pas de retour à la ligne avant « ? », « : », ni au milieu d'un calcul. */
function insecables(t) { return t.replace(/ ([?!:;»÷×=+−])/g, '\u00a0$1').replace(/([«÷×+−]) /g, '$1\u00a0').replace(/(\d) (kg|g|mL|L|cm|m|km|min|h|€|%)(?![\p{L}])/gu, '$1\u00a0$2'); }
/* `code` vient toujours des dessins du jeu, jamais d'une saisie. */
function dessin(code) { const d = document.createElement('div'); if (code) d.innerHTML = code; return d; }
let toucheClavier = null;
function afficher(classe, ...enfants) {
  toucheClavier = null;
  app.className = classe;
  app.replaceChildren(...enfants.flat().filter(Boolean));
  window.scrollTo(0, 0);
}
document.addEventListener('keydown', e => {
  if (!toucheClavier || e.ctrlKey || e.metaKey || e.altKey || /^(TEXTAREA|INPUT)$/.test(e.target.tagName)) return;
  if (e.key === 'Enter' && /^(BUTTON|A)$/.test(e.target.tagName) && !e.target.closest('.clavier, .case')) return;
  if (toucheClavier(e.key)) e.preventDefault();
});

/* ---------- Voix : lire l'énoncé, si on le demande ---------- */
const synth = window.speechSynthesis;
function dire(texte) {
  synth.cancel();
  const u = new SpeechSynthesisUtterance(texte.replace(/\u202f/g, '')), v = synth.getVoices().filter(x => /^fr/i.test(x.lang));
  u.lang = 'fr-FR'; u.rate = .88;
  const voix = v.find(x => /^fr[-_]FR/i.test(x.lang)) || v[0];
  if (voix) u.voice = voix;
  synth.speak(u);
}

/* ---------- Accueil ---------- */
function prenom() { if (Mission.nom) return Mission.nom; try { return (JSON.parse(localStorage.getItem(Parties.cle('veterinaire-en-herbe-save'))) || {}).prenom || ''; } catch (e) { return ''; } }
function nomSerie(c) {
  if (c === 'tournee') return 'La tournée du jour';
  const e = etapeDe(c);
  return e ? e.nom : `Le dossier de ${DOSSIERS.find(d => `dossier-${d.id}` === c).nom}`;
}
function ligneEtape(e, conseil) {
  const fait = !!etat.etapes[e.id], encours = etat.series[e.id];
  return h('button', { class: `pas${conseil ? ' conseil' : ''}`, clic: () => ouvrir(e.id) }, dessin(vignetteAnimal(e.animal)).firstChild,
    h('b', {}, e.nom, h('span', { class: 'niveau' }, e.niveau)), h('small', {}, e.sous),
    h('span', { class: `etat${fait ? ' fait' : ''}` }, encours ? 'En cours' : fait ? 'Fait ✓' : conseil ? 'À suivre' : ''));
}
function accueil() {
  if (synth) synth.cancel();
  if (Mission.rentrer()) return;
  const qui = prenom(), faites = Object.keys(etat.etapes), suivante = ETAPES.find(e => !etat.etapes[e.id]), s = etat.series[etat.derniere];
  const nf = Math.min(TOURNEE, dus(etat.faits).length), ne = Math.min(3, etapesDues().length), n = nf + ne, blocs = [];
  if (!sauvegardeOk) blocs.push(h('p', { class: 'carte' }, 'Attention : ce navigateur n\'enregistre pas la partie. Essaie sans la navigation privée.'));
  if (s) {
    blocs.push(h('div', { class: 'carte' }, h('p', {}, h('b', {}, `Tu en étais à : ${nomSerie(etat.derniere)}`)),
      h('p', { class: 'note' }, s.lecon ? 'La leçon t\'attend.' : `Question ${s.i + 1} sur ${s.file.length}. Tout est resté en place.`),
      h('button', { class: 'principal', clic: () => jouer(etat.derniere) }, 'Reprendre ma partie')));
  }
  if ((n || etat.series.tournee) && etat.derniere !== 'tournee') {
    blocs.push(h('div', { class: 'carte' }, h('p', {}, h('b', {}, `La tournée du jour${n ? ` : ${n} calcul${n > 1 ? 's' : ''} à revoir` : ' est en cours'}`)),
      h('p', { class: 'note' }, 'C\'est le bon moment : tu risques bientôt de les oublier.'),
      h('button', { class: s ? '' : 'principal', clic: () => { if (!etat.series.tournee) preparerTournee(); jouer('tournee'); } }, etat.series.tournee ? 'Reprendre la tournée' : 'Faire la tournée')));
  } else if (!s && suivante) {
    blocs.push(h('div', { class: 'carte' }, h('p', {}, h('b', {}, `${suivante.prenom} t'attend : ${suivante.nom}`)), h('p', { class: 'note' }, suivante.sous),
      h('button', { class: 'principal', clic: () => ouvrir(suivante.id) }, faites.length ? 'Continuer le chemin' : 'Commencer')));
  }
  afficher('accueil',
    h('div', { class: 'barre' }, h('a', { class: 'bouton discret', href: 'index.html' }, '← Revenir au refuge')),
    h('h1', {}, 'L\'infirmerie'),
    h('p', { class: 'note' }, `Bonjour docteure${qui ? ' ' + qui : ''} ! ${faites.length === ETAPES.length ? 'Tous les animaux sont dans le pré.' : 'Chaque étape réussie amène un animal guéri dans le pré.'}`),
    dessin(pre(faites)).firstChild, blocs,
    PARTIES.flatMap(p => [h('h2', {}, p.titre), h('p', { class: 'note' }, p.note), h('div', { class: 'liste cartes2' }, ETAPES.filter(e => e.partie === p.id).map(e => ligneEtape(e, e === suivante)))]),
    h('h2', {}, 'Les dossiers de la clinique'), h('p', { class: 'note' }, 'De vraies histoires de vétérinaire, à résoudre avec toutes tes opérations.'),
    [1, 2, 3].flatMap(niv => [h('p', { class: 'consigne' }, NIVEAUX_DOSSIERS[niv]), h('div', { class: 'liste cartes2' }, DOSSIERS.filter(d => d.niveau === niv).map(d => {
      const c = `dossier-${d.id}`;
      return h('button', { class: 'pas', clic: () => { if (!etat.series[c]) preparerDossier(d); jouer(c); } }, dessin(vignetteAnimal(d.animal, d.o)).firstChild,
        h('b', {}, d.nom), h('small', {}, d.titre), h('span', { class: `etat${etat.dossiers[d.id] ? ' fait' : ''}` }, etat.series[c] ? 'En cours' : etat.dossiers[d.id] ? (d.elle ? 'Guérie ✓' : 'Guéri ✓') : ''));
    }))]),
    h('button', { class: 'discret', clic: parents }, 'Pour les parents'));
}

/* ---------- Préparer une série ---------- */
const nouvelle = (file, lecon) => ({ file, i: 0, lecon, notes: [], ecrit: {}, virgule: 0, err: 0 });
/* Une question d'une étape déjà faite. */
function rappel(id, rapide) {
  const possibles = etapeDe(id).serie().filter(q => !rapide || RAPIDES.includes(q.t));
  return possibles.length ? Object.assign(choisir(possibles), { e: id }) : null;
}
function preparerEtape(e) {
  const file = e.serie();
  // Deux questions d'étapes anciennes : mélanger oblige à choisir la bonne méthode, et l'on retient mieux.
  melanger(Object.keys(etat.etapes).filter(id => id !== e.id)).map(id => rappel(id, true)).filter(Boolean).slice(0, 2)
    .forEach((q, i) => file.splice(Math.min(file.length, 3 + i * 3), 0, q));
  etat.series[e.id] = nouvelle(file, true);
}
function preparerTournee() {
  const f = dus(etat.faits).slice(0, TOURNEE).map((id, i) => { const [a, b] = id.split(':').map(Number); return { t: 'fait', a, b, f: i % 3 }; });
  etat.series.tournee = nouvelle(melanger([...f, ...etapesDues().slice(0, 3).map(id => rappel(id, false)).filter(Boolean)]), false);
}
function preparerDossier(d) {
  const v = (etat.dossiers[d.id] || 0) % d.v.length;
  etat.series[`dossier-${d.id}`] = nouvelle(d.q.map((_, k) => ({ t: 'dossier', d: d.id, v, k })), false);
}
/* La page d'une étape. */
function ouvrir(id) {
  const e = etapeDe(id), encours = etat.series[id], fait = etat.etapes[id];
  if (!encours && !fait) { preparerEtape(e); jouer(id); return; }
  afficher('', h('div', { class: 'barre' }, h('button', { clic: accueil }, '← Retour')),
    h('div', { class: 'fiche' }, dessin(vignetteAnimal(e.animal)).firstChild, h('div', {}, h('b', {}, e.nom), h('p', { class: 'note' }, e.sous))),
    h('div', { class: 'actions' },
      encours && h('button', { class: 'principal', clic: () => jouer(id) }, 'Reprendre ma partie'),
      !encours && h('button', { class: 'principal', clic: () => { preparerEtape(e); etat.series[id].lecon = false; jouer(id); } }, 'Refaire une série, avec d\'autres nombres'),
      h('button', { clic: () => lecon(e, () => ouvrir(id)) }, 'Revoir la leçon')));
}

/* ---------- Leçon : une idée, un seul écran ---------- */
const DESSINS_LECON = {
  tarte: (n, k) => figure(0, n, k), barre, famille, partage: dessinPartage, deux: (a, b) => deuxMorceaux(a, b, true)
};
function lecon(e, fin) {
  const l = e.lecon, bouton = () => h('button', { class: 'principal', clic: fin }, 'À moi');
  const sortie = etat.series[e.id] ? quitter : accueil;
  const tete = retour => h('div', { class: 'barre' }, h('button', { clic: retour }, retour === sortie ? 'Quitter' : '← Avant'), h('span', { class: 'etape' }, e.nom));
  const exemple = () => afficher('question', tete(() => lecon(e, fin)), demonstration(l.exemple, bouton()));
  afficher('question', tete(sortie),
    h('div', { class: 'carte' }, l.v && dessin(DESSINS_LECON[l.v[0]](...l.v.slice(1))), h('p', { class: 'histoire' }, l.t)),
    h('div', { class: 'actions' }, bouton(), l.exemple && h('button', { clic: exemple }, 'Voir un exemple')));
  toucheClavier = k => k === 'Enter' && (fin(), true);
}
/* Un exemple qui se construit pas à pas, au rythme de l'enfant. */
function demonstration(q, suivant) {
  const c = TYPES[q.t](q), g = creerGrille(c.plan), invite = h('div', { class: 'invite' }), aide = h('p', { class: 'message' });
  let i = 0;
  const bouton = h('button', { class: 'principal', clic: () => {
    const p = c.plan.etapes[i];
    g.remplir(i); i++;
    invite.replaceChildren(h('span', {}, p.invite + ' ', h('b', {}, p.attendu)));
    aide.textContent = insecables(p.apres || p.aide);
    if (i === c.plan.etapes.length) { aide.textContent = insecables(c.plan.bilan); bouton.replaceWith(suivant); }
  } }, 'Étape suivante');
  invite.textContent = insecables(c.consigne);
  return h('div', {}, g.el, invite, aide, bouton);
}

/* ---------- Jouer ---------- */
let cle = null; // la série affichée
function jouer(c) {
  const s = etat.series[c];
  if (!s) { accueil(); return; }
  cle = c; etat.derniere = c; sauver();
  if (s.lecon) { lecon(etapeDe(c), () => { s.lecon = false; sauver(); jouer(c); }); return; }
  const q = s.file[s.i], k = TYPES[q.t](q);
  if (k.plan) ecranPoser(q, k);
  else if (k.decoupe) ecranCouper(q, k);
  else if (k.trier) ecranToucher(q, k);
  else ecranChamps(q, k);
}
function entete() {
  const s = etat.series[cle];
  return [h('div', { class: 'barre' }, h('button', { clic: quitter }, 'Quitter'), h('span', { class: 'etape' }, `${nomSerie(cle)} · ${s.i + 1} / ${s.file.length}`)),
    h('div', { class: 'fil' }, h('i', { style: `width:${100 * s.i / s.file.length}%` }))];
}
/* Quitter la partie : la garder pour plus tard, ou l'arrêter pour de bon. */
function quitter() {
  if (synth) synth.cancel();
  const s = etat.series[cle];
  if (!s) { accueil(); return; }
  const arreter = () => { delete etat.series[cle]; if (etat.derniere === cle) etat.derniere = null; sauver(); accueil(); };
  afficher('', h('h1', {}, 'Quitter la partie ?'), h('p', { class: 'note' }, `${nomSerie(cle)} · ${s.lecon ? 'leçon' : `question ${s.i + 1} sur ${s.file.length}`}`),
    h('div', { class: 'actions' }, h('button', { class: 'principal', clic: () => jouer(cle) }, 'Continuer à jouer'),
      h('button', { clic: accueil }, 'Quitter et garder ma partie'), h('button', { clic: arreter }, 'Quitter et effacer cette partie')),
    h('p', { class: 'note' }, 'Effacer cette partie ne change rien à tes animaux ni à tes étapes finies.'));
}
const ecouter = t => synth ? h('button', { class: 'discret', clic: () => dire(t) }, '🔊 Écouter') : null;
function enonce(k) {
  return [k.dossier && h('div', { class: 'fiche' }, dessin(vignetteAnimal(k.dossier.animal, k.dossier.o)).firstChild,
    h('dl', {}, k.dossier.fiche(k.valeurs).flatMap(([a, b]) => [h('dt', {}, a), h('dd', {}, b)]))),
  k.histoire ? h('p', { class: 'histoire' }, k.histoire) : k.consigne && h('p', { class: 'consigne' }, k.consigne)];
}

/* note : 3 du premier coup, 2 avec de l'aide ou un second essai, 1 solution donnée. */
function finir(q, k, note) {
  const s = etat.series[cle], premier = s.file.findIndex(x => memeQuestion(x, q)) === s.i;
  // Une opération posée éclaire bien plus la perle qu'un petit calcul.
  Mission.eclat((k.feuille ? 2.4 : q.t === 'dossier' ? 1.6 : q.t === 'fait' ? .35 : .7) * [0, 0, .6, 1][note]);
  if (premier) {
    s.notes.push(note);
    if (q.t === 'fait') noter(etat.faits, `${q.a}:${q.b}`, note);
    else if (cle === 'tournee' && q.e) noter(etat.etapes, q.e, note);
  }
  // Une question ratée revient. Pour une opération posée, avec d'autres nombres : il faut la refaire, pas s'en souvenir.
  let retour = null;
  if (note === 1 && s.file.length < 60) {
    if (k.feuille) { if (!q.x2) retour = Object.assign(choisir(etapeDe(q.e || cle).serie().filter(x => x.t === q.t)), { x2: 1 }, q.e ? { e: q.e } : {}); }
    else if (s.file.filter(x => memeQuestion(x, q)).length < 2) retour = q;
    if (retour) s.file.push(retour);
  }
  // On avance tout de suite dans la sauvegarde : fermer la page sur la solution ne refait pas la question.
  const fini = s.i + 1 >= s.file.length, ancien = entete();
  if (fini) cloturer(); else { s.i++; s.ecrit = {}; s.virgule = 0; s.err = 0; }
  sauver();
  const suite = () => fini ? bilan(cle, s) : jouer(cle);
  const rate = note === 1;
  afficher('question', ancien, k.dossier && enonce(k),
    h('div', { class: 'carte solution' },
      h('p', {}, h('b', {}, rate ? 'Regarde comment on trouve :' : note === 3 ? choisir(['C\'est juste.', 'Exact.', 'Oui, c\'est ça.']) : 'Tu as trouvé.')),
      k.plan ? grilleFinie(k.plan) : dessin(k.solVisuel), h('p', { class: 'calcul' }, k.plan ? k.plan.bilan : k.calcul),
      k.plan ? k.plan.phrase && h('p', { class: 'message' }, k.plan.phrase) : k.solution && h('p', { class: 'message' }, k.solution),
      note < 3 && k.astuce && h('p', { class: 'message' }, k.astuce),
      retour && h('p', { class: 'note' }, k.feuille ? 'Une autre opération du même genre t\'attend à la fin.' : 'Cette question reviendra un peu plus tard.')),
    h('button', { class: 'principal', clic: suite }, 'Continuer'));
  toucheClavier = t => t === 'Enter' && (suite(), true);
}
const memeQuestion = (x, y) => JSON.stringify(Object.assign({}, x, { f: 0 })) === JSON.stringify(Object.assign({}, y, { f: 0 }));

/* ---------- Clavier ---------- */
/* `ed` écrit la réponse : un curseur de curseur.js, ou un objet { taper, effacer, bouger }. */
function clavier(ed, valider) {
  const b = (t, clic, plus = {}) => h('button', Object.assign({ type: 'button', clic }, plus), t);
  const bouts = [b('⌫', () => ed.effacer(), { 'aria-label': 'Effacer' }), ...Curseur.fleches(ed)];
  const el = h('div', { class: 'clavier' }, [0, 1, 2].flatMap(r => [...[1, 2, 3].map(n => b(String(r * 3 + n), () => ed.taper(String(r * 3 + n)))), bouts[r]]),
    b('0', () => ed.taper('0'), { class: 'large' }), b('Valider', valider, { class: 'ok' }));
  el.touche = k => {
    if (/^\d$/.test(k)) ed.taper(k); else if (k === 'Backspace') ed.effacer(); else if (k === 'Enter') valider(); else return Curseur.touche(ed, k);
    return true;
  };
  return el;
}
const tableDe = b => h('div', { class: 'table' }, [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => h('span', {}, `${n}\u00a0×\u00a0${b}\u00a0=\u00a0${n * b}`)));
const dire1 = (zone, texte, attention) => { zone.replaceChildren(...ecrire(texte)); zone.classList.toggle('attention', !!attention); };

/* ---------- Écran : un ou plusieurs nombres à écrire ---------- */
function ecranChamps(q, k) {
  const vals = k.champs.map(() => ''), message = h('p', { class: 'message', 'aria-live': 'polite' }), aide = h('div', {});
  let actif = 0, essais = 0, aidee = false, refus = '';
  const cases = k.champs.map((c, i) => h('button', { class: 'case', type: 'button', 'aria-label': c.nom || c.avant || 'Réponse', clic: ev => { if (i === actif) ed.placer(ev); else { actif = i; maj(); } } }));
  const maj = () => cases.forEach((e, i) => { if (i === actif) ed.peindre(e, { format: N }); else e.textContent = vals[i] ? N(vals[i]) : '\u00a0'; e.classList.toggle('actif', i === actif); });
  const ed = Curseur.creer({ lire: () => vals[actif], ecrire: t => { vals[actif] = t; dire1(message, ''); }, maj, max: 7, propre: Curseur.nombre, cle: () => actif });
  const valider = () => {
    const manque = vals.findIndex(v => !v);
    if (manque >= 0) { if (vals[actif]) actif = manque; else dire1(message, 'Écris un nombre, puis touche Valider.'); maj(); return; }
    if (vals.join() === refus) { dire1(message, 'Tu n\'as encore rien changé. Corrige, puis touche Valider.'); return; }
    const nombres = vals.map(Number), bons = k.champs.map((c, i) => nombres[i] === c.attendu);
    if (k.verifier ? k.verifier(nombres) : bons.every(Boolean)) { finir(q, k, essais ? 2 : 3); return; }
    if (++essais >= 3) { finir(q, k, 1); return; }
    // Premier essai manqué : on cherche seule. L'aide n'arrive qu'ensuite.
    boutonAide.hidden = aidee;
    const indice = essais > 1 && k.indice ? k.indice(nombres) : null;
    dire1(message, essais === 1 ? 'Ce n\'est pas juste. Relis bien, et corrige.' : indice || 'Toujours pas. C\'est ton dernier essai : prends ton temps.', true);
    refus = vals.join(); maj(); // la réponse reste écrite : on corrige ce qui ne va pas
  };
  const montrerAide = () => {
    aidee = true; boutonAide.hidden = true; dire1(message, '');
    aide.closest('.plateau').classList.add('aidee');
    aide.replaceChildren(h('p', { class: 'message' }, k.aide), dessin(k.aideVisuel));
    if (k.aideTable) aide.append(tableDe(k.aideTable));
  };
  const boutonAide = h('button', { class: 'discret', hidden: '', clic: montrerAide }, 'Aide-moi');
  const pav = clavier(ed, valider);
  const champ = (c, i) => h('div', { class: 'champ' }, c.avant && h('span', {}, c.avant), cases[i], c.apres && h('span', { class: 'apres' }, c.apres));
  afficher('question', entete(), h('div', { class: 'plateau' },
    h('div', {}, enonce(k), k.manip ? manipulation(k.manip) : dessin(k.visuel),
      h('div', { class: `champs${k.fraction ? ' fraction' : ''}${k.champs.length > 1 ? ' long' : ''}` }, k.champs.map(champ)), message, aide),
    h('div', {}, pav, h('div', { class: 'liens' }, boutonAide, (k.histoire || k.manip) && ecouter(k.histoire || k.consigne)))));
  toucheClavier = t => { if (t === 'Tab') return false; return pav.touche(t); };
  maj();
}
/* Les objets que l'on distribue vraiment, tour après tour. */
function manipulation({ dessin: dessiner, max, bouton, fin }) {
  let t = 0;
  const zone = h('div', {}), b = h('button', { clic: () => { t++; maj(); } }, bouton), bloc = h('div', { class: 'actions' }, b);
  const maj = () => { zone.replaceChildren(dessin(dessiner(t))); if (t >= max) bloc.replaceChildren(h('p', { class: 'message' }, fin)); };
  maj();
  return h('div', { class: 'manip' }, zone, bloc);
}

/* ---------- Écran : toucher les multiples ---------- */
function ecranToucher(q, k) {
  const message = h('p', { class: 'message', 'aria-live': 'polite' }), pris = new Set(), liste = k.trier;
  let essais = 0;
  const juger = bon => {
    if (bon) { finir(q, k, essais ? 2 : 3); return; }
    if (++essais >= 2) { finir(q, k, 1); return; }
    dire1(message, k.aide, true);
  };
  const boutons = liste.map(n => h('button', { 'aria-pressed': 'false', clic: ev => {
    if (pris.has(n)) pris.delete(n); else pris.add(n);
    ev.currentTarget.classList.toggle('pris', pris.has(n)); ev.currentTarget.setAttribute('aria-pressed', String(pris.has(n)));
  } }, N(n)));
  const valider = () => {
    if (!pris.size) { dire1(message, 'Touche au moins un nombre.'); return; }
    const faux = [...pris].find(n => !k.bon(n)), oublies = liste.filter(n => k.bon(n) && !pris.has(n)).length;
    juger(faux === undefined && !oublies);
  };
  afficher('question', entete(), enonce(k), h('div', { class: 'choix' }, boutons), message, h('button', { class: 'principal', clic: valider }, 'Valider'));
}

/* ---------- Écran : couper, puis colorier ---------- */
function ecranCouper(q, k) {
  const { forme, n, k: voulu } = k.decoupe, marques = MARQUES[forme][n];
  const consigne = h('p', { class: 'consigne' }, k.consigne), message = h('p', { class: 'message', 'aria-live': 'polite' }), zone = h('div', { class: 'decoupe' });
  let coupes = [0], vx = [], hy = [], prises = [], essais = 0, coupe = false;
  const parts = () => forme ? (vx.length + 1) * (hy.length + 1) : coupes.length > 1 ? coupes.length : 1;
  const egaux = t => { const e = t.slice(1).map((v, i) => v - t[i]); return e.every(x => Math.abs(x - e[0]) < 1e-6); };
  const tri = t => t.sort((a, b) => a - b);
  const basculer = (t, v) => { const i = t.indexOf(v); if (i >= 0) t.splice(i, 1); else t.push(v); tri(t); };
  const dessiner = () => {
    const s = forme ? svg('0 0 210 210', carre(vx, hy, prises, coupe ? 0 : marques), '', 'Le carré à couper') : svg('0 0 200 200', tarte(coupes, prises, coupe ? 0 : marques), '', 'La tarte à couper');
    zone.replaceChildren(dessin(s).firstChild);
  };
  zone.addEventListener('click', ev => {
    const el = zone.firstChild, r = el.getBoundingClientRect(), taille = forme ? 210 : 200, x = (ev.clientX - r.left) / r.width * taille, y = (ev.clientY - r.top) / r.height * taille;
    if (coupe) {
      const p = ev.target.getAttribute('data-part');
      if (p === null) return;
      basculer(prises, Number(p));
    } else if (forme) {
      const [px, py] = [(x - 20) / 170 * marques, (y - 20) / 170 * marques], [mx, my] = [px, py].map(v => Math.min(marques - 1, Math.max(1, Math.round(v))));
      const vertical = y < 20 ? true : x < 20 ? false : Math.abs(px - mx) <= Math.abs(py - my);
      basculer(vertical ? vx : hy, (vertical ? mx : my) / marques);
    } else {
      const m = Math.round(((Math.atan2(x - 100, 100 - y) / (2 * Math.PI)) + 1) * marques) % marques;
      if (m === 0) { dire1(message, 'Le premier coup de couteau est déjà donné ici.'); return; }
      basculer(coupes, m / marques);
    }
    dire1(message, ''); dessiner();
  });
  const rate = texte => { if (++essais >= 4) finir(q, k, 1); else dire1(message, texte, true); };
  const verifier = () => {
    if (!coupe) {
      const p = parts();
      if (p !== n) { rate(p === 1 ? 'Touche les points blancs pour donner un coup de couteau.' : `Cela fait ${p} parts. Il en faut ${n}.`); return; }
      if (!(forme ? egaux([0, ...vx, 1]) && egaux([0, ...hy, 1]) : egaux([...coupes, 1]))) { rate(`Il y a bien ${n} parts, mais elles ne sont pas toutes égales.`); return; }
      coupe = true; consigne.textContent = insecables(k.consigne2); dire1(message, 'Bien coupé !'); dessiner(); return;
    }
    if (prises.length !== voulu) { rate(prises.length ? `Tu as colorié ${prises.length} part${prises.length > 1 ? 's' : ''} sur ${n}.` : 'Touche les parts à colorier.'); return; }
    finir(q, k, essais > 1 ? 2 : 3);
  };
  afficher('question', entete(), consigne, zone, message, h('button', { class: 'principal', clic: verifier }, 'Vérifier'));
  dire1(message, forme ? 'Touche un point blanc, en haut ou à gauche. Touche encore pour effacer.' : 'Touche un point blanc du bord. Touche encore pour effacer.');
  toucheClavier = t => t === 'Enter' && (verifier(), true);
  dessiner();
}

/* ---------- La grille d'une opération posée ---------- */
function creerGrille(plan) {
  const cases = {}, el = h('div', { class: 'poser', style: `--c:${plan.cols};--r:${plan.rangs}` });
  for (let r = 0; r < plan.rangs; r++) for (let c = 0; c < plan.cols; c++) {
    const e = h('span', { style: `grid-area:${r + 1} / ${c + 1}` });
    cases[`${r},${c}`] = e; el.append(e);
    if (plan.traits.includes(r)) e.classList.add('dessous');
    if (plan.sorte === 'div') { if (c === plan.barre) e.classList.add('potence'); if (r === 0 && c >= plan.barre) e.classList.add('dessous'); }
  }
  const mettre = (r, c, t, classe) => { const e = cases[`${r},${c}`]; if (!e) return; e.textContent = t; if (classe) e.classList.add(classe); };
  plan.fixes.forEach(([r, c, t]) => mettre(r, c, t, /\d/.test(t) ? '' : 'signe'));
  const cadre = p => [...p.cases].sort((a, b) => a[1] - b[1]);
  const effacerRetenues = () => { if (plan.sorte === 'mult') for (let c = 0; c < plan.cols; c++) mettre(0, c, ''); };
  function remplir(i) {
    const p = plan.etapes[i], t = p.ecrit || p.attendu;
    if (!p.compte) cadre(p).forEach(([r, c], j) => mettre(r, c, t[j]));
    if (p.signe) mettre(...p.signe, '−', 'signe');
    if (plan.sorte === 'mult') { effacerRetenues(); if (p.retenue && p.retenue[0]) mettre(0, plan.cols - 1 - p.retenue[1], String(p.retenue[0]), 'retenue'); }
    (p.bas || []).forEach(([r, c, v]) => mettre(r, c, v));
    if (p.virgule) cases[`1,${plan.barre + plan.entiers - 1}`].classList.add('virgule');
    (plan.traitsCourts || []).filter(x => x[3] === i).forEach(([r, c1, c2]) => { for (let c = c1; c <= c2; c++) cases[`${r},${c}`].classList.add('dessous'); });
  }
  return { el, remplir };
}
function grilleFinie(plan) { const g = creerGrille(plan); plan.etapes.forEach((_, i) => g.remplir(i)); return g.el; }

/* L'élève pose et calcule tout, comme sur son cahier : rien n'est rempli, montré ni corrigé en route.
 * Quand l'opération entière est validée : 1re erreur, on dit seulement qu'il y en a une ; 2e, où chercher ; 3e, quelles cases ; ensuite, la correction. */
function ecranPoser(q, k) {
  const s = etat.series[cle], { feuille: f } = k, cases = {}, message = h('p', { class: 'message', 'aria-live': 'polite' });
  const zones = f.retenues ? [f.retenues, ...f.zones] : f.zones, zoneDe = (r, c) => zones.find(z => z.r === r && c >= z.c0 && c <= z.c1);
  const debut = z => z.sens < 0 ? z.c1 : z.c0;
  let z = f.zones[0], col = debut(z), rouges = [], quitte = null; // `quitte` : la case laissée pour aller noter une retenue
  const el = h('div', { class: `poser feuille ${f.sorte}`, style: `--c:${f.cols};--r:${f.rangs}` });
  for (let r = 0; r < f.rangs; r++) for (let c = 0; c < f.cols; c++) {
    const libre = zoneDe(r, c), e = h('span', { style: `grid-area:${r + 1} / ${c + 1}`, class: libre ? `libre ${libre.nom}` : '', 'data-case': libre ? `${r},${c}` : null });
    cases[`${r},${c}`] = e; el.append(e);
    if (f.traits.includes(r)) e.classList.add('dessous');
    if (f.sorte === 'div') {
      if (c === f.barre) e.classList.add('potence');
      if (r === 0 && c >= f.barre) e.classList.add('dessous');
      if (libre && libre.nom === 'travail' && r % 2) e.classList.add('filet');
    }
  }
  f.fixes.forEach(([r, c, t]) => { cases[`${r},${c}`].textContent = t; if (!/\d/.test(t)) cases[`${r},${c}`].classList.add('signe'); });
  if (f.zones.some(x => x.nom === 'reste')) el.append(h('small', { style: `grid-area:4 / ${f.barre + 1} / 5 / ${f.cols + 1}` }, 'reste'));
  if (f.retenues) el.append(h('small', { class: 'nom', style: 'grid-area:1 / 1 / 2 / 3' }, 'retenues'));
  el.addEventListener('click', ev => {
    const c = ev.target.closest('[data-case]');
    if (c) { const [r, x] = c.dataset.case.split(',').map(Number); aller(zoneDe(r, x), x); }
  });
  const derniere = () => f.sorte === 'div' || z.nom === 'resultat';
  const maj = () => {
    zones.forEach(x => { for (let c = x.c0; c <= x.c1; c++) {
      const id = `${x.r},${c}`, e = cases[id];
      e.textContent = s.ecrit[id] || ''; e.classList.toggle('ici', x === z && c === col); e.classList.toggle('faux', rouges.includes(id));
      if (x.nom === 'quotient') e.classList.toggle('virgule', s.virgule === c - x.c0 + 1);
    } });
    pav.querySelector('.ok').textContent = derniere() ? 'Valider' : 'Ligne suivante';
  };
  const aller = (nz, c) => { if (nz !== f.retenues) quitte = null; else if (z !== nz) quitte = [z, col]; z = nz; col = c; maj(); };
  const bouger = d => { if (col + d >= z.c0 && col + d <= z.c1) col += d; };
  const change = () => { rouges = rouges.filter(id => id !== `${z.r},${col}`); sauver(); };
  const taper = c => { s.ecrit[`${z.r},${col}`] = c; change(); if (quitte) aller(...quitte); else { bouger(z.sens); maj(); } };
  const effacer = () => {
    if (!s.ecrit[`${z.r},${col}`]) bouger(-z.sens);
    delete s.ecrit[`${z.r},${col}`];
    if (z.nom === 'quotient' && s.virgule === col - z.c0 + 1) s.virgule = 0;
    change(); maj();
  };
  const virgule = () => {
    document.activeElement.blur(); // sinon Entrée remettrait la virgule au lieu de valider
    if (z.nom !== 'quotient') return;
    const avant = s.ecrit[`${z.r},${col}`] ? col : col - 1; // la virgule se met après le dernier chiffre écrit
    if (avant < z.c0) return;
    s.virgule = s.virgule === avant - z.c0 + 1 ? 0 : avant - z.c0 + 1; sauver(); maj();
  };
  const valider = () => {
    if (!derniere()) { const i = f.zones.indexOf(z); aller(f.zones[i + 1], debut(f.zones[i + 1])); return; }
    const c = k.corriger(s.ecrit, s.virgule);
    if (c.ok) { finir(q, k, s.err ? 2 : 3); return; }
    const vide = f.sorte === 'div' ? c.vide : !Object.keys(s.ecrit).some(id => !id.startsWith('0,'));
    if (vide) { dire1(message, f.sorte === 'div' ? (q.v ? 'Il manque le quotient.' : 'Écris le quotient et le reste, même si le reste est 0.') : 'Pose d\'abord ton opération.'); return; }
    if (++s.err >= 4) { finir(q, k, 1); return; }
    sauver();
    dire1(message, (f.sorte === 'div' ? direDivision : direMultiplication)(q, c, s.err), true);
    if (s.err === 3) rouges = c.cases;
    maj();
  };
  const pav = clavier({ taper, effacer, bouger: d => { bouger(d); maj(); } }, valider);
  afficher('question', entete(), h('div', { class: 'plateau' }, h('div', {}, el, message), h('div', {}, pav, h('div', { class: 'liens' },
    f.sorte === 'mult' ? h('button', { class: 'discret', clic: e => { e.currentTarget.blur(); Object.keys(s.ecrit).forEach(id => { if (id.startsWith('0,')) delete s.ecrit[id]; }); sauver(); maj(); } }, 'Effacer les retenues')
      : q.v ? h('button', { clic: virgule }, 'Virgule') : null))));
  toucheClavier = t => {
    if (t === ',' || t === '.') { if (q.v) virgule(); return true; }
    if (t === 'ArrowLeft' || t === 'ArrowRight') { bouger(t === 'ArrowLeft' ? -1 : 1); maj(); return true; }
    if (t === 'ArrowUp' || t === 'ArrowDown') {
      const pas = t === 'ArrowUp' ? -1 : 1;
      let n, r = z.r;
      do n = zoneDe(r += pas, col); while (!n && r > 0 && r < f.rangs);
      if (n) aller(n, col);
      return true;
    }
    return pav.touche(t);
  };
  dire1(message, s.err ? 'Reprends où tu en étais.' : k.consigne);
  maj();
}
function direMultiplication(q, c, essai) {
  if (essai === 1) return 'Il y a une erreur. Relis tout ton calcul, et trouve-la.';
  const dernier = String(q.b).length, lignes = c.lignes.filter(i => i < dernier), noms = lignes.map(i => c.chiffre(i));
  if (!lignes.length) return essai === 2 ? 'Tes lignes sont justes. C\'est l\'addition qui est à revoir.' : 'Voici où ton addition se trompe.';
  if (essai === 3 && c.oubli) return `Dans ${q.b}, que vaut vraiment le ${c.chiffre(lignes.find(i => i > 0))} ?`;
  if (essai === 3) return 'Les cases en rouge sont à refaire.';
  return `Regarde ${lignes.length > 1 ? 'les lignes' : 'la ligne'} du ${noms.join(' et du ')}.${c.additionJuste ? ' Ton addition, elle, est juste.' : ''}`;
}
function direDivision(q, c, essai) {
  if (essai === 1) return `Il y a une erreur. Fais la preuve : ${q.b} × ton quotient${q.v ? '' : ' + ton reste'} doit redonner ${N(q.a)}.`;
  if (essai === 3) return 'Les cases en rouge sont à refaire.';
  if (c.virguleSeule) return 'Tes chiffres sont justes. C\'est la virgule qui est à revoir.';
  if (c.quotientOk) return 'Le quotient est juste. Revois le reste.';
  if (c.grandReste) return `Ton reste n'est pas plus petit que ${q.b} : on peut encore partager.`;
  if (!c.chiffres) return 'Ton quotient n\'a pas le bon nombre de chiffres.';
  return `Regarde le ${c.rang === 1 ? '1er' : c.rang + 'e'} chiffre du quotient.`;
}

/* ---------- Fin d'une série ---------- */
function cloturer() {
  const s = etat.series[cle];
  if (cle.startsWith('dossier-')) { const id = cle.slice(8); etat.dossiers[id] = (etat.dossiers[id] || 0) + 1; }
  else if (cle !== 'tournee') {
    const bien = s.notes.reduce((x, n) => x + [0, 0, .7, 1][n], 0) / (s.notes.length || 1); // 1 = tout juste du premier coup
    s.nouvelle = !etat.etapes[cle]; s.reussie = bien >= REUSSITE;
    // Une étape n'est finie que si elle est vraiment sue. Une étape déjà finie qui se passe mal reviendra vite.
    if (s.reussie || !s.nouvelle) noter(etat.etapes, cle, !s.reussie ? 1 : bien >= .9 ? 3 : 2);
  }
  delete etat.series[cle];
  if (etat.derniere === cle) etat.derniere = null;
}
function bilan(c, s) {
  const seuls = s.notes.filter(n => n === 3).length, total = s.notes.length, d = DOSSIERS.find(x => `dossier-${x.id}` === c), e = etapeDe(c);
  const compte = seuls === total ? 'Tout était juste du premier coup.' : seuls ? `${seuls} réponse${seuls > 1 ? 's' : ''} sur ${total} du premier coup. Les autres, tu les as travaillées.` : 'C\'était difficile, et tu es allée jusqu\'au bout.';
  const retour = h('button', { class: 'principal', clic: accueil }, 'Retour au refuge');
  if (d) {
    afficher('', h('div', { class: 'fiche' }, dessin(vignetteAnimal(d.animal, d.o)).firstChild, h('h1', {}, `${d.nom} est ${d.elle ? 'guérie' : 'guéri'}`)),
      h('p', {}, compte), h('div', { class: 'carte' }, h('p', {}, h('b', {}, 'Le savais-tu ?')), h('p', {}, d.savais)), retour);
  } else if (e && !s.reussie) {
    afficher('', h('div', { class: 'fiche' }, dessin(vignetteAnimal(e.animal)).firstChild, h('h1', {}, `${e.prenom} a encore besoin de toi`)),
      h('p', {}, seuls ? `${seuls} réponse${seuls > 1 ? 's' : ''} sur ${total} du premier coup. Ce n'est pas encore solide.` : 'C\'était difficile. Ce n\'est pas encore solide.'),
      h('p', {}, 'Relis la leçon, puis refais une série avec d\'autres nombres. Tu peux aussi revenir un autre jour.'),
      h('div', { class: 'actions' }, h('button', { class: 'principal', clic: () => lecon(e, () => { preparerEtape(e); etat.series[c].lecon = false; jouer(c); }) }, 'Relire la leçon et recommencer'), h('button', { clic: accueil }, 'Retour au refuge')));
  } else if (e) {
    afficher('', h('h1', {}, s.nouvelle ? `${e.prenom} rejoint le pré` : 'La série est finie'), dessin(pre(Object.keys(etat.etapes))).firstChild,
      h('p', {}, compte), h('p', { class: 'note' }, `Ces calculs reviendront dans ta tournée ${enJours(prochaine(e))}, pour que tu ne les oublies pas. Tu peux t'arrêter là : tout est gardé.`), retour);
  } else {
    afficher('', h('h1', {}, 'La tournée est finie'), h('p', {}, compte), h('p', { class: 'note' }, 'Ce que tu sais bien reviendra dans longtemps, le reste très bientôt. Tu peux t\'arrêter là : tout est gardé.'), retour);
  }
}
function prochaine(e) {
  const l = e.tables ? FAITS.filter(f => e.tables.includes(Number(f.split(':')[1])) && etat.faits[f]).map(f => etat.faits[f]) : [etat.etapes[e.id]];
  return Math.min(...l.map(echeance)) - aujourdhui();
}

/* ---------- Changer d'appareil : la partie voyage dans l'adresse, après le « # », jamais vers un serveur ---------- */
const passer = (octets, flux) => new Response(new Blob([octets]).stream().pipeThrough(flux)).arrayBuffer().then(b => new Uint8Array(b));
async function versLien() {
  let octets = new TextEncoder().encode(JSON.stringify(etat, (k, x) => k === 's' && x > 0 || k === 'd' && x > 0 ? Math.max(.01, Math.round(x * 100) / 100) : x)), c = 'partie';
  if (window.CompressionStream) { octets = await passer(octets, new CompressionStream('deflate')); c = 'partiez'; }
  let s = ''; octets.forEach(o => { s += String.fromCharCode(o); });
  return `${location.href.split('#')[0]}#${c}=${btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')}`;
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
/* On garde la version la plus récente de chaque calcul : rien ne se perd. */
function fusionner(autre) {
  ['faits', 'etapes'].forEach(ou => {
    for (const id in autre[ou]) { const a = etat[ou][id], b = autre[ou][id]; if (!a || b.vu > a.vu || (b.vu === a.vu && b.s > a.s)) etat[ou][id] = b; }
  });
  for (const id in autre.dossiers) etat.dossiers[id] = Math.max(etat.dossiers[id] || 0, autre.dossiers[id]);
  for (const c in autre.series) if (!etat.series[c] || c === autre.derniere) etat.series[c] = autre.series[c];
  if (autre.derniere) etat.derniere = autre.derniere;
  sauver();
}
function proposerImport(autre) {
  afficher('', h('div', { class: 'carte' }, h('h1', {}, 'Une partie vient d\'un autre appareil'),
    h('p', {}, `Elle contient ${pluriel(Object.keys(autre.etapes).length, 'étape finie', 'étapes finies')}. Elle s'ajoutera à la partie de cet appareil.`),
    h('div', { class: 'actions' }, h('button', { class: 'principal', clic: () => { fusionner(autre); accueil(); } }, 'Reprendre cette partie ici'), h('button', { clic: accueil }, 'Non merci'))));
}

/* ---------- Parents ---------- */
function parents() {
  const retour = h('div', { class: 'message' }), tous = Object.values(etat.faits), dix = [2, 3, 4, 5, 6, 7, 8, 9, 10];
  const partager = async () => {
    const url = await versLien();
    try {
      if (navigator.share) { await navigator.share({ title: 'Le refuge des grands nombres', url }); return; }
      await navigator.clipboard.writeText(url); retour.textContent = 'Lien copié. Ouvrez-le sur l\'autre appareil.';
    } catch (e) {
      if (e.name === 'AbortError') return;
      const champ = h('textarea', { readonly: '' }); champ.value = url;
      retour.replaceChildren('Copiez ce lien et ouvrez-le sur l\'autre appareil :', champ); champ.select();
    }
  };
  afficher('', h('div', { class: 'barre' }, h('button', { clic: accueil }, '← Retour')), h('h1', {}, 'Pour les parents'),
    h('p', {}, `Étapes finies : ${Object.keys(etat.etapes).length} sur ${ETAPES.length}. Dossiers résolus : ${Object.keys(etat.dossiers).length} sur ${DOSSIERS.length}.`),
    h('p', {}, 'Les opérations se posent comme sur le cahier : votre enfant écrit chaque ligne, le zéro du décalage, les soustractions et le résultat. Le jeu ne corrige qu\'à la fin, et laisse d\'abord chercher l\'erreur. Une étape n\'est finie que si la série est réussie à 70 % environ. Les étapes se suivent, mais aucune n\'est fermée : si votre enfant maîtrise déjà le début, touchez directement une étape plus loin. Les niveaux affichés suivent les programmes. Les étapes CM1, CM2 et « défi » sont donc très en avance.'),
    h('h2', {}, 'Les divisions des tables'),
    h('p', { class: 'note' }, `${tous.length} vues sur ${FAITS.length}, dont ${tous.filter(m => m.s >= ANCRE).length} bien ancrées. Chaque case est une division : en haut le diviseur, à gauche le résultat. Vert : retenue trois semaines ou plus. Jaune : encore fragile.`),
    h('table', {}, h('tr', {}, h('th', {}, ''), dix.map(b => h('th', {}, `÷\u00a0${b}`))),
      dix.map(r => h('tr', {}, h('th', {}, String(r)), dix.map(b => { const m = etat.faits[`${r * b}:${b}`]; return h('td', { class: !m ? '' : m.s >= ANCRE ? 'solide' : 'fragile' }, String(r * b)); })))),
    h('h2', {}, 'Sans écran'),
    h('p', {}, 'Un paquet de lentilles et quelques bols suffisent pour partager « pour de vrai » et voir le reste. Couper une tarte ou une pizza en sixièmes, puis demander quelle fraction il manque, prolonge la deuxième partie. Les grandes opérations se posent aussi très bien sur un cahier, le jeu servant à vérifier.'),
    ...(Mission.actif ? [] : [h('h2', {}, 'Changer d\'appareil'), h('p', {}, 'La partie reste sur cet appareil. Envoyez-vous un lien pour la continuer sur un autre.'),
    h('button', { clic: partager }, 'Envoyer la partie'), retour]));
}

/* Depuis le refuge : reprendre la série, revoir ce qui s'oublie, puis alterner l'étape suivante et un dossier de la clinique. */
function missionSuite() {
  const s = etat.derniere && etat.series[etat.derniere], n = Object.keys(etat.etapes).length, d = Object.keys(etat.dossiers).length;
  const etape = ETAPES.find(e => !etat.etapes[e.id]), dossier = DOSSIERS.find(x => !etat.dossiers[x.id]);
  if (s) { jouer(etat.derniere); return; }
  if (etat.series.tournee || dus(etat.faits).length + etapesDues().length >= 6) { if (!etat.series.tournee) preparerTournee(); jouer('tournee'); return; }
  if (dossier && n > 6 && (!etape || d < Math.floor((n - 4) / 3))) { preparerDossier(dossier); jouer(`dossier-${dossier.id}`); return; }
  if (etape) { ouvrir(etape.id); return; }
  const e = choisir(ETAPES); preparerEtape(e); etat.series[e.id].lecon = false; jouer(e.id);
}
async function demarrer() {
  charger();
  const autre = await depuisLien();
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  if (autre) proposerImport(autre); else Mission.lancer({ suite: missionSuite, parents, accueil });
}
window.addEventListener('hashchange', demarrer);
demarrer();
