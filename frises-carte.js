/* La carte des frises : recolle les morceaux d'une même zone, puis gère le déplacement, le zoom et le toucher.
 * Les données viennent de frises-cartes-france.js et frises-cartes-monde.js (voir outils/frises-cartes.py). */
const COULEURS = { bleu: '#4f7fb5', bleuclair: '#a9c4de', brique: '#c4694c', rose: '#dfa7a0', vert: '#7fa650', olive: '#a9a75c', jade: '#4f9a86', jadeclair: '#a3cdbf', violet: '#9a7db0', ocre: '#dcab4d', gris: '#a9a196', noir: '#5d5652' };
const CONTINENTS = { Europe: 'bleu', Asia: 'ocre', Africa: 'vert', 'North America': 'brique', 'South America': 'violet', Oceania: 'jade' };
const TERRE = '#eee4cd';

/* ---------- Géométrie ---------- */
function preparer(c) {
  if (c.pret) return c;
  c.pts = c.arcs.map(a => { const r = [[a[0], a[1]]]; for (let i = 2; i < a.length; i += 2) r.push([r[r.length - 1][0] + a[i], r[r.length - 1][1] + a[i + 1]]); return r.map(p => [p[0] / 10, p[1] / 10]); });
  const suite = l => l.map(p => `${p[0]} ${p[1]}`).join('L');
  c.formes = c.atomes.map(anneaux => anneaux.map(an => 'M' + an.map((i, n) => { const p = i >= 0 ? c.pts[i] : [...c.pts[~i]].reverse(); return suite(n ? p.slice(1) : p); }).join('L') + 'Z').join(''));
  c.traits = c.pts.map(p => 'M' + suite(p));
  c.pret = true; return c;
}
const surface = (c, atomes) => atomes.map(a => c.formes[a]).join('');
/* Le contour d'un groupe de morceaux : les traits qui ne servent qu'une fois. */
function contour(c, atomes) {
  const n = new Map();
  atomes.forEach(a => c.atomes[a].forEach(an => an.forEach(i => { const k = i < 0 ? ~i : i; n.set(k, (n.get(k) || 0) + 1); })));
  return [...n].filter(x => x[1] === 1).map(x => c.traits[x[0]]).join('');
}

