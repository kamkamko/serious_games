/* Le refuge des grands nombres : le déroulement du jeu.
 * On découvre une étape (leçon, puis série), et les révisions reviennent au rythme d'Anki (clinique-rythme.js).
 * Ni chrono, ni score à battre, ni pénalité si l'on ne joue pas. */
const CLE = 'refuge-nombres-v1';
const JOUR = 86400000;
const TOURNEE = 12; // faits des tables par tournée, au plus
const ANCRE = 21; // jours : un calcul est « ancré » au-delà, comme les cartes mûres d'Anki
const RAPIDES = ['fait', 'reste', 'part', 'entier', 'lire', 'manque', 'morceaux', 'grand', 'sens']; // types glissés dans les autres séries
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
    e.series[c] = { file: s.file, i: s.i, lecon: s.lecon === true, notes: Array.isArray(s.notes) ? s.notes.filter(n => ent(n, 1, 3)).slice(0, 60) : [], pas: ent(s.pas, 0, 200) ? s.pas : 0, err: ent(s.err, 0, 999) ? s.err : 0 };
  }
  if (typeof brut.derniere === 'string' && Object.hasOwn(e.series, brut.derniere)) e.derniere = brut.derniere;
  return e;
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
  if (e.key === 'Enter' && /^(BUTTON|A)$/.test(e.target.tagName) && !e.target.closest('.clavier')) return;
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
function prenom() { try { return (JSON.parse(localStorage.getItem('veterinaire-en-herbe-save')) || {}).prenom || ''; } catch (e) { return ''; } }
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
    h('div', { class: 'barre' }, h('a', { class: 'bouton discret', href: 'index.html' }, '← Tous les jeux')),
    h('h1', {}, 'Le refuge des grands nombres'),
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
const nouvelle = (file, lecon) => ({ file, i: 0, lecon, notes: [], pas: 0, err: 0 });
/* Une question d'une étape déjà faite. */
function rappel(id, rapide) {
  const possibles = etapeDe(id).serie().filter(q => q.t !== 'estime' && (!rapide || RAPIDES.includes(q.t)));
  return possibles.length ? Object.assign(choisir(possibles), { e: id }) : null;
}
function preparerEtape(e) {
  const file = e.serie();
  // Deux questions d'étapes anciennes : mélanger oblige à choisir la bonne méthode, et l'on retient mieux.
  melanger(Object.keys(etat.etapes).filter(id => id !== e.id)).map(id => rappel(id, true)).filter(Boolean).slice(0, 2)
    .forEach((q, i) => {
      let place = Math.min(file.length, 3 + i * 3);
      while (place < file.length && place > 0 && file[place - 1].t === 'estime') place++; // l'estimation reste collée à son calcul
      file.splice(place, 0, q);
    });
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
  afficher('', h('div', { class: 'barre' }, h('button', { clic: accueil }, '← Refuge')),
    h('div', { class: 'fiche' }, dessin(vignetteAnimal(e.animal)).firstChild, h('div', {}, h('b', {}, e.nom), h('p', { class: 'note' }, e.sous))),
    h('div', { class: 'actions' },
      encours && h('button', { class: 'principal', clic: () => jouer(id) }, 'Reprendre ma partie'),
      !encours && h('button', { class: 'principal', clic: () => { preparerEtape(e); etat.series[id].lecon = false; jouer(id); } }, 'Refaire une série, avec d\'autres nombres'),
      h('button', { clic: () => lecon(e, 0, () => ouvrir(id)) }, 'Revoir la leçon')));
}

