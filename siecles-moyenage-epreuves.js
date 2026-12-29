/* Le Moyen Âge : ses patients, et ses trois épreuves nouvelles (le carré de jardin, l\'abaque, l\'énigme).
 * Les patients suivent le modèle de siecles-soins.js, les épreuves celui de siecles-epreuves.js. */
Object.assign(PATIENTS, {
  herisson: {
    nom: 'Piquant, le hérisson du jardin', image: 'herissonJardin', gueri: {}, cadre: [-96, -62, 186, 118], dessin: f => DESSINS.herissonJardin(f ? {} : { faible: 1 }),
    signes: [['oeil', -56, 18, 17, 'Les yeux', 'À moitié fermés. Il est midi, et un hérisson devrait dormir, bien caché.', 'dehors en plein midi'], ['main', 24, 12, 26, 'Les piquants', 'Tu l\'effleures avec un linge. Il ne se met pas en boule.', 'il ne se roule plus en boule'], ['main', -30, 28, 14, 'Le ventre', 'Froid. Plus froid que ta main, alors que le soleil tape.', 'un corps tout froid'], ['oeil', 60, 24, 15, 'Les pattes', 'Pas de sang, pas de blessure. Il ne marche presque plus.', 'aucune blessure']],
    causes: [['Il est très affaibli, et il n\'arrive plus à se réchauffer', ['dehors en plein midi', 'il ne se roule plus en boule', 'un corps tout froid', 'aucune blessure']], ['Il a sommeil, c\'est l\'heure de sa sieste', ['bien caché sous des feuilles', 'il se met en boule dès qu\'on le touche']], ['Il commence son long sommeil d\'hiver', ['un nid de feuilles', 'c\'est le mois de novembre']]],
    gestes: [['Le prendre avec un linge épais', 1], ['Le poser dans une caisse, au calme', 1], ['Le protéger du froid, sans le brûler', 1], ['L\'éloigner des mouches et des chats', 1], ['Lui donner un bol de lait', 0], ['Le forcer à manger tout de suite', 0], ['Le laver à l\'eau froide', 0]],
    indice: 'Un corps trop froid ne sait plus digérer. Et le hérisson n\'est pas un veau : que boit-il, dans la nature ?', sait: 'Le lait donne au hérisson une diarrhée qui peut le tuer. Aujourd\'hui, on le met au calme dans un carton, on ne lui donne rien, et on appelle un centre de soins de la faune sauvage.'
  },
  oie: {
    nom: 'Capitaine, l\'oie des copistes', image: 'oieFil', gueri: {}, cadre: [-80, -82, 162, 160], dessin: f => DESSINS.oieFil(f ? {} : { fil: 1 }),
    signes: [['oeil', 6, 66, 17, 'Le pied', 'Rouge et gonflé d\'un côté. L\'autre est bien orange.', 'un seul pied gonflé'], ['oeil', 18, 48, 15, 'La patte', 'Un fil de lin bleu, enroulé trois fois. Il s\'enfonce dans la peau.', 'un fil qui serre'], ['main', 26, 8, 26, 'L\'aile et le corps', 'Tout est souple. Rien n\'est cassé.', 'des os en bon état'], ['oreille', -46, -56, 15, 'Le bec', 'Elle te traite de tous les noms. Elle a donc encore de la force !', 'une voix très en colère']],
    causes: [['Le fil serre sa patte, et le sang ne passe plus bien', ['un seul pied gonflé', 'un fil qui serre', 'des os en bon état']], ['Elle s\'est cassé la patte', ['la patte pend', 'elle crie dès qu\'on touche l\'os']], ['Elle a marché dans l\'encre', ['un pied noir', 'pas de gonflement']]],
    gestes: [['L\'envelopper dans un tissu pour la tenir sans danger', 1], ['Glisser une pointe arrondie sous le fil, puis couper', 1], ['Vérifier qu\'il ne reste aucun brin', 1], ['Laver la peau à l\'eau propre', 1], ['Tirer très fort sur le fil', 0], ['Attendre qu\'il tombe tout seul', 0], ['Serrer un autre fil au-dessus', 0]],
    indice: 'Serre un élastique autour de ton doigt, une seconde : il devient rouge. Que faut-il faire d\'abord ?', sait: 'Les fils, les ficelles et les élastiques blessent encore beaucoup d\'oiseaux. Quand tu en vois par terre, ramasse-les : c\'est déjà soigner.'
  },
  brebis: {
    nom: 'Nuage, la brebis de Guillemin', image: 'brebis', gueri: {}, cadre: [-98, -68, 176, 146], dessin: f => DESSINS.brebis(f ? {} : { boite: 1 }),
    signes: [['oeil', -28, 42, 17, 'La patte', 'Elle la garde en l\'air. Quand elle la pose, elle boite.', 'elle boite'], ['main', -14, 56, 13, 'Entre les onglons', 'La peau est rouge et mouillée. La corne se décolle un peu.', 'une corne qui se décolle'], ['oeil', 40, 60, 15, 'Le sol', 'De la boue partout, depuis deux semaines de pluie.', 'un pré plein de boue'], ['oreille', -56, -14, 18, 'La tête', 'Tu t\'approches. Une odeur horrible vient de sa patte, et deux autres brebis boitent derrière elle.', 'une mauvaise odeur, et d\'autres malades']],
    causes: [['Le piétin, une maladie de pied qui passe d\'une brebis à l\'autre', ['elle boite', 'une corne qui se décolle', 'un pré plein de boue', 'une mauvaise odeur, et d\'autres malades']], ['Un caillou coincé dans le pied', ['une seule brebis boite', 'aucune odeur']], ['Une patte cassée', ['la patte pend', 'un os qui bouge']]],
    gestes: [['Mettre à part les brebis qui boitent', 1], ['Baigner leurs pieds dans un bain qui désinfecte', 1], ['Les mener sur un sol propre et sec', 1], ['Regarder les pieds de tout le troupeau', 1], ['La laisser avec les autres, dans la boue', 0], ['Couper toute la corne, bien profond', 0], ['Vendre vite les malades au voisin', 0]],
    indice: 'La maladie aime l\'humidité, et elle voyage de pied en pied. Comment lui barrer la route ?', sait: 'Une bactérie est coupable, mais personne ne le savait au Moyen Âge : on n\'avait pas de microscope. Aujourd\'hui, le vétérinaire prescrit le bain et un médicament. On évite de trop tailler la corne.'
  },
  epillet: {
    nom: 'Foudre, le chien de Dame Ermeline', image: 'chienChasse', gueri: {}, cadre: [-88, -84, 176, 180], dessin: f => DESSINS.chienChasse(f ? {} : { epi: 1 }),
    signes: [['oeil', 0, -46, 20, 'La tête', 'Il la penche toujours du même côté, et il la secoue.', 'une tête penchée d\'un seul côté'], ['oeil', 48, -28, 18, 'L\'oreille', 'Quelque chose dépasse entre les poils. On dirait un épi, avec des barbes.', 'un épi dans l\'oreille'], ['main', -50, 14, 18, 'L\'autre oreille', 'Propre, tiède, et il aime les caresses de ce côté.', 'l\'autre oreille va bien'], ['main', 0, 66, 22, 'Le ventre', 'Souple. Il a mangé ce matin, et il en voudrait encore.', 'un bon appétit']],
    causes: [['Un épi d\'herbe sèche est entré dans son oreille', ['une tête penchée d\'un seul côté', 'un épi dans l\'oreille', 'l\'autre oreille va bien']], ['Des puces le démangent', ['il se gratte partout', 'de petits points noirs dans le poil']], ['Il est devenu sourd, car il est vieux', ['il n\'entend plus rien', 'il ne secoue pas la tête']]],
    gestes: [['Demander à quelqu\'un de le tenir sans bouger', 1], ['Se placer en pleine lumière', 1], ['Saisir avec une pince fine ce qui dépasse, sans jamais pousser', 1], ['Fouiller tout son poil après la chasse', 1], ['Pousser l\'épi au fond avec un bâton', 0], ['Verser de l\'huile dans l\'oreille', 0], ['Lui bander les oreilles et attendre', 0]],
    indice: 'Les barbes d\'un épi sont comme des crochets : il avance toujours, et ne recule jamais tout seul.', sait: 'Cet épi s\'appelle un épillet. Aujourd\'hui, on ne le retire pas soi-même : le vétérinaire a une pince spéciale, et il endort parfois le chien. De mai à septembre, on vérifie oreilles et pattes après chaque promenade.'
  },
  ballon: {
    nom: 'Marguerite, la vache de la foire', image: 'vacheFoire', gueri: {}, cadre: [-104, -100, 226, 190], dessin: f => DESSINS.vacheFoire(f ? {} : { ballon: 1 }),
    signes: [['oeil', 40, -56, 26, 'Le dos', 'Son flanc gauche est gonflé comme un ballon. Il dépasse son dos !', 'le flanc gauche très gonflé'], ['oreille', 22, -6, 24, 'Le flanc', 'Tu tapotes du doigt. Toum, toum : on dirait un tambour.', 'un bruit de tambour'], ['oeil', -50, -10, 20, 'La bouche', 'Ouverte. Elle tend le cou et cherche son air. Elle ne rumine plus.', 'elle respire mal et ne rumine plus'], ['oeil', -22, 68, 20, 'Par terre', 'Des feuilles de trèfle mouillées. Elle a passé une heure dans le champ d\'à côté.', 'elle s\'est gavée de trèfle mouillé']],
    coeur: { bpm: 104, norme: 'Chez une vache au repos, on compte souvent entre 48 et 84 battements par minute.', juste: 2 },
    causes: [['Trop de trèfle mouillé : des gaz sont coincés dans son ventre', ['le flanc gauche très gonflé', 'un bruit de tambour', 'elle respire mal et ne rumine plus', 'elle s\'est gavée de trèfle mouillé']], ['Elle attend un veau', ['le ventre grossit pendant des mois', 'elle rumine calmement']], ['Elle a bu trop d\'eau', ['un ventre mou', 'elle respire bien']]],
    gestes: [['Agir tout de suite, sans attendre demain', 1], ['La garder debout, les pattes avant plus hautes', 1], ['Lui faire avaler un peu d\'huile, avec quelqu\'un qui sait faire', 1], ['L\'éloigner du trèfle', 1], ['La laisser se coucher et dormir', 0], ['Lui donner encore du trèfle', 0], ['La faire galoper dans toute la foire', 0]],
    indice: 'Dans son ventre, il y a une mousse pleine de bulles. L\'huile fait éclater les bulles. Et où monte un gaz ?', sait: 'C\'est la météorisation, une grande urgence : la vache peut mourir en quelques heures. Le vétérinaire passe un tuyau jusqu\'à la panse, pour laisser sortir les gaz. Avant le trèfle, on donne du foin.'
  },
  vieux: {
    nom: 'Ancien, le vieux cheval de Cluny', image: 'vieuxCheval', gueri: {}, cadre: [-114, -114, 226, 218], dessin: f => DESSINS.vieuxCheval(f ? {} : { maigre: 1 }),
    signes: [['oeil', 18, 0, 26, 'Les côtes', 'On peut les compter. Pourtant, son râtelier est plein de foin.', 'il maigrit devant un râtelier plein'], ['oeil', -82, 84, 20, 'Par terre', 'Des boules d\'herbe mâchée. Il les a recrachées.', 'il recrache des boules d\'herbe'], ['main', -78, -32, 18, 'La bouche', 'Des dents très longues, usées, avec des pointes. Il en manque deux.', 'des dents usées et pointues'], ['oeil', -52, -74, 18, 'La tête', 'Des poils blancs partout, et un regard très doux.', 'un très vieux cheval']],
    coeur: { bpm: 36, norme: 'Chez un cheval au repos, on compte souvent entre 28 et 40 battements par minute.', juste: 1 },
    causes: [['Ses vieilles dents ne broient plus le foin', ['il maigrit devant un râtelier plein', 'il recrache des boules d\'herbe', 'des dents usées et pointues']], ['On ne lui donne pas assez à manger', ['un râtelier vide', 'il dévore tout ce qu\'on lui tend']], ['Son cœur est malade', ['un cœur très rapide au repos', 'il souffle sans bouger']]],
    gestes: [['Lui préparer une bouillie tiède et bien molle', 1], ['Partager sa ration en plusieurs petits repas', 1], ['Faire limer les pointes de ses dents', 1], ['Lui mettre une couverture, l\'hiver', 1], ['Lui donner du foin plus dur, pour l\'entraîner', 0], ['Lui arracher toutes les dents', 0], ['Le remettre au travail pour lui ouvrir l\'appétit', 0]],
    indice: 'Ton arrière-grand-père et ce cheval ont peut-être le même problème. Que mange-t-on quand on ne peut plus mâcher ?', sait: 'Un vétérinaire regarde les dents d\'un cheval environ une fois par an, et lime les pointes. On ne guérit pas la vieillesse. Mais on peut la rendre douce, et c\'est aussi soigner.'
  }
});
/* La réponse d\'une énigme : le seul ordre qui respecte toutes les règles (« verif », dans les tests, contrôle qu\'il est seul). */
const ordresEnigme = n => n ? ordresEnigme(n - 1).flatMap(l => [...Array(n)].map((_, i) => [...l.slice(0, i), n - 1, ...l.slice(i)])) : [[]];
const solutionsEnigme = (n, regles) => ordresEnigme(n).filter(l => { const p = []; l.forEach((q, place) => { p[q] = place; }); return regles.every(r => r[1](p)); });

