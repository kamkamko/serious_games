/* Une activité ouverte depuis « La soigneuse des siècles » (siecles-refuge.js), dans un cadre plein écran.
 * L'aventure ouvre par exemple orthographe.html?mission=suite ; l'activité lui répond par messages :
 *   Mission.eclat(v)  une réponse juste : la perle reprend un peu de lumière (v : autour de 1 pour un vrai exercice) ;
 *   Mission.sortir()  revenir au refuge.
 * mission=suite : aller droit au travail, sans page d'accueil ; choix : la liste de l'activité ; parents : sa page de suivi.
 * Ouverte toute seule, une activité renvoie au jeu, sauf avec ?seul (essais) ou un lien « #partie » venu d'un autre appareil. */
const Mission = (() => {
  const q = new URLSearchParams(location.search), mode = q.get('mission'), cadre = window.parent !== window;
  const actif = cadre && ['suite', 'choix', 'parents'].includes(mode);
  let commence = false;
  if (!cadre && !q.has('seul') && !/^#partie/.test(location.hash)) location.replace('index.html');
  const dire = m => { if (cadre) window.parent.postMessage(m, '*'); };
  const sortir = () => dire('mission:fermer');
  /* Les liens vers l'accueil du dépôt ramènent au refuge. */
  document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[href="index.html"]'); if (a && cadre) { e.preventDefault(); sortir(); } });
  const heroine = () => { try { const a = JSON.parse(localStorage.getItem(Parties.cle('soigneuse-siecles-v1'))); return a && a.moi && typeof a.moi.nom === 'string' && /^[\p{L}][\p{L}' -]{0,13}$/u.test(a.moi.nom) ? a.moi.nom : ''; } catch (e) { return ''; } };
  return {
    actif, mode: actif ? mode : null, sortir, nom: heroine(),
    eclat: v => { if (actif || cadre) dire(`mission:eclat:${v}`); },
    /* À appeler en tête de l'accueil d'une activité : vrai s'il faut plutôt rentrer au refuge. */
    rentrer: () => { if (!actif || mode === 'choix' || !commence) return false; sortir(); return true; },
    /* Au démarrage : le travail à faire, la page des parents ou l'accueil. */
    lancer({ suite, parents, accueil }) { commence = true; if (mode === 'parents' && actif) parents(); else if (mode === 'suite' && actif) suite(); else accueil(); }
  };
})();
