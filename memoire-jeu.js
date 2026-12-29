/* L'œil de la naturaliste : une carte vue 10 secondes, puis une fiche avec 7 erreurs à retrouver de mémoire.
 * Les cartes réussies reviennent les jours suivants, à résoudre sans les revoir.
 * Pas de score, pas de chrono pendant la recherche, aucune pénalité si l'on ne joue pas. */
const CLE = Parties.cle('naturaliste-memoire-v1');
const NB_ERREURS = 7;
const ESSAIS = 3; // essais à côté avant de devoir revoir la carte, pour éviter de toucher au hasard
const DUREES = [5, 10, 15]; // premier regard, au choix des parents
const REVOIR = 5; // chaque fois que l'on revoit la carte ensuite
const DELAIS = [1, 3, 7, 21, 60]; // jours avant le retour d'une carte, selon son niveau
const JOUR = 86400000;
const app = document.getElementById('app');

/* ---------- Sauvegarde ---------- */
/* parties : une partie en cours par carte au plus ; derniere : la carte jouée en dernier. */
const vide = () => ({ cartes: {}, parties: {}, derniere: null, premier: 10, jour: { j: 0, n: 0 } });
const trouverScene = id => SCENES.find(s => s.id === id);
const entier = (v, min, max) => Number.isInteger(v) && v >= min && v <= max;
let etat = vide();

function nettoyer(brut) {
  const e = vide();
  if (!brut || typeof brut !== 'object') return e;
  SCENES.forEach(s => {
    const c = brut.cartes && brut.cartes[s.id];
    if (c && entier(c.fois, 1, 1e6) && entier(c.vu, 0, 9e6) && entier(c.niveau, 0, DELAIS.length - 1) && entier(c.coups, 0, 1e6)) {
      e.cartes[s.id] = { fois: c.fois, vu: c.vu, niveau: c.niveau, coups: c.coups, liste: Array.isArray(c.liste) ? c.liste.filter(n => entier(n, 0, s.erreurs.length - 1)) : [] };
    }
  });
  if (DUREES.includes(brut.premier)) e.premier = brut.premier;
  if (brut.jour && entier(brut.jour.j, 0, 9e6) && entier(brut.jour.n, 0, 1e6)) e.jour = { j: brut.jour.j, n: brut.jour.n };
  SCENES.forEach(s => {
    const p = brut.parties && brut.parties[s.id];
    if (!p || !Array.isArray(p.liste) || p.liste.length !== NB_ERREURS || new Set(p.liste).size !== NB_ERREURS
      || !p.liste.every(n => entier(n, 0, s.erreurs.length - 1)) || !['preparer', 'fermer', 'chercher'].includes(p.phase)) return;
    const trouvees = Array.isArray(p.trouvees) ? [...new Set(p.trouvees)].filter(n => p.liste.includes(n)) : [];
    if (trouvees.length < NB_ERREURS) {
      e.parties[s.id] = { scene: s.id, liste: p.liste, trouvees, phase: p.phase, coups: entier(p.coups, 0, 1e6) ? p.coups : 0,
        rates: entier(p.rates, 0, ESSAIS) ? p.rates : 0, souvenir: p.souvenir === true && !!e.cartes[s.id] };
    }
  });
  if (typeof brut.derniere === 'string' && Object.hasOwn(e.parties, brut.derniere)) e.derniere = brut.derniere;
  return e;
}
function charger() { try { etat = nettoyer(JSON.parse(localStorage.getItem(CLE))); } catch (e) { etat = vide(); } }
let sauvegardeOk = true;
function sauver() { try { localStorage.setItem(CLE, JSON.stringify(etat)); sauvegardeOk = true; } catch (e) { sauvegardeOk = false; } }

const partie = () => etat.parties[etat.derniere];

