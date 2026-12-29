/* Le royaume de France : ses patients, et ses trois épreuves nouvelles (la balance, le vitrail en fractions, l'itinéraire).
 * Les patients suivent le modèle de siecles-soins.js, les épreuves celui de siecles-epreuves.js. */
Object.assign(PATIENTS, {
  poussiere: {
    nom: 'Neige, le palefroi du roi', image: 'palefroi', gueri: { selle: 1 }, cadre: [-104, -106, 208, 200], dessin: f => DESSINS.palefroi(f ? { selle: 1 } : {}),
    signes: [['oeil', -86, -36, 20, 'Les naseaux', 'Grands ouverts, comme après un galop. Pourtant, elle n\'a pas bougé.', 'des naseaux grands ouverts'], ['oreille', -20, -34, 24, 'La gorge', 'Elle tousse dès qu\'elle met le nez dans son foin.', 'une toux devant le foin'], ['oeil', 40, 10, 32, 'Le flanc', 'À chaque souffle, son ventre se serre deux fois. Elle force pour vider son air.', 'un ventre qui force'], ['main', -48, -66, 18, 'Le front', 'Tiède, comme d\'habitude. Rien ne coule de son nez.', 'pas de fièvre']],
    coeur: { bpm: 36, norme: 'Chez un cheval au repos, on compte souvent entre 28 et 40 battements par minute.', juste: 1 },
    causes: [['La poussière du foin irrite ses poumons', ['une toux devant le foin', 'des naseaux grands ouverts', 'un ventre qui force', 'pas de fièvre']], ['Une maladie qu\'un autre cheval lui a donnée', ['un front brûlant', 'le nez qui coule', 'un cœur rapide']], ['Une pomme coincée dans la gorge', ['elle bave', 'elle tend le cou', 'elle n\'avale plus']]],
    gestes: [['La sortir au pré, à l\'air pur', 1], ['Mouiller son foin avant de le lui donner', 1], ['Ouvrir grand les portes de l\'écurie', 1], ['Balayer pendant qu\'elle est dehors', 1], ['Fermer partout pour qu\'elle ait chaud', 0], ['Lui donner encore plus de foin sec', 0], ['La faire galoper pour déboucher ses poumons', 0]],
    indice: 'Qu\'est-ce qui vole dans l\'air quand on secoue du foin sec ? Comment l\'en éloigner ?', sait: 'C\'est une sorte d\'asthme du cheval. Aujourd\'hui encore, le premier remède est l\'air pur : du pré, peu de poussière, du foin mouillé. Le vétérinaire ajoute parfois un médicament à respirer.'
  },
  sabots: {
    nom: 'Martin, l\'âne du chantier', image: 'ane', gueri: {}, cadre: [-104, -128, 208, 226], dessin: f => DESSINS.ane(f ? {} : { longs: 1 }),
    signes: [['oeil', -46, 80, 24, 'Les sabots', 'La corne a tellement poussé qu\'elle rebique, comme une vieille chaussure.', 'des sabots beaucoup trop longs'], ['main', -28, 50, 18, 'La jambe', 'Ni chaude, ni gonflée. Il te laisse faire.', 'des jambes ni chaudes ni gonflées'], ['oeil', 40, 52, 26, 'La marche', 'Il pose l\'arrière du pied d\'abord. Il trébuche sur les pavés.', 'il marche sur les talons'], ['main', 20, -8, 32, 'Le dos', 'Pas de plaie sous le bât. Il mange bien, et il est têtu : tout va bien de ce côté.', 'un dos en bon état']],
    causes: [['Personne n\'a taillé ses sabots depuis longtemps', ['des sabots beaucoup trop longs', 'il marche sur les talons', 'un dos en bon état']], ['Il s\'est cassé une jambe', ['une jambe très gonflée', 'il ne pose plus le pied']], ['Son chargement est trop lourd', ['des plaies sur le dos', 'le dos creusé']]],
    gestes: [['Appeler le maréchal pour couper la corne', 1], ['Tailler un peu, puis revenir plusieurs fois', 1], ['Le mettre sur un sol sec', 1], ['Noter le jour du prochain rendez-vous', 1], ['Tout couper d\'un seul coup, très court', 0], ['Lui mettre des fers par-dessus', 0], ['Attendre que ça casse tout seul', 0]],
    indice: 'La corne pousse comme un ongle. Si on en coupait beaucoup trop, que se passerait-il ?', sait: 'La corne d\'un sabot pousse sans arrêt, comme tes ongles. Un âne qui marche peu, ou sur un sol mou, ne l\'use pas assez. Il faut la faire tailler environ toutes les six à dix semaines.'
  },
  chaux: {
    nom: 'Plâtre, le chat du chantier', image: 'chatChantier', gueri: { dort: 1 }, cadre: [-84, -76, 168, 156], dessin: f => DESSINS.chatChantier(f ? { dort: 1 } : { chaux: 1 }),
    signes: [['oeil', -6, 46, 24, 'Les pattes', 'Couvertes d\'une poudre blanche. Dessous, la peau est toute rouge.', 'une poudre blanche et une peau rouge'], ['oeil', 0, -8, 16, 'La bouche', 'Il veut se lécher les pattes, puis il s\'arrête et secoue la tête.', 'il essaie de se lécher'], ['main', 30, 20, 24, 'Le corps', 'Il se laisse toucher partout, sauf aux pattes.', 'seules les pattes lui font mal'], ['oeil', 48, 62, 18, 'Le sol', 'Des petites traces blanches. Elles viennent du tas de chaux vive.', 'des traces depuis le tas de chaux']],
    causes: [['Il a marché dans la chaux vive, et elle le brûle', ['une poudre blanche et une peau rouge', 'des traces depuis le tas de chaux', 'il essaie de se lécher']], ['Il s\'est battu avec un autre chat', ['des griffures', 'une oreille déchirée']], ['Il a marché dans la farine', ['une poudre blanche', 'une peau rose et saine']]],
    gestes: [['Mettre des gants', 1], ['Brosser d\'abord la poudre, à sec', 1], ['Rincer longtemps sous l\'eau qui coule', 1], ['L\'empêcher de se lécher', 1], ['Tremper ses pattes dans un seau, poudre comprise', 0], ['Le laisser faire sa toilette', 0], ['Mettre du vinaigre dessus', 0]],
    indice: 'La chaux vive chauffe quand elle touche l\'eau. Que faut-il donc enlever en premier ?', sait: 'La chaux vive brûle la peau et chauffe avec l\'eau. On enlève la poudre, puis on rince au moins quinze minutes à l\'eau qui coule, et on part chez le vétérinaire. Pour toi aussi : jamais les mains dans un sac de chaux ou de ciment.'
  },
  pattes: {
    nom: 'Rousse, la poule des Halles', image: 'pouleHalles', gueri: {}, cadre: [-88, -92, 176, 182], dessin: f => DESSINS.pouleHalles(f ? {} : { gale: 1 }),
    signes: [['oeil', 8, 50, 24, 'Les pattes', 'Les écailles se soulèvent. Dessous, il y a des croûtes grises.', 'des écailles soulevées'], ['oeil', -36, -64, 18, 'La crête', 'Bien rouge et bien droite. C\'est bon signe.', 'une crête bien rouge'], ['main', 24, 8, 26, 'Le corps', 'Ses plumes sont lisses, son ventre est souple.', 'des plumes en bon état'], ['oreille', -52, -34, 15, 'Le bec', 'Elle caquette, et elle picore ta manche. L\'appétit va bien !', 'elle mange bien']],
    causes: [['De minuscules bêtes vivent sous ses écailles', ['des écailles soulevées', 'une crête bien rouge', 'des plumes en bon état']], ['Elle n\'a pas assez à manger', ['un corps tout maigre', 'une crête pâle']], ['Elle est en train de changer de plumes', ['des plumes partout', 'des trous dans son plumage']]],
    gestes: [['Laver ses pattes à l\'eau tiède et au savon', 1], ['Les enduire d\'huile ou de graisse', 1], ['La séparer des autres poules', 1], ['Nettoyer le perchoir', 1], ['Arracher les croûtes', 0], ['La remettre tout de suite avec les autres', 0], ['Lui couper les plumes', 0]],
    indice: 'Ces bêtes respirent. Que se passe-t-il si l\'on couvre tout d\'huile ? Et où vont-elles se cacher ensuite ?', sait: 'C\'est la gale des pattes. Son parasite est un cousin de l\'araignée, si petit qu\'on ne le voit pas. Il passe d\'une poule à l\'autre. Aujourd\'hui, un vétérinaire peut aussi donner un médicament.'
  },
  plume: {
    nom: 'Éclair, le faucon de Louis', image: 'faucon', gueri: { repare: 1 }, cadre: [-84, -98, 168, 196], dessin: f => DESSINS.faucon(f ? { repare: 1 } : { casse: 1 }),
    signes: [['oeil', 14, 62, 22, 'La queue', 'Une grande plume est cassée. Le bout pend de travers.', 'une plume de la queue cassée'], ['oeil', 28, -4, 18, 'Les ailes', 'Longues, pointues et bien serrées contre le corps. Elles sont pareilles.', 'deux ailes intactes'], ['oeil', -14, -70, 15, 'L\'œil', 'Il te suit partout. Rien ne lui échappe.', 'un regard vif'], ['main', -14, 6, 20, 'Le corps', 'Ses os sont entiers. Il serre fort le gant : il a de la force.', 'des os entiers']],
    causes: [['Il a cassé une plume, il vole donc de travers', ['une plume de la queue cassée', 'deux ailes intactes', 'un regard vif']], ['Il a une aile cassée', ['une aile qui pend', 'il ne serre plus ses serres']], ['Il est en train de muer', ['des plumes entières au sol', 'des plumes neuves qui poussent']]],
    gestes: [['Couvrir sa tête d\'un petit capuchon pour le calmer', 1], ['Couper net la plume, là où elle est cassée', 1], ['Glisser une fine tige dans les deux tuyaux', 1], ['Y fixer une plume tombée de même longueur', 1], ['Arracher la plume cassée', 0], ['Couper la même plume de l\'autre côté', 0], ['Le lancer pour voir s\'il vole', 0]],
    indice: 'Le tuyau d\'une plume est creux. Et l\'an dernier, Louis a ramassé les plumes tombées pendant la mue…', sait: 'Les fauconniers appellent cela « enter » une plume. On le faisait déjà au Moyen Âge, et des soigneurs le font encore. Cela ne fait pas mal : une plume finie de pousser est comme un cheveu. À la mue suivante, une neuve la remplace.'
  },
  fourbu: {
    nom: 'Biscuit, le poney de Louis', image: 'poney', gueri: { gueri: 1 }, cadre: [-104, -94, 214, 180], dessin: f => DESSINS.poney(f ? { gueri: 1 } : {}),
    signes: [['oeil', 14, 30, 24, 'Sa position', 'Il se penche en arrière et tend ses jambes de devant, comme s\'il marchait sur des braises.', 'il se penche en arrière'], ['main', -48, 66, 20, 'Les sabots de devant', 'Chauds, tous les deux. Au-dessus, tu sens son sang battre très fort.', 'deux sabots chauds'], ['main', -12, -44, 22, 'Le cou', 'Il est épais et dur, avec un bourrelet sous la crinière.', 'un cou très gras'], ['oeil', -84, -24, 18, 'La bouche', 'Des miettes de gâteau partout. Et de l\'orge jusque dans les narines.', 'des miettes de gâteau et d\'orge']],
    coeur: { bpm: 64, norme: 'Chez un cheval ou un poney au repos, on compte souvent entre 28 et 48 battements par minute.', juste: 2 },
    causes: [['Il a trop mangé, et ses pieds sont enflammés : une fourbure', ['il se penche en arrière', 'deux sabots chauds', 'un cou très gras', 'des miettes de gâteau et d\'orge']], ['Une infection dans un seul sabot', ['un seul sabot chaud', 'un pied en l\'air']], ['Il est fatigué par la route', ['des jambes froides', 'un cœur calme', 'il dort debout']]],
    gestes: [['Supprimer l\'orge et les gâteaux', 1], ['Rafraîchir ses pieds dans l\'eau froide', 1], ['Lui faire un lit très épais et très mou', 1], ['Le laisser au repos', 1], ['Le faire trotter pour qu\'il maigrisse', 0], ['Le mettre dans un grand pré bien vert', 0], ['Lui donner un dernier gâteau pour le consoler', 0]],
    indice: 'Trop de sucre a enflammé ses pieds. Qu\'est-ce qui apaise un pied brûlant ? Que faut-il arrêter ?', sait: 'La fourbure est une urgence : on appelle le vétérinaire le jour même. L\'herbe de printemps, le grain et les friandises en sont souvent la cause. Aimer un poney, c\'est aussi savoir lui dire non.'
  }
});
/* Une fleur de lis à broder. */
PATRONS.fleurdelis = { pts: [[125, 24], [150, 72], [146, 118], [186, 84], [220, 112], [206, 158], [162, 168], [166, 214], [125, 262], [84, 214], [88, 168], [44, 158], [30, 112], [64, 84], [104, 118], [100, 72]], faux: [[36, 250], [125, 146], [125, 202], [38, 206], [212, 206], [60, 44], [192, 44]], nom: 'la fleur de lis' };

