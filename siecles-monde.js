/* « La soigneuse des siècles » : le monde où l'on marche.
 * On touche le sol pour avancer, une personne ou une chose pour aller la voir. Le doigt appuyé, on marche tant qu'on ne le lève pas.
 * Deux doigts pour dézoomer, puis pour ouvrir le plan : tout le lieu d'un coup, en bandes. On y touche un endroit, et on y va. Les lieux sont décrits dans siecles-lieux.js.
 *
 * Unités : le monde fait H de haut ; on marche entre SOL0 et SOL1. Chaque acteur est posé sur ses pieds en (x, y).
 * Le refuge (siecles-refuge.js) est un monde sans quêtes : ses crochets actives, but, agir, plus, quitter et carnet les remplacent.
 * L'état gardé dans la partie (s) : q (quêtes : 0 acceptée, 1 finie), sac, vus, pos, memos, reprises, notes, dire. */
Object.values(MONDES).forEach(m => m.quetes.forEach(q => { if (q.ep === 1) q.ep = q.id; }));
/* Les trésors cachés, un par lieu : on ne les annonce pas, on les trouve en se promenant. */
const TRESORS = Object.values(MONDES).flatMap(m => m.acteurs.filter(a => a.tresor));

const Monde = (() => {
  const H = 620, SOL0 = 430, SOL1 = 548, VITESSE = 240, HAUT = 860; // HAUT : ce que l'on voit au plus, de haut en bas ; les décors sont peints jusqu'à 900
  let m = null, vite = 1, zoom = 1;
  const borne = (v, a, b) => Math.min(b, Math.max(a, v));
  const ech = y => .86 + (y - SOL0) / (SOL1 - SOL0) * .2;
  const svg = (l, haut, code, classe) => dessin(`<svg class="${classe}" aria-hidden="true" stroke="${ENCRE}" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" viewBox="0 0 ${l} ${haut}" width="${l}" height="${haut}">${code}</svg>`);

  /* ---------- Ce qui est fait, ce qui reste ---------- */
  const fait = id => m.s.q[id] === 1, accepte = id => id in m.s.q;
  const ouverte = q => !fait(q.id) && (!q.si || q.si.every(fait));
  const quetes = () => m.def.actives ? m.def.actives() : m.def.quetes.filter(ouverte);
  const toutFait = () => !m.def.actives && m.def.quetes.every(q => fait(q.id));
  const manque = q => (q.prendre || []).filter(i => !m.s.sac.includes(i)), aVoir = q => (q.voir || []).filter(i => !m.s.vus.includes(i));
  const visible = a => a.id === 'perle' && !m.def.actives ? !!quetePour('perle') : a.fixe || (!a.item || (() => { const q = m.def.quetes.find(x => (x.prendre || []).includes(a.id)); return accepte(q.id) && !fait(q.id) && !m.s.sac.includes(a.id); })()) && (!a.si || a.si(fait));
  const quetePour = id => quetes().find(q => q.qui === id);
  const place = a => { const q = a.suit && quetePour(a.id); if (q && q.la) return q.la; const p = typeof a.pos === 'function' ? a.pos(fait) : a.pos; return p; };
  const but = () => {
    if (m.def.but) return m.def.but();
    if (toutFait()) return m.def.motSoir || 'Le soir tombe. Va t\'asseoir près du feu.';
    const q = quetes()[0]; if (!q) return '';
    if (q.voir) return `${q.but} (${q.voir.length - aVoir(q).length} sur ${q.voir.length})`;
    if (q.prendre && accepte(q.id)) { const n = manque(q).length; return n ? `${q.but2 || q.but} (${q.prendre.length - n} sur ${q.prendre.length})` : `${q.retour}`; }
    return q.but;
  };
  /* Où aller maintenant : c'est ce que le chien flaire. */
  const piste = () => {
    if (toutFait()) return acteur('feuSoir');
    for (const q of quetes()) {
      const ids = q.voir ? aVoir(q) : q.prendre && accepte(q.id) && manque(q).length ? manque(q) : [q.qui];
      const l = ids.map(acteur).filter(Boolean).sort((a, b) => Math.abs(a.x - m.moi.x) - Math.abs(b.x - m.moi.x));
      if (l.length) return l[0];
      if (q.auto) return { x: q.auto + 20, y: 500, demi: 0 };
    }
    return null;
  };
  const acteur = id => m.acteurs.find(a => a.id === id);

  /* ---------- Entrer dans un lieu ---------- */
  function entrer(id) {
    const chezSoi = id === 'refuge', c = chapitre(id), s = chezSoi ? etat.refuge : etat.chap[id], def = MONDES[id], partir = def.quitter || (() => quitter(id));
    if (!s) { accueil(); return; }
    if (etat.perles.length < niveau() - 1) { choisirPerle(() => entrer(id)); return; }
    if (!s.q.debut) { epreuve({ c, x: { n: 'debut' }, memo: {}, quitter: partir, suite: () => { s.q.debut = 1; sauver(); entrer(id); } }); return; }
    const racine = h('div', { class: 'scene-monde' }), ciel = h('div', { class: 'ciel', style: `background:linear-gradient(${def.ciel[0]},${def.ciel[1]} 72%)` }), camera = h('div', { class: 'camera' });
    const texteBut = h('button', { type: 'button', class: 'but', clic: yAller }), panneau = h('div', { class: 'panneau', hidden: '' }), objets = h('div', { class: 'acteurs' }), avis = h('p', { class: 'avis', role: 'status' });
    const bChien = h('button', { type: 'button', class: 'nez', hidden: '', 'aria-label': `${etat.chien.nom}, cherche !`, clic: flairer }, dessin(vignette('chienDebout', { c: ROBES[etat.chien.robe] })), h('span', {}, 'Cherche !'));
    const bSon = h('button', { type: 'button', class: 'son', clic: () => { etat.muet = !etat.muet; Son.regler(!etat.muet); sauver(); majSon(); } });
    const majSon = () => { bSon.textContent = etat.muet ? 'Son : non' : 'Son : oui'; };
    m = { id, c, s, def, racine, ciel, camera, objets, texteBut, panneau, avis, bChien, acteurs: [], couches: [], moi: { x: s.pos[0], y: s.pos[1] }, chien: { x: s.pos[0] - 60, y: s.pos[1] - 8 }, cam: null, cible: null, arrive: null, anime: false, e: 1 };
    racine.append(ciel, camera);
    afficher('monde', racine, avis, h('div', { class: 'hud' }, h('button', { type: 'button', clic: partir }, chezSoi ? 'Menu' : 'Quitter'), h('span', { class: 'ecart' }), bSon, h('button', { type: 'button', clic: def.carnet || carnet }, 'Carnet')), texteBut, def.plus && def.plus(), h('div', { class: 'coin' }, h('button', { type: 'button', class: 'vers-plan', 'aria-label': 'Voir tout le lieu', clic: ouvrirPlan }, dessin(PLAN), h('span', {}, 'Tout voir')), bChien), panneau);
    if (etat.refuge.lieu !== id) { etat.refuge.lieu = id; sauver(); }
    majSon(); dessiner();
    doigts(racine);
    racine.addEventListener('click', ev => { if (m.geste || ev.target.closest('.acteur') || !m.panneau.hidden) return; const r = racine.getBoundingClientRect(); marcher((ev.clientX - r.left) / m.e + m.cam, (ev.clientY - r.top) / m.e); astuce(); });
    racine.addEventListener('pointerdown', () => Son.reveiller(), { once: true });
    touche = clavier;
    Son.regler(!etat.muet); Son.ambiance(toutFait() ? def.sonSoir || def.son : def.son);
    if (s.dire) { const q = def.quetes.find(x => x.id === s.dire); s.dire = null; sauver(); if (q && q.apres) parler(q.apres, apresQuete); else apresQuete(); }
    if (chezSoi) Refuge.entree();
  }
  const surTaille = () => { if (m && m.racine.isConnected) dessiner(); };
  window.addEventListener('resize', surTaille);

  /* Tout redessiner : à l'arrivée, après une quête, ou si l'écran tourne. */
  function dessiner() {
    const { def, racine, camera, objets } = m, r = racine.getBoundingClientRect(), L = def.l, soir = toutFait();
    /* Debout, l'écran montre plus de ciel et plus de sol, donc plus de monde sur les côtés. */
    m.eMax = r.height / H; m.eMin = r.height > r.width ? r.height / HAUT : m.eMax; m.e = m.eMin + (m.eMax - m.eMin) * (1 - zoom); m.vue = r.width / m.e;
    camera.style.transform = ''; m.couches = [];
    const couche = (nom, code, vitesse) => { if (!code) return null; const x = svg(L, H + 280, code, `couche ${nom}`); x.style.width = `${L * m.e}px`; x.style.height = `${(H + 280) * m.e}px`; m.couches.push([x, vitesse]); return x; };
    camera.replaceChildren(...[couche('loin', def.loin && def.loin(fait), .3), couche('mi', def.mi && def.mi(fait), .62), couche('sol', def.sol(fait), 1), objets, couche('devant', def.devant && def.devant(fait), 1.12)].filter(Boolean));
    m.acteurs = [];
    def.acteurs.filter(visible).forEach(a => { const [x, y] = place(a); m.acteurs.push({ ...a, x, y, demi: a.demi || (CADRE[a.im] || [60])[0] }); });
    if (soir) m.acteurs.push({ id: 'feuSoir', nom: 'Le feu du soir', x: def.feu[0], y: def.feu[1], d: () => DESSINS.feu({}), t: .62, demi: 46 });
    m.elMoi = element({ id: 'moi', d: () => moi(def.habit || {}), t: .6, bas: 98, haut: 120, demi: 48 }, true);
    m.elChien = def.chien && def.chien(fait) ? element({ id: 'chien', d: () => DESSINS.chienDebout({ c: ROBES[etat.chien.robe], langue: 1 }), t: .52, bas: 66, haut: 60, demi: 86 }, true) : null;
    objets.replaceChildren(...m.acteurs.map(a => { a.el = element(a); poserEn(a.el, a.x, a.y); return a.el; }), m.elMoi, ...(m.elChien ? [m.elChien] : []));
    if (m.elChien && Math.abs(m.chien.x - m.moi.x) > 300) m.chien.x = m.moi.x - 60;
    m.bChien.hidden = !m.elChien; racine.classList.toggle('soir', soir); racine.classList.toggle('noir', !!def.noir && !soir); racine.dataset.meteo = def.meteo ? def.meteo(fait) || '' : '';
    m.texteBut.textContent = noms(but()); m.cam = null; placerTout(0);
  }
  /* Un acteur : un bouton posé sur ses pieds. Le héros et le chien ne se touchent pas. */
  function element(a, soi) {
    const cadre = CADRE[a.im] || [a.demi, -(a.haut || 74), a.bas || 74], bas = a.bas ?? cadre[2], haut = a.haut ?? -cadre[1], t = a.t || .6, q = !soi && (a.id === 'feuSoir' || quetePour(a.id) || m.def.quetes.some(x => ouverte(x) && (aVoir(x).includes(a.id) || accepte(x.id) && manque(x).includes(a.id))));
    const code = a.d ? a.d(fait) : DESSINS[a.im](a.o || {}), e = m.e;
    const l = a.demi * 2 * t * e, ht = (haut + bas) * t * e;
    const corps = dessin(`<svg width="${l}" height="${ht}" viewBox="${-a.demi} ${-haut} ${a.demi * 2} ${haut + bas}" class="figure-acteur" aria-hidden="true" stroke="${ENCRE}" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round">${code}</svg>`);
    const el = h(soi ? 'div' : 'button', { type: soi ? null : 'button', class: `acteur a-${a.id}${q ? ' appelle' : ''}${soi ? ' soi' : ''}${a.plat ? ' plat' : ''}`, 'aria-label': soi ? null : `${noms(a.nom || '')}${q ? ', à voir' : ''}`, style: `width:${l}px;height:${ht}px;margin:${-ht}px 0 0 ${-l / 2}px`, clic: soi ? null : () => { if (m.panneau.hidden && !m.geste) versActeur(a); } }, h('span', { class: 'sens' }, corps));
    if (q) el.append(h('i', { class: 'signe-quete', 'aria-hidden': 'true' }));
    return el;
  }
  const poserEn = (el, x, y, miroir) => { const k = el.classList.contains('plat') ? 1 : ech(borne(y, SOL0 - 60, SOL1)); el.style.transform = `translate(${x * m.e}px,${y * m.e}px) scale(${k})`; el.style.zIndex = el.classList.contains('plat') ? 1 : Math.round(y); if (miroir !== undefined) el.classList.toggle('miroir', miroir); };

  /* ---------- Marcher ---------- */
  function marcher(x, y, fin) {
    const l = m.def.l; x = borne(x, 40, m.def.xmax || l - 40); y = borne(y, SOL0, SOL1);
    const mur = (m.def.murs || []).find(w => !w.si.every(fait) && (m.moi.x < w.x ? x > w.x - 30 : false));
    if (mur) { x = mur.x - 34; fin = () => parler(mur.dit); }
    m.cible = [x, y]; m.arrive = fin || null; demarrer();
  }
  function versActeur(a) { const cote = m.moi.x <= a.x ? -1 : 1, [px, py] = a.pied || [a.x + cote * (a.demi * (a.t || .6) + 30), a.y + 6]; marcher(px, py, () => { m.elMoi.classList.toggle('miroir', a.x < m.moi.x); interagir(a); }); }
  function demarrer() { if (!m.anime) { m.anime = true; m.avant = 0; requestAnimationFrame(image); } }
  function image(t) {
    if (!m || !m.racine.isConnected) return;
    const dt = Math.min(.05, m.avant ? (t - m.avant) / 1000 : .016) * vite; m.avant = t;
    const bouge = placerTout(dt);
    if (bouge) requestAnimationFrame(image); else m.anime = false;
  }
  function placerTout(dt) {
    const { moi: p, chien: d } = m; let bouge = false;
    if (m.cible) {
      const [x, y] = m.cible, dx = x - p.x, dy = y - p.y, loin = Math.hypot(dx, dy), v = Math.min(1500, VITESSE * (1 + loin / 260)), pas = v * dt; // plus c'est loin, plus elle court
      m.v = v; m.elMoi.classList.toggle('court', v > 620);
      if (loin <= pas || loin < 1) { p.x = x; p.y = y; m.cible = null; m.v = 0; m.elMoi.classList.remove('marche', 'court'); m.s.pos = [Math.round(p.x), Math.round(p.y)]; sauver(); const f = m.arrive; m.arrive = null; if (f) f(); else zoneAuto(); if (!m || !m.racine.isConnected) return false; }
      else { p.x += dx / loin * pas; p.y += dy / loin * pas; m.elMoi.classList.add('marche'); if (Math.abs(dx) > 2) m.elMoi.classList.toggle('miroir', dx < 0); m.pas = (m.pas || 0) + dt; if (m.pas > .3) { m.pas = 0; Son.pas(); } }
      bouge = true;
    }
    if (m.elChien) {
      const [cx, cy] = m.flair || [p.x - (m.elMoi.classList.contains('miroir') ? -62 : 62), p.y - 6], dx = cx - d.x, dy = cy - d.y, loin = Math.hypot(dx, dy), pas = Math.min(loin, (m.flair ? 420 : Math.max(120, loin * (loin > 160 ? 6 : 2.6))) * dt);
      if (loin > (m.flair ? 4 : 16)) { d.x += dx / loin * pas; d.y += dy / loin * pas; m.elChien.classList.add('marche'); if (Math.abs(dx) > 3) m.elChien.classList.toggle('miroir', dx > 0); bouge = true; }
      else { m.elChien.classList.remove('marche'); if (m.flair && !m.jappe) { m.jappe = 1; m.elChien.classList.add('jappe'); setTimeout(() => { if (m && m.elChien) { m.elChien.classList.remove('jappe'); m.flair = null; m.jappe = 0; demarrer(); } }, 2600 / vite); } }
      poserEn(m.elChien, d.x, d.y);
    }
    poserEn(m.elMoi, p.x, p.y);
    const max = Math.max(0, m.def.l - m.vue), vise = borne((m.flair ? (m.flair[0] + p.x) / 2 : p.x) - m.vue / 2, 0, max);
    if (m.cam === null) m.cam = vise; else { const e = vise - m.cam; m.cam = Math.abs(e) < .4 ? vise : m.cam + e * Math.min(1, dt * (4.5 + (m.v || 0) / 90)); if (Math.abs(e) >= .4) bouge = true; }
    m.couches.forEach(([el, v]) => { el.style.transform = `translate3d(${-m.cam * v * m.e}px,0,0)`; });
    m.objets.style.transform = `translate3d(${-m.cam * m.e}px,0,0)`;
    if (m.def.noir) { m.racine.style.setProperty('--lx', `${(p.x - m.cam) * m.e}px`); m.racine.style.setProperty('--ly', `${(p.y - 70) * m.e}px`); }
    return bouge;
  }
  /* Certaines scènes se déclenchent quand on arrive quelque part. */
  function zoneAuto() { const q = quetes().find(x => x.auto && m.moi.x >= x.auto - 40); if (q && m.panneau.hidden) lancer(q); }
  function clavier(k) {
    if (!m.panneau.hidden) { if (k === 'Enter' || k === ' ') { m.suite && m.suite(); return true; } return false; }
    if (k === 'ArrowRight' || k === 'ArrowLeft') { marcher(m.moi.x + (k === 'ArrowRight' ? 110 : -110), m.moi.y); return true; }
    if (k === 'ArrowUp' || k === 'ArrowDown') { marcher(m.moi.x, m.moi.y + (k === 'ArrowDown' ? 36 : -36)); return true; }
    return false;
  }
  /* La ligne d'objectif : on s'approche de l'endroit. Reste à toucher la personne ou la chose. */
  function yAller() {
    if (!m.panneau.hidden) return;
    const a = piste(); if (!a) return;
    if (Math.abs(a.x - m.moi.x) < 130) flairer(); else marcher(a.x + (m.moi.x < a.x ? -90 : 90), Math.max(a.y + 8, 500));
  }
  function flairer() {
    if (!m.panneau.hidden) return;
    const a = piste(); if (!a) return;
    if (m.elChien) { m.jappe = 0; const mur = (m.def.murs || []).find(w => !w.si.every(fait) && m.moi.x < w.x && a.x > w.x); m.flair = [mur ? mur.x - 20 : a.x - 40, borne(a.y - 4, SOL0, SOL1)]; demarrer(); }
    else noter1(`${a.x > m.moi.x + 60 ? 'C\'est plus loin, à droite.' : a.x < m.moi.x - 60 ? 'C\'est plus loin, à gauche.' : 'C\'est tout près de toi.'}`);
  }
  let tAvis = 0;
  function noter1(t) { m.avis.textContent = noms(t); m.avis.classList.add('vu'); clearTimeout(tAvis); const a = m.avis; tAvis = setTimeout(() => a.classList.remove('vu'), 2800); }

  /* Dit une seule fois, après quelques pas touchés un par un. */
  let pas1 = 0;
  function astuce() { const d = etat.refuge.dit; if (d.includes('marche') || ++pas1 < 4) return; d.push('marche'); sauver(); noter1('Garde le doigt appuyé : tu marches sans t\'arrêter.'); }

  /* ---------- Les doigts : appuyer pour marcher, écarter ou rapprocher pour zoomer ---------- */
  function doigts(racine) {
    const pts = new Map(); let appui = 0, suit = null, ecart = 0, depart = 0;
    const lacher = () => { clearTimeout(appui); if (suit && m) { suit = null; if (m.cible && !m.arrive) marcher(m.moi.x, m.moi.y); } };
    const suivre = () => {
      if (!suit || !m || m.racine !== racine || !racine.isConnected || !m.panneau.hidden) { suit = null; return; }
      const r = racine.getBoundingClientRect(), x = (suit[0] - r.left) / m.e + m.cam;
      if (Math.abs(x - m.moi.x) > 24) marcher(x, (suit[1] - r.top) / m.e);
      setTimeout(() => requestAnimationFrame(suivre), 60);
    };
    const large = () => { const [a, b] = [...pts.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
    racine.addEventListener('pointerdown', ev => {
      if (!pts.size) m.geste = false;
      pts.set(ev.pointerId, [ev.clientX, ev.clientY]); lacher();
      if (pts.size === 2) { m.geste = true; ecart = large(); depart = zoom; }
      else if (pts.size === 1 && m.panneau.hidden) appui = setTimeout(() => { m.geste = true; suit = pts.get(ev.pointerId); if (suit) suivre(); }, 240);
    });
    const bouger = ev => {
      if (!pts.has(ev.pointerId)) return;
      const p = pts.get(ev.pointerId); p[0] = ev.clientX; p[1] = ev.clientY;
      if (pts.size !== 2 || !m || m.racine !== racine || !m.panneau.hidden) return;
      const k = large() / Math.max(40, ecart), voulu = depart + (1 - k) * 2;
      if (voulu > 1.5) { pts.clear(); ouvrirPlan(); return; }
      const z = borne(voulu, 0, 1); if (Math.abs(z - zoom) > .04) { zoom = z; dessiner(); }
    };
    const fin = ev => { pts.delete(ev.pointerId); if (!pts.size) lacher(); };
    racine.addEventListener('pointermove', bouger);
    ['pointerup', 'pointercancel'].forEach(t => racine.addEventListener(t, fin)); racine.addEventListener('pointerleave', ev => { if (ev.pointerType === 'mouse') fin(ev); });
    racine.addEventListener('contextmenu', ev => ev.preventDefault()); // l'appui long sert à marcher
    racine.addEventListener('wheel', ev => { if (ev.deltaY > 0 && m.panneau.hidden) ouvrirPlan(); }, { passive: true });
  }

  /* ---------- Le plan : tout le lieu d'un coup ---------- */
  const PLAN = `<svg viewBox="0 0 48 40" aria-hidden="true" fill="none" stroke="${ENCRE}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M4 9L17 4L31 9L44 4V31L31 36L17 31L4 36Z" fill="#e6efcf"/><path d="M17 4V31M31 9V36"/><path d="M8 24q5-7 9-2t14-3" stroke="#a5432c" stroke-dasharray="1 6"/></svg>`;
  function ouvrirPlan() {
    if (!m || !m.panneau.hidden || app.querySelector('.plan')) return;
    const { def, racine } = m, r = racine.getBoundingClientRect(), L = def.l, Y0 = 118, HR = 472, tete = 70, ecart = 8;
    /* Le nombre de bandes qui montre tout le plus grand possible. */
    let n = 1, mieux = 0; for (let k = 1; k < 9; k++) { const t = Math.min((r.width - 20) / (L / k), (r.height - tete - 14 - ecart * (k - 1)) / (HR * k)); if (t > mieux) { mieux = t; n = k; } }
    const W = L / n, e = mieux, soir = toutFait(), montres = m.acteurs.filter(a => !a.tresor && !a.item && (!def.noir || soir || GENS[a.id])); // le plan ne montre pas ce qui est caché, ni ce que l'on cherche dans le noir
    const poses = [...montres.map(a => ({ x: a.x, y: a.plat ? 0 : a.y, c: figure(a) })), { x: m.moi.x, y: m.moi.y, c: figure({ d: () => moi(def.habit || {}), t: .6, bas: 98, x: m.moi.x, y: m.moi.y }) }].sort((a, b) => a.y - b.y).map(a => a.c).join('');
    const fond = [def.loin, def.mi, def.sol].map(f => f ? f(fait) || '' : '').join('') + poses;
    const fermer = () => { plan.remove(); touche = clavier; };
    const aller = (x, y, a) => { fermer(); if (a) versActeur(a); else marcher(x, y); };
    const bandes = Array.from({ length: n }, (_, i) => {
      const bande = h('div', { class: 'bande', style: `width:${W * e}px;height:${HR * e}px;background:linear-gradient(${def.ciel[0]},${def.ciel[1]} 72%)` }, dessin(`<svg viewBox="${i * W} ${Y0} ${W} ${HR}" width="100%" height="100%" aria-hidden="true" stroke="${ENCRE}" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round">${i ? '<use href="#plan-lieu"/>' : `<g id="plan-lieu">${fond}</g>`}</svg>`));
      bande.addEventListener('click', ev => {
        const b = bande.getBoundingClientRect(), x = i * W + (ev.clientX - b.left) / e, y = Y0 + (ev.clientY - b.top) / e;
        const a = montres.map(q => [Math.hypot(q.x - x, (q.y - 40 - y) * .8), q]).sort((p, q) => p[0] - q[0])[0];
        if (a && a[0] < 26 / e) aller(0, 0, a[1]); else aller(x, y);
      });
      return bande;
    });
    /* Des noms seulement pour ceux que l'on cherche, et pour les gens du refuge. */
    const appelle = a => a.id === 'feuSoir' || a.el.classList.contains('appelle'), fin = bandes.map(() => [-1e3, -1e3]);
    montres.filter(a => appelle(a) || def.actives && GENS[a.id]).sort((a, b) => a.x - b.x).forEach(a => {
      const i = Math.min(n - 1, Math.floor(a.x / W)), nom = noms(a.nom || '').replace(/,.*/, ''), l = Math.max(44, nom.length * 7.4 + 18), x = borne((a.x - i * W) * e, l / 2 + 2, W * e - l / 2 - 2);
      const bas = fin[i][0] <= x - l / 2 ? 0 : fin[i][1] <= x - l / 2 ? 1 : -1;
      if (bas < 0) { bandes[i].append(h('button', { type: 'button', class: 'nom-plan sans-nom', 'aria-label': nom, style: `left:${borne((a.x - i * W) * e, 9, W * e - 9)}px;top:${(a.y - Y0 - 50) * e}px`, clic: ev => { ev.stopPropagation(); aller(0, 0, a); } })); return; } // plus de place pour le nom : un point
      fin[i][bas] = x + l / 2 + 4;
      const y = bas ? (a.y - Y0 - 118) * e - 24 : borne((a.y - Y0 + 10) * e, 0, HR * e - 26);
      bandes[i].append(h('button', { type: 'button', class: `nom-plan${appelle(a) ? ' appelle' : ''}`, style: `left:${x}px;top:${Math.max(0, y)}px;width:${l}px`, clic: ev => { ev.stopPropagation(); aller(0, 0, a); } }, nom));
    });
    const ici = Math.min(n - 1, Math.floor(m.moi.x / W)); bandes[ici].append(h('i', { class: 'ici', 'aria-hidden': 'true', style: `left:${(m.moi.x - ici * W) * e}px;top:${(m.moi.y - Y0 - 152) * e}px` }));
    const plan = h('div', { class: `plan${soir ? ' du-soir' : ''}${def.noir && !soir ? ' du-noir' : ''}`, role: 'dialog', 'aria-label': 'Tout le lieu' }, h('div', { class: 'tete-plan' }, h('button', { type: 'button', clic: fermer }, '← Revenir'), h('b', {}, 'Où veux-tu aller ?')), h('div', { class: 'bandes' }, bandes));
    m.cible = null; m.v = 0; m.elMoi.classList.remove('marche', 'court');
    app.append(plan); touche = k => k === 'Escape' && (fermer(), true);
  }
  /* Un acteur, dessiné dans le décor du plan, posé sur ses pieds. */
  function figure(a) {
    const k = (a.t || .6) * (a.plat ? 1 : ech(borne(a.y, SOL0 - 60, SOL1))), bas = a.bas ?? (CADRE[a.im] || [0, 0, 74])[2];
    return `<g transform="translate(${a.x} ${a.y - bas * k}) scale(${k})">${a.d ? a.d(fait) : DESSINS[a.im](a.o || {})}</g>`;
  }

  /* ---------- Parler ---------- */
  const visage = qui => qui === 'moi' ? monPortrait() : qui === 'chien' ? dessin(vignette('chienDebout', { c: ROBES[etat.chien.robe], langue: 1 }, 'portrait')) : qui === 'perle' ? dessin(vignette('lueur', {}, 'portrait')) : GENS[qui] ? dessin(portrait(qui)) : null;
  const NOMS = { ...NOMS_GAULE, ...NOMS_ROYAUME, ...NOMS_MOYENAGE, ...NOMS_ROIS, ...NOMS_REFUGE, oumi: 'Oumi', sira: 'Sira', tao: 'Tao', ines: 'Inès', maya: 'Maya', davo: 'Davo', perle: 'La perle' };
  /* lignes : [qui, texte] ou { choix: [[réponse, [lignes], souvenir, action]] }. Une action ferme le dialogue. */
  function parler(lignes, fin) {
    const p = m.panneau, mm = m; let i = 0;
    p.hidden = false; m.racine.classList.add('parle');
    const fermer = () => { p.hidden = true; m.racine.classList.remove('parle'); m.suite = null; if (fin) fin(); };
    const suite = () => {
      if (m !== mm || !p.isConnected) return;
      if (i >= lignes.length) { fermer(); return; }
      const l = lignes[i++];
      if (l.choix) {
        m.suite = null;
        p.replaceChildren(h('div', { class: 'choix-replique' }, l.choix.map(([rep, puis, souvenir, action]) => h('button', { type: 'button', clic: () => { if (souvenir) { etat.souvenirs[l.id] = souvenir; sauver(); } if (action) { fermer(); action(); return; } lignes = [...lignes.slice(0, i), ...puis, ...lignes.slice(i)]; suite(); } }, noms(rep)))));
        return;
      }
      const [qui, texte] = typeof l === 'string' ? ['', l] : l, v = visage(qui);
      m.suite = suite;
      p.replaceChildren(h('div', { class: `replique${v ? '' : ' seule'}` }, v, h('div', {}, qui && h('b', {}, qui === 'moi' ? etat.moi.nom : qui === 'chien' ? etat.chien.nom : NOMS[qui]), h('p', {}, noms(texte)))), h('button', { type: 'button', class: 'principal', clic: suite }, i < lignes.length ? 'Suite' : 'D\'accord'));
    };
    suite();
  }

  /* ---------- Agir ---------- */
  function interagir(a) {
    if (m.def.agir && m.def.agir(a)) return;
    if (a.id === 'feuSoir') { veiller(); return; }
    if (a.item) { m.s.sac.push(a.id); Son.ramasse(); const q = m.def.quetes.find(x => (x.prendre || []).includes(a.id)), n = manque(q).length; sauver(); dessiner(); noter1(a.pris || `${a.nom}. ${n ? `Encore ${n}.` : q.retour}`); return; }
    const q = quetePour(a.id);
    if (q) { lancer(q); return; }
    if (a.info) {
      const nouveau = !m.s.vus.includes(a.id); if (nouveau) { m.s.vus.push(a.id); if (a.tresor && !etat.tresors[a.id]) { etat.tresors[a.id] = 1; etat.pts += 1; } sauver(); Son.trouve(); }
      parler([['', `${a.tresor && nouveau ? 'Un trésor pour ton carnet ! ' : ''}${a.info[0]}. ${a.info[1]}`]], () => { dessiner(); const v = m.def.quetes.find(x => ouverte(x) && x.voir && !aVoir(x).length); if (v) finir(v); });
      return;
    }
    const d = typeof a.dit === 'function' ? a.dit(fait) : a.dit;
    parler(d || [['', 'Rien de plus à voir ici, pour le moment.']]);
  }
  function lancer(q) {
    if (q.prendre) {
      if (!accepte(q.id)) { parler(q.avant, () => { m.s.q[q.id] = 0; sauver(); dessiner(); }); return; }
      if (manque(q).length) { parler(q.encore || [[q.qui, `Il en manque encore ${manque(q).length}.`]]); return; }
      finir(q); return;
    }
    const lignes = accepte(q.id) && q.ep ? [] : q.avant || [], go = () => { if (q.ep) ouvrir(q); else finir(q); };
    if (lignes.length) parler(lignes, () => { if (q.ep) { m.s.q[q.id] = 0; sauver(); } go(); }); else go();
  }
  /* Une découverte ou un service rendu vaut un point de savoir. */
  function finir(q) { const avant = niveau(); m.s.q[q.id] = 1; if (!q.recit) etat.pts += 1; sauver(); Son.reussi(); if (q.apres) { dessiner(); parler(q.apres, apresQuete); } else apresQuete(); if (niveau() > avant) m.monte = true; }
  function apresQuete() { if (etat.perles.length < niveau() - 1) { entrer(m.id); return; } const f = m.def.teleporte && m.def.teleporte(fait, m.s); if (f) { m.moi.x = f[0]; m.moi.y = f[1]; m.chien.x = f[0] - 60; m.s.pos = [...f]; sauver(); } dessiner(); if (toutFait()) { Son.ambiance(m.def.sonSoir || m.def.son); } zoneAuto(); }
  function ouvrir(q) {
    const { id, c, s } = m, x = { n: q.ep, v: etat.finis[id] || 0 }, memo = s.memos[q.id] || (s.memos[q.id] = {});
    epreuve({ c, x, memo, retour: 'Revenir', quitter: () => entrer(id), monde: s, fait: () => { s.q[q.id] = 1; delete s.memos[q.id]; if (q.apres) s.dire = q.id; }, suite: () => entrer(id) });
  }
  function veiller() { const { id, s } = m; s.file = [...s.reprises, ...fileDuSoir(id)]; s.i = 0; s.memo = {}; sauver(); etape(id); }

  /* ---------- Le carnet ---------- */
  function carnet() {
    const l = quetes(), sac = [...new Set(m.s.sac)].filter(i => { const q = m.def.quetes.find(x => (x.prendre || []).includes(i)); return q && !fait(q.id); }), id = m.id;
    afficher('', h('div', { class: 'barre' }, h('button', { clic: () => entrer(id) }, '← Revenir')), h('h1', {}, 'Ton carnet'),
      h('h2', {}, 'À faire'), h('ul', { class: 'a-faire' }, toutFait() ? h('li', {}, 'T\'asseoir près du feu, pour la veillée.') : l.map(q => h('li', {}, noms(q.but)))),
      sac.length > 0 && [h('h2', {}, 'Dans ton sac'), h('ul', { class: 'a-faire' }, sac.map(i => h('li', {}, m.def.acteurs.find(a => a.id === i).nom)))],
      ...pagesPatients(), ...pagesTresors());
  }
  return { entrer, ouvrirPlan, parler: (l, fin) => parler(l, fin), get m() { return m; }, set vite(v) { vite = v; }, versActeur, marcher, quetes, piste, interagir };
})();