/* ---------- Leçon : quelques idées, une par écran ---------- */
const DESSINS_LECON = {
  aire, tarte: (n, k) => figure(0, n, k), carre: (n, k) => figure(1, n, k), part: n => unePart(n, true), barre, famille,
  partage: dessinPartage, groupes: dessinGroupes, deux: (a, b) => deuxMorceaux(a, b, true)
};
function lecon(e, i, fin) {
  const l = e.lecon[i], dernier = i === e.lecon.length - 1, suite = () => dernier ? fin() : lecon(e, i + 1, fin);
  const suivant = h('button', { class: 'principal', clic: suite }, dernier ? 'J\'ai compris' : 'Suite');
  afficher('question',
    h('div', { class: 'barre' }, h('button', { clic: i ? () => lecon(e, i - 1, fin) : accueil }, i ? '← Avant' : 'Pause'), h('span', { class: 'etape' }, `${e.nom} · leçon`)),
    h('div', { class: 'fil' }, h('i', { style: `width:${100 * (i + 1) / e.lecon.length}%` })),
    l.demo ? demonstration(l.demo, suivant) : [h('div', { class: 'carte' }, l.v && dessin(DESSINS_LECON[l.v[0]](...l.v.slice(1))), h('p', { class: 'histoire' }, l.t)), suivant]);
  if (!l.demo) toucheClavier = k => k === 'Enter' && (suite(), true);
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
  if (s.lecon) { lecon(etapeDe(c), 0, () => { s.lecon = false; sauver(); jouer(c); }); return; }
  const q = s.file[s.i], k = TYPES[q.t](q);
  if (k.plan) ecranPoser(q, k);
  else if (k.decoupe) ecranCouper(q, k);
  else if (k.trier || k.choix) ecranToucher(q, k);
  else ecranChamps(q, k);
}
function entete() {
  const s = etat.series[cle];
  return [h('div', { class: 'barre' }, h('button', { clic: accueil }, 'Pause'), h('span', { class: 'etape' }, `${nomSerie(cle)} · ${s.i + 1} / ${s.file.length}`)),
    h('div', { class: 'fil' }, h('i', { style: `width:${100 * s.i / s.file.length}%` }))];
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
  if (premier) {
    s.notes.push(note);
    if (q.t === 'fait') noter(etat.faits, `${q.a}:${q.b}`, note);
    else if (cle === 'tournee' && q.e) noter(etat.etapes, q.e, note);
  }
  if (note === 1 && s.file.filter(x => memeQuestion(x, q)).length < 2 && s.file.length < 60) s.file.push(Object.assign({}, q, q.g > 0 && k.plan ? { g: q.g - 1 } : {}));
  // On avance tout de suite dans la sauvegarde : fermer la page sur la solution ne refait pas la question.
  const fini = s.i + 1 >= s.file.length, ancien = entete();
  if (fini) cloturer(); else { s.i++; s.pas = 0; s.err = 0; }
  sauver();
  const suite = () => fini ? bilan(cle, s) : jouer(cle);
  const rate = note === 1;
  afficher('question', ancien, k.dossier && enonce(k),
    h('div', { class: 'carte solution' },
      h('p', {}, h('b', {}, rate ? 'Regarde comment on trouve :' : note === 3 ? choisir(['C\'est juste.', 'Exact.', 'Oui, c\'est ça.']) : 'Tu as trouvé.')),
      k.plan ? grilleFinie(k.plan) : dessin(k.solVisuel), h('p', { class: 'calcul' }, k.plan ? k.plan.bilan : k.calcul),
      k.plan ? k.plan.phrase && h('p', { class: 'message' }, k.plan.phrase) : k.solution && h('p', { class: 'message' }, k.solution),
      note < 3 && k.astuce && h('p', { class: 'message' }, k.astuce),
      rate && s.file.slice(s.i).some(x => memeQuestion(x, q)) && h('p', { class: 'note' }, 'Cette question reviendra un peu plus tard.')),
    h('button', { class: 'principal', clic: suite }, 'Continuer'));
  toucheClavier = t => t === 'Enter' && (suite(), true);
}
const memeQuestion = (x, y) => JSON.stringify(Object.assign({}, x, { g: x.t === 'partage' ? x.g : 0, f: 0 })) === JSON.stringify(Object.assign({}, y, { g: y.t === 'partage' ? y.g : 0, f: 0 }));

/* ---------- Clavier ---------- */
function clavier(taper, effacer, valider) {
  const b = (t, clic, plus = {}) => h('button', Object.assign({ type: 'button', clic }, plus), t);
  const el = h('div', { class: 'clavier' }, [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => b(String(n), () => taper(String(n)))),
    b('⌫', effacer, { 'aria-label': 'Effacer' }), b('0', () => taper('0')), valider ? b('Valider', valider, { class: 'ok' }) : h('span', {}));
  el.touche = k => {
    if (/^\d$/.test(k)) taper(k); else if (k === 'Backspace') effacer(); else if (k === 'Enter' && valider) valider(); else return false;
    return true;
  };
  return el;
}
const tableDe = b => h('div', { class: 'table' }, [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => h('span', {}, `${n}\u00a0×\u00a0${b}\u00a0=\u00a0${n * b}`)));
const dire1 = (zone, texte, attention) => { zone.replaceChildren(...ecrire(texte)); zone.classList.toggle('attention', !!attention); };

