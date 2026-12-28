/* Dessins du refuge des grands nombres. Ils ne contiennent que des nombres et des textes fixes du jeu.
 * Les animaux viennent de memoire-dessins.js (DESSINS). */
const COULEURS = { pris: '#d9674a', libre: '#f8e3b4', croute: '#c98f4e', trait: '#43352b', vert: '#3a7552', clair: '#dcebdc' };
const svg = (vb, contenu, classe = '', titre = '') => `<svg viewBox="${vb}" class="${classe}" ${titre ? `role="img" aria-label="${titre}"` : 'aria-hidden="true"'} stroke="${COULEURS.trait}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">${contenu}</svg>`;
const mot = (x, y, t, taille = 18, plus = '') => `<text x="${x}" y="${y}" font-size="${taille}" text-anchor="middle" dominant-baseline="central" fill="#33403a" stroke="none" font-weight="bold" ${plus}>${t}</text>`;
/* Marges de chaque animal (demi-largeur, haut, bas), pour le cadrer au plus juste. */
const CADRES = { cerf: [90, -115, 95], flamant: [75, -95, 100], perroquet: [60, -65, 145], cheval: [100, -100, 75], elephant: [115, -80, 90], vache: [105, -75, 80], souris: [75, -40, 45], pieuvre: [85, -60, 95] };
function vignetteAnimal(nom, o = {}, classe = 'animal') {
  const [l, y1, y2] = CADRES[nom] || [85, -75, 65], c = Math.max(2 * l, y2 - y1);
  return `<svg viewBox="${-c / 2} ${(y1 + y2) / 2 - c / 2} ${c} ${c}" class="${classe}" aria-hidden="true" stroke="#43352b" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${DESSINS[nom](o)}</svg>`;
}

/* ---------- Tarte et carré ---------- */
const point = (r, angle) => [100 + r * Math.sin(angle), 100 - r * Math.cos(angle)].map(v => Math.round(v * 100) / 100);
function secteur(r, a1, a2) { // angles en tours
  const [x1, y1] = point(r, a1 * 2 * Math.PI), [x2, y2] = point(r, a2 * 2 * Math.PI);
  return `M100 100L${x1} ${y1}A${r} ${r} 0 ${a2 - a1 > .5 ? 1 : 0} 1 ${x2} ${y2}Z`;
}
/* `coupes` : positions des coups de couteau, en tours (0 = en haut) ; `prises` : numéros des parts coloriées. */
function tarte(coupes, prises, marques = 0) {
  let s = `<circle cx="100" cy="100" r="96" fill="${COULEURS.croute}"/><circle cx="100" cy="100" r="84" fill="${COULEURS.libre}"/>`;
  if (coupes.length > 1) coupes.forEach((c, i) => {
    const fin = i + 1 < coupes.length ? coupes[i + 1] : 1 + coupes[0];
    s += `<path d="${secteur(84, c, fin)}" fill="${prises.includes(i) ? COULEURS.pris : COULEURS.libre}" data-part="${i}"/>`;
  });
  else coupes.forEach(c => { const [x, y] = point(84, c * 2 * Math.PI); s += `<path d="M100 100L${x} ${y}"/>`; });
  for (let i = 0; i < marques; i++) { const [x, y] = point(90, i / marques * 2 * Math.PI); s += `<circle cx="${x}" cy="${y}" r="3.6" fill="${coupes.includes(i / marques) ? COULEURS.trait : '#fff'}" stroke-width="1.5"/>`; }
  return s;
}
const coupesEgales = n => Array.from({ length: n }, (_, i) => i / n);
const premiers = k => Array.from({ length: k }, (_, i) => i);
const FORMES_CARRE = { 2: [2, 1], 3: [3, 1], 4: [2, 2], 6: [3, 2], 8: [4, 2], 9: [3, 3], 10: [5, 2] };
/* vx, hy : coupes verticales et horizontales entre 0 et 1. */
function carre(vx, hy, prises, marques = 0) {
  const X = [0, ...vx, 1].map(v => 20 + v * 170), Y = [0, ...hy, 1].map(v => 20 + v * 170);
  let s = '';
  for (let j = 0; j + 1 < Y.length; j++) for (let i = 0; i + 1 < X.length; i++) {
    const n = j * (X.length - 1) + i;
    s += `<rect x="${X[i]}" y="${Y[j]}" width="${X[i + 1] - X[i]}" height="${Y[j + 1] - Y[j]}" fill="${prises.includes(n) ? COULEURS.pris : COULEURS.libre}" data-part="${n}"/>`;
  }
  for (let i = 1; i < marques; i++) {
    const p = 20 + i / marques * 170;
    s += `<circle cx="${p}" cy="9" r="5" fill="${vx.includes(i / marques) ? COULEURS.trait : '#fff'}" stroke-width="1.5"/><circle cx="9" cy="${p}" r="5" fill="${hy.includes(i / marques) ? COULEURS.trait : '#fff'}" stroke-width="1.5"/>`;
  }
  return s;
}
function figure(forme, n, k) {
  if (!forme) return svg('0 0 200 200', tarte(coupesEgales(n), premiers(k)), 'figure', `Tarte coupée en ${n} parts égales, ${k} coloriées`);
  const [c, l] = FORMES_CARRE[n];
  return svg('0 0 210 210', carre(coupesEgales(c).slice(1), coupesEgales(l).slice(1), premiers(k)), 'figure', `Carré coupé en ${n} parts égales, ${k} coloriées`);
}
/* Une seule part, avec le reste de la tarte en pointillé si `fantome`. */
const unePart = (n, fantome) => svg('0 0 200 200', (fantome ? `<circle cx="100" cy="100" r="84" fill="none" stroke="#a9b5aa" stroke-dasharray="4 6"/>` : '') + `<path d="${secteur(84, 0, 1 / n)}" fill="${COULEURS.pris}"/>`, 'figure', 'Une part de tarte');