/* ---------- Jours et retour des cartes ---------- */
function aujourdhui() { const d = new Date(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / JOUR); }
const revient = c => !!c && aujourdhui() >= c.vu + DELAIS[c.niveau];
const ilYA = c => { const n = aujourdhui() - c.vu; return n <= 0 ? "aujourd'hui" : n === 1 ? 'hier' : `il y a ${n} jours`; };
const dansJours = n => n === 1 ? 'demain' : `dans ${n} jours`;
const coupsTexte = n => n === 0 ? "sans aucun coup d'œil" : n === 1 ? "en un seul coup d'œil" : `en ${n} coups d'œil`;

/* ---------- Choix des 7 erreurs ---------- */
function melanger(t) { const r = [...t]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; }
function piocher(scene, carte) {
  const fois = carte ? carte.fois : 0, dernieres = carte ? carte.liste : [];
  const quotas = [[3, 3, 1], [2, 3, 2], [1, 3, 3]][Math.min(fois, 2)]; // visibles, moyennes, subtiles
  const nums = melanger(scene.erreurs.map((_, n) => n)).sort((a, b) => dernieres.includes(a) - dernieres.includes(b));
  const liste = [], objets = new Set();
  const prendre = n => { liste.push(n); objets.add(scene.erreurs[n].i); };
  [3, 2, 1].forEach(d => {
    let reste = quotas[d - 1];
    nums.forEach(n => { const e = scene.erreurs[n]; if (reste && e.d === d && !objets.has(e.i)) { prendre(n); reste--; } });
  });
  nums.forEach(n => { if (liste.length < NB_ERREURS && !objets.has(scene.erreurs[n].i)) prendre(n); });
  return melanger(liste);
}

/* ---------- Zones à toucher ---------- */
let zones = {};
function calculerZones(scene, liste) {
  const boite = document.createElement('div');
  boite.style.cssText = 'position:absolute;left:-9999px;top:0;width:800px;height:880px;visibility:hidden';
  boite.innerHTML = `<svg viewBox="0 0 800 880" width="800" height="880">${dessinerScene(scene)}</svg><svg viewBox="0 0 800 880" width="800" height="880">${dessinerScene(scene, liste)}</svg>`;
  document.body.appendChild(boite);
  const [avant, apres] = boite.children;
  const mesurer = (svg, id) => {
    const g = svg.querySelector(`[data-id="${id}"]`);
    if (!g) return null;
    const b = g.getBBox(), m = g.transform.baseVal.consolidate().matrix;
    return { x: m.e + m.a * (b.x + b.width / 2), y: m.f + m.d * (b.y + b.height / 2), l: Math.abs(m.a) * b.width / 2, h: Math.abs(m.d) * b.height / 2 };
  };
  const z = {};
  liste.forEach(n => {
    const e = scene.erreurs[n];
    if (e.zone) z[n] = [{ x: e.zone[0] + e.zone[2] / 2, y: e.zone[1] + e.zone[3] / 2, l: e.zone[2] / 2, h: e.zone[3] / 2 }];
    else z[n] = [mesurer(apres, e.i), mesurer(avant, e.i)].filter(Boolean); // la première sert à poser la marque
  });
  boite.remove();
  return z;
}
function toucher(x, y) {
  let mieux = null, score = 1;
  partie().liste.forEach(n => {
    if (partie().trouvees.includes(n)) return;
    zones[n].forEach(z => {
      const s = Math.max(Math.abs(x - z.x) / Math.max(z.l + 12, 52), Math.abs(y - z.y) / Math.max(z.h + 12, 52));
      if (s <= score) { score = s; mieux = n; }
    });
  });
  return mieux;
}
const dansMarque = (x, y) => partie().trouvees.some(n => { const z = zones[n][0]; return Math.abs(x - z.x) < z.l + 12 && Math.abs(y - z.y) < z.h + 12; });

