/* Le curseur des réponses écrites : revenir sur une lettre ou un chiffre sans effacer la suite.
 * On touche l'endroit à corriger, ou on s'y rend avec ← et →. Partagé par tous les claviers du jeu. */
const Curseur = (() => {
  /* L'endroit exact où le doigt s'est posé : au moment du clic, le navigateur le décale parfois d'une demi-lettre. */
  let doigt = null;
  document.addEventListener('pointerdown', e => { doigt = [e.clientX, e.clientY]; }, true);
  /* lire() et ecrire(texte) : la réponse ; maj() : la redessiner ; max : longueur permise ; propre(texte) : nettoyer après une frappe ;
   * cle() : la case choisie, pour repartir à la fin quand elle change ; ferme() : vrai quand on ne peut plus écrire. */
  function creer({ lire, ecrire, maj, max = 99, propre = t => t, cle = () => 0, ferme = () => false }) {
    let pos = 0, connu = null, ou = null;
    const caler = () => { if (cle() !== ou || lire() !== connu) { ou = cle(); connu = lire(); pos = [...connu].length; } return [...connu]; };
    const noter = (texte, p) => { ecrire(texte); connu = lire(); pos = Math.max(0, p); maj(); };
    const ed = {
      taper(c) {
        if (ferme()) return;
        const l = caler(); if (l.length >= max) return;
        const apres = l.slice(pos), t = propre(l.slice(0, pos).join('') + c + apres.join(''));
        noter(t, [...t].length - apres.length);
      },
      effacer() { if (ferme()) return; const l = caler(); if (pos) noter([...l.slice(0, pos - 1), ...l.slice(pos)].join(''), pos - 1); },
      supprimer() { if (ferme()) return; const l = caler(); if (pos < l.length) noter([...l.slice(0, pos), ...l.slice(pos + 1)].join(''), pos); },
      aller(p) { const l = caler(); pos = Math.max(0, Math.min(l.length, p)); maj(); },
      bouger(d) { caler(); ed.aller(pos + d); },
      position() { caler(); return pos; },
      /* Écrit la réponse dans `el`, une boîte par lettre, avec le curseur. `format` peut ajouter des espaces entre les chiffres, `classe(i)` colorer une lettre. */
      peindre(el, { format = t => t, classe = () => '' } = {}) {
        const l = caler(), boite = document.createElement('span'); boite.className = 'ecrit';
        let i = 0;
        for (const c of format(l.join(''))) {
          if (c === l[i]) {
            const s = document.createElement('span'); s.textContent = c; s.dataset.l = i;
            s.className = classe(i) + (i === pos ? ' curseur-avant' : ''); boite.append(s); i++;
          } else if (boite.lastChild) boite.lastChild.append(c);
        }
        if (pos >= l.length) { const f = document.createElement('i'); f.className = 'curseur'; boite.append(f); }
        el.replaceChildren(boite);
      },
      /* Le doigt : le curseur va au bord de lettre le plus proche. */
      placer(ev, el = ev.currentTarget) {
        if (!ev.detail) return; // bouton pressé au clavier : pas d'endroit touché
        const [x0, y0] = doigt && Math.hypot(doigt[0] - ev.clientX, doigt[1] - ev.clientY) < 30 ? doigt : [ev.clientX, ev.clientY];
        let mieux = Infinity, ici = pos;
        el.querySelectorAll('[data-l]').forEach(s => {
          const r = s.getBoundingClientRect(), dy = Math.max(r.top - y0, y0 - r.bottom, 0), i = Number(s.dataset.l);
          [[r.left, i], [r.right, i + 1]].forEach(([x, p]) => { const d = dy * 1000 + Math.abs(x0 - x); if (d < mieux) { mieux = d; ici = p; } });
        });
        ed.aller(ici);
      },
      brancher(el) { el.addEventListener('click', ev => ed.placer(ev, el)); return el; }
    };
    return ed;
  }
  /* Les touches ← et → d'un clavier, à l'écran puis sur un vrai clavier. */
  const fleches = ed => [['←', 'Aller à gauche', -1], ['→', 'Aller à droite', 1]].map(([t, nom, d]) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'curseur-touche'; b.textContent = t; b.setAttribute('aria-label', nom); b.addEventListener('click', () => ed.bouger(d));
    return b;
  });
  const touche = (ed, k) => {
    if (k === 'ArrowLeft') ed.bouger(-1); else if (k === 'ArrowRight') ed.bouger(1);
    else if (!ed.supprimer) return false;
    else if (k === 'Delete') ed.supprimer(); else if (k === 'Home') ed.aller(0); else if (k === 'End') ed.aller(999); else return false;
    return true;
  };
  /* Un nombre ne garde pas de zéro devant : « 0 » puis « 5 » donne « 5 ». */
  const nombre = t => t.replace(/^0+(?=\d)/, '');
  return { creer, fleches, touche, nombre };
})();