/* ---------- L\'énigme : ranger chacun à sa place, d\'après des indices ---------- */
/* q.qui : [[nom, image], …] ; q.lieu : le nom d\'une place ; q.v : des séries de règles [texte, p => vrai si p, la place de chacun (0 à gauche), convient]. */
EPREUVES.enigme = (q, ctx) => {
  const regles = q.v[ctx.v % q.v.length], n = q.qui.length, sol = solutionsEnigme(n, regles)[0], m = ctx.memo, message = zoneMessage(), places = h('div', { class: 'enigme-places' }), table = h('div', { class: 'enigme-table' });
  if (!Array.isArray(m.places) || m.places.length !== n || !m.places.every(x => x === null || Number.isInteger(x) && x >= 0 && x < n) || new Set(m.places.filter(x => x !== null)).size !== m.places.filter(x => x !== null).length) m.places = Array(n).fill(null);
  let pris = null;
  const carte = i => [h('span', { class: 'vig' }, dessin(vignette(q.qui[i][1]))), h('b', {}, q.qui[i][0])];
  const maj = () => {
    places.replaceChildren(...m.places.map((x, k) => h('button', { type: 'button', class: `place${x === null ? ' vide' : ''}`, 'aria-label': `${q.lieu} ${k + 1} : ${x === null ? 'vide' : q.qui[x][0]}`, clic: () => {
      if (pris === null && x === null) { annoncer(message, 'Touche d\'abord quelqu\'un, en bas.'); return; }
      if (pris === null) { m.places[k] = null; pris = x; } else { m.places[k] = pris; pris = null; }
      ctx.sauver(); annoncer(message, ''); maj();
    } }, h('small', {}, `${q.lieu} ${k + 1}`), x === null ? h('span', { class: 'vig' }) : carte(x))));
    const libres = q.qui.map((_, i) => i).filter(i => !m.places.includes(i));
    table.replaceChildren(...(libres.length ? libres.map(i => h('button', { type: 'button', class: i === pris ? 'pris' : '', 'aria-pressed': String(i === pris), clic: () => { pris = pris === i ? null : i; maj(); } }, carte(i))) : [h('p', { class: 'note' }, 'Touche une place pour la vider.')]));
  };
  const valider = () => {
    if (m.places.includes(null)) { annoncer(message, 'Il reste une place vide.'); return; }
    const p = []; m.places.forEach((x, k) => { p[x] = k; });
    const ratees = regles.filter(r => !r[1](p)), phrase = `${sol.map((x, k) => `${k + 1} : ${q.qui[x][0]}`).join(' ; ')}.`;
    if (!ratees.length) { ctx.fini(noteDe(ctx), phrase); return; }
    if (!encore(ctx, 4)) { m.places = [...sol]; maj(); ctx.fini(1, phrase); return; }
    annoncer(message, m.e === 1 ? 'Un indice au moins n\'est pas respecté. Relis-les un par un.' : m.e === 2 ? `${pluriel(ratees.length, 'indice n\'est pas respecté', 'indices ne sont pas respectés')}. Commence par celui qui ne laisse qu'une seule place.` : `Relis celui-ci : « ${ratees[0][0]} »`, true);
  };
  maj();
  return { haut: [h('ul', { class: 'indices' }, regles.map(r => h('li', {}, r[0]))), places, message], bas: h('div', {}, table, h('button', { type: 'button', class: 'principal', clic: valider }, 'Valider')), touche: k => k === 'Enter' && (valider(), true) };
};