/* ---------- La balance : trouver les poids, des deux côtés s'il le faut ---------- */
/* q.v : des séries de sacs à peser ; q.poids : les poids de fer. Un poids posé avec le sac se retire, au lieu de s'ajouter. */
EPREUVES.balance = (q, ctx) => {
  const P = q.poids || [1, 3, 9, 27], l = q.v[ctx.v % q.v.length], m = ctx.memo, message = zoneMessage(), zone = h('div', { class: 'scene balance' }), rang = h('p', { class: 'note' }), consigne = h('p', { class: 'consigne' });
  m.i = m.i || 0; m.rate = m.rate || 0; m.e = m.e || 0;
  if (!Array.isArray(m.pos) || m.pos.length !== P.length) m.pos = P.map(() => 0); // 0 : sur la table, 1 : à droite, -1 : avec le sac
  let penche = 0;
  const cote = s => P.filter((_, i) => m.pos[i] === s), somme = t => t.reduce((a, b) => a + b, 0);
  const poidsDessin = (n, x, y) => { const t = .3 + Math.log(n + 1) * .1; return placer(forme('M-34 40L-24-26H24L34 40Z', '#5b6167') + trait('M-14-28Q0-58 14-28', ENCRE, 13) + trait('M-14-28Q0-58 14-28', '#7b8288', 7) + texte(0, 26, String(n), 38, '#f3e8cf'), x, y - 40 * t, t); };
  const boutons = P.map((n, i) => h('button', { type: 'button', class: 'poids', clic: () => { m.pos[i] = m.pos[i] === 0 ? 1 : m.pos[i] === 1 ? -1 : 0; penche = 0; ctx.sauver(); maj(); } }, h('b', {}, String(n)), h('small', {})));
  const maj = () => {
    const n = l[Math.min(m.i, l.length - 1)], a = penche * 9, rad = a * Math.PI / 180, bout = s => [200 + s * 128 * Math.cos(rad), 66 + s * 128 * Math.sin(rad)];
    const plateau = (s, dedans) => { const [x, y] = bout(s); return trait(`M${x} ${y}L${x - 54} ${y + 98}M${x} ${y}L${x + 54} ${y + 98}`, '#7b8288', 2.6) + dedans(x, y + 98) + forme(`M${x - 66} ${y + 98}H${x + 66}Q${x + 44} ${y + 120} ${x} ${y + 120}Q${x - 44} ${y + 120} ${x - 66} ${y + 98}Z`, '#c99b4a'); };
    const range = (t, x, y) => { const pas = 30; return t.map((k, i) => poidsDessin(k, x + (i - (t.length - 1) / 2) * pas, y)).join(''); };
    zone.innerHTML = `<svg viewBox="0 0 400 236" role="img" aria-label="Une balance à deux plateaux" stroke="${ENCRE}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${rect(-10, 218, 420, 30, 0, '#c39a69')}${rect(193, 62, 14, 152, 3, '#9a7350')}${rect(150, 208, 100, 12, 4, '#8a6242')}${plateau(-1, (x, y) => { const p = cote(-1); return placer(forme('M-26 0Q-38-40-14-52H14Q38-40 26 0Z', '#cfb283') + trait('M-14-52Q0-44 14-52', '#8a6242', 4) + texte(0, -14, String(n), 26), p.length ? x - 36 : x, y, .84) + range(p, x + 22, y); })}${plateau(1, (x, y) => range(cote(1), x, y))}<g transform="rotate(${a} 200 66)">${rect(66, 60, 268, 12, 5, '#b98a3a')}</g>${rond(200, 66, 11, '#d9a93a')}</svg>`;
    boutons.forEach((b, i) => { b.classList.toggle('droite', m.pos[i] === 1); b.classList.toggle('gauche', m.pos[i] === -1); b.lastChild.textContent = ['avec le sac', 'sur la table', 'en face'][m.pos[i] + 1]; b.setAttribute('aria-label', `Poids de ${P[i]} : ${b.lastChild.textContent}`); });
    rang.textContent = m.i < l.length ? `Sac ${m.i + 1} sur ${l.length}` : 'Tout est pesé.';
    consigne.replaceChildren(insecables(`Ce sac doit peser ${n} onces. Mets la balance en équilibre.`));
  };
  /* L'écriture d'un nombre avec 1, 3, 9 et 27, ajoutés ou retirés. */
  const solution = n => { const r = P.map(() => 0); for (let k = 0; k < 3 ** P.length; k++) { let s = 0, x = k; P.forEach((p, i) => { r[i] = x % 3 - 1; x = Math.floor(x / 3); s += r[i] * p; }); if (s === n) return [...r]; } return r; };
  const dit = (n, r) => `${P.filter((_, i) => r[i] === 1).reverse().join(' + ')}${P.filter((_, i) => r[i] === -1).reverse().map(x => ` − ${x}`).join('')} = ${n}`;
  const peser = () => {
    if (m.i >= l.length) return;
    const n = l[m.i], d = somme(cote(1)) - somme(cote(-1)) - n;
    if (m.pos.every(x => !x)) { annoncer(message, 'Pose d\'abord des poids. Touche un poids pour le changer de place.'); return; }
    penche = Math.sign(d); 
    if (d && ++m.e < 4) { m.rate++; ctx.sauver(); maj(); annoncer(message, `${d > 0 ? 'Le côté des poids est trop lourd.' : 'Le côté du sac est trop lourd.'} ${m.e === 1 ? '' : m.e === 2 ? 'Un poids peut aussi aller avec le sac.' : 'Commence par un poids plus lourd que le sac, puis retire ce qui dépasse.'}`.trim(), true); return; }
    const donne = !!d; if (donne) { m.rate++; m.pos = solution(n); penche = 0; }
    maj(); const phrase = `${donne ? 'Voici comment : ' : 'En équilibre ! '}${dit(n, m.pos)}.`;
    m.i++; m.e = 0; ctx.sauver();
    if (m.i >= l.length) { maj(); ctx.fini(!m.rate ? 3 : m.rate <= 4 ? 2 : 1, l.map(x => dit(x, solution(x))).join(' ; ') + '.'); return; }
    m.pos = P.map(() => 0); penche = 0; ctx.sauver(); setTimeout(() => { if (zone.isConnected) maj(); }, 900); annoncer(message, `${phrase} Sac suivant.`, donne);
  };
  maj();
  return { haut: [rang, consigne, zone, message], bas: h('div', {}, h('div', { class: 'les-poids' }, boutons), h('button', { type: 'button', class: 'principal', clic: peser }, 'Peser')), touche: k => k === 'Enter' && (peser(), true) };
};

