/* L'ardoise : écrire au doigt, avec ou sans le modèle en cursive sous le trait. */
const POLICE = '"Playwrite FR Moderne"';
function creerArdoise(m, avecModele) {
  const HAUTEUR = 190, BASE = 118;
  const toile = document.createElement('canvas');
  toile.className = 'toile';
  toile.setAttribute('role', 'img');
  toile.setAttribute('aria-label', avecModele ? `Le mot ${m.mot} à repasser au doigt` : 'Ardoise pour écrire au doigt');
  const ctx = toile.getContext('2d');
  let traits = [], courant = null, largeur = 0;

  function modele() {
    ctx.textBaseline = 'alphabetic';
    let taille = 58;
    do { ctx.font = `${taille}px ${POLICE}, cursive`; taille -= 2; } while (ctx.measureText(m.mot).width > largeur - 24 && taille > 16);
    const x = (largeur - ctx.measureText(m.mot).width) / 2;
    ctx.fillStyle = '#c3cbc2';
    ctx.fillText(m.mot, x, BASE);
    // Les lettres pièges, en rouge clair : on redessine le mot entier, découpé, pour garder les liaisons.
    let avant = '';
    m.marque.split(/(\[[^\]]+\])/).filter(Boolean).forEach(s => {
      const lettres = s.replace(/[\[\]]/g, '');
      if (s[0] === '[') {
        const g = x + ctx.measureText(avant).width, l = ctx.measureText(avant + lettres).width - ctx.measureText(avant).width;
        ctx.save(); ctx.beginPath(); ctx.rect(g, 0, l, HAUTEUR); ctx.clip();
        ctx.fillStyle = '#eaa899'; ctx.fillText(m.mot, x, BASE); ctx.restore();
      }
      avant += lettres;
    });
  }
  function dessiner() {
    const e = window.devicePixelRatio || 1;
    largeur = toile.clientWidth;
    if (!largeur) return;
    toile.width = largeur * e; toile.height = HAUTEUR * e;
    ctx.setTransform(e, 0, 0, e, 0, 0);
    ctx.lineWidth = 1;
    for (let i = -4; i <= 2; i++) {
      ctx.strokeStyle = i === 0 ? '#8d7fc0' : '#dfe6ee';
      ctx.beginPath(); ctx.moveTo(0, BASE + i * 22 + .5); ctx.lineTo(largeur, BASE + i * 22 + .5); ctx.stroke();
    }
    if (avecModele) modele();
    ctx.strokeStyle = '#24407a'; ctx.lineWidth = 4; ctx.lineCap = ctx.lineJoin = 'round';
    traits.forEach(t => {
      ctx.beginPath(); ctx.moveTo(t[0][0] * largeur, t[0][1]);
      t.forEach(p => ctx.lineTo(p[0] * largeur, p[1]));
      if (t.length === 1) ctx.lineTo(t[0][0] * largeur + .1, t[0][1]);
      ctx.stroke();
    });
  }
  const point = e => { const r = toile.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, e.clientY - r.top]; };
  toile.addEventListener('pointerdown', e => {
    if (courant || toile.dataset.fige) return;
    e.preventDefault(); toile.setPointerCapture(e.pointerId);
    courant = { id: e.pointerId, trait: [point(e)] }; traits.push(courant.trait); dessiner();
  });
  toile.addEventListener('pointermove', e => { if (courant && e.pointerId === courant.id) { courant.trait.push(point(e)); dessiner(); } });
  ['pointerup', 'pointercancel'].forEach(n => toile.addEventListener(n, e => { if (courant && e.pointerId === courant.id) courant = null; }));
  new ResizeObserver(dessiner).observe(toile);
  if (document.fonts) document.fonts.load(`40px ${POLICE}`).then(dessiner, () => {});
  return {
    toile,
    estVide: () => !traits.length,
    annuler: () => { traits.pop(); dessiner(); },
    effacer: () => { traits = []; dessiner(); },
    figer: () => { toile.dataset.fige = '1'; }
  };
}