/* ---------- Rectangle coupé en deux (multiplication par morceaux) ---------- */
function aire(a, b) {
  const d = Math.floor(b / 10) * 10, u = b - d, h = 62, h2 = 40;
  return svg('0 0 340 128', `<rect x="66" y="22" width="268" height="${h}" fill="#cfe3d2"/>${mot(200, 22 + h / 2, `${a} × ${d}`, 19)}<rect x="66" y="${22 + h}" width="268" height="${h2}" fill="#f8e3b4"/>${mot(200, 22 + h + h2 / 2, `${a} × ${u}`, 19)}${mot(200, 10, a, 16)}${mot(40, 22 + h / 2, d, 16)}${mot(40, 22 + h + h2 / 2, u, 16)}`, 'large', `Un rectangle de ${a} sur ${b}, coupé en ${d} et ${u}`);
}

/* ---------- Partager et grouper ---------- */
const OBJETS = {
  carotte: '<path d="M0 11Q-7-1-5-5H5Q7-1 0 11Z" fill="#ef8a3c"/><path d="M0-5V-11M-2-5L-5-10M2-5L5-10" stroke="#5e8f4a"/>',
  poisson: '<path d="M4 0L11-6V6Z" fill="#5a9ec4"/><ellipse cx="-2" cy="0" rx="8" ry="5.5" fill="#5a9ec4"/><circle cx="-6" cy="-1" r="1" fill="#43352b"/>',
  graine: '<path d="M0-9Q8 0 0 9Q-8 0 0-9Z" fill="#e9c35a"/>',
  os: '<path d="M-6-3H6a3 3 0 1 1 3 3a3 3 0 1 1-3 3H-6a3 3 0 1 1-3-3a3 3 0 1 1 3-3Z" fill="#fff"/>',
  pomme: '<circle r="8" cy="1" fill="#d6473b"/><path d="M0-7Q1-11 4-11" stroke="#5e8f4a"/>',
  noisette: '<ellipse cy="2" rx="7" ry="8" fill="#c98f4e"/><path d="M-8-1Q0-11 8-1Q0 3-8-1Z" fill="#7a4d2b"/>'
};
const objet = (nom, x, y, e = 1) => `<g transform="translate(${x} ${y}) scale(${e})" stroke-width="1.6">${OBJETS[nom]}</g>`;
/* Un tas en haut, les animaux en bas avec leur part. */
function dessinPartage(a, b, tours, c) {
  const [o, animal] = COMPTES[c], reste = a - tours * b, parLigne = 14;
  const lignes = Math.max(1, Math.ceil(a / parLigne)), haut = lignes * 25 + 12, pas = 340 / b, parCol = b > 4 ? 2 : 3, hautPart = Math.ceil(Math.floor(a / b) / parCol) * 21 + 10;
  let s = '';
  for (let i = 0; i < reste; i++) s += objet(o, 170 + (i % parLigne - (Math.min(parLigne, reste - Math.floor(i / parLigne) * parLigne) - 1) / 2) * 24, 15 + Math.floor(i / parLigne) * 25);
  const [l, y1, y2] = CADRES[animal] || [85, -75, 65], ech = Math.min(pas * .82 / (2 * l), 62 / (y2 - y1));
  for (let i = 0; i < b; i++) {
    const x = pas * (i + .5);
    s += `<g transform="translate(${x} ${haut + 30 - (y1 + y2) / 2 * ech}) scale(${ech})" stroke-width="4">${DESSINS[animal]({})}</g>`;
    s += `<rect x="${x - pas / 2 + 4}" y="${haut + 64}" width="${pas - 8}" height="${hautPart}" rx="8" fill="#fff" stroke="#cfd8cb"/>`;
    for (let k = 0; k < tours; k++) s += objet(o, x + (k % parCol - (parCol - 1) / 2) * 22, haut + 79 + Math.floor(k / parCol) * 21, .85);
  }
  return svg(`0 0 340 ${haut + 68 + hautPart}`, s, 'large', `${a} à partager entre ${b}`);
}
/* Les mêmes objets, entourés par paquets de b. */
function dessinGroupes(a, b, faits, c) {
  const [o] = COMPTES[c], parLigne = Math.max(1, Math.floor(340 / (b * 22 + 12))), larg = b * 22 + 12, n = Math.ceil(a / b);
  let s = '';
  for (let g = 0; g < n; g++) {
    const ligne = Math.floor(g / parLigne), x = (340 - parLigne * larg) / 2 + (g % parLigne) * larg, y = ligne * 38, plein = (g + 1) * b <= a;
    if (g < faits && plein) s += `<rect x="${x + 3}" y="${y + 3}" width="${larg - 6}" height="32" rx="14" fill="${COULEURS.clair}" stroke="${COULEURS.vert}"/>`;
    for (let k = 0; k < Math.min(b, a - g * b); k++) s += objet(o, x + 17 + k * 22, y + 19);
  }
  return svg(`0 0 340 ${Math.ceil(n / parLigne) * 38 + 2}`, s, 'large', `${a} à ranger par paquets de ${b}`);
}