/* ---------- Le vitrail : colorer des fractions de la rose ---------- */
/* q.v : [[couleur, numérateur, dénominateur], …] ; le reste est jaune. 24 pièces de même rang : on compte les pièces, pas la surface. */
EPREUVES.vitrail = (q, ctx) => {
  const parts = q.v[ctx.v % q.v.length], m = ctx.memo, message = zoneMessage(), zone = h('div', { class: 'scene vitrail' }), NOMS_C = ['rouge', 'bleu', 'vert', 'jaune'];
  const attendu = [0, 0, 0, 0]; parts.forEach(([c, a, b]) => { attendu[c] = 24 * a / b; }); attendu[3] = 24 - attendu[0] - attendu[1] - attendu[2];
  if (!Array.isArray(m.pieces) || m.pieces.length !== 24) m.pieces = Array(24).fill(-1);
  let c = 0;
  const maj = () => { zone.innerHTML = `<svg viewBox="-112 -112 224 224" role="img" aria-label="Une rose de 24 pièces de verre" stroke="${ENCRE}" stroke-width="4" stroke-linejoin="round">${vitrailRond(m.pieces, i => `data-i="${i}"`)}</svg>`; choix.forEach((b, i) => { b.classList.toggle('pris', i === c); b.setAttribute('aria-pressed', String(i === c)); }); };
  const choix = NOMS_C.map((n, i) => h('button', { type: 'button', class: 'couleur', clic: () => { c = i; maj(); } }, h('i', { style: `background:${COULEURS_VITRAIL[i]}` }), n[0].toUpperCase() + n.slice(1)));
  zone.addEventListener('click', ev => { const p = ev.target.closest('[data-i]'); if (!p) return; const i = Number(p.dataset.i); m.pieces[i] = m.pieces[i] === c ? -1 : c; ctx.sauver(); maj(); });
  const fraction = (a, b) => h('span', { class: 'frac', role: 'img', 'aria-label': `${a} sur ${b}` }, h('i', {}, String(a)), h('i', {}, String(b)));
  const valider = () => {
    const nb = [0, 1, 2, 3].map(k => m.pieces.filter(x => x === k).length), faux = [0, 1, 2, 3].filter(k => nb[k] !== attendu[k]);
    if (m.pieces.includes(-1)) { annoncer(message, 'Il reste des pièces sans couleur.'); return; }
    if (!faux.length || !encore(ctx, 4)) {
      const sol = `${parts.map(([k, a, b]) => `${a}/${b} de 24 = ${attendu[k]} en ${NOMS_C[k]}`).join(' ; ')} ; le reste, ${attendu[3]} en jaune.`;
      if (faux.length) { let k = 0, reste = [...attendu]; m.pieces = m.pieces.map(() => { while (!reste[k]) k++; reste[k]--; return k; }); maj(); }
      ctx.fini(faux.length ? 1 : noteDe(ctx), sol); return;
    }
    annoncer(message, m.e === 1 ? `${pluriel(4 - faux.length, 'couleur est juste', 'couleurs sont justes')} sur 4. Recompte tes pièces.` : m.e === 2 ? `Il y a 24 pièces. Pour ${parts[0][1]}/${parts[0][2]}, partage 24 en ${parts[0][2]}, puis prends ${parts[0][1]} ${parts[0][1] > 1 ? 'parts' : 'part'}.` : `À revoir : ${faux.map(k => NOMS_C[k]).join(', ')}.`, true);
  };
  maj();
  return { haut: [h('p', { class: 'histoire commande' }, ...parts.flatMap(([k, a, b], i) => [i ? ', ' : '', fraction(a, b), ` en ${NOMS_C[k]}`]), ', le reste en jaune.'), zone, message], bas: h('div', {}, h('div', { class: 'couleurs quatre' }, choix), h('button', { type: 'button', class: 'principal', clic: valider }, 'Poser le vitrail')) };
};

