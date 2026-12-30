/* La Gaule romaine : ses patients, et ses deux épreuves nouvelles (les chiffres romains, la pente de l'aqueduc).
 * Les patients suivent le modèle de siecles-soins.js, les épreuves celui de siecles-epreuves.js. */
Object.assign(PATIENTS, {
  mule: {
    nom: 'Grisette, la mule', image: 'mule', gueri: { semelle: 1 }, cadre: [-104, -128, 208, 222], dessin: f => DESSINS.mule(f ? { semelle: 1 } : { leve: 1 }),
    signes: [['oeil', -40, 38, 24, 'La jambe avant', 'Elle la garde pliée. Dès qu\'elle pose le pied, elle le relève.', 'un pied qu\'elle ne pose pas'], ['main', -30, 62, 16, 'Le sabot', 'Il est brûlant. L\'autre sabot, lui, est tiède.', 'un sabot très chaud'], ['oeil', -52, -100, 22, 'Les oreilles', 'Elles pendent de chaque côté. D\'habitude, elles bougent sans arrêt.', 'des oreilles basses'], ['main', 24, 0, 34, 'Le dos et le ventre', 'Tu appuies partout. Elle ne réagit pas : rien ne lui fait mal ici.', 'un dos et un ventre souples']],
    coeur: { bpm: 56, norme: 'Chez un cheval au repos, on compte souvent entre 28 et 40 battements par minute. Pour une mule, c\'est proche.', juste: 2 },
    causes: [['Une infection dans le sabot', ['un pied qu\'elle ne pose pas', 'un sabot très chaud', 'des oreilles basses']], ['Une mauvaise digestion', ['un ventre dur', 'elle regarde ses flancs', 'des sabots froids']], ['Le dos blessé par son chargement', ['des plaies sur le dos', 'elle sursaute quand on le touche']]],
    gestes: [['La laisser au repos à l\'écurie', 1], ['Aider Vitalis à nettoyer et ouvrir le sabot', 1], ['Mettre un pansement propre', 1], ['Attacher une hipposandale par-dessus', 1], ['Lui faire finir l\'étape', 0], ['Lui faire porter moins de sacs, mais repartir', 0], ['Laisser le pied dans la boue', 0]],
    indice: 'Ce qui est infecté doit sortir, puis rester propre et protégé.', sait: 'Une hipposandale protégeait un sabot blessé, le temps de guérir. À Ambrussum, les archéologues en ont retrouvé dans la forge. Aujourd\'hui, c\'est le vétérinaire ou le maréchal-ferrant qui ouvre un abcès du pied.'
  },
  martinet: {
    nom: 'Le martinet', image: 'martinet', gueri: { envol: 1 }, cadre: [-100, -72, 200, 140], dessin: f => DESSINS.martinet({ envol: f }),
    signes: [['oeil', -58, 16, 26, 'L\'aile gauche', 'Longue et courbe comme une faux. Elle se replie bien.', 'deux ailes pareilles'], ['oeil', 0, 44, 16, 'La queue', 'Les ailes repliées la dépassent. C\'est donc un adulte : il sait voler.', 'des ailes plus longues que la queue'], ['oeil', 0, -24, 20, 'Les yeux', 'Grands ouverts et brillants.', 'un regard vif'], ['main', 0, 10, 20, 'Le corps', 'Tu le soulèves à peine. Aucune plaie, aucune bosse. Ses pattes sont toutes petites.', 'des pattes minuscules, et aucune plaie']],
    causes: [['Il est tombé, et il n\'arrive pas à repartir du sol', ['des pattes minuscules', 'deux ailes pareilles', 'un regard vif']], ['Il a une aile cassée', ['une aile qui pend', 'il ne peut pas la replier']], ['C\'est un petit qui ne vole pas encore', ['des ailes plus courtes que la queue', 'des plumes bordées de blanc']]],
    gestes: [['Vérifier ses deux ailes', 1], ['Le poser au calme, dans une boîte percée', 1], ['L\'aider à partir d\'un endroit haut et dégagé', 1], ['Lui verser de l\'eau dans le bec', 0], ['Lui donner du pain trempé dans du lait', 0], ['Le caresser pour le consoler', 0]],
    indice: 'Un martinet se repose, mange et dort en volant. Que lui faut-il pour repartir ?', sait: 'Ses ailes sont immenses et ses pattes trop courtes : depuis un sol plat, il a du mal à décoller. Aujourd\'hui, si tu en trouves un, on appelle d\'abord un centre de soins de la LPO.'
  },
  chaleur: {
    nom: '{chien} et le soleil', image: 'chienDebout', gueri: {}, cadre: [-104, -52, 208, 132], dessin: f => DESSINS.chienCouche({ c: ROBES[etat.chien.robe], eveil: f }),
    signes: [['oreille', -70, 14, 18, 'La gueule', 'Il halète très vite, la langue pendante. Il bave.', 'il halète très fort'], ['main', 28, 26, 32, 'Le corps', 'Il est brûlant, même à l\'ombre de ta main.', 'un corps brûlant'], ['oeil', -50, -14, 17, 'Les yeux', 'Il a du mal à les garder ouverts.', 'il est épuisé'], ['main', -58, 54, 17, 'Les coussinets', 'Les pierres de la route les ont chauffés. Aucune épine, aucune coupure.', 'des coussinets chauds, sans plaie']],
    causes: [['Un coup de chaleur', ['il halète très fort', 'un corps brûlant', 'il est épuisé']], ['Une épine dans la patte', ['quelque chose qui pique', 'une patte en l\'air']], ['Il a trop mangé', ['un ventre gonflé', 'il ne halète pas']]],
    gestes: [['Le porter à l\'ombre', 1], ['Mouiller son corps avec de l\'eau fraîche', 1], ['Lui proposer à boire, par petites gorgées', 1], ['Le plonger d\'un coup dans l\'eau glacée', 0], ['Repartir pour arriver plus vite', 0], ['Le couvrir d\'une couverture', 0]],
    indice: 'Il faut le refroidir peu à peu, et l\'arrêter.', sait: 'Un chien ne transpire presque pas : il se refroidit surtout en haletant. Un coup de chaleur est une urgence : on le rafraîchit et on part chez le vétérinaire. Et on ne laisse jamais un chien dans une voiture au soleil.'
  },
  boeuf: {
    nom: 'Rufus, le bœuf', image: 'boeufJoug', gueri: { soigne: 1 }, cadre: [-112, -96, 232, 182], dessin: f => DESSINS.boeufJoug(f ? { soigne: 1 } : {}),
    signes: [['oeil', -8, -34, 22, 'Le cou', 'La peau est rouge et ouverte, juste là où pose le joug.', 'une plaie à la place du joug'], ['main', 24, -28, 20, 'Autour de la plaie', 'C\'est chaud et gonflé. Il recule quand tu approches la main.', 'une peau chaude et gonflée'], ['oreille', 40, 10, 32, 'La panse', 'Elle gargouille. Tout va bien par ici.', 'une panse qui gargouille'], ['oeil', -47, -2, 22, 'La bouche', 'Il rumine, l\'air de rien.', 'il rumine']],
    coeur: { bpm: 52, norme: 'Chez un bœuf au repos, on compte souvent entre 36 et 60 battements par minute.', juste: 1 },
    causes: [['Le joug frotte et a blessé sa peau', ['une plaie à la place du joug', 'une peau chaude et gonflée', 'il rumine']], ['Il est gonflé par le trèfle', ['le flanc gauche tendu', 'il ne rumine plus', 'un cœur rapide']], ['Un loup l\'a mordu', ['des traces de dents', 'des plaies sur les pattes']]],
    gestes: [['Enlever le joug et le laisser se reposer', 1], ['Laver la plaie à l\'eau claire', 1], ['La protéger des mouches avec un linge propre', 1], ['Refaire un joug bien ajusté et rembourré', 1], ['Remettre le joug tout de suite', 0], ['Frotter avec de la terre', 0], ['Lui faire tirer la charrue plus lentement', 0]],
    indice: 'Si la cause est toujours là, la plaie reviendra.', sait: 'Soigner la plaie ne suffit pas : il faut aussi supprimer la cause. Dans beaucoup de pays, des bœufs, des ânes et des mules travaillent encore. Des vétérinaires apprennent aux gens à rembourrer les harnais.'
  },
  poste: {
    nom: 'Celer, le cheval de poste', image: 'chevalPoste', gueri: {}, cadre: [-104, -106, 208, 200], dessin: f => DESSINS.chevalPoste(f ? {} : { flanc: 1 }),
    signes: [['oeil', -10, -50, 30, 'La tête', 'Il tourne la tête et regarde son ventre. Encore, et encore.', 'il regarde son flanc'], ['oreille', 26, 10, 32, 'Le ventre', 'Presque aucun bruit. D\'habitude, le ventre d\'un cheval gargouille.', 'un ventre silencieux'], ['oeil', -28, 80, 18, 'Le sabot avant', 'Il gratte le sol, s\'arrête, puis gratte à nouveau.', 'il gratte le sol'], ['main', 80, -4, 20, 'La croupe', 'Il transpire, alors qu\'il est arrêté depuis longtemps.', 'il transpire sans courir']],
    coeur: { bpm: 60, norme: 'Chez un cheval au repos, on compte souvent entre 28 et 40 battements par minute.', juste: 2 },
    causes: [['Il a mal au ventre : une colique', ['il regarde son flanc', 'un ventre silencieux', 'il gratte le sol', 'un cœur rapide']], ['Une pierre dans le sabot', ['il boite', 'un ventre qui gargouille', 'un cœur calme']], ['Il a seulement sommeil', ['un cœur lent', 'il ne transpire pas', 'il se tient tranquille']]],
    gestes: [['Retirer tout son foin', 1], ['Le faire marcher un peu, au pas, si cela le calme', 1], ['Le surveiller sans le quitter', 1], ['Le laisser repartir au galop', 0], ['Lui donner beaucoup de grain', 0], ['Le laisser se rouler dans l\'écurie étroite', 0]],
    indice: 'Son ventre est bloqué. Que ne faut-il surtout pas y ajouter ?', sait: 'Un cheval ne peut presque jamais vomir : un ventre bloqué est donc grave. Aujourd\'hui, on appelle le vétérinaire tout de suite, et on lui dit combien le cœur bat.'
  },
  chatte: {
    nom: 'La chatte au panier', image: 'chatte', gueri: { petits: 1 }, cadre: [-100, -76, 200, 146], dessin: f => DESSINS.chatte({ petits: f }),
    signes: [['main', 34, 6, 26, 'Le ventre', 'Il est rond et tendu. Sous ta main, quelque chose a bougé !', 'un ventre rond, où ça bouge'], ['oeil', 0, 30, 18, 'Les mamelles', 'Elles sont gonflées et roses.', 'des mamelles gonflées'], ['oeil', 78, 34, 20, 'Le panier', 'Elle a gratté et tassé le tissu, comme pour faire un nid.', 'un nid bien préparé'], ['oreille', -44, -18, 22, 'La voix', 'De petits miaulements. Elle se lève, tourne, se recouche.', 'elle ne tient pas en place']],
    causes: [['Elle va bientôt avoir ses petits', ['un ventre rond, où ça bouge', 'des mamelles gonflées', 'un nid bien préparé']], ['Elle a trop mangé', ['un ventre rond', 'aucun nid', 'rien ne bouge']], ['Elle s\'est blessée en sautant', ['une patte qu\'elle ne pose pas', 'un endroit qui fait mal']]],
    gestes: [['Lui laisser un coin calme et sombre', 1], ['Poser un linge propre tout près', 1], ['Lui apporter de l\'eau fraîche', 1], ['Demander à {chien} de rester loin', 1], ['La prendre dans tes bras', 0], ['La déplacer au milieu de la place', 0], ['Appeler tout le quartier pour la voir', 0]],
    indice: 'Une chatte sait très bien faire toute seule. De quoi a-t-elle besoin autour d\'elle ?', sait: 'Une chatte porte ses petits un peu plus de deux mois. On la surveille de loin ; si la naissance dure trop longtemps, on appelle le vétérinaire. D\'après l\'ADN, les chats domestiques sont arrivés d\'Afrique du Nord en Europe il y a environ 2 000 ans.'
  }
});
PATRONS.coussin = { pts: [[56, 236], [40, 196], [36, 152], [44, 108], [66, 70], [104, 48], [148, 48], [186, 70], [208, 108], [214, 152], [208, 196], [192, 236]], faux: [[94, 104], [156, 104], [88, 152], [160, 154], [96, 204], [152, 206], [124, 252]], nom: 'le coussin du joug' };