function marque(n, vue, neuve) {
  const z = zones[n][0], rx = Math.max(z.l + 14, 46), ry = Math.max(z.h + 14, 46);
  const d = `M${z.x - rx} ${z.y + 6}C${z.x - rx} ${z.y - ry * 1.15} ${z.x + rx} ${z.y - ry * 1.25} ${z.x + rx} ${z.y}C${z.x + rx} ${z.y + ry * 1.25} ${z.x - rx * .9} ${z.y + ry * 1.25} ${z.x - rx * 1.02} ${z.y - 12}`;
  return `<g class="${neuve ? 'marque' : ''}" fill="none" stroke-linecap="round"><path d="${d}" stroke="#fff" stroke-width="15" opacity=".85"/><path d="${d}" stroke="${vue ? '#d08a1d' : '#b84a32'}" stroke-width="7" ${vue ? 'stroke-dasharray="16 13"' : ''}/></g>`;
}
const image = (contenu, titre) => `<svg viewBox="0 0 800 880" role="img" aria-label="${titre}">${contenu}</svg>`;
const vignette = (scene, boite = '-120 -120 240 240') => {
  const o = { ours: 'scale(.95) translate(6 -4)', vache: 'scale(1) translate(8 8)', elephant: 'scale(.88) translate(0 -14)', loupe: 'translate(-14 -14) scale(1.25)', grenouille: 'scale(1.5) translate(0 6)' }[scene.couverture] || 'scale(1.15)';
  return `<svg viewBox="${boite}" style="background:${scene.ton}" aria-hidden="true"><g transform="${o}" stroke="${ENCRE}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${DESSINS[scene.couverture]({})}</g></svg>`;
};

