/* Dessins des meubles et des pièces (SVG). Chaque meuble tient dans une case de 100 × 100.
 * [dessin, x de l'image, y de l'image] : l'endroit où se pose l'image-mémoire. */
const T = 'stroke="#4a3b2a" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
const MEUBLES = {
  porte: [`<rect x="24" y="6" width="52" height="88" rx="4" fill="#b9794a" ${T}/><rect x="32" y="15" width="36" height="28" rx="2" fill="#d79c6c" ${T}/><circle cx="67" cy="56" r="3.5" fill="#f4d35e" ${T}/>`, 48, 78],
  fenetre: [`<rect x="16" y="8" width="68" height="66" rx="4" fill="#bfe3f5" ${T}/><path d="M50 8V74M16 40H84" ${T} fill="none"/><rect x="10" y="74" width="80" height="9" rx="3" fill="#fff" ${T}/>`, 50, 58],
  tableau: [`<path d="M50 2L34 16M50 2L66 16" ${T} fill="none"/><rect x="12" y="16" width="76" height="66" rx="3" fill="#c99b4f" ${T}/><rect x="21" y="25" width="58" height="48" fill="#fffaf0" ${T}/>`, 50, 50],
  horloge: [`<circle cx="50" cy="34" r="27" fill="#fff" ${T}/><path d="M50 34V17M50 34L62 40" ${T} fill="none"/><circle cx="50" cy="34" r="2.5" fill="#4a3b2a"/>`, 50, 80],
  etagere: [`<rect x="6" y="70" width="88" height="10" rx="2" fill="#c08a58" ${T}/><path d="M20 80V92L32 80M80 80V92L68 80" ${T} fill="none"/><rect x="10" y="38" width="8" height="32" fill="#e07a5f" ${T}/><rect x="18" y="44" width="8" height="26" fill="#81b29a" ${T}/>`, 60, 51],
  lampe: [`<path d="M50 0V14" ${T}/><path d="M34 14H66L82 42H18Z" fill="#f4a259" ${T}/><path d="M28 44H72L84 92H16Z" fill="#fff6c9" opacity=".75"/>`, 50, 69],
  miroir: [`<ellipse cx="50" cy="48" rx="36" ry="43" fill="#d8a84e" ${T}/><ellipse cx="50" cy="48" rx="28" ry="35" fill="#e9f6fb" ${T}/>`, 50, 49],
  cage: [`<path d="M14 92V44a36 36 0 0 1 72 0V92Z" fill="#fffbe8" ${T}/><path d="M32 92V16M68 92V16" stroke="#b79a4b" stroke-width="2"/><circle cx="50" cy="5" r="4" fill="none" ${T}/>`, 50, 60],
  portemanteau: [`<rect x="8" y="12" width="84" height="12" rx="4" fill="#b9794a" ${T}/><path d="M22 24v10q0 6 7 5M50 24v10q0 6 7 5M78 24v10q0 6 7 5" fill="none" ${T}/>`, 50, 66],
  guirlande: [`<path d="M2 10Q50 44 98 10" fill="none" ${T}/><path d="M14 17l14 7-10 14ZM40 26l18 0-9 16ZM72 24l14-7-4 21Z" fill="#e07a5f" ${T}/>`, 50, 70],
  pharmacie: [`<rect x="22" y="46" width="56" height="48" rx="4" fill="#fff" ${T}/><path d="M50 58V82M38 70H62" stroke="#d1495b" stroke-width="7" stroke-linecap="round"/>`, 50, 25],
  comptoir: [`<rect x="4" y="52" width="92" height="10" rx="3" fill="#e8c08d" ${T}/><rect x="10" y="62" width="80" height="32" fill="#c98f5a" ${T}/><path d="M37 62V94M63 62V94" ${T}/>`, 50, 32],
  chaise: [`<path d="M28 8V94M28 58H74V94" fill="none" stroke="#8a5a34" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><rect x="24" y="56" width="54" height="10" rx="4" fill="#e07a5f" ${T}/>`, 53, 37],
  tapis: [`<ellipse cx="50" cy="68" rx="46" ry="25" fill="#d1495b" ${T}/><ellipse cx="50" cy="68" rx="34" ry="16" fill="#f3b5a5" ${T}/>`, 50, 56],
  plante: [`<path d="M50 62Q20 58 12 34Q40 34 50 62Q60 34 88 34Q80 58 50 62Z" fill="#6a994e" ${T}/><path d="M32 62H68L62 94H38Z" fill="#c8693f" ${T}/>`, 50, 26],
  panier: [`<path d="M22 54a28 36 0 0 1 56 0" fill="none" ${T}/><path d="M8 54H92L82 94H18Z" fill="#d9a95f" ${T}/><path d="M14 68H86M17 81H83" stroke="#a87832" stroke-width="2.5"/>`, 50, 41],
  lit: [`<rect x="4" y="54" width="92" height="28" rx="6" fill="#8ecae6" ${T}/><rect x="8" y="44" width="28" height="18" rx="6" fill="#fff" ${T}/><path d="M10 82V94M90 82V94" ${T}/>`, 60, 36],
  aquarium: [`<rect x="8" y="22" width="84" height="66" rx="8" fill="#e8f8fd" ${T}/><path d="M9 38Q28 30 50 38T91 38V80q0 7-7 7H16q-7 0-7-7Z" fill="#7cc6de"/><path d="M12 87Q50 74 88 87Z" fill="#ecd08f"/>`, 50, 60],
  coffre: [`<path d="M8 60V52q0-14 14-14H78q14 0 14 14v8Z" fill="#b9794a" ${T}/><rect x="8" y="60" width="84" height="34" rx="3" fill="#9a5f36" ${T}/><rect x="42" y="54" width="16" height="17" rx="3" fill="#f4d35e" ${T}/>`, 50, 20],
  tabouret: [`<path d="M32 60L24 94M68 60L76 94M29 78H71" fill="none" stroke="#8a5a34" stroke-width="6" stroke-linecap="round"/><ellipse cx="50" cy="56" rx="32" ry="10" fill="#81b29a" ${T}/>`, 50, 34],
  balance: [`<rect x="12" y="50" width="76" height="9" rx="4" fill="#dfe7ea" ${T}/><path d="M26 59H74L84 94H16Z" fill="#9fb8c2" ${T}/><circle cx="50" cy="77" r="12" fill="#fff" ${T}/><path d="M50 77L57 70" ${T}/>`, 50, 30],
  coussin: [`<path d="M10 56Q50 40 90 56Q98 74 90 92Q50 100 10 92Q2 74 10 56Z" fill="#cdb4db" ${T}/><path d="M22 66Q50 56 78 66" fill="none" stroke="#9d7fb3" stroke-width="2.5"/>`, 50, 42],
  evier: [`<path d="M66 40V16q0-10-11-10T44 18" fill="none" stroke="#8fa3ad" stroke-width="6" stroke-linecap="round"/><path d="M6 46H94L84 80q-2 8-10 8H26q-8 0-10-8Z" fill="#fff" ${T}/>`, 48, 58],
  bureau: [`<rect x="4" y="54" width="92" height="9" rx="2" fill="#c08a58" ${T}/><path d="M12 63V94M88 63V94" ${T}/><rect x="56" y="63" width="32" height="20" fill="#d9a877" ${T}/><circle cx="72" cy="73" r="2.5" fill="#4a3b2a"/>`, 44, 34],
  cheminee: [`<rect x="10" y="20" width="80" height="74" fill="#c8745a" ${T}/><rect x="4" y="12" width="92" height="12" rx="2" fill="#8a5a34" ${T}/><path d="M26 94V60a24 20 0 0 1 48 0V94Z" fill="#4a3b2a" ${T}/>`, 50, 74],
  echelle: [`<path d="M32 4L24 94M68 4L76 94M31 22H69M29 42H71M28 62H72M26 82H74" fill="none" stroke="#a87032" stroke-width="6" stroke-linecap="round"/>`, 50, 28],
  piano: [`<rect x="6" y="42" width="88" height="52" rx="3" fill="#5b4636" ${T}/><rect x="10" y="62" width="80" height="14" fill="#fff" ${T}/><path d="M23 62V70M36 62V70M50 62V70M63 62V70M76 62V70" stroke="#222" stroke-width="5"/>`, 50, 23]
};

