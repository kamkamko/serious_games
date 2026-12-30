/* « Les frises du temps » : l'affichage. Les textes sont dans frises-france.js et frises-monde.js, les cartes dans frises-carte.js. */
(() => {
  const app = document.getElementById('app'), CLE = Parties.cle('frises-temps-v1');
  const FRISES = {
    france: { titre: 'Le territoire français', sous: 'De la Gaule à la France d\'aujourd\'hui', etapes: ETAPES_FRANCE, carte: CARTE_FRANCE, de: -130, a: 2060, siecle: 130 },
    monde: { titre: 'Le monde', sous: 'Des premiers pharaons à aujourd\'hui', etapes: ETAPES_MONDE, carte: CARTE_MONDE, de: -3300, a: 2080, siecle: 74 }
  };

  /* ---------- Sauvegarde ---------- */
  const vide = () => ({ v: 1, la: { france: -52, monde: -3000 }, vues: { france: [], monde: [] }, su: { france: {}, monde: {} }, defis: {} });
  let etat = vide();
  try { const l = JSON.parse(localStorage.getItem(CLE)); if (l && l.v === 1) {
    const objet = o => o && typeof o === 'object' && !Array.isArray(o) ? o : {}, connu = (n, an) => FRISES[n].etapes.some(e => e.an === +an);
    Object.keys(FRISES).forEach(n => {
      if (connu(n, objet(l.la)[n])) etat.la[n] = l.la[n];
      if (Array.isArray(objet(l.vues)[n])) etat.vues[n] = l.vues[n].filter(an => connu(n, an));
      const su = objet(objet(l.su)[n]); Object.keys(su).forEach(an => { if (connu(n, an) && su[an] && su[an].s > 0 && su[an].d > 0) etat.su[n][an] = su[an]; });
      const d = objet(l.defis)[n]; if (d && Array.isArray(d.l) && d.l.length && d.l.every(q => q && connu(n, q.an)) && d.i >= 0 && d.notes) etat.defis[n] = d;
    });
  } } catch (e) { /* on repart de zéro */ }
  /* Ouverte depuis « La soigneuse des siècles » (siecles-frises.js) : la flèche y ramène, et la frise peut s'ouvrir à une date. */
  const appel = /^#aventure-(france|monde)(?:-(-?\d{1,4}))?$/.exec(location.hash), dansJeu = !!appel && window.parent !== window;
  const sortir = () => { if (dansJeu) { nettoyer(); nettoyer = () => {}; window.parent.postMessage('frises:fermer', '*'); } else accueil(); };
  /* Le personnage de l'aventure, s'il existe : on lit sa partie sans jamais l'écrire. */
  const aventure = (() => { try { const a = JSON.parse(localStorage.getItem(Parties.cle('soigneuse-siecles-v1'))); return a && a.moi && PEAUX[a.moi.peau] && CHEVEUX[a.moi.cheveux] ? a : null; } catch (e) { return null; } })();
  const SOUVENIRS = {
    france: { 150: [['relaisroute', 'oppidum', 'voie', 'domaine', 'aqueduc', 'ville'], 'C\'est le temps de ton aventure en Gaule romaine, au relais d\'Ambrussum et à Nîmes.'], 1180: [['jardinabbaye', 'copistes', 'moisson', 'chateaubois', 'foire', 'cluny'], 'Trente ans plus tôt, en 1150, tu vivais ton aventure dans une abbaye de Bourgogne.'], 1223: [['ecuries', 'muraille', 'cathedrale', 'halles', 'bailli', 'sacre'], 'C\'est le temps de ton aventure aux écuries du roi, à Paris.'], 1532: [['chambord', 'imprimerie'], 'Quelques années plus tard, tu rencontrais Perpétue à Chambord, puis chez Charlotte Guillard.'], 1610: [['muriers'], 'Huit ans plus tôt, un vieux jardinier qui sentait l\'ail te parlait de la paix, aux Tuileries.'], 1715: [['canaldumidi', 'menagerieroi', 'versailles'], 'C\'est le règne du roi de ton aventure au canal du Midi, à la Ménagerie et à Versailles.'] },
    monde: { '-3000': [['village'], 'Deux cents ans plus tôt, tu vivais ton aventure dans un village de Vendée, avec ses vaches.'] }
  };
  function souvenir(nom, an) {
    const s = aventure && SOUVENIRS[nom][an], fait = o => o && typeof o === 'object' && s[0].some(id => o[id]);
    if (!s || !(fait(aventure.finis) || fait(aventure.chap))) return '';
    const m = aventure.moi, perles = (Array.isArray(aventure.perles) ? aventure.perles : []).filter(p => Object.hasOwn(PERLES, p));
    return h('div', { class: 'bete souvenir' }, dessin(portrait({ peau: PEAUX[m.peau], cheveux: CHEVEUX[m.cheveux], coiffe: m.coiffe, perles }, 'bete-dessin')), h('p', {}, s[1]));
  }
  const sauver = () => { try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch (e) { /* la frise marche aussi sans mémoire */ } };

  /* ---------- Outils ---------- */
  const insecables = t => t.replace(/ ([?!:;»%])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u202f').replace(/av\. J\.-C\./g, 'av.\u00a0J.-C.').replace(/(\d) (ans?|m|km|kg|mètres|millions|milliards|départements|pays)(?!\p{L})/gu, '$1\u00a0$2');
  function h(nom, props, ...enfants) {
    const e = document.createElement(nom);
    for (const k in props || {}) { if (k === 'clic') e.addEventListener('click', props[k]); else if (k === 'class') e.className = props[k]; else if (props[k] !== null && props[k] !== undefined && props[k] !== false) e.setAttribute(k, props[k]); }
    enfants.flat(3).forEach(c => { if (c !== null && c !== undefined && c !== false && c !== '') e.append(typeof c === 'string' ? insecables(c) : c); });
    return e;
  }
  const dessin = code => { const d = document.createElement('div'); d.innerHTML = code; return d.firstElementChild; };
  /* Le dessin d'un animal, cadré au plus juste. */
  function bete(nom) {
    const t = dessin(`<svg style="position:absolute;visibility:hidden" stroke-width="4"><g>${DESSINS[nom]({})}</g></svg>`); document.body.append(t);
    const b = t.firstElementChild.getBBox(); t.remove(); const c = Math.max(b.width, b.height) + 12;
    return dessin(`<svg viewBox="${b.x + b.width / 2 - c / 2} ${b.y + b.height / 2 - c / 2} ${c} ${c}" class="bete-dessin" aria-hidden="true" stroke="${ENCRE}" stroke-width="${(4 * c / 170).toFixed(1)}" stroke-linejoin="round" stroke-linecap="round">${DESSINS[nom]({})}</svg>`);
  }
  let nettoyer = () => {}, clavierPhysique = null;
  const ecran = (classe, ...x) => { nettoyer(); nettoyer = () => {}; clavierPhysique = null; app.className = classe; app.replaceChildren(...x.flat()); window.scrollTo(0, 0); };
  document.addEventListener('keydown', e => { if (clavierPhysique && !e.ctrlKey && !e.metaKey && !e.altKey && !/^(INPUT|TEXTAREA)$/.test(e.target.tagName)) clavierPhysique(e); });
  const pluriel = (n, un, des) => `${n} ${n > 1 ? des : un}`;
  const pourCarte = (f, e) => { const m = f.carte.pays || e.fond === 'monde'; return { carteDonnees: m ? CARTE_MONDE : CARTE_FRANCE, carte: e.carte || String(e.an), zones: e.zones, vue: e.vue, lieux: e.lieux, route: e.route, pays: e.pays, change: !e.carte, alt: `Carte : ${e.titre}, ${dateDe(e)}` }; };
  const sues = nom => Object.values(etat.su[nom]).filter(s => s.ok).length;

  /* ---------- Accueil ---------- */
  function accueil() {
    const cartes = [], tuile = nom => {
      const f = FRISES[nom], n = etat.vues[nom].length, place = h('div', { class: 'mini' }), e = f.etapes.find(x => x.an === etat.la[nom]) || f.etapes[0];
      cartes.push(() => creerCarte(place, () => {}).montrer({ ...pourCarte(f, e), lieux: [] }, { muet: true, vite: true }));
      return h('button', { class: 'tuile', clic: () => frise(nom) }, place, h('b', {}, f.titre), h('span', {}, f.sous),
        h('small', {}, n ? `${n} étapes lues sur ${f.etapes.length} · ${pluriel(sues(nom), 'date sue', 'dates sues')}` : `${f.etapes.length} étapes à découvrir`));
    };
    ecran('accueil',
      h('div', { class: 'barre' }, h('a', { class: 'bouton', href: 'index.html' }, '← Revenir au refuge')),
      h('h1', {}, 'Les frises du temps'), h('p', {}, 'Fais glisser le temps, et regarde la carte changer.'),
      h('div', { class: 'tuiles' }, tuile('france'), tuile('monde')),
      Object.keys(FRISES).filter(n => etat.defis[n]).map(n => h('button', { class: 'principal reprendre', clic: () => defi(n) }, `Reprendre le défi : ${n === 'france' ? 'la France' : 'le monde'}`)),
      h('div', { class: 'liens' }, h('button', { class: 'discret', clic: parents }, 'Pour les parents')));
    cartes.forEach(f => f());
  }
  function parents() {
    const liste = nom => h('table', {}, h('tbody', {}, FRISES[nom].etapes.map(e => { const s = etat.su[nom][e.an]; return h('tr', {}, h('td', {}, dateDe(e)), h('td', {}, e.court), h('td', {}, s ? (s.ok ? 'su' : 'à revoir') : etat.vues[nom].includes(e.an) ? 'lu' : '')); })));
    ecran('parents',
      h('div', { class: 'barre' }, h('button', { clic: () => Mission.mode === 'parents' ? Mission.sortir() : accueil() }, '← Retour')), h('h1', {}, 'Pour les parents'),
      h('p', {}, 'Les frises suivent les repères des programmes d\'histoire-géographie de mai 2026, du CE2 au CM2, avec quelques dates de 6e.'),
      h('h2', {}, 'Les défis'), h('p', {}, 'Dix questions sur les étapes déjà lues : placer une date, trouver le siècle, calculer une durée, toucher la carte, écrire un nom sans faute. À la première erreur, le jeu dit seulement qu\'il y en a une. À la deuxième, il aide. À la troisième, il donne la solution et la question revient. Les dates reviennent ensuite au rythme d\'Anki.'),
      h('h2', {}, 'Les cartes'), h('p', {}, 'Les frontières anciennes sont approchées : elles suivent les départements et les provinces d\'aujourd\'hui. Beaucoup étaient floues à l\'époque. Le fond de carte vient de Natural Earth (domaine public).'),
      h('h2', {}, 'Les sujets délicats'), h('p', {}, 'Les guerres, l\'Occupation, les colonies et la mort des peuples d\'Amérique sont évoquées en une ou deux phrases sobres. L\'esclavage et le génocide des Juifs ne sont pas abordés : ils sont au programme plus tard, et méritent d\'en parler ensemble.'),
      h('h2', {}, 'Où elle en est'), h('h3', {}, 'Le territoire français'), liste('france'), h('h3', {}, 'Le monde'), liste('monde'));
  }

  /* ---------- La règle du temps ---------- */
  function regle(f, nom, { epingles = true, change, vise }) {
    const px = f.siecle / 100, x = an => (an - f.de) * px, total = (f.a - f.de) * px, piste = h('div', { class: 'piste', style: `width:${total}px` });
    PERIODES.forEach(p => { const a = Math.max(p.de, f.de), b = Math.min(p.a, f.a); if (b > a) piste.append(h('div', { class: 'periode', style: `left:${x(a)}px;width:${x(b) - x(a)}px;background:${p.c}` }, h('span', {}, p.nom))); });
    for (let an = Math.ceil(f.de / 100) * 100; an <= f.a; an += 100) { const grand = f.siecle > 100 || an % 500 === 0; piste.append(h('i', { class: 'trait' + (grand ? ' grand' : ''), style: `left:${x(an)}px` }), grand ? h('span', { class: 'an', style: `left:${x(an)}px` }, an === 0 ? 'J.-C.' : an < 0 ? `−${-an}` : String(an)) : ''); }
    const pins = new Map();
    if (epingles) { let avant = -1e9, rang = 0; f.etapes.forEach(e => { rang = x(e.an) - avant < 30 ? (rang + 1) % 3 : 0; avant = x(e.an); const s = etat.su[nom][e.an], b = h('button', { class: `epingle r${rang}${etat.vues[nom].includes(e.an) ? ' lue' : ''}${s && s.ok ? ' sue' : ''}`, style: `left:${x(e.an)}px`, tabindex: '-1', 'aria-label': `${dateDe(e)} : ${e.titre}`, clic: () => { vise && vise(e.an); aller(e.an); } }); pins.set(e.an, b); piste.append(b); }); }
    const zone = h('div', { class: 'defile' }, piste), bulle = h('output', { class: 'bulle' }), el = h('div', { class: 'regle' }, zone, h('div', { class: 'aiguille' }), bulle);
    let an = f.de, attente = 0, voulu = null;
    const lire = () => Math.round(Math.min(f.a, Math.max(f.de, f.de + zone.scrollLeft / px)));
    /* « voulu » : la règle glisse toute seule vers une date. On ne change pas d'étape pour celles qu'elle croise. */
    const arrive = () => voulu !== null && Math.abs(zone.scrollLeft - x(voulu)) < 1.6;
    const suivre = () => { an = arrive() ? voulu : lire(); bulle.textContent = insecables(ecrireAn(Math.min(an, 2026) || 1)); if (voulu === null) change && change(an); else if (arrive()) { clearTimeout(attente); attente = setTimeout(() => { voulu = null; }, 160); } };
    zone.addEventListener('scroll', suivre, { passive: true });
    ['pointerdown', 'wheel', 'touchstart'].forEach(t => zone.addEventListener(t, () => { voulu = null; }, { passive: true }));
    /* À la souris, on attrape la règle comme avec le doigt. */
    let prise = null; zone.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') prise = [e.clientX, zone.scrollLeft, false]; });
    const suit = e => { if (prise && (prise[2] || Math.abs(e.clientX - prise[0]) > 5)) { prise[2] = true; zone.scrollLeft = prise[1] - (e.clientX - prise[0]); } }, lache = () => { setTimeout(() => { prise = null; }); };
    window.addEventListener('pointermove', suit); window.addEventListener('pointerup', lache);
    zone.addEventListener('click', e => { if (prise && prise[2]) { e.stopPropagation(); e.preventDefault(); } }, true);
    function aller(n, vite) { voulu = n; const doux = !vite && !window.matchMedia('(prefers-reduced-motion: reduce)').matches; if (Math.abs(zone.scrollLeft - x(n)) < 1.6) { suivre(); return; } zone.scrollTo({ left: x(n), behavior: doux ? 'smooth' : 'instant' }); }
    return { el, aller, an: () => an, marquer: n => pins.forEach((b, a) => { b.classList.toggle('ici', a === n); if (a === n) b.classList.add('lue'); }), fin: () => { window.removeEventListener('pointermove', suit); window.removeEventListener('pointerup', lache); clearTimeout(attente); } };
  }

  /* ---------- Une frise ---------- */
  function frise(nom) {
    const f = FRISES[nom], n = f.etapes.length; let i = Math.max(0, f.etapes.findIndex(e => e.an === etat.la[nom])), auto = 0;
    const place = h('div', { class: 'carte-place' }), legende = h('div', { class: 'legende', hidden: true, role: 'status' }), texte = h('article', { class: 'texte' });
    const avant = h('button', { class: 'fleche', 'aria-label': 'Étape précédente', clic: () => pas(-1) }, '‹'), apres = h('button', { class: 'fleche', 'aria-label': 'Étape suivante', clic: () => pas(1) }, '›');
    const lecture = h('button', { class: 'lecture', clic: () => auto ? stop() : lancer() }), compte = h('span', { class: 'compte' });
    const defis = h('button', { class: 'vers-defis', clic: () => commencer(nom) }, 'Défis');
    let carte = null;
    const r = regle(f, nom, {
      change: an => { const j = dernier(an); if (j !== i) { i = j; montrer(); } },
      vise: an => { i = f.etapes.findIndex(e => e.an === an); montrer(); }
    });
    const dernier = an => { let j = 0; f.etapes.forEach((e, k) => { if (e.an <= an) j = k; }); return j; };
    function choisir(z, zoom) {
      const e = f.etapes[i]; carte.choisir(z, zoom);
      texte.querySelectorAll('.puce').forEach(p => p.setAttribute('aria-pressed', String(p.dataset.zone === z)));
      if (!z) { legende.hidden = true; return; }
      if (e.pays) { const p = CARTE_MONDE.pays[z]; legende.replaceChildren(h('b', {}, p[0]), p[5] ? h('span', {}, ` Capitale : ${p[5]}.`) : ''); }
      else { const d = e.zones[z]; legende.replaceChildren(h('b', {}, d[0]), d[2] ? h('span', {}, ` ${d[2]}`) : ''); }
      legende.hidden = false;
    }
    /* Une étape vraiment lue (dix secondes au moins) éclaire un peu la perle. */
    let neuve = 0; const lue = () => { if (neuve && Date.now() - neuve > 10000) Mission.eclat(.4); neuve = 0; };
    function montrer(vite) {
      lue();
      const e = f.etapes[i], z = (e.fond === 'monde' ? CARTE_MONDE : f.carte).zones[e.carte || String(e.an)] || {};
      etat.la[nom] = e.an; if (!etat.vues[nom].includes(e.an)) { etat.vues[nom].push(e.an); neuve = Date.now(); } sauver();
      legende.hidden = true; defis.textContent = etat.defis[nom] ? 'Reprendre le défi' : 'Défis'; app.classList.toggle('planisphere', !!(f.carte.pays || e.fond === 'monde'));
      carte.montrer(pourCarte(f, e), { vite });
      r.marquer(e.an); avant.disabled = !i; apres.disabled = i === n - 1; compte.textContent = `${i + 1} / ${n}`;
      const p = periodeDe(e.an);
      texte.replaceChildren(...[
        h('p', { class: 'quand' }, h('b', {}, dateDe(e)), h('span', { class: 'periode-nom', style: `background:${p.c}` }, p.nom)),
        h('h2', {}, e.titre), e.p.map(t => h('p', {}, t)),
        !e.carte && (z['+'] || z['-']) ? h('p', { class: 'cle' }, h('i', { class: z['+'] ? 'rayures-plus' : 'rayures-moins' }), z['+'] ? 'Rayures : les terres gagnées.' : 'Rayures : les terres perdues.') : '',
        souvenir(nom, e.an),
        Object.keys(e.zones).length ? h('div', { class: 'puces' }, Object.keys(e.zones).map(k => h('button', { class: 'puce', 'data-zone': k, 'aria-pressed': 'false', clic: ev => choisir(ev.currentTarget.getAttribute('aria-pressed') === 'true' ? null : k, app.classList.contains('planisphere')) }, h('i', { style: `background:${COULEURS[e.zones[k][1]]}` }), e.zones[k][0]))) : '',
        e.bete ? h('div', { class: 'bete' }, bete(e.bete[0]), h('p', {}, e.bete[1])) : ''].flat().filter(Boolean));
      texte.scrollTop = 0;
      const lues = etat.vues[nom].length; defis.classList.toggle('pret', lues >= 5);
    }
    function pas(d, garde) { if (!garde) stop(); const j = i + d; if (j < 0 || j >= n) return; i = j; montrer(); r.aller(f.etapes[i].an); }
    const icone = () => { lecture.textContent = auto ? 'Pause' : 'Voir défiler'; lecture.classList.toggle('va', !!auto); };
    function stop() { clearInterval(auto); auto = 0; icone(); }
    function lancer() { if (i === n - 1) { i = 0; montrer(); r.aller(f.etapes[0].an, true); } auto = setInterval(() => { if (i >= n - 1) stop(); else pas(1, true); }, 2600); icone(); if (i < n - 1) pas(1, true); }
    ecran('frise-ecran',
      h('header', { class: 'haut-frise' }, h('button', { clic: sortir, 'aria-label': dansJeu ? 'Retour à l\'aventure' : 'Retour' }, '←'), h('h1', {}, f.titre), defis),
      h('div', { class: 'cadre' }, place, legende, h('div', { class: 'loupes' }, h('button', { 'aria-label': 'Agrandir', clic: () => carte.zoom(1.6) }, '+'), h('button', { 'aria-label': 'Réduire', clic: () => carte.zoom(1 / 1.6) }, '−'), h('button', { 'aria-label': 'Recentrer la carte', clic: () => { choisir(null); carte.recadrer(); } }, '⌖'))),
      texte,
      h('footer', { class: 'bas-frise' }, r.el, h('div', { class: 'commande' }, avant, lecture, compte, apres)));
    carte = creerCarte(place, z => choisir(z, false));
    place.addEventListener('pointerdown', () => auto && stop()); r.el.addEventListener('pointerdown', () => auto && stop());
    icone(); montrer(true); r.aller(f.etapes[i].an, true);
    nettoyer = () => { lue(); stop(); r.fin(); };
    clavierPhysique = e => { if (e.key === 'ArrowRight') { e.preventDefault(); pas(1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); pas(-1); } };
  }

  /* ---------- Les défis ---------- */
  function commencer(nom) {
    const lues = etat.vues[nom].length;
    if (etat.defis[nom]) { defi(nom); return; }
    if (lues < 5) { ecran('message-seul', h('h1', {}, 'Les défis'), h('p', {}, `Lis d'abord au moins 5 étapes de la frise. Tu en as lu ${lues}.`), h('button', { class: 'principal', clic: () => frise(nom) }, 'Retour à la frise')); return; }
    etat.defis[nom] = { l: composer(FRISES[nom].etapes, etat.vues[nom], etat.su[nom]), i: 0, notes: {}, bien: 0, essais: 0 }; sauver(); defi(nom);
  }
  function noter(nom, an, note) {
    const su = etat.su[nom], s = su[an], j = s ? (Date.now() - s.t) / JOUR : 0, r = Rythme.suivant(s || null, j, note);
    su[an] = { s: +r.s.toFixed(3), d: +r.d.toFixed(2), t: Date.now(), n: (s ? s.n || 0 : 0) + 1, ok: note >= 3 };
  }
  function finir(nom) {
    const d = etat.defis[nom], neuves = Object.keys(d.notes).filter(an => !etat.su[nom][an]).length; Object.keys(d.notes).forEach(an => noter(nom, an, d.notes[an])); delete etat.defis[nom]; sauver();
    const f = FRISES[nom], rates = Object.keys(d.notes).filter(an => d.notes[an] < 3).map(an => f.etapes.find(e => e.an === +an)).sort((a, b) => a.an - b.an);
    ecran('message-seul', h('h1', {}, 'Défi terminé'), h('p', {}, `${pluriel(d.bien, 'réponse juste', 'réponses justes')} du premier coup sur ${d.total || d.l.length}.`), aventure && neuves ? h('p', {}, `${pluriel(neuves, 'nouvelle date', 'nouvelles dates')} : ${pluriel(neuves, 'point', 'points')} de plus dans « La soigneuse des siècles ».`) : '',
      rates.length ? [h('h2', {}, 'À relire sur la frise'), h('ul', { class: 'a-relire' }, rates.map(e => h('li', {}, h('button', { clic: () => { etat.la[nom] = e.an; frise(nom); } }, h('b', {}, dateDe(e)), ` ${e.titre}`))))] : h('p', {}, 'Tu connais bien ces dates. Elles reviendront dans quelques jours.'),
      h('button', { class: 'principal', clic: () => frise(nom) }, 'Retour à la frise'));
  }
  function defi(nom) {
    const d = etat.defis[nom]; if (!d) { sortir(); return; } if (d.i >= d.l.length) { finir(nom); return; }
    const f = FRISES[nom], q = d.l[d.i], e = f.etapes.find(x => x.an === q.an), brut = q.i !== undefined ? e.q[q.i] : null; let fini = false;
    const zoneQ = h('div', { class: 'question' }), message = h('p', { class: 'message', role: 'status' }), bas = h('div', { class: 'reponse' });
    const quitter = h('button', { 'aria-label': 'Arrêter le défi', clic: () => frise(nom) }, '←');
    const total = d.total || (d.total = d.l.length);
    const tete = h('header', { class: 'haut-frise' }, quitter, h('h1', {}, d.i < total ? `Question ${d.i + 1} sur ${total}` : 'On reprend'), h('div', { class: 'fil' }, h('i', { style: `width:${100 * d.i / d.l.length}%` })));
    const suite = () => { d.i++; d.essais = 0; sauver(); defi(nom); };
    /* Le verdict : 1re erreur signalée, 2e aidée, 3e corrigée. */
    function juger(bon, { aide, solution, doux }) {
      if (fini) return true;
      if (bon) {
        fini = true; const note = d.essais === 0 ? 3 : d.essais === 1 ? 2 : 1; Mission.eclat([.8, .5, .2][d.essais]); if (!q.reprise) { if (d.essais === 0) d.bien++; d.notes[q.an] = Math.min(d.notes[q.an] || 4, note); }
        conclure('Juste !', solution, 'bon'); return true;
      }
      d.essais++; sauver();
      if (d.essais < 3) { message.textContent = insecables(d.essais === 1 ? (doux || 'Ce n\'est pas ça. Cherche encore.') : (doux ? doux + ' ' : '') + 'Un indice : ' + aide); message.className = 'message attention'; return false; }
      fini = true; if (!q.reprise) { d.notes[q.an] = 1; d.l.push({ ...q, reprise: true }); } conclure('Voici la réponse', solution, 'non'); return true;
    }
    function conclure(titre, solution, classe) {
      sauver(); message.textContent = ''; clavierPhysique = ev => { if (ev.key === 'Enter') { ev.preventDefault(); suite(); } };
      const bouton = h('button', { class: 'principal', clic: suite }, 'Continuer');
      bas.replaceChildren(h('div', { class: `verdict ${classe}` }, h('b', {}, titre), h('p', {}, solution), bouton)); bouton.focus({ preventScroll: true });
    }
    const avecCarte = ['touche', 'pays', 'situer'].includes(q.t), place = avecCarte ? h('div', { class: 'cadre' }, h('div', { class: 'carte-place' })) : '';
    ecran(`defi d-${q.t}${avecCarte ? ' avec-carte' : ''}${avecCarte && (f.carte.pays || e.fond === 'monde') ? ' planisphere' : ''}`, tete, zoneQ, place, message, bas);
    let carte = null;
    const poserCarte = toucher => { const p = place.firstElementChild; carte = creerCarte(p, toucher); carte.montrer(pourCarte(f, e), { muet: true, vite: true }); place.append(h('div', { class: 'loupes' }, h('button', { 'aria-label': 'Agrandir', clic: () => carte.zoom(1.6) }, '+'), h('button', { 'aria-label': 'Réduire', clic: () => carte.zoom(1 / 1.6) }, '−'))); };
    const phrase = `${dateDe(e)} : ${e.court}.`;

    if (q.t === 'touche' || q.t === 'pays') {
      const cibles = q.t === 'pays' ? [brut[2]] : brut[2];
      zoneQ.append(h('p', { class: 'contexte' }, `${dateDe(e)}`), h('p', { class: 'consigne' }, brut[1]));
      poserCarte((z, x, y) => { if (fini) return; if (!z && !carte.dedans(cibles, x, y)) return; carte.choisir(z, false); const bon = carte.dedans(cibles, x, y); const noms = q.t === 'pays' ? CARTE_MONDE.pays[brut[2]][0] : cibles.map(c => e.zones[c] ? e.zones[c][0] : '').join(''), ici = q.t === 'pays' && z && !bon && CARTE_MONDE.pays[z] ? `Ici, c'est : ${CARTE_MONDE.pays[z][0]}.` : null; if (juger(bon, { aide: brut[3], doux: ici, solution: noms ? `${noms}. ${q.t === 'pays' ? 'Capitale : ' + CARTE_MONDE.pays[brut[2]][5] + '.' : e.zones[cibles[0]][2] || ''}` : phrase })) { carte.eclairer(cibles); carte.parler(); } });
    } else if (q.t === 'situer') {
      zoneQ.append(h('p', { class: 'consigne' }, 'Place l\'aiguille au bon moment : ', h('b', {}, e.court), '.'));
      poserCarte(() => {});
      const r = regle(f, nom, { epingles: false }), sens = () => r.an() > e.an ? 'plus tôt' : 'plus tard';
      const ok = h('button', { class: 'principal', clic: () => { const an = r.an(); if (juger(Math.abs(an - e.an) <= marge(e.an), { aide: `c'est ${sens()}, pendant cette période : ${periodeDe(e.an).nom}.`, solution: `C'est en ${dateDe(e).replace(/^Vers/, 'vers')}, au ${nomSiecle(e.an)}.`.replace('en vers', 'vers') })) { r.aller(e.an); carte.parler(); } } }, 'C\'est ici');
      bas.append(ok); app.append(r.el); app.insertBefore(r.el, message); nettoyer = r.fin; r.aller(Math.round((f.de + f.a) / 2), true);
      clavierPhysique = ev => { if (ev.key === 'Enter' && ev.target.tagName !== 'BUTTON') ok.click(); };
    } else if (q.t === 'ordre') {
      let choix = [], refus = ''; const lot = q.ans.map(a => f.etapes.find(x => x.an === a)), bonOrdre = [...lot].sort((a, b) => a.an - b.an), liste = h('div', { class: 'cartes-ordre' });
      zoneQ.append(h('p', { class: 'consigne' }, 'Touche les événements dans l\'ordre, du plus ancien au plus récent.'));
      const ok = h('button', { class: 'principal', clic: () => { const essai = choix.map(x => x.an).join(); if (essai === refus) { message.textContent = insecables('Tu n\'as encore rien changé. Touche un événement pour l\'enlever, puis replace-le.'); return; } refus = essai; const bon = choix.every((x, k) => x === bonOrdre[k]), places = choix.filter((x, k) => x === bonOrdre[k]).length; if (!juger(bon, { aide: `${places ? pluriel(places, 'événement est bien placé', 'événements sont bien placés') : 'aucun n\'est bien placé'}. Le plus ancien : ${bonOrdre[0].court.charAt(0).toLowerCase() + bonOrdre[0].court.slice(1)}.`, solution: bonOrdre.map(x => `${dateDe(x)} : ${x.titre}`).join(' ; ') + '.' })) { maj(); } else { choix = bonOrdre; maj(); } } }, 'Valider');
      const maj = () => { liste.replaceChildren(...lot.map(x => h('button', { class: `carte-ordre${choix.includes(x) ? ' pris' : ''}`, clic: () => { if (fini) return; choix = choix.includes(x) ? choix.filter(y => y !== x) : [...choix, x]; maj(); } }, h('i', {}, choix.includes(x) ? String(choix.indexOf(x) + 1) : ''), x.court, fini ? h('small', {}, dateDe(x)) : ''))); ok.disabled = choix.length < lot.length; };
      maj(); zoneQ.append(liste); bas.append(ok);
    } else {
      /* Écrire : un nombre, un siècle ou un nom. */
      const nombre = q.t === 'calcul', siecle = q.t === 'siecle'; let saisie = '', refus = null;
      const consigne = siecle ? `${e.court}, en ${e.an}. C'est en quel siècle ? Écris-le en chiffres romains.` : brut[1], cible = siecle ? romain(siecleDe(e.an)) : null;
      const valeur = h('span', {}), champ = h('div', { class: 'saisie', 'aria-live': 'polite' }, valeur, siecle ? h('span', { class: 'apres' }, 'siècle') : '');
      zoneQ.append(siecle ? '' : h('p', { class: 'contexte' }, nombre ? 'Calcul' : 'Écris le mot'), h('p', { class: 'consigne' }, consigne), champ);
      const ed = Curseur.creer({ lire: () => saisie, ecrire: t => { saisie = t; }, maj: () => maj(), max: nombre ? 5 : siecle ? 6 : 24, ferme: () => fini });
      const maj = () => { if (fini) valeur.textContent = saisie; else ed.peindre(valeur); };
      champ.addEventListener('click', ev => { if (!fini) ed.placer(ev, valeur); }); maj();
      const valider = () => {
        if (!saisie.trim() || fini) return;
        if (saisie === refus) { message.textContent = insecables('Tu n\'as encore rien changé. Corrige, puis touche Valider.'); return; }
        refus = saisie;
        if (nombre) { if (!juger(+saisie === brut[2], { aide: brut[3], solution: `La réponse est ${String(brut[2]).replace(/\B(?=(\d{3})+$)/g, ' ')}. ${brut[3]}` })) { maj(); } return; }
        if (siecle) { const s = siecleDe(e.an), rond = s * 100 - 99; if (!juger(saisie === cible, { aide: `les années de ${rond} à ${s * 100} forment le siècle numéro ${s}. Comment écrit-on ${s} en chiffres romains ?`, solution: `${e.an}, c'est le ${nomSiecle(e.an)} : il va de ${rond} à ${s * 100}.` })) { maj(); } return; }
        const v = verifierMot(saisie, brut[2]), dit = { accent: 'Presque : vérifie les accents.', presque: 'Presque : il y a une faute dans le mot.' }[v];
        juger(v === 'juste', { doux: dit, aide: brut[3], solution: `${brut[2][0]}. ${v === 'juste' ? '' : 'Regarde bien comment il s\'écrit.'}` });
        if (v === 'juste' || fini) { saisie = brut[2].find(b => propre(b) === propre(saisie)) || brut[2][0]; maj(); }
      };
      bas.append(nombre ? chiffres(ed, valider) : siecle ? romains(ed, valider) : lettres(ed, valider));
      clavierPhysique = ev => {
        if (ev.key === 'Enter') { ev.preventDefault(); valider(); } else if (ev.key === 'Backspace') { ev.preventDefault(); ed.effacer(); }
        else if (nombre ? /^\d$/.test(ev.key) : siecle ? /^[ivx]$/i.test(ev.key) : /^[\p{L} '-]$/u.test(ev.key)) { ev.preventDefault(); ed.taper(siecle ? ev.key.toUpperCase() : ev.key); }
        else if (Curseur.touche(ed, ev.key)) ev.preventDefault();
      };
    }
  }
  const touche = (t, clic, plus = {}) => h('button', { type: 'button', clic, ...plus }, t);
  const chiffres = (ed, valider) => { const bouts = [touche('⌫', () => ed.effacer(), { 'aria-label': 'Effacer' }), ...Curseur.fleches(ed)]; return h('div', { class: 'clavier' }, [0, 1, 2].flatMap(r => [...[1, 2, 3].map(n => touche(String(r * 3 + n), () => ed.taper(String(r * 3 + n)))), bouts[r]]), touche('0', () => ed.taper('0'), { class: 'large' }), touche('Valider', valider, { class: 'ok' })); };
  const romains = (ed, valider) => h('div', { class: 'clavier' }, ['I', 'V', 'X'].map(c => touche(c, () => ed.taper(c))), touche('⌫', () => ed.effacer(), { 'aria-label': 'Effacer' }), Curseur.fleches(ed), touche('Valider', valider, { class: 'ok large' }));
  function lettres(ed, valider) {
    let maj = false; const boite = h('div', { class: 'lettres' });
    const rendre = () => { const c = l => touche(maj ? l.toUpperCase() : l, () => { ed.taper(maj ? l.toUpperCase() : l); if (maj) { maj = false; rendre(); } });
      boite.replaceChildren(h('div', { class: 'accents' }, [...'éèêàâîôùç'].map(c)), h('div', {}, [...'azertyuiop'].map(c)), h('div', {}, [...'qsdfghjklm'].map(c)),
        h('div', {}, touche('⇧', () => { maj = !maj; rendre(); }, { class: `large${maj ? ' actif' : ''}`, 'aria-label': 'Majuscule' }), [...'wxcvbn'].map(c), touche('\'', () => ed.taper('\''), { 'aria-label': 'Apostrophe' }), touche('⌫', () => ed.effacer(), { class: 'large', 'aria-label': 'Effacer' })),
        h('div', {}, Curseur.fleches(ed), touche('espace', () => ed.taper(' '), { class: 'espace' }), touche('Valider', valider, { class: 'large ok' }))); };
    rendre(); return boite;
  }
  if (Mission.mode === 'parents') Mission.lancer({ parents });
  else if (dansJeu) { if (appel[2] && FRISES[appel[1]].etapes.some(e => e.an === +appel[2])) etat.la[appel[1]] = +appel[2]; frise(appel[1]); } else accueil();
})();