/* ---------- L'itinéraire : trouver le plus court chemin, et calculer sa longueur ---------- */
/* q.villes : {id: [nom, x, y, côté du nom]} ; q.routes : [a, b, km, place du nombre sur la route] ; q.v : les ponts coupés, série par série. */
EPREUVES.chemin = (q, ctx) => {
  const coupes = q.v[ctx.v % q.v.length], V = q.villes, R = q.routes, m = ctx.memo, message = zoneMessage(), zone = h('div', { class: 'scene chemin' }), casse = i => coupes.includes(i);
  const route = (a, b) => R.findIndex(([x, y], i) => !casse(i) && (x === a && y === b || x === b && y === a)), long = p => p.slice(1).reduce((s, v, i) => s + R[route(p[i], v)][2], 0);
  const valide = p => Array.isArray(p) && p[0] === q.dep && p.every(v => typeof v === 'string' && Object.hasOwn(V, v)) && p.slice(1).every((v, i) => route(p[i], v) >= 0);
  if (!valide(m.pas)) m.pas = [q.dep];
  m.txt = typeof m.txt === 'string' ? m.txt : '';
  /* Le plus court de tous les chemins, sans repasser deux fois au même endroit. */
  const meilleur = (() => { let mieux = null; const va = p => { const d = p[p.length - 1]; if (d === q.but) { if (!mieux || long(p) < long(mieux)) mieux = p; return; } Object.keys(V).forEach(v => { if (!p.includes(v) && route(d, v) >= 0) va([...p, v]); }); }; va([q.dep]); return mieux; })();
  const kase = h('div', { class: 'case actif', 'aria-live': 'polite' });
  const maj = () => {
    const pris = i => m.pas.slice(1).some((v, k) => route(m.pas[k], v) === i);
    zone.innerHTML = `<svg viewBox="0 0 400 256" role="img" aria-label="La carte des routes" stroke="${ENCRE}" stroke-linejoin="round" stroke-linecap="round"><rect width="400" height="256" fill="#dbe0ae" stroke="none"/><path d="M-10 196Q80 206 130 226T250 206T410 214" fill="none" stroke="#7fb0c2" stroke-width="10"/><path d="M50-10Q86 40 150 62T290 52T410 12" fill="none" stroke="#7fb0c2" stroke-width="9"/>
${R.map(([a, b], i) => { const [, x, y] = V[a], [, u, w] = V[b]; return trait(`M${x} ${y}L${u} ${w}`, casse(i) ? '#b9ad8c' : pris(i) ? '#a5432c' : '#fff7e2', pris(i) ? 9 : 6, casse(i) ? 'stroke-dasharray="3 12"' : ''); }).join('')}
${R.map(([a, b, d, f = .5], i) => { const [, x, y] = V[a], [, u, w] = V[b], cx = x + (u - x) * f, cy = y + (w - y) * f; return casse(i) ? trait(`M${cx - 9} ${cy - 9}L${cx + 9} ${cy + 9}M${cx + 9} ${cy - 9}L${cx - 9} ${cy + 9}`, '#a5432c', 5) : `<rect x="${cx - 15}" y="${cy - 11}" width="30" height="22" rx="6" fill="#fffaf0" stroke-width="1.6"/>` + texte(cx, cy + 6, String(d), 16); }).join('')}
${Object.entries(V).map(([id, [nom, x, y, dy]]) => `<g data-v="${id}"><circle cx="${x}" cy="${y}" r="26" fill="transparent" stroke="none"/><circle cx="${x}" cy="${y}" r="11" fill="${m.pas.includes(id) ? '#a5432c' : id === q.but ? '#e6bf57' : '#fffaf0'}" stroke-width="3"/><text x="${x}" y="${y + dy}" font-size="15" font-weight="bold" text-anchor="${x < 40 ? 'start' : x > 360 ? 'end' : 'middle'}" fill="${ENCRE}" stroke="#dbe0ae" stroke-width="4" paint-order="stroke">${nom}</text></g>`).join('')}</svg>`;
    kase.textContent = m.txt || '\u00a0';
  };
  zone.addEventListener('click', ev => {
    const g = ev.target.closest('[data-v]'); if (!g) return;
    const id = g.dataset.v, k = m.pas.indexOf(id), d = m.pas[m.pas.length - 1];
    if (k >= 0) m.pas = m.pas.slice(0, k + 1); // toucher une étape déjà prise : on revient là
    else if (d === q.but) { annoncer(message, `Tu es déjà à ${V[q.but][0]}. Touche une étape pour repartir de là.`); return; }
    else if (route(d, id) < 0) { annoncer(message, `Aucune route ne va tout droit de ${V[d][0]} à ${V[id][0]}.`); return; }
    else m.pas = [...m.pas, id];
    ctx.sauver(); annoncer(message, ''); maj();
  });
  const taper = c => { if (m.txt.length < 4) m.txt += c; ctx.sauver(); maj(); }, effacer = () => { m.txt = m.txt.slice(0, -1); ctx.sauver(); maj(); };
  const valider = () => {
    if (m.pas[m.pas.length - 1] !== q.but) { annoncer(message, `Touche les villes l'une après l'autre, jusqu'à ${V[q.but][0]}.`); return; }
    if (!m.txt) { annoncer(message, 'Calcule la longueur de ton chemin, puis écris-la.'); return; }
    const d = long(m.pas), top = long(meilleur), somme = Number(m.txt) === d, court = d === top, dit = p => `${p.map(v => V[v][0]).join(', ')} : ${p.slice(1).map((v, i) => R[route(p[i], v)][2]).join(' + ')} = ${long(p)} km.`;
    if (somme && court) { ctx.fini(noteDe(ctx), dit(m.pas)); return; }
    if (!encore(ctx, 4)) { m.pas = meilleur; m.txt = String(top); maj(); ctx.fini(1, dit(meilleur)); return; }
    annoncer(message, !somme ? 'Ton addition n\'est pas juste. Refais-la, route par route.' : m.e === 1 ? 'Ton calcul est juste, mais il existe un chemin plus court.' : `Un chemin plus court existe. Il passe par ${V[meilleur[1]][0]}. Moins d'étapes, ce n'est pas toujours moins de route.`, true);
  };
  const pav = clavierNombres(taper, effacer, valider);
  maj();
  return { haut: [zone, h('div', { class: 'total' }, h('span', {}, 'Mon chemin mesure'), kase, h('span', {}, 'km')), message], bas: pav, touche: pav.touche };
};