const NS = 'http://www.w3.org/2000/svg';
function svgEl(nom, attrs, parent) {
  const e = document.createElementNS(NS, nom);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}

/* Un meuble dans une case ; `image` est l'emoji posé dessus ('' = rien). */
function dessinerMeuble(parent, nom, x, y, taille, image) {
  const [dessin, ix, iy] = MEUBLES[nom];
  const g = svgEl('g', { transform: `translate(${x} ${y}) scale(${taille / 100})` }, parent);
  g.innerHTML = dessin; // dessins fixes ci-dessus, jamais du texte saisi
  if (image) {
    const t = svgEl('text', { x: ix, y: iy, 'font-size': 38, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, g);
    t.textContent = image;
  }
  return g;
}

/* La pièce entière. `etat(place)` renvoie { image, actif } pour chaque emplacement. */
function dessinerPiece(piece, etat, auClic) {
  const n = 1 + Math.max(...piece.mots.map(m => m.place));
  const rangs = Math.ceil(n / 3), pas = 112, H = rangs * pas + 14;
  const svg = svgEl('svg', { viewBox: `0 0 340 ${H}`, class: 'scene', role: 'img', 'aria-label': piece.nom });
  svgEl('rect', { width: 340, height: H, rx: 14, fill: piece.mur }, svg);
  const ySol = Math.ceil(rangs / 2) * pas + 4;
  svgEl('path', { d: `M0 ${ySol}H340V${H - 14}q0 14-14 14H14q-14 0-14-14Z`, fill: piece.sol }, svg);
  for (let i = 0; i < n; i++) {
    const rang = Math.floor(i / 3), seul = rang === rangs - 1 ? n - rang * 3 : 3;
    const x = (340 - seul * 108) / 2 + (i % 3) * 108 + 6, y = 8 + rang * pas;
    const { image, actif } = etat(i);
    if (actif) svgEl('rect', { x: x - 4, y: y - 3, width: 104, height: 108, rx: 12, fill: '#fff', opacity: .75, stroke: '#c8553d', 'stroke-width': 4 }, svg);
    const g = dessinerMeuble(svg, piece.meubles[i], x, y + 2, 96, image);
    if (auClic) {
      g.style.cursor = 'pointer';
      svgEl('rect', { width: 100, height: 100, fill: 'transparent' }, g);
      g.addEventListener('click', () => auClic(i));
    }
  }
  return svg;
}
