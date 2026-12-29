/* « La soigneuse des siècles » : les frises du temps, ouvertes par-dessus l'aventure.
 * La page frises.html s'affiche dans un cadre plein écran (Cadre, siecles-refuge.js).
 * Chaque date trouvée dans un défi des frises compte un point de savoir, une seule fois (etat.frises). */
const Frises = (() => {
  /* Où chaque époque s'ouvre sur les frises, d'après son nom dans EPOQUES. */
  const TEMPS = {
    'Préhistoire': ['monde', -3000, 'Le monde vers 3000 av. J.-C., quand la Préhistoire se termine'],
    'Gaule romaine': ['france', 150, 'La Gaule vers 150, puis avant et après'],
    'Royaume de France': ['france', 1223, 'La France en 1223, puis avant et après'],
    'Moyen Âge': ['france', 1180, 'La France vers 1180, puis avant et après'],
    'Temps des rois': ['france', 1715, 'La France en 1715, puis avant et après'],
    'Grandes explorations': ['monde', 1492, 'Le monde en 1492, puis avant et après'],
    '1789': ['france', 1789, 'La France en 1789, puis avant et après']
  };
  const lire = () => { try { return JSON.parse(localStorage.getItem(Parties.cle('frises-temps-v1'))) || {}; } catch (e) { return {}; } };
  const compte = (o, nom) => o && typeof o === 'object' && o[nom] && typeof o[nom] === 'object' ? Object.keys(o[nom]).length : 0;
  let gain = 0;
  /* Lire les frises donne aussi un peu de lumière à la perle ; leurs points viennent de recolter(). */
  const ouvrir = (nom, an, fin) => Cadre.ouvrir(`frises.html#aventure-${nom}${an === undefined ? '' : `-${an}`}`, 'Les frises du temps', { eclat: v => Refuge.lumiere('savoirs', v, false), fin });

  /* Les dates trouvées depuis la dernière fois deviennent des points. */
  function recolter() {
    const su = lire().su, n = Math.min(60, compte(su, 'france') + compte(su, 'monde')), plus = n - etat.frises;
    if (plus > 0) { etat.pts += plus; etat.frises = n; gain += plus; sauver(); }
  }
  const merci = () => { const g = gain; gain = 0; return g ? h('p', { class: 'carte', role: 'status' }, `Sur les frises, tu as trouvé ${pluriel(g, 'nouvelle date', 'nouvelles dates')} : ${pluriel(g, 'point', 'points')} de savoir en plus.`) : null; };
  const bouton = (E, fin) => { const t = TEMPS[E.nom]; return t ? h('button', { class: 'second vers-frise', clic: () => ouvrir(t[0], t[1], fin) }, h('b', {}, 'Voir cette époque sur la frise'), h('small', {}, t[2])) : null; };
  function deux(fin) {
    const vues = lire().vues, un = (nom, titre, total) => { const v = vues && Array.isArray(vues[nom]) ? vues[nom].length : 0; return h('button', { clic: () => ouvrir(nom, undefined, fin) }, h('b', {}, titre), h('small', {}, v ? `${pluriel(v, 'étape lue', 'étapes lues')} sur ${total}` : `${total} étapes à découvrir`)); };
    return h('div', { class: 'deux-frises' }, un('france', 'La France', 27), un('monde', 'Le monde', 22));
  }
  return { bouton, deux, recolter, merci };
})();