/* ---------- Les chiffres romains : lire une borne, ou la graver ---------- */
const enRomain = n => [[100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']].reduce((s, [v, r]) => { while (n >= v) { s += r; n -= v; } return s; }, '');
const decoupe = n => [Math.floor(n / 10) * 10, n % 10].filter(Boolean).map(x => `${enRomain(x)} = ${x}`).join(', ');
/* q.v : des séries de nombres. Les pairs de rang se lisent, les autres se gravent. */
EPREUVES.romain = (q, ctx) => {
  const l = q.v[ctx.v % q.v.length], m = ctx.memo, message = zoneMessage(), pierre = h('div', { class: 'pierre' }), saisie = h('div', { class: 'saisie' }), consigne = h('p', { class: 'consigne' }), rang = h('p', { class: 'note' }), basZone = h('div', {}), sortie = { haut: [rang, consigne, pierre, saisie, message], bas: basZone };
  m.i = m.i || 0; m.rate = m.rate || 0; m.txt = m.txt || '';
  const ecrire = () => m.i % 2 === 1, maj = () => ed.peindre(saisie), ed = Curseur.creer({ lire: () => m.txt, ecrire: t => { m.txt = t; ctx.sauver(); }, maj, max: 8 });
  let refus = '';
  ed.brancher(saisie);
  const valider = () => {
    const n = l[m.i], juste = ecrire() ? enRomain(n) : String(n);
    if (!m.txt) { annoncer(message, 'Écris ta réponse, puis valide.'); return; }
    if (m.txt === refus) { annoncer(message, 'Tu n\'as encore rien changé. Corrige, puis valide.'); return; }
    const bon = m.txt === juste, donne = !bon && (m.e || 0) >= 2;
    if (!bon) { m.rate++; m.e = (m.e || 0) + 1; }
    if (bon || donne) {
      m.txt = refus = ''; m.i++; m.e = 0; ctx.sauver();
      if (m.i >= l.length) { ctx.fini(!m.rate ? 3 : m.rate <= 3 ? 2 : 1, `${enRomain(n)} = ${n}. La suite entière : ${l.map(x => `${enRomain(x)} = ${x}`).join(', ')}.`); return; }
      montrer(); annoncer(message, donne ? `C'était ${juste} : ${decoupe(n)}.` : 'Oui. Borne suivante.', donne); return;
    }
    refus = m.txt; ctx.sauver(); maj();
    annoncer(message, m.e === 1 ? (ecrire() ? 'Pas encore. Grave d\'abord les dizaines, puis les unités.' : 'Pas encore. Lis de gauche à droite, et méfie-toi d\'un petit signe placé avant un grand.') : ecrire() ? `Les dizaines s'écrivent ${enRomain(Math.floor(n / 10) * 10) || 'rien'}. Et ${n % 10} ?` : `Un petit avant un grand se retire : IV = 4, IX = 9, XL = 40. Ici : ${[...enRomain(n)].join(' ')}.`, true);
  };
  const montrer = () => {
    const n = l[m.i]; rang.textContent = `Borne ${m.i + 1} sur ${l.length}`;
    consigne.textContent = ecrire() ? 'Grave ce nombre en chiffres romains.' : 'Quel nombre est gravé sur la borne ?';
    pierre.replaceChildren(h('b', {}, ecrire() ? String(n) : enRomain(n)));
    if (ecrire()) {
      const t = 'IVXLC'.split('').map(c => h('button', { type: 'button', clic: () => ed.taper(c) }, c));
      basZone.replaceChildren(h('div', { class: 'clavier romains' }, t, Curseur.fleches(ed), h('button', { type: 'button', 'aria-label': 'Effacer', clic: () => ed.effacer() }, '⌫'), h('button', { type: 'button', class: 'ok', clic: valider }, 'Valider')));
      sortie.touche = k => { const c = k.toUpperCase(); if (c.length === 1 && 'IVXLC'.includes(c)) ed.taper(c); else if (k === 'Backspace') ed.effacer(); else if (k === 'Enter') valider(); else return Curseur.touche(ed, k); return true; };
    } else { const pav = clavierNombres(ed, valider); basZone.replaceChildren(pav); sortie.touche = pav.touche; }
    maj();
  };
  montrer(); return sortie;
};

/* ---------- La pente : régler la hauteur des piles, puis ouvrir l'eau ---------- */
/* q.v : [hauteur de départ, ce que l'eau doit perdre à chaque pile]. Rien n'est corrigé avant l'ouverture : c'est l'eau qui montre l'erreur. */
EPREUVES.canal = (q, ctx) => {
  const [dep, pas] = q.v[ctx.v % q.v.length], n = 7, m = ctx.memo, message = zoneMessage(), zone = h('div', { class: 'scene canal' }), justes = Array.from({ length: n }, (_, i) => dep - pas * i);
  if (!Array.isArray(m.vals) || m.vals.length !== n) m.vals = ['', '', '', '', '', '', ''].map((x, i) => i ? x : String(dep));
  let actif = Math.max(1, m.vals.findIndex(x => !x)), coule = 0, stop = -1, enMarche = false;
  const X = i => 32 + i * 56, haut1 = justes[0] + pas, bas1 = justes[n - 1] - pas, Y = v => 58 + (haut1 - Math.min(haut1 + pas * 2, Math.max(bas1 - pas * 2, v))) / (haut1 - bas1) * 96;
  const cases = m.vals.map((_, i) => i ? h('button', { type: 'button', class: 'case', 'aria-label': `Hauteur de la pile ${i + 1}`, clic: ev => { if (enMarche) return; if (i === actif) ed.placer(ev); else { actif = i; maj(); } } }) : h('span', { class: 'case fixe' }));
  const maj = () => {
    let s = `<rect width="400" height="230" fill="#c3dcdc" stroke="none"/><path d="M0 206Q100 186 200 204T400 200V230H0Z" fill="#9db17a" stroke="none"/>`;
    m.vals.forEach((v, i) => { if (!v) { s += `<path d="M${X(i) - 14} 216V70M${X(i) + 14} 216V70" fill="none" stroke="#a39472" stroke-width="2" stroke-dasharray="5 6"/>`; return; } s += rect(X(i) - 14, Y(+v), 28, 218 - Y(+v), 2, PIERRE) + rect(X(i) - 18, Y(+v) - 6, 36, 8, 2, '#c6b792'); });
    for (let i = 1; i < n; i++) if (m.vals[i] && m.vals[i - 1]) s += trait(`M${X(i - 1)} ${Y(+m.vals[i - 1]) - 9}L${X(i)} ${Y(+m.vals[i]) - 9}`, ENCRE, 15) + trait(`M${X(i - 1)} ${Y(+m.vals[i - 1]) - 9}L${X(i)} ${Y(+m.vals[i]) - 9}`, i <= coule ? '#4f9fc0' : '#e4d8b8', 8);
    if (stop > 0) { const x = X(stop - 1) + 26, y = Math.min(Y(+m.vals[stop - 1]), Y(+m.vals[stop])) - 14; s += `<path d="M${x - 12} ${y - 2}q-6-14 0-22M${x} ${y - 4}q0-16 6-24M${x + 12} ${y - 2}q8-12 8-20" fill="none" stroke="#4f9fc0" stroke-width="5"/>`; }
    zone.innerHTML = `<svg viewBox="0 26 400 192" role="img" aria-label="Le canal posé sur sept piles" stroke="${ENCRE}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${s}</svg>`;
    cases.forEach((c, i) => { if (i === actif && !enMarche) ed.peindre(c); else c.textContent = m.vals[i] || '\u00a0'; c.classList.toggle('actif', i === actif && !enMarche); c.classList.toggle('faux', i === stop); });
  };
  const ed = Curseur.creer({ lire: () => m.vals[actif], ecrire: t => { stop = -1; coule = 0; m.vals[actif] = t; ctx.sauver(); }, maj, max: 4, cle: () => actif, ferme: () => enMarche });
  const valider = () => {
    if (enMarche) return;
    const vide1 = m.vals.findIndex(x => !x);
    if (vide1 >= 0) { if (m.vals[actif]) actif = vide1; else annoncer(message, 'Il reste des piles à régler.'); maj(); return; }
    const faux = justes.findIndex((v, i) => i && +m.vals[i - 1] - +m.vals[i] !== pas), jusque = faux < 0 ? n - 1 : faux - 1;
    enMarche = true; coule = 0; stop = -1; annoncer(message, 'L\'eau arrive…');
    const avance = () => {
      if (!zone.isConnected) return;
      if (coule < jusque) { coule++; maj(); setTimeout(avance, 320); return; }
      enMarche = false;
      if (faux < 0) { maj(); ctx.fini(noteDe(ctx), `${justes.join(', ')} : l'eau perd ${pas} cm à chaque pile.`); return; }
      const d = +m.vals[faux - 1] - +m.vals[faux];
      if (!encore(ctx, 4)) { m.vals = justes.map(String); coule = n - 1; maj(); ctx.fini(1, `${justes.join(', ')} : on retire ${pas} à chaque pile.`); return; }
      stop = faux; actif = faux; maj();
      annoncer(message, d <= 0 ? `L'eau s'arrête avant la pile ${faux + 1} : elle ne remonte pas toute seule !` : d < pas ? `L'eau ralentit avant la pile ${faux + 1}, et le canal déborde. La pente est trop faible.` : `L'eau file trop vite vers la pile ${faux + 1}, et le canal s'abîme. La pente est trop forte.`, true);
    };
    avance();
  };
  const pav = clavierNombres(ed, valider, 'Suite');
  const etiquette = () => { pav.querySelector('.ok').textContent = m.vals.every(Boolean) ? 'Ouvrir l\'eau' : 'Suite'; };
  [pav, ...cases].forEach(e => e.addEventListener('click', () => setTimeout(etiquette, 0)));
  maj(); etiquette();
  return { haut: [h('p', { class: 'histoire' }, `La première pile est à ${dep} cm. À chaque pile, l'eau doit descendre de ${pas} cm, ni plus, ni moins.`), zone, h('div', { class: 'hauteurs' }, cases), message], bas: pav, touche: k => { const r = pav.touche(k); setTimeout(etiquette, 0); return r; } };
};