/* ---------- Schémas ---------- */
function barre(n, tout, part, k) {
  const l = 320 / n;
  let s = mot(170, 12, tout, 18) + '<path d="M10 34V26H330V34" fill="none" stroke-width="2"/>';
  for (let i = 0; i < n; i++) s += `<rect x="${10 + i * l}" y="38" width="${l}" height="42" fill="${i < k ? COULEURS.pris : COULEURS.libre}" fill-opacity="${i < k ? .55 : 1}"/>${mot(10 + (i + .5) * l, 60, part, 17)}`;
  return svg('0 0 340 84', s, 'large', `Une barre coupée en ${n} parts égales`);
}
const famille = (p, a, b) => svg('0 0 300 132', `<path d="M150 34L70 100M150 34L230 100M96 104H204" fill="none" stroke="#a9b5aa"/><circle cx="150" cy="30" r="27" fill="#f8e3b4"/><circle cx="66" cy="104" r="25" fill="#cfe3d2"/><circle cx="234" cy="104" r="25" fill="#cfe3d2"/>${mot(150, 31, p, 22)}${mot(66, 105, a, 22)}${mot(234, 105, b, 22)}${mot(150, 90, '×', 20)}`, 'moyen', `La famille ${p}, ${a}, ${b}`);
function deuxMorceaux(a, b, reponses) {
  const x = Calculs.couperDividende(a, b), y = a - x, r = (v, cx) => mot(cx, 104, reponses ? `÷ ${b} = ${v / b}` : `÷ ${b}`, 17);
  return svg('0 0 340 118', `<path d="M170 32L92 56M170 32L248 56" fill="none"/><rect x="130" y="4" width="80" height="30" rx="10" fill="#fff"/>${mot(170, 20, a, 19)}<rect x="42" y="54" width="100" height="34" rx="10" fill="#cfe3d2"/>${mot(92, 72, x, 19)}<rect x="198" y="54" width="100" height="34" rx="10" fill="#f8e3b4"/>${mot(248, 72, y, 19)}${r(x, 92)}${r(y, 248)}`, 'large', `${a}, c'est ${x} et ${y}`);
}