/* ---------- Le carré de jardin : un rectangle, d\'après son tour et sa surface ---------- */
/* q.v : des séries de [longueur, largeur]. On ne montre que le tour et la surface. */
EPREUVES.jardin = (q, ctx) => {
  const L = 12, H = 8, l = q.v[ctx.v % q.v.length], m = ctx.memo, message = zoneMessage(), zone = h('div', { class: 'scene jardin' }), rang = h('p', { class: 'note' }), consigne = h('p', { class: 'consigne' });
  m.i = m.i || 0; m.rate = m.rate || 0; m.e = m.e || 0;
  const bon = c => Array.isArray(c) && c.length === 4 && c.every(Number.isInteger) && c[0] >= 0 && c[1] >= 0 && c[2] < L && c[3] < H && c[0] <= c[2] && c[1] <= c[3];
  let coin = null, r = bon(m.r) ? m.r : null, fige = false;
  const maj = () => {
    const d = l[Math.min(m.i, l.length - 1)];
    zone.innerHTML = `<svg viewBox="-6 -6 ${L * 30 + 12} ${H * 30 + 12}" role="img" aria-label="Un jardin quadrillé, ${L} cases sur ${H}" stroke="${ENCRE}" stroke-linejoin="round" stroke-linecap="round"><rect x="-4" y="-4" width="${L * 30 + 8}" height="${H * 30 + 8}" rx="6" fill="#b5c583" stroke-width="3"/>${r ? `<rect x="${r[0] * 30}" y="${r[1] * 30}" width="${(r[2] - r[0] + 1) * 30}" height="${(r[3] - r[1] + 1) * 30}" fill="#8a6242" stroke-width="4"/>` : ''}${coin ? `<rect x="${coin[0] * 30}" y="${coin[1] * 30}" width="30" height="30" fill="#c39a69" stroke-width="3"/>` : ''}<path d="${fois(L - 1, i => `M${(i + 1) * 30} 0V${H * 30}`)}${fois(H - 1, i => `M0 ${(i + 1) * 30}H${L * 30}`)}" fill="none" stroke="#6f7f4c" stroke-width="1.6"/>${r ? fois((r[2] - r[0] + 1) * (r[3] - r[1] + 1), i => { const w = r[2] - r[0] + 1; return `<circle cx="${(r[0] + i % w) * 30 + 15}" cy="${(r[1] + Math.floor(i / w)) * 30 + 15}" r="6.5" fill="${['#a9bd98', '#93ab82', '#8a6fc0'][i % 3]}" stroke-width="1.6"/>`; }) : ''}</svg>`;
    rang.textContent = m.i < l.length ? `Carré ${m.i + 1} sur ${l.length} · une case mesure 1 pied de côté` : 'Tout est planté.';
    consigne.replaceChildren(insecables(`Son tour mesure ${2 * (d[0] + d[1])} pieds. Il contient ${d[0] * d[1]} cases.`));
  };
  zone.addEventListener('click', ev => {
    const s = zone.firstElementChild, b = s && s.getBoundingClientRect(); if (!b || m.i >= l.length || fige) return;
    const x = Math.floor(((ev.clientX - b.left) / b.width * (L * 30 + 12) - 6) / 30), y = Math.floor(((ev.clientY - b.top) / b.height * (H * 30 + 12) - 6) / 30);
    if (x < 0 || y < 0 || x >= L || y >= H) return;
    if (!coin) { coin = [x, y]; r = null; annoncer(message, 'Touche maintenant le coin opposé.'); }
    else { r = [Math.min(coin[0], x), Math.min(coin[1], y), Math.max(coin[0], x), Math.max(coin[1], y)]; coin = null; annoncer(message, ''); }
    m.r = r; ctx.sauver(); maj();
  });
  const planter = () => {
    if (m.i >= l.length || fige) return;
    if (!r) { annoncer(message, 'Touche deux coins opposés pour tracer ton carré de plantes.'); return; }
    const d = l[m.i], a = r[2] - r[0] + 1, b = r[3] - r[1] + 1, T = 2 * (d[0] + d[1]), S = d[0] * d[1], juste = 2 * (a + b) === T && a * b === S;
    if (!juste && ++m.e < 4) {
      m.rate++; ctx.sauver();
      annoncer(message, m.e === 1 ? (2 * (a + b) === T ? 'Le tour est juste, mais pas le nombre de cases.' : a * b === S ? 'Le nombre de cases est juste, mais pas le tour.' : 'Ni le tour, ni le nombre de cases ne sont justes.') : m.e === 2 ? `La moitié du tour, c'est une longueur et une largeur : elles font ${T / 2} ensemble.` : `Cherche deux nombres. Ensemble, ils font ${T / 2}. Multipliés, ils font ${S}.`, true); return;
    }
    if (!juste) { m.rate++; r = [0, 0, d[0] - 1, d[1] - 1]; }
    const dit = x => `${x[0]} + ${x[1]} = ${x[0] + x[1]}, donc un tour de ${2 * (x[0] + x[1])} ; ${x[0]} × ${x[1]} = ${x[0] * x[1]}`;
    m.i++; m.e = 0; m.r = null; ctx.sauver(); fige = true;
    if (m.i >= l.length) { maj(); ctx.fini(!m.rate ? 3 : m.rate <= 4 ? 2 : 1, l.map(dit).join('. ') + '.'); return; }
    annoncer(message, `${juste ? 'C\'est planté !' : 'Voici comment :'} ${dit(d)}.`, !juste);
    const garde = r; m.i--; maj(); m.i++; setTimeout(() => { fige = false; if (zone.isConnected && r === garde) { r = null; maj(); } }, 1100);
  };
  maj();
  return { haut: [rang, consigne, zone, message], bas: h('button', { type: 'button', class: 'principal', clic: planter }, 'Planter'), touche: k => k === 'Enter' && (planter(), true) };
};