/* ---------- Écrans ---------- */
let minuteur = null, message = '';
function ecran(html, actions = {}) {
  clearTimeout(minuteur); minuteur = null;
  app.innerHTML = html.replace(/ ([:;?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0'); // pas de « ? » seul en début de ligne
  app.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => actions[b.dataset.a](b.dataset.v)));
}

function accueil(ouvrirParents) {
  if (!ouvrirParents && Mission.rentrer()) return;
  document.title = "L'œil de la naturaliste 🔍";
  const p = partie(), dues = SCENES.filter(s => revient(etat.cartes[s.id]) && !etat.parties[s.id]);
  const autres = SCENES.filter(s => !dues.includes(s));
  const bouton = (s, due) => {
    const c = etat.cartes[s.id];
    const suite = due ? 'Sans revoir la carte ?' : etat.parties[s.id] ? 'En cours' : c ? `Réussie ${coupsTexte(c.coups)}` : 'Pas encore vue';
    return `<button class="choix ${due ? 'revient' : ''}" data-a="ouvrir" data-v="${s.id}">${vignette(s)}<span><b>${s.nom}</b><small>${suite}</small></span></button>`;
  };
  ecran(`
    <a class="bouton discret" href="index.html">← Revenir au refuge</a>
    <h1>La cabane d'observation</h1>
    <p class="note">Regarde la carte ${etat.premier} secondes. Ensuite, retrouve les 7 erreurs de mémoire.</p>
    ${p ? `<div class="reprise"><p><b>${trouverScene(p.scene).nom} t'attend.</b><br><span class="note">${p.trouvees.length ? `${p.trouvees.length} erreur${p.trouvees.length > 1 ? 's' : ''} sur 7 déjà trouvée${p.trouvees.length > 1 ? 's' : ''}.` : 'Tu viens de commencer.'}</span></p><button class="principal" data-a="reprendre">Reprendre ma carte</button></div>` : ''}
    ${dues.length ? `<h2>T'en souviens-tu encore ?</h2><div class="cartes">${dues.map(s => bouton(s, true)).join('')}</div>` : ''}
    <h2>${dues.length ? 'Les autres cartes' : 'Choisis une carte'}</h2>
    <div class="cartes">${autres.map(s => bouton(s, false)).join('')}</div>
    <details ${ouvrirParents ? 'open' : ''}>
      <summary>Pour les parents</summary>
      <p><b>Durée du premier regard</b></p>
      <div class="rang durees">${DUREES.map(d => `<button data-a="duree" data-v="${d}" class="${d === etat.premier ? 'actif' : ''}" aria-pressed="${d === etat.premier}">${d} secondes</button>`).join('')}</div>
      <p class="note">Retenir toute une carte en si peu de temps est très difficile, même pour un adulte. Il est normal de la revoir deux ou trois fois, pendant ${REVOIR} secondes : c'est ce nombre de coups d'œil qui baisse avec l'habitude.</p>
      <p class="note">À chaque partie, le jeu pioche 7 erreurs parmi une vingtaine, de plus en plus subtiles. Une carte terminée revient le lendemain, puis après 3, 7, 21 et 60 jours si elle est bien retenue.</p>
      <p class="note">Après une partie, demandez-lui comment elle s'y est prise pour retenir. Mettre des mots sur sa méthode l'aide à s'en resservir pour une leçon ou une poésie.</p>
      <p class="note">La progression reste sur cet appareil.${sauvegardeOk ? '' : ' Attention : cet appareil refuse de l\'enregistrer.'}</p>
      ${Mission.actif ? '' : '<button class="discret" data-a="effacer">Effacer la progression</button>'}
    </details>`, {
    ouvrir: id => { if (!etat.parties[id]) return commencer(id, revient(etat.cartes[id])); etat.derniere = id; message = ''; sauver(); jouer(); },
    reprendre: () => { message = ''; jouer(); },
    duree: d => { etat.premier = Number(d); sauver(); accueil(true); },
    effacer: demanderEffacer
  });
  if (ouvrirParents && Mission.mode === 'parents') app.querySelector('details').scrollIntoView();
}
function demanderEffacer() {
  ecran(`<h1>Effacer la progression ?</h1><p>Toutes les cartes redeviendront « pas encore vues ». On ne peut pas revenir en arrière.</p>
    <div class="rang"><button class="principal" data-a="non">Garder</button><button data-a="oui">Tout effacer</button></div>`,
  { non: () => accueil(true), oui: () => { etat = { ...vide(), premier: etat.premier }; sauver(); accueil(); } });
}

function commencer(id, souvenir = false) {
  const scene = trouverScene(id);
  etat.parties[id] = { scene: id, liste: piocher(scene, etat.cartes[id]), trouvees: [], phase: 'preparer', coups: 0, rates: 0, souvenir };
  etat.derniere = id;
  message = '';
  sauver();
  jouer();
}

function plateau(cadre, panneau, actions, classe = '') {
  const s = trouverScene(partie().scene);
  ecran(`<div class="barre"><button data-a="pause">Pause</button><span class="note">${s.nom}</span></div>
    <div class="jeu"><div class="cadre ${classe}">${cadre}</div><div class="panneau">${panneau}</div></div>
    <div class="tourner"><p><b>Tourne le téléphone debout.</b><br>L'image sera bien plus grande.</p></div>`, { pause: () => accueil(), ...actions });
}
const dos = (scene, contenu) => `<div class="dos" style="background:${scene.ton}">${vignette(scene)}${contenu}</div>`;

function jouer() {
  const p = partie(), s = trouverScene(p.scene);
  zones = calculerZones(s, p.liste);
  scrollTo(0, 0);
  if (p.phase === 'preparer') preparer(p, s);
  else if (p.phase === 'fermer') fermerLesYeux(p, s);
  else chercher();
}

function preparer(p, s) {
  const c = etat.cartes[s.id];
  if (p.souvenir && p.coups === 0) {
    plateau(dos(s, `<p><b>Tu as vu cette carte ${ilYA(c)}.</b></p><p>Ferme les yeux. Qu'est-ce qu'il y avait en haut ? Au milieu ? En bas ?</p>`),
      `<p class="message">Sauras-tu trouver les 7 erreurs sans revoir la carte ?</p>
       <button class="principal" data-a="souvenir">J'essaie de mémoire</button><button data-a="voir">Je préfère la revoir d'abord</button>`,
      { souvenir: () => passer('chercher'), voir: regarder });
    return;
  }
  const astuce = ASTUCES[(Object.values(etat.cartes).reduce((n, x) => n + x.fois, 0) + p.coups) % ASTUCES.length];
  plateau(dos(s, `<p><b>Une astuce pour retenir</b></p><p>${astuce}</p>`),
    `<p class="message">Tu auras ${p.coups ? REVOIR : etat.premier} secondes. Ensuite, la carte se cache.</p><button class="principal" data-a="voir">Je suis prête</button>`, { voir: regarder });
}

let regarde = false;
function regarder() {
  const p = partie(), s = trouverScene(p.scene), duree = p.coups ? REVOIR : etat.premier;
  regarde = true;
  scrollTo(0, 0);
  plateau(image(dessinerScene(s), 'La carte à retenir'),
    `<div class="temps"><i style="animation-duration:${duree}s"></i></div><p class="message">Regarde bien.</p>`, { pause: () => { regarde = false; accueil(); } });
  minuteur = setTimeout(() => { regarde = false; p.coups++; p.rates = 0; message = ''; passer('fermer'); }, duree * 1000);
}
/* Si l'écran s'éteint, si l'on change d'application ou si le téléphone se couche pendant ce temps, on recommence ce coup d'œil. */
const couche = matchMedia('(orientation:landscape) and (max-height:480px)');
function interrompre() { if (regarde && (document.hidden || couche.matches)) { regarde = false; clearTimeout(minuteur); jouer(); } }
document.addEventListener('visibilitychange', interrompre);
couche.addEventListener('change', interrompre);

function passer(phase) { partie().phase = phase; sauver(); jouer(); }

function fermerLesYeux(p, s) {
  plateau(dos(s, `<p><b>Ferme les yeux et revois l'image.</b></p><p>${p.coups > 1 ? "Repense à ce que tu voulais vérifier." : 'Dis dans ta tête tout ce que tu as vu, de haut en bas.'}</p>`),
    `<p class="message">Prends ton temps.</p><button class="principal" data-a="ok">J'ai l'image en tête</button>`, { ok: () => passer('chercher') });
}

function chercher(neuve) {
  const p = partie(), s = trouverScene(p.scene), hesite = p.rates >= ESSAIS;
  const texte = hesite ? '<b>Ta mémoire hésite.</b> Revois la carte, puis reviens chercher.' : message || (p.trouvees.length ? 'Touche une autre erreur.' : 'Touche ce qui a changé.');
  plateau(image(dessinerScene(s, p.liste) + p.trouvees.map(n => marque(n, false, n === neuve)).join(''), 'La fiche avec 7 erreurs'),
    `<div class="points" role="img" aria-label="${p.trouvees.length} erreurs trouvées sur 7">${p.liste.map((_, i) => `<i class="${i < p.trouvees.length ? 'oui' : ''}"></i>`).join('')}</div>
     <p class="message" aria-live="polite"><span>${texte}</span></p>
     <button class="${hesite ? 'principal' : ''}" data-a="revoir">Revoir la carte ${p.coups ? REVOIR : etat.premier} secondes</button>
     <button class="discret" data-a="montrer">Montrer les erreurs qui restent</button>`,
    { revoir: regarder, montrer: () => finir() }, hesite ? 'fermee' : 'fiche');
  if (hesite) return;
  const svg = app.querySelector('.cadre > svg');
  svg.addEventListener('click', ev => {
    const r = svg.getBoundingClientRect(), x = (ev.clientX - r.left) * 800 / r.width, y = (ev.clientY - r.top) * 880 / r.height;
    const n = toucher(x, y);
    if (n === null) {
      if (dansMarque(x, y)) message = 'Celle-ci est déjà trouvée.';
      else { p.rates++; message = "Ici, rien n'a changé."; }
    } else { p.trouvees.push(n); Mission.eclat(.6); message = `<b>Oui !</b> ${s.erreurs[n].t}`; }
    sauver();
    if (p.trouvees.length === NB_ERREURS) finir(); else chercher(n);
  });
}

function finir() {
  const p = partie(), s = trouverScene(p.scene), avant = etat.cartes[s.id], j = aujourdhui();
  const restantes = p.liste.filter(n => !p.trouvees.includes(n)), tout = !restantes.length;
  let niveau = avant ? avant.niveau : 0;
  if (!tout) niveau = 0;
  else if (avant && avant.vu !== j && p.coups <= 2) niveau = Math.min(DELAIS.length - 1, niveau + 1); // refaire une carte le même jour ne compte pas
  if (tout || avant) etat.cartes[s.id] = { fois: (avant ? avant.fois : 0) + (tout ? 1 : 0), vu: j, niveau, coups: tout ? p.coups : avant.coups, liste: p.liste };
  etat.jour = { j, n: etat.jour.j === j ? etat.jour.n + 1 : 1 };
  delete etat.parties[s.id];
  etat.derniere = Object.keys(etat.parties)[0] || null;
  message = '';
  sauver();
  bilan(p, s, avant, restantes, 'fiche');
}

const minuscule = t => t[0].toLowerCase() + t.slice(1);
function bilan(p, s, avant, restantes, vue) {
  const tout = !restantes.length, c = etat.cartes[s.id], fait = s.faits[(c ? c.fois : 0) % s.faits.length];
  const progres = tout && avant && avant.coups !== p.coups ? ` La dernière fois, c'était ${coupsTexte(avant.coups)}.` : '';
  const dessin = vue === 'carte' ? dessinerScene(s) : dessinerScene(s, p.liste) + p.trouvees.map(n => marque(n)).join('') + restantes.map(n => marque(n, true)).join('');
  scrollTo(0, 0);
  ecran(`<div class="barre"><button data-a="accueil">← ${Mission.mode === 'suite' ? 'Refuge' : 'Les cartes'}</button><span class="note">${s.nom}</span></div>
    <div class="jeu"><div class="cadre">${image(dessin, vue === 'carte' ? 'La carte' : 'La fiche avec les 7 erreurs entourées')}</div>
    <div class="panneau">
      <div class="deux"><button data-a="vue" data-v="carte" class="${vue === 'carte' ? 'actif' : ''}">La carte</button><button data-a="vue" data-v="fiche" class="${vue === 'fiche' ? 'actif' : ''}">Les erreurs</button></div>
      <p>${tout ? `<b>Les 7 erreurs sont trouvées, ${coupsTexte(p.coups)}.</b>${progres}<br><span class="note">La dernière : ${minuscule(s.erreurs[p.trouvees[NB_ERREURS - 1]].t)}</span>` : `<b>Tu en as trouvé ${p.trouvees.length} sur 7.</b> Voici ${restantes.length > 1 ? 'les autres, entourées' : "l'autre, entourée"} en pointillés.`}</p>
      ${tout ? '' : `<ul class="bilan">${restantes.map(n => `<li class="vue">${s.erreurs[n].t}</li>`).join('')}</ul>`}
      <p class="savais"><b>Le savais-tu ?</b> ${fait}</p>
      ${c ? `<p class="note">Cette carte reviendra ${dansJours(DELAIS[c.niveau])}, avec d'autres erreurs.</p>` : ''}
      ${etat.jour.n >= 3 ? '<p class="note">Ton œil a bien travaillé. Et si tu allais observer quelque chose de vivant, dehors ou par la fenêtre ?</p>' : ''}
      <button class="${etat.jour.n >= 3 && Mission.mode !== 'suite' ? '' : 'principal'}" data-a="accueil">${Mission.mode === 'suite' ? 'Rentrer au refuge' : 'Choisir une autre carte'}</button>
      <button data-a="encore">Rejouer celle-ci avec d'autres erreurs</button>
    </div></div>`, {
    accueil: () => accueil(), vue: v => bilan(p, s, avant, restantes, v), encore: () => commencer(s.id)
  });
}

/* Depuis le refuge : la carte en cours, une carte à revoir, une carte jamais vue, ou la moins jouée. */
function missionSuite() {
  const due = SCENES.find(s => revient(etat.cartes[s.id])), neuve = SCENES.find(s => !etat.cartes[s.id]);
  if (partie()) { message = ''; jouer(); return; }
  const s = due || neuve || [...SCENES].sort((a, b) => etat.cartes[a.id].fois - etat.cartes[b.id].fois)[0];
  commencer(s.id, s === due);
}
charger();
Mission.lancer({ suite: missionSuite, parents: () => accueil(true), accueil });