/* ---------- Le pré du refuge : chaque étape finie y amène un animal ---------- */
const PLACES = {
  oiseau: [70, 62, .4], hibou: [252, 96, .4], perroquet: [716, 82, .4], cerf: [110, 172, .52], elephant: [345, 160, .5], zebre: [470, 166, .5], cheval: [585, 172, .5], vache: [690, 212, .48],
  renard: [70, 262, .45], chien: [175, 268, .45], mouton: [285, 256, .5], cochon: [385, 262, .5], flamant: [488, 262, .5], canard: [590, 298, .45], grenouille: [700, 306, .5],
  poule: [50, 352, .5], lapin: [130, 352, .5], herisson: [215, 362, .5], chat: [300, 352, .5], ecureuil: [385, 352, .5], tortue: [475, 368, .5], souris: [560, 380, .5]
};
function pre(presents) {
  const d = (nom, x, y, e, o = {}) => `<g transform="translate(${x} ${y}) scale(${e})">${DESSINS[nom](o)}</g>`;
  let s = `<rect width="780" height="410" fill="#d8edf3" stroke="none"/><path d="M0 130Q160 60 330 118T780 100V410H0Z" fill="#cfe3bb" stroke="none"/><path d="M0 220Q240 170 480 214T780 200V410H0Z" fill="#b9d6a0" stroke="none"/><path d="M500 330Q520 268 660 276Q800 280 790 330Q780 352 640 350Q500 352 500 330Z" fill="#9bd3e6" stroke="#7bb8cc" stroke-width="3"/>`;
  s += d('soleil', 700, 40, .42) + d('nuage', 170, 36, .5) + d('nuage', 470, 44, .6) + d('pommier', 252, 104, .75) + d('acacia', 640, 96, .55) + d('barriere', 60, 214, .5) + d('fleur', 330, 306, .35) + d('fleur', 24, 304, .35, { c: '#e88aa0' }) + d('roseaux', 762, 270, .5);
  ETAPES.filter(e => presents.includes(e.id)).sort((a, b) => PLACES[a.animal][1] - PLACES[b.animal][1]).forEach(e => { s += d(e.animal, ...PLACES[e.animal]); });
  return `<svg viewBox="0 0 780 410" class="pre" role="img" aria-label="Le pré du refuge" stroke="#43352b" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${s}</svg>`;
}