/* ---------- L\'abaque : ajouter ou retirer avec des jetons, en échangeant dix contre un ---------- */
/* q.v : des séries de [nombre posé, signe, nombre à ajouter ou à retirer]. */
EPREUVES.abaque = (q, ctx) => {
  const l = q.v[ctx.v % q.v.length], V = [1000, 100, 10, 1], R = ['M', 'C', 'X', 'I'], m = ctx.memo, message = zoneMessage(), zone = h('div', { class: 'scene abaque' }), rang = h('p', { class: 'note' }), consigne = h('p', { class: 'consigne' });
  m.i = m.i || 0; m.rate = m.rate || 0; m.e = m.e || 0;
  const pose = n => V.map(v => Math.floor(n / v) % 10), vaut = t => t.reduce((s, x, i) => s + x * V[i], 0), total = ([a, s, b]) => s === '+' ? a + b : a - b;
  if (!Array.isArray(m.t) || m.t.length !== 4 || !m.t.every(x => Number.isInteger(x) && x >= 0 && x <= 20)) m.t = pose(l[Math.min(m.i, l.length - 1)][0]);
  let fige = false;
  const maj = () => {
    zone.innerHTML = `<svg viewBox="0 0 400 214" role="img" aria-label="Un abaque à quatre colonnes" stroke="${ENCRE}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${rect(3, 3, 394, 208, 8, '#b98a5a')}${V.map((v, i) => rect(12 + i * 95, 12, 91, 190, 3, '#efe2c6') + texte(57 + i * 95, 36, R[i], 24, '#a5432c') + texte(57 + i * 95, 52, N(v), 13, '#6b5844') + fois(m.t[i], k => rond(28 + i * 95 + k % 4 * 19.5, 190 - Math.floor(k / 4) * 25, 9.6, m.t[i] > 9 ? '#c98a2e' : '#a5432c', 'stroke-width="2.4"'))).join('')}</svg>`;
    const [a, s, b] = l[Math.min(m.i, l.length - 1)];
    rang.textContent = m.i < l.length ? `Compte ${m.i + 1} sur ${l.length}` : 'Les comptes sont faits.';
    consigne.replaceChildren(insecables(`Il y a ${N(a)} sur l'abaque. ${s === '+' ? 'Ajoute' : 'Retire'} ${N(b)}.`));
  };
  const change = (i, d) => { if (fige) return; const t = [...m.t]; t[i] += d; if (t[i] < 0) { annoncer(message, 'Cette colonne est vide. Casse un jeton de la colonne de gauche : il en donne dix ici.'); return; } if (t[i] > 20) { annoncer(message, 'La colonne est pleine. Échange dix jetons contre un.'); return; } m.t = t; ctx.sauver(); annoncer(message, ''); maj(); };
  const grouper = i => { if (fige) return; if (m.t[i] < 10) { annoncer(message, 'Il faut dix jetons dans cette colonne pour en faire un à gauche.'); return; } if (m.t[i - 1] >= 20) return; m.t[i] -= 10; m.t[i - 1]++; ctx.sauver(); annoncer(message, ''); maj(); };
  const casser = i => { if (fige) return; if (!m.t[i]) { annoncer(message, 'Il n\'y a pas de jeton à casser dans cette colonne.'); return; } if (m.t[i + 1] > 10) { annoncer(message, 'Il n\'y a plus de place à droite.'); return; } m.t[i]--; m.t[i + 1] += 10; ctx.sauver(); annoncer(message, ''); maj(); };
  const colonne = i => h('div', {}, h('button', { type: 'button', 'aria-label': `Ajouter un jeton de ${V[i]}`, clic: () => change(i, 1) }, '+'), h('button', { type: 'button', 'aria-label': `Retirer un jeton de ${V[i]}`, clic: () => change(i, -1) }, '−'),
    i ? h('button', { type: 'button', class: 'echange', 'aria-label': `Échanger dix jetons de ${V[i]} contre un jeton de ${V[i - 1]}`, clic: () => grouper(i) }, '← 10 en 1') : h('span', {}), i < 3 ? h('button', { type: 'button', class: 'echange', 'aria-label': `Casser un jeton de ${V[i]} en dix jetons de ${V[i + 1]}`, clic: () => casser(i) }, '1 en 10 →') : h('span', {}));
  const valider = () => {
    if (m.i >= l.length || fige) return;
    const c = l[m.i], but = total(c), deborde = m.t.some(x => x > 9), juste = vaut(m.t) === but && !deborde, dit = x => `${N(x[0])} ${x[1] === '+' ? '+' : '−'} ${N(x[2])} = ${N(total(x))}`;
    if (!juste && ++m.e < 4) {
      m.rate++; ctx.sauver(); const i = pose(but).findIndex((x, k) => x !== m.t[k]);
      annoncer(message, deborde ? 'Une colonne a dix jetons ou plus. Il faut les échanger contre un seul, à gauche.' : m.e === 1 ? 'Le compte n\'est pas bon.' : m.e === 2 ? `Vérifie sur ton cahier : pose ${N(c[0])} ${c[1] === '+' ? '+' : '−'} ${N(c[2])}.` : `Regarde la colonne ${R[i]}.`, true); return;
    }
    if (!juste) { m.rate++; m.t = pose(but); }
    m.i++; m.e = 0; fige = true; const montre = m.t;
    if (m.i >= l.length) { ctx.sauver(); maj(); ctx.fini(!m.rate ? 3 : m.rate <= 4 ? 2 : 1, l.map(dit).join('. ') + '.'); return; }
    annoncer(message, `${juste ? 'C\'est juste !' : 'Voici :'} ${dit(c)}.`, !juste);
    m.i--; maj(); m.i++; m.t = pose(l[m.i][0]); ctx.sauver();
    setTimeout(() => { fige = false; if (zone.isConnected) { maj(); } }, 1300);
  };
  maj();
  return { haut: [rang, consigne, zone, message], bas: h('div', {}, h('div', { class: 'abaque-touches' }, V.map((_, i) => colonne(i))), h('button', { type: 'button', class: 'principal', clic: valider }, 'Valider')), touche: k => k === 'Enter' && (valider(), true) };
};