/* ---------- Écran : un ou plusieurs nombres à écrire ---------- */
function ecranChamps(q, k) {
  const vals = k.champs.map(() => ''), ok = k.champs.map(() => false), message = h('p', { class: 'message', 'aria-live': 'polite' }), aide = h('div', {});
  let actif = 0, essais = 0, aidee = false;
  const cases = k.champs.map((c, i) => h('button', { class: 'case', type: 'button', 'aria-label': c.nom || c.avant || 'Réponse', clic: () => { if (!ok[i]) { actif = i; maj(); } } }));
  const maj = () => cases.forEach((e, i) => { e.textContent = vals[i] ? N(vals[i]) : '\u00a0'; e.classList.toggle('actif', i === actif && !ok[i]); });
  const taper = c => { if (vals[actif].length < 7) vals[actif] = vals[actif] === '0' ? c : vals[actif] + c; dire1(message, ''); maj(); };
  const effacer = () => { vals[actif] = vals[actif].slice(0, -1); maj(); };
  const valider = () => {
    const manque = vals.findIndex((v, i) => !v && !ok[i]);
    // Quand il y a plusieurs lignes, chaque « Valider » contrôle la ligne remplie et passe à la suivante.
    const libre = k.verifier || k.indice;
    if (manque >= 0 && (libre || !vals[actif])) { actif = vals[actif] ? manque : actif; dire1(message, vals[actif] ? '' : 'Écris un nombre, puis touche Valider.'); maj(); return; }
    const nombres = vals.map(Number);
    const juste = k.verifier ? k.verifier(nombres) : null;
    const bons = k.champs.map((c, i) => juste !== null ? juste : vals[i] !== '' && nombres[i] === c.attendu);
    if (bons.every(Boolean)) { finir(q, k, essais || aidee ? 2 : 3); return; }
    if (!libre && bons[actif]) { ok[actif] = true; cases[actif].classList.remove('actif'); actif = bons.indexOf(false); dire1(message, 'Oui. Et ensuite ?'); maj(); return; }
    if (++essais >= 3 || (essais >= 2 && aidee)) { finir(q, k, 1); return; }
    const texte = (k.indice && k.indice(nombres)) || (essais > 1 ? k.aide : 'Pas tout à fait. Essaie encore.');
    if (essais > 1 && !aidee) montrerAide();
    k.champs.forEach((c, i) => { if (juste !== null || !bons[i]) vals[i] = ''; });
    actif = Math.max(0, vals.findIndex(v => !v));
    dire1(message, essais > 1 && !(k.indice && k.indice(nombres)) ? 'Regarde l\'aide, puis essaie encore.' : texte, true); maj();
  };
  const montrerAide = () => {
    aidee = true; boutonAide.remove();
    aide.replaceChildren(h('p', { class: 'message' }, k.aide), dessin(k.aideVisuel));
    if (k.aideTable) aide.append(tableDe(k.aideTable));
  };
  const boutonAide = h('button', { class: 'discret', clic: montrerAide }, 'Aide-moi');
  const pav = clavier(taper, effacer, valider);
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

/* ---------- Écran : toucher des nombres (estimation, multiples) ---------- */
function ecranToucher(q, k) {
  const message = h('p', { class: 'message', 'aria-live': 'polite' }), pris = new Set(), liste = k.trier || k.choix;
  let essais = 0;
  const juger = bon => {
    if (bon) { finir(q, k, essais ? 2 : 3); return; }
    if (++essais >= 2) { finir(q, k, 1); return; }
    dire1(message, k.aide, true);
  };
  const boutons = liste.map(n => h('button', { 'aria-pressed': 'false', clic: ev => {
    if (k.choix) { if (n !== k.attendu) ev.currentTarget.disabled = true; juger(n === k.attendu); return; }
    if (pris.has(n)) pris.delete(n); else pris.add(n);
    ev.currentTarget.classList.toggle('pris', pris.has(n)); ev.currentTarget.setAttribute('aria-pressed', String(pris.has(n)));
  } }, N(n)));
  const valider = () => {
    if (!pris.size) { dire1(message, 'Touche au moins un nombre.'); return; }
    const faux = [...pris].find(n => !k.bon(n)), oublies = liste.filter(n => k.bon(n) && !pris.has(n)).length;
    if (faux === undefined && oublies && !essais) { essais++; dire1(message, `Ceux-là sont bons. Il en manque encore ${oublies}.`, true); return; }
    juger(faux === undefined && !oublies);
  };
  afficher('question', entete(), enonce(k), h('div', { class: `choix${liste.some(n => n > 999999) ? ' longs' : ''}` }, boutons), message, k.trier && h('button', { class: 'principal', clic: valider }, 'Valider'));
}

/* ---------- Écran : couper, puis colorier ---------- */
function ecranCouper(q, k) {
  const { forme, n, k: voulu } = k.decoupe, marques = forme ? { 4: 8, 6: 6, 8: 8 }[n] : { 4: 12, 6: 12, 8: 16 }[n];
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
  const nettoyerMarques = () => el.querySelectorAll('.attend, .vise').forEach(e => e.classList.remove('attend', 'vise'));
  function remplir(i) {
    const p = plan.etapes[i], t = p.ecrit || p.attendu;
    nettoyerMarques();
    if (!p.compte) cadre(p).forEach(([r, c], j) => mettre(r, c, t[j]));
    if (p.signe) mettre(...p.signe, '−', 'signe');
    if (plan.sorte === 'mult') { effacerRetenues(); if (p.retenue && p.retenue[0]) mettre(0, plan.cols - 1 - p.retenue[1], String(p.retenue[0]), 'retenue'); }
    (p.bas || []).forEach(([r, c, v]) => mettre(r, c, v));
    if (p.virgule) cases[`1,${plan.barre + plan.entiers - 1}`].classList.add('virgule');
    (plan.traitsCourts || []).filter(x => x[3] === i).forEach(([r, c1, c2]) => { for (let c = c1; c <= c2; c++) cases[`${r},${c}`].classList.add('dessous'); });
  }
  /* Montre où l'on écrit, et les nombres dont on se sert. */
  function viser(i, saisie, montrer) {
    const p = plan.etapes[i];
    nettoyerMarques();
    if (montrer) (p.vises || []).forEach(([r, c]) => cases[`${r},${c}`].classList.add('vise'));
    if (p.compte) return;
    const cs = cadre(p), direct = cs.length === p.attendu.length;
    cs.forEach(([r, c], j) => { mettre(r, c, direct ? saisie[j] || '' : '', 'attend'); });
  }
  return { el, remplir, viser };
}
function grilleFinie(plan) { const g = creerGrille(plan); plan.etapes.forEach((_, i) => g.remplir(i)); return g.el; }

function ecranPoser(q, k) {
  const s = etat.series[cle], { plan } = k, g = creerGrille(plan), invite = h('div', { class: 'invite', 'aria-live': 'polite' }), message = h('p', { class: 'message', 'aria-live': 'polite' }), aide = h('div', {});
  let i = Math.min(s.pas, plan.etapes.length - 1), saisie = '', ici = 0, pousse = false; // ici : erreurs dans la case en cours
  for (let j = 0; j < i; j++) g.remplir(j);
  const guide = () => plan.guide < 2 || pousse || plan.etapes[i].compte;
  const maj = () => {
    const p = plan.etapes[i];
    g.viser(i, saisie, guide());
    invite.replaceChildren(h('span', {}, guide() ? p.invite + ' ' : 'À toi : que vas-tu écrire ? ', h('span', { class: 'tapee' }, saisie || '\u00a0')));
    pouce.hidden = guide();
  };
  const avancer = texte => {
    g.remplir(i); i++; saisie = ''; ici = 0; pousse = false;
    if (i === plan.etapes.length) { finir(q, k, s.err === 0 ? 3 : s.err < 4 ? 2 : 1); return; }
    s.pas = i; sauver(); dire1(message, texte); maj();
  };
  const taper = c => {
    const p = plan.etapes[i];
    saisie += c;
    if (saisie.length < p.attendu.length) { dire1(message, ''); maj(); return; }
    if (saisie === p.attendu) { avancer(p.apres || ''); return; }
    const vu = Number(saisie); saisie = ''; ici++; s.err++; sauver();
    if (ici >= 3) { avancer(`On le fait ensemble. ${p.aide}`); return; }
    pousse = true;
    if (ici > 1 && p.table) aide.replaceChildren(tableDe(p.table));
    dire1(message, p.indice ? p.indice(vu) : ici > 1 ? p.aide : `Pas ${vu}. ${p.colonne ? 'Recompte la colonne, avec la retenue.' : 'Refais ce petit calcul.'}`, true); maj();
  };
  const pouce = h('button', { class: 'discret', clic: () => { pousse = true; s.err++; sauver(); maj(); } }, 'Un coup de pouce');
  const pav = clavier(taper, () => { saisie = saisie.slice(0, -1); maj(); });
  const table = plan.sorte === 'div' && h('button', { class: 'discret', clic: () => { aide.replaceChildren(...(aide.firstChild ? [] : [tableDe(q.b)])); } }, `La table de ${q.b}`);
  afficher('question', entete(), h('div', { class: 'plateau' },
    h('div', {}, g.el, invite, message, aide), h('div', {}, pav, h('div', { class: 'liens' }, pouce, table))));
  toucheClavier = pav.touche;
  if (i === 0) dire1(message, k.consigne);
  maj();
}

/* ---------- Fin d'une série ---------- */
function cloturer() {
  const s = etat.series[cle];
  if (cle.startsWith('dossier-')) { const id = cle.slice(8); etat.dossiers[id] = (etat.dossiers[id] || 0) + 1; }
  else if (cle !== 'tournee') {
    const bien = s.notes.reduce((x, n) => x + (n - 1) / 2, 0) / (s.notes.length || 1); // 1 = tout juste du premier coup
    s.nouvelle = !etat.etapes[cle];
    noter(etat.etapes, cle, bien >= .8 ? 3 : bien >= .5 ? 2 : 1);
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
  afficher('', h('div', { class: 'barre' }, h('button', { clic: accueil }, '← Refuge')), h('h1', {}, 'Pour les parents'),
    h('p', {}, `Étapes finies : ${Object.keys(etat.etapes).length} sur ${ETAPES.length}. Dossiers résolus : ${Object.keys(etat.dossiers).length} sur ${DOSSIERS.length}.`),
    h('p', {}, 'Les étapes se suivent, mais aucune n\'est fermée : si votre enfant maîtrise déjà le début, touchez directement une étape plus loin. Les niveaux affichés suivent les programmes. Les étapes CM1, CM2 et « défi » sont donc très en avance.'),
    h('h2', {}, 'Les divisions des tables'),
    h('p', { class: 'note' }, `${tous.length} vues sur ${FAITS.length}, dont ${tous.filter(m => m.s >= ANCRE).length} bien ancrées. Chaque case est une division : en haut le diviseur, à gauche le résultat. Vert : retenue trois semaines ou plus. Jaune : encore fragile.`),
    h('table', {}, h('tr', {}, h('th', {}, ''), dix.map(b => h('th', {}, `÷\u00a0${b}`))),
      dix.map(r => h('tr', {}, h('th', {}, String(r)), dix.map(b => { const m = etat.faits[`${r * b}:${b}`]; return h('td', { class: !m ? '' : m.s >= ANCRE ? 'solide' : 'fragile' }, String(r * b)); })))),
    h('h2', {}, 'Sans écran'),
    h('p', {}, 'Un paquet de lentilles et quelques bols suffisent pour partager « pour de vrai » et voir le reste. Couper une tarte ou une pizza en sixièmes, puis demander quelle fraction il manque, prolonge la deuxième partie. Les grandes opérations se posent aussi très bien sur un cahier, le jeu servant à vérifier.'),
    h('h2', {}, 'Changer d\'appareil'), h('p', {}, 'La partie reste sur cet appareil. Envoyez-vous un lien pour la continuer sur un autre.'),
    h('button', { clic: partager }, 'Envoyer la partie'), retour);
}

async function demarrer() {
  charger();
  const autre = await depuisLien();
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  if (autre) proposerImport(autre); else accueil();
}
window.addEventListener('hashchange', demarrer);
demarrer();
