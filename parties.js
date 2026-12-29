/* Une partie par joueur, commune à l'aventure et à toutes ses activités. On la choisit sur l'écran d'ouverture.
 * Effacer une partie remet tout à zéro, pour ce joueur seulement.
 *
 * Pour qu'un jeu en profite :
 *   1. charger ce fichier avant le jeu : <script src="parties.js"></script>
 *   2. const CLE = Parties.cle('ma-cle-v1');   // au lieu de const CLE = 'ma-cle-v1'
 *   3. ajouter la clé et le nom du jeu dans JEUX, ci-dessous.
 *
 * La première partie garde la clé d'origine : ce qui était déjà enregistré reste là. Les suivantes ajoutent « @id ». */
const Parties = (() => {
  const REGISTRE = 'parties-v1', MAX = 6;
  const JEUX = { 'soigneuse-siecles-v1': 'La soigneuse des siècles', 'naturaliste-memoire-v1': 'L\'œil de la naturaliste', 'veterinaire-en-herbe-save': 'Vétérinaire en Herbe', 'refuge-nombres-v1': 'Le refuge des grands nombres', 'clinique-memoire-v1': 'La clinique de la mémoire', 'aventuriers-temps-v1': 'Les Aventuriers du Temps', 'expedition-temps-v1': 'L\'expédition du temps', 'gazette-refuge-v1': 'La gazette du refuge', 'frises-temps-v1': 'Les frises du temps' };
  const lire = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const ecrire = (k, v) => { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } };
  const oter = k => { try { localStorage.removeItem(k); } catch (e) { /* rien à effacer */ } };
  const nomPropre = t => String(t || '').replace(/\s+/g, ' ').trim().slice(0, 16);
  function registre() {
    let r = null; try { r = JSON.parse(lire(REGISTRE)); } catch (e) { /* registre illisible : on repart de la première partie */ }
    const liste = r && Array.isArray(r.liste) ? r.liste.filter((p, i, l) => p && typeof p.id === 'string' && /^[a-z0-9]{0,8}$/.test(p.id) && l.findIndex(x => x && x.id === p.id) === i).map(p => ({ id: p.id, nom: nomPropre(p.nom) || 'Partie' })).slice(0, MAX) : [];
    if (!liste.length) liste.push({ id: '', nom: 'Partie 1' });
    return { liste, actif: r && liste.some(p => p.id === r.actif) ? r.actif : liste[0].id };
  }
  const garder = r => ecrire(REGISTRE, JSON.stringify(r));
  const cleDe = (base, id) => id ? `${base}@${id}` : base;
  /* Lue une fois au chargement : la page se recharge quand on change de partie, donc un jeu n'écrit jamais dans une autre. */
  const active = registre().actif;
  const cle = base => cleDe(base, active), nom = () => (registre().liste.find(p => p.id === active) || { nom: 'Partie 1' }).nom;

  const el = (n, props, ...enfants) => { const e = document.createElement(n); for (const k in props) { if (k === 'clic') e.addEventListener('click', props[k]); else if (props[k] !== null && props[k] !== undefined) e.setAttribute(k, props[k]); } e.append(...enfants.flat().filter(x => x !== null && x !== undefined && x !== '')); return e; };
  const STYLE = `.parties-voile{position:fixed;inset:0;z-index:9999;background:rgba(30,28,26,.55);display:grid;place-items:center;padding:14px;overflow:auto}
.parties-boite{box-sizing:border-box;width:min(100%,460px);max-height:calc(100dvh - 28px);overflow:auto;background:#fffdf8;color:#2e2a28;border-radius:20px;padding:18px;font:18px/1.4 'Trebuchet MS','Segoe UI',Verdana,sans-serif;text-align:left}
.parties-boite h2{margin:0 0 4px;font-size:1.4rem;color:inherit}.parties-boite p{margin:4px 0 10px;color:#5f574e;font-size:1rem}
.parties-boite ul{list-style:none;margin:0;padding:0;display:grid;gap:10px}.parties-boite li{border:2px solid #cfc7b8;border-radius:16px;padding:10px 12px;background:#fff}.parties-boite li.la{border-color:#1f5f6e;box-shadow:inset 0 0 0 1px #1f5f6e}
.parties-boite li>div{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}.parties-boite b{font-size:1.12rem}.parties-boite small{display:block;color:#5f574e;font-size:.95rem}
.parties-boite button{font:inherit;min-height:46px;padding:8px 14px;border-radius:12px;border:2px solid #cfc7b8;background:#fff;color:#2e2a28;cursor:pointer;box-shadow:none;margin:0;width:auto}.parties-boite button.fort{background:#1f5f6e;border-color:#1f5f6e;color:#fff;font-weight:bold}.parties-boite button.danger{border-color:#a5432c;color:#8f3722}
.parties-boite button:focus-visible,.parties-boite input:focus-visible{outline:3px solid #d99a2b;outline-offset:2px}
.parties-boite input{box-sizing:border-box;width:100%;font:inherit;padding:10px 12px;min-height:48px;border:2px solid #cfc7b8;border-radius:12px;background:#fff;color:inherit}.parties-boite label{display:block;font-weight:bold;margin:4px 0}.parties-bas{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}`;

  function ouvrir() {
    if (!document.getElementById('parties-style')) document.head.append(el('style', { id: 'parties-style' }, STYLE));
    const avant = document.activeElement, voile = el('div', { class: 'parties-voile' }), boite = el('div', { class: 'parties-boite', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Les parties', tabindex: '-1' });
    const fermer = () => { voile.remove(); if (avant && avant.focus) avant.focus(); }, relancer = () => { location.reload(); };
    const texte = id => { const l = Object.keys(JEUX).filter(k => lire(cleDe(k, id))).map(k => JEUX[k]); return l.length ? 'Déjà commencée' : 'Pas encore commencée'; };
    const choisir = id => { const r = registre(); r.actif = id; garder(r); relancer(); };
    const montrer = (...x) => { boite.replaceChildren(...x.flat()); boite.focus(); };
    const accueil = () => {
      const r = registre();
      montrer(el('h2', {}, 'Qui joue ?'), el('p', {}, 'Une partie par joueur, avec toute son aventure.'),
        el('ul', {}, r.liste.map(p => el('li', { class: p.id === active ? 'la' : null }, el('b', {}, p.nom), el('small', {}, `${p.id === active ? 'Partie ouverte · ' : ''}${texte(p.id)}`),
          el('div', {}, p.id === active ? el('button', { class: 'fort', clic: fermer }, 'Continuer') : el('button', { class: 'fort', clic: () => choisir(p.id) }, 'Jouer'), el('button', { clic: () => nommer(p) }, 'Renommer'), el('button', { clic: () => effacer(p) }, 'Effacer…'))))),
        el('div', { class: 'parties-bas' }, r.liste.length < MAX ? el('button', { clic: () => nommer(null) }, 'Nouvelle partie') : '', el('button', { clic: fermer }, 'Fermer')));
    };
    const nommer = p => {
      const champ = el('input', { type: 'text', maxlength: '16', autocomplete: 'off', id: 'parties-nom' }); champ.value = p ? p.nom : '';
      const valider = () => { const n = nomPropre(champ.value); if (!n) { champ.focus(); return; } const r = registre(); if (p) { r.liste.find(x => x.id === p.id).nom = n; garder(r); accueil(); } else { const id = Date.now().toString(36).slice(-7); r.liste.push({ id, nom: n }); garder(r); choisir(id); } };
      champ.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter') valider(); });
      montrer(el('h2', {}, p ? 'Changer le nom' : 'Nouvelle partie'), el('label', { for: 'parties-nom' }, 'Le nom de la partie'), champ, el('div', { class: 'parties-bas' }, el('button', { class: 'fort', clic: valider }, p ? 'Enregistrer' : 'Commencer'), el('button', { clic: accueil }, 'Annuler')));
      champ.focus();
    };
    const effacer = p => {
      const seul = registre().liste.length < 2, finir = () => { if (p.id === active) relancer(); else accueil(); }, vider = () => Object.keys(JEUX).forEach(k => oter(cleDe(k, p.id)));
      montrer(el('h2', {}, `Effacer « ${p.nom} » ?`), el('p', {}, 'Tout sera remis à zéro : les voyages, le refuge et toutes ses activités. On ne pourra pas revenir en arrière.'),
        el('div', { class: 'parties-bas' }, el('button', { class: 'danger', clic: () => { vider(); finir(); } }, 'Tout remettre à zéro'),
          seul ? '' : el('button', { class: 'danger', clic: () => { vider(); const r = registre(); r.liste = r.liste.filter(x => x.id !== p.id); if (r.actif === p.id) r.actif = r.liste[0].id; garder(r); finir(); } }, 'Supprimer ce joueur'),
          el('button', { class: 'fort', clic: accueil }, 'Ne rien effacer')));
    };
    voile.addEventListener('click', e => { if (e.target === voile) fermer(); }); voile.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Escape') fermer(); });
    voile.append(boite); document.body.append(voile); accueil();
  }
  const bouton = (classe = 'discret') => el('button', { type: 'button', class: classe, clic: ouvrir }, `Partie : ${nom()} · changer ou effacer`);
  /* ---------- Changer d'appareil : toute la partie dans un fichier, sans passer par un serveur ---------- */
  async function envoyer() {
    const donnees = {}; Object.keys(JEUX).forEach(k => { const v = lire(cle(k)); if (v) donnees[k] = v; });
    const f = new File([JSON.stringify({ parties: 1, nom: nom(), donnees })], `partie-${nom().normalize('NFD').replace(/[^a-zA-Z0-9]+/g, '-').toLowerCase()}.txt`, { type: 'text/plain' });
    try { if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: 'Ma partie' }); return 'partage'; } } catch (e) { if (e.name === 'AbortError') return ''; }
    const a = el('a', { href: URL.createObjectURL(f), download: f.name }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
    return 'fichier';
  }
  /* Le fichier devient un nouveau joueur : rien de ce qui est ici n'est remplacé. Rend un message en cas de problème, sinon la page se recharge. */
  async function recevoir(f) {
    let d = null; try { d = f.size < 5e6 ? JSON.parse(await f.text()) : null; } catch (e) { /* pas un fichier de partie */ }
    const l = d && d.parties === 1 && d.donnees && typeof d.donnees === 'object' ? Object.keys(JEUX).filter(k => { try { return Object.hasOwn(d.donnees, k) && typeof JSON.parse(d.donnees[k]) === 'object'; } catch (e) { return false; } }) : [];
    if (!l.length) return 'Ce fichier ne contient pas de partie.';
    const r = registre(), vierge = !Object.keys(JEUX).some(k => k !== 'soigneuse-siecles-v1' && lire(cle(k))) && !/"moi":\{/.test(lire(cle('soigneuse-siecles-v1')) || '');
    if (!vierge && r.liste.length >= MAX) return 'Il y a déjà six joueurs ici. Effacez une partie, puis recommencez.';
    const id = vierge ? active : Date.now().toString(36).slice(-7), nomNeuf = nomPropre(String(d.nom || '').replace(/[<>]/g, '')) || 'Partie';
    if (!l.every(k => ecrire(cleDe(k, id), d.donnees[k].replace(/[<>]/g, '')))) { l.forEach(k => oter(cleDe(k, id))); return 'Il n\'y a pas assez de place sur cet appareil.'; }
    if (vierge) (r.liste.find(p => p.id === id) || {}).nom = nomNeuf; else r.liste.push({ id, nom: nomNeuf });
    r.actif = id; garder(r); location.reload(); return '';
  }
  return { cle, nom, ouvrir, bouton, envoyer, recevoir };
})();