/* ---------- La carte ---------- */
function creerCarte(boite, touche) {
  const NS = 'http://www.w3.org/2000/svg', s = (n, a = {}) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); return e; };
  const svg = s('svg', { class: 'carte-svg', role: 'img' }), defs = s('defs');
  defs.innerHTML = '<pattern id="gagne" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M1.5 0V7" stroke="#fff" stroke-width="2.6"/></pattern><pattern id="perdu" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M1.5 0V7" stroke="#a5432c" stroke-width="2.6"/></pattern>';
  const monde = s('g'), fond = s('g'), zones = s('g'), dessus = s('g'), textes = s('g', { class: 'noms' });
  monde.append(fond, zones, dessus); svg.append(defs, monde, textes); boite.append(svg);
  let c = null, etat = null, choisi = null, muet = false, L = 1, H = 1, k = 1, X = 0, Y = 0, anim = 0;
  const doux = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const chemin = (d, a) => s('path', { d, 'vector-effect': 'non-scaling-stroke', ...a });
  function mesurer() { const b = boite.getBoundingClientRect(); L = Math.max(1, b.width); H = Math.max(1, b.height); svg.setAttribute('viewBox', `0 0 ${L} ${H}`); }
  function placer() {
    if (!c) return;
    const kMin = Math.min(L / c.l, H / c.h) * .98, kMax = L / c.l * (c.pays ? 14 : 6);
    k = Math.min(kMax, Math.max(kMin, k));
    const mx = L / k, my = H / k;
    X = mx >= c.l ? (c.l - mx) / 2 : Math.min(c.l - mx, Math.max(0, X)); Y = my >= c.h ? (c.h - my) / 2 : Math.min(c.h - my, Math.max(0, Y));
    monde.setAttribute('transform', `scale(${k}) translate(${-X} ${-Y})`);
    defs.childNodes.forEach(p => p.setAttribute('patternTransform', `scale(${1 / k}) rotate(45)`));
    nommer();
  }
  /* On laisse à droite la place des boutons de zoom. */
  const cadrer = ([x0, y0, x1, y1], marge = 12, droite = 34) => { const l = x1 - x0 || 1, h = y1 - y0 || 1, z = Math.min((L - 2 * marge - droite) / l, (H - 2 * marge) / h); return { k: z, X: (x0 + x1) / 2 - (L - droite) / z / 2, Y: (y0 + y1) / 2 - H / z / 2 }; };
  function aller(v, vite) {
    cancelAnimationFrame(anim);
    if (vite || !doux) { k = v.k; X = v.X; Y = v.Y; placer(); return; }
    /* On glisse du centre et de la largeur actuels vers les nouveaux. */
    const a = { l: L / k, x: X + L / k / 2, y: Y + H / k / 2 }, b = { l: L / v.k, x: v.X + L / v.k / 2, y: v.Y + H / v.k / 2 }, t0 = performance.now();
    const pas = t => { const p = Math.min(1, (t - t0) / 520), e = p < .5 ? 2 * p * p : 1 - 2 * (1 - p) * (1 - p), l = a.l + (b.l - a.l) * e; k = L / l; X = a.x + (b.x - a.x) * e - l / 2; Y = a.y + (b.y - a.y) * e - H / k / 2; placer(); if (p < 1) anim = requestAnimationFrame(pas); };
    anim = requestAnimationFrame(pas);
  }
  const donnees = () => c.zones[etat.carte] || {};
  function vue() {
    const v = etat.vue, z = donnees();
    if (v === 'monde') return cadrer([0, 0, c.l, c.h * .9], 0, 0);
    if (v === 'ancien') return cadrer(c.vues.ancien, 6, 0);
    if (v === 'afrique') return cadrer([c.zones['1960'].nouveaux[1], c.zones['1960'].deja[1]].reduce((a, b) => [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])]));
    if (v === 'zones') return cadrer(Object.keys(z).filter(n => !/^[-+_]/.test(n)).map(n => z[n][3]).reduce((a, b) => [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])]), 16);
    const [x0, y0, x1, y1] = c.vues.hexagone, m = v === 'large' ? 110 : 0;
    return cadrer([x0 - m, y0 - m, x1 + m, y1 + m], 10, 0);
  }

  /* ---------- Noms, posés à l'écran pour garder une taille lisible ---------- */
  const large = (t, taille) => t.length * taille * .56;
  function nommer() {
    if (!etat || muet) { textes.replaceChildren(); return; }
    const pris = [], sortie = [], ecran = (x, y) => [(x - X) * k, (y - Y) * k];
    const libre = r => r[0] > 2 && r[2] < L - 2 && r[1] > 2 && r[3] < H - 2 && !pris.some(p => r[0] < p[2] && r[2] > p[0] && r[1] < p[3] && r[3] > p[1]);
    const ecrire = (x, y, t, classe, ancre = 'middle') => { const e = s('text', { x, y, class: classe, 'text-anchor': ancre }); e.textContent = t; sortie.push(e); };
    const ville = (n, p) => {
      const [x, y] = ecran(...p), w = large(n, 13); if (x < 0 || x > L || y < 0 || y > H) return;
      const places = [[x + 7, y + 4.5, 'start', [x + 6, y - 8, x + 9 + w, y + 8]], [x - 7, y + 4.5, 'end', [x - 9 - w, y - 8, x - 6, y + 8]], [x, y - 8, 'middle', [x - w / 2, y - 21, x + w / 2, y - 5]], [x, y + 18, 'middle', [x - w / 2, y + 6, x + w / 2, y + 22]]];
      const ok = places.find(q => libre(q[3]));
      sortie.push(s('circle', { cx: x, cy: y, r: 4, class: 'ville' })); pris.push([x - 4, y - 4, x + 4, y + 4]);
      if (ok) { ecrire(ok[0], ok[1], n, 'nom-ville', ok[2]); pris.push(ok[3]); }
    };
    if (etat.pays) {
      Object.keys(c.pays).map(a => c.pays[a]).sort((a, b) => (b[3][2] - b[3][0]) - (a[3][2] - a[3][0])).forEach(p => { const t = p[0], w = large(t, 12), l = (p[3][2] - p[3][0]) * k; if (l < w * .9 || (p[3][3] - p[3][1]) * k < 13) return; const [x, y] = ecran(...p[4]), r = [x - w / 2, y - 8, x + w / 2, y + 7]; if (libre(r)) { pris.push(r); ecrire(x, y + 4, t, 'nom-pays'); } });
      if (choisi && c.pays[choisi] && c.pays[choisi][6]) ville(c.pays[choisi][5], c.pays[choisi][6]);
    } else {
      etat.lieux.forEach(n => c.lieux[n] && ville(n, c.lieux[n]));
      const z = donnees();
      Object.keys(etat.zones).filter(n => z[n]).sort((a, b) => aire(z[b][3]) - aire(z[a][3])).forEach(n => {
        const nom = etat.zones[n][0], b = z[n][3], l = (b[2] - b[0]) * k, haut = (b[3] - b[1]) * k, taille = 14, mots = nom.split(' '), lignes = large(nom, taille) < l * .95 || mots.length < 2 ? [nom] : couper(mots), w = Math.max(...lignes.map(t => large(t, taille)));
        if (w > l * 1.05 || lignes.length * 16 > haut) return;
        const [x, y] = ecran(...z[n][2]);
        /* Le nom peut glisser un peu, mais son milieu reste toujours dans la zone. */
        for (const [dx, dy] of [[0, 0], [0, 20], [0, -20], [-40, 0], [40, 0], [0, 38], [0, -38], [-60, 18], [60, 18], [-60, -18], [60, -18], [-90, 0], [90, 0]]) { const h = lignes.length * 8, r = [x + dx - w / 2, y + dy - h - 1, x + dx + w / 2, y + dy + h + 1]; if (libre(r) && dansZone(z[n][0], X + (x + dx) / k, Y + (y + dy) / k)) { pris.push(r); lignes.forEach((t, i) => ecrire(x + dx, y + dy - h + 12.5 + i * 16, t, 'nom-zone')); break; } }
      });
    }
    textes.replaceChildren(...sortie);
  }
  const toile = document.createElement('canvas').getContext('2d'), traces = new Map();
  const dansZone = (at, x, y) => { if (!traces.has(at)) traces.set(at, new Path2D(surface(c, at))); return toile.isPointInPath(traces.get(at), x, y, 'evenodd'); };
  const aire = b => (b[2] - b[0]) * (b[3] - b[1]);
  const couper = m => { let mieux = [m.join(' ')], t = 1e9; for (let i = 1; i < m.length; i++) { const a = m.slice(0, i).join(' '), b = m.slice(i).join(' '), l = Math.max(a.length, b.length); if (l < t) { t = l; mieux = [a, b]; } } return mieux; };

  /* ---------- Dessin ---------- */
  function montrer(e, options = {}) {
    const neuve = c !== e.carteDonnees; c = preparer(e.carteDonnees); etat = e; choisi = null; muet = !!options.muet;
    if (neuve) {
      fond.replaceChildren(chemin(surface(c, c.atomes.map((_, i) => i)), { fill: TERRE, stroke: TERRE, 'stroke-width': .8, 'fill-rule': 'evenodd' }), chemin(contour(c, c.atomes.map((_, i) => i)), { fill: 'none', stroke: '#8f8468', 'stroke-width': .8 }));
      dessus.replaceChildren();
    }
    const g = s('g', { class: 'couche' }), z = donnees();
    const peindre = (nom, at, coul) => { const f = COULEURS[coul] || coul, p = s('g', { 'data-zone': nom, class: 'zone' }); p.append(chemin(surface(c, at), { fill: f, stroke: f, 'stroke-width': .9, 'fill-rule': 'evenodd' }), chemin(contour(c, at), { fill: 'none', stroke: '#3d342c', 'stroke-width': 1.1, class: 'bord' })); g.append(p); };
    if (e.pays) Object.keys(c.pays).forEach(a => peindre(a, c.pays[a][2], CONTINENTS[c.pays[a][1]] || 'gris'));
    else Object.keys(e.zones).forEach(n => z[n] && peindre(n, z[n][0], e.zones[n][1]));
    [['+', 'gagne'], ['-', 'perdu']].forEach(([n, motif]) => { if (z[n] && e.change && !muet) g.append(chemin(surface(c, z[n][0]), { fill: `url(#${motif})`, 'fill-rule': 'evenodd', class: 'rayures' }), chemin(contour(c, z[n][0]), { fill: 'none', stroke: '#fff', 'stroke-width': 2, class: 'rayures' }), chemin(contour(c, z[n][0]), { fill: 'none', stroke: '#3d342c', 'stroke-width': 1, class: 'rayures' })); });
    const eau = Object.keys(c.rivieres).map(r => chemin(c.rivieres[r], { fill: 'none', stroke: '#5d93b5', 'stroke-width': c.pays ? .9 : 1.5, class: 'rayures' }));
    const plus = [];
    if (c.france) plus.push(chemin(contour(c, c.france), { fill: 'none', stroke: '#fff', 'stroke-width': 3.4, class: 'rayures', opacity: .75 }), chemin(contour(c, c.france), { fill: 'none', stroke: '#25364a', 'stroke-width': 1.7, 'stroke-dasharray': '5 4', class: 'rayures' }));
    (e.route || []).forEach(r => { const d = courbe(c.routes[r]); plus.push(chemin(d, { fill: 'none', stroke: '#fff', 'stroke-width': 4.5, 'stroke-linecap': 'round', class: 'rayures', opacity: .8 }), chemin(d, { fill: 'none', stroke: '#a5432c', 'stroke-width': 2.4, 'stroke-dasharray': '7 5', class: 'rayures' })); });
    dessus.replaceChildren(...eau, ...plus);
    const vieilles = [...zones.children]; zones.append(g);
    if (doux && vieilles.length && !neuve && !options.vite) { g.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420, easing: 'ease-out' }); setTimeout(() => vieilles.forEach(v => v.remove()), 430); } else vieilles.forEach(v => v.remove());
    mesurer(); aller(vue(), neuve || options.vite);
    svg.setAttribute('aria-label', e.alt || 'Carte');
  }
  const courbe = p => { let d = `M${p[0]}`; for (let i = 0; i < p.length - 1; i++) { const a = p[i - 1] || p[i], b = p[i], q = p[i + 1], f = p[i + 2] || q; d += `C${b[0] + (q[0] - a[0]) / 6} ${b[1] + (q[1] - a[1]) / 6} ${q[0] - (f[0] - b[0]) / 6} ${q[1] - (f[1] - b[1]) / 6} ${q}`; } return d; };
  function choisir(nom, zoom) {
    choisi = nom; const derniere = zones.lastElementChild; if (!derniere) return;
    derniere.querySelectorAll('.zone').forEach(z => { const oui = z.dataset.zone === nom; z.classList.toggle('choisie', oui); if (oui) derniere.insertBefore(z, [...derniere.children].find(x => !x.classList.contains('zone')) || null); });
    const b = etat.pays ? c.pays[nom] && c.pays[nom][3] : donnees()[nom] && donnees()[nom][1];
    if (zoom && b) { const v = cadrer(b, 40), plein = L / c.l; v.k = Math.min(v.k, plein * 5); v.X = (b[0] + b[2]) / 2 - L / v.k / 2; v.Y = (b[1] + b[3]) / 2 - H / v.k / 2; aller(v); }
    else nommer();
  }

  /* ---------- Toucher : un doigt déplace, deux doigts agrandissent, un appui choisit ---------- */
  const doigts = new Map(); let bouge = false, ecart = 0;
  const la = e => { const b = svg.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  const grossir = (f, x, y) => { cancelAnimationFrame(anim); const px = X + x / k, py = Y + y / k; k *= f; const lim = Math.min(L / c.l * (c.pays ? 14 : 6), Math.max(Math.min(L / c.l, H / c.h) * .98, k)); k = lim; X = px - x / k; Y = py - y / k; placer(); };
  svg.addEventListener('pointerdown', e => { if (!doigts.size) bouge = false; doigts.set(e.pointerId, la(e)); if (doigts.size === 2) { const [a, b] = [...doigts.values()]; ecart = Math.hypot(a[0] - b[0], a[1] - b[1]); bouge = true; } });
  svg.addEventListener('pointermove', e => {
    if (!doigts.has(e.pointerId)) return;
    const p = la(e), a = doigts.get(e.pointerId);
    if (doigts.size === 1) { if (!bouge && Math.hypot(p[0] - a[0], p[1] - a[1]) < 8) return; if (!bouge) { bouge = true; try { svg.setPointerCapture(e.pointerId); } catch (x) { /* déjà relâché */ } } cancelAnimationFrame(anim); X -= (p[0] - a[0]) / k; Y -= (p[1] - a[1]) / k; doigts.set(e.pointerId, p); placer(); }
    else { doigts.set(e.pointerId, p); const [q, r] = [...doigts.values()], d = Math.hypot(q[0] - r[0], q[1] - r[1]); if (ecart) grossir(d / ecart, (q[0] + r[0]) / 2, (q[1] + r[1]) / 2); ecart = d; }
  });
  const lever = e => { doigts.delete(e.pointerId); ecart = 0; };
  svg.addEventListener('pointerup', lever); svg.addEventListener('pointercancel', lever); svg.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') lever(e); });
  svg.addEventListener('click', e => {
    if (bouge) { bouge = false; return; }
    const [x, y] = la(e), px = X + x / k, py = Y + y / k; touche(zoneA(e, px, py), px, py);
  });
  svg.addEventListener('wheel', e => { e.preventDefault(); const p = la(e); grossir(Math.exp(-e.deltaY / 400), p[0], p[1]); }, { passive: false });
  /* Un doigt est large : si l'on tombe à côté, on cherche tout autour. */
  function zoneA(e) {
    for (const r of [0, 7, 13, 20]) for (let i = 0; i < (r ? 8 : 1); i++) { const el = document.elementFromPoint(e.clientX + r * Math.cos(i * Math.PI / 4), e.clientY + r * Math.sin(i * Math.PI / 4)), z = el && el.closest && el.closest('.zone'); if (z && svg.contains(z)) return z.dataset.zone; }
    return null;
  }
  /* Le point est-il dans l'une de ces zones (y compris « + » et « - ») ? On tolère un doigt un peu à côté. */
  function dedans(noms, px, py) {
    const z = donnees(), at = noms.flatMap(n => etat.pays ? (c.pays[n] || [0, 0, []])[2] : (z[n] || [[]])[0]), p = new Path2D(surface(c, at));
    for (const r of [0, 6, 12]) for (let i = 0; i < (r ? 8 : 1); i++) if (toile.isPointInPath(p, px + r / k * Math.cos(i * Math.PI / 4), py + r / k * Math.sin(i * Math.PI / 4), 'evenodd')) return true;
    return false;
  }
  function eclairer(noms) {
    const z = donnees(), at = noms.flatMap(n => etat.pays ? (c.pays[n] || [0, 0, []])[2] : (z[n] || [[]])[0]);
    dessus.append(chemin(contour(c, at), { fill: 'none', stroke: '#fff', 'stroke-width': 7, class: 'rayures' }), chemin(contour(c, at), { fill: 'none', stroke: '#1f7a4d', 'stroke-width': 4, class: 'rayures' }));
  }
  new ResizeObserver(() => { if (!etat) return; const l = L, h = H; mesurer(); if (Math.abs(l - L) + Math.abs(h - H) > 1) aller(vue(), true); }).observe(boite);
  return { montrer, choisir, dedans, eclairer, zoom: f => { cancelAnimationFrame(anim); grossir(f, L / 2, H / 2); }, recadrer: () => aller(vue()), parler: () => { muet = false; nommer(); } };
}
