/* « L'expédition du temps » : les verbes, les sujets et les phrases.
 * Toutes les formes sont calculées ici. Personnes : 0 je, 1 tu, 2 il/elle, 3 nous, 4 vous, 5 ils/elles. */
const Verbes = (() => {
  const TEMPS = {
    pr: { nom: 'présent', le: 'le présent', au: 'au présent', repere: ['En ce moment', 'Aujourd\'hui', 'Maintenant'] },
    im: { nom: 'imparfait', le: 'l\'imparfait', au: 'à l\'imparfait', repere: ['Autrefois', 'À cette époque', 'Avant'] },
    fu: { nom: 'futur', le: 'le futur', au: 'au futur', repere: ['Demain', 'Bientôt', 'L\'année prochaine', 'La semaine prochaine'] },
    pc: { nom: 'passé composé', le: 'le passé composé', au: 'au passé composé', repere: ['Hier', 'Ce matin', 'Hier soir', 'La semaine dernière'] },
    ps: { nom: 'passé simple', le: 'le passé simple', au: 'au passé simple', repere: ['Ce jour-là', 'Soudain', 'Un matin'] },
    pq: { nom: 'plus-que-parfait', le: 'le plus-que-parfait', au: 'au plus-que-parfait', repere: ['La veille', 'Deux jours plus tôt', 'Bien avant'] }
  };
  const FIN = { im: ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'], fu: ['ai', 'as', 'a', 'ons', 'ez', 'ont'] };
  const mots = t => t.split(' ');

  /* Verbes irréguliers : présent, radical de l'imparfait, radical du futur, participe, passé simple. */
  const IRREGULIERS = {
    'être': { pr: mots('suis es est sommes êtes sont'), im: 'ét', fu: 'ser', pp: 'été', ps: mots('fus fus fut fûmes fûtes furent') },
    avoir: { pr: mots('ai as a avons avez ont'), im: 'av', fu: 'aur', pp: 'eu', ps: mots('eus eus eut eûmes eûtes eurent') },
    aller: { pr: mots('vais vas va allons allez vont'), im: 'all', fu: 'ir', pp: 'allé', ps: mots('allai allas alla allâmes allâtes allèrent'), etre: true },
    faire: { pr: mots('fais fais fait faisons faites font'), im: 'fais', fu: 'fer', pp: 'fait', ps: mots('fis fis fit fîmes fîtes firent') },
    dire: { pr: mots('dis dis dit disons dites disent'), im: 'dis', fu: 'dir', pp: 'dit', ps: mots('dis dis dit dîmes dîtes dirent') },
    venir: { pr: mots('viens viens vient venons venez viennent'), im: 'ven', fu: 'viendr', pp: 'venu', ps: mots('vins vins vint vînmes vîntes vinrent'), etre: true },
    pouvoir: { pr: mots('peux peux peut pouvons pouvez peuvent'), im: 'pouv', fu: 'pourr', pp: 'pu', ps: mots('pus pus put pûmes pûtes purent') },
    voir: { pr: mots('vois vois voit voyons voyez voient'), im: 'voy', fu: 'verr', pp: 'vu', ps: mots('vis vis vit vîmes vîtes virent') },
    vouloir: { pr: mots('veux veux veut voulons voulez veulent'), im: 'voul', fu: 'voudr', pp: 'voulu', ps: mots('voulus voulus voulut voulûmes voulûtes voulurent') },
    prendre: { pr: mots('prends prends prend prenons prenez prennent'), im: 'pren', fu: 'prendr', pp: 'pris', ps: mots('pris pris prit prîmes prîtes prirent') }
  };
  /* Radical fort des verbes en -er qui changent : nettoie, appelle, jette, achète. */
  const FORTS = { nettoyer: 'nettoi', essuyer: 'essui', appeler: 'appell', jeter: 'jett', acheter: 'achèt', lever: 'lèv', promener: 'promèn' };
  const AVEC_ETRE = ['arriver', 'entrer', 'rester', 'tomber', 'monter', 'retourner'];

  /* La famille d'un verbe : c'est elle que l'on révise, avec le temps. */
  const famille = v => IRREGULIERS[v] ? v : FORTS[v] ? 'change' : /[gc]er$/.test(v) ? 'gecer' : /er$/.test(v) ? 'er' : 'ir';
  const avecEtre = v => AVEC_ETRE.includes(v) || !!(IRREGULIERS[v] && IRREGULIERS[v].etre);
  const participe = v => IRREGULIERS[v] ? IRREGULIERS[v].pp : /er$/.test(v) ? v.slice(0, -2) + 'é' : v.slice(0, -1);
  function simple(v, t, p) {
    const x = IRREGULIERS[v];
    if (x) return t === 'pr' ? x.pr[p] : t === 'ps' ? x.ps[p] : x[t] + FIN[t][p];
    if (/ir$/.test(v)) {
      const r = v.slice(0, -1); // fini-
      return t === 'pr' ? r + ['s', 's', 't', 'ssons', 'ssez', 'ssent'][p] : t === 'im' ? r + 'ss' + FIN.im[p] : t === 'fu' ? v + FIN.fu[p] : r.slice(0, -1) + ['is', 'is', 'it', 'îmes', 'îtes', 'irent'][p];
    }
    const r = v.slice(0, -2), fort = FORTS[v] || r;
    const doux = s => /^[aoâ]/.test(s) ? (/g$/.test(r) ? r + 'e' : r.replace(/c$/, 'ç')) + s : r + s; // mangeons, lançons
    if (t === 'pr') return p === 3 ? doux('ons') : p === 4 ? r + 'ez' : fort + ['e', 'es', 'e', '', '', 'ent'][p];
    if (t === 'im') return doux(FIN.im[p]);
    if (t === 'fu') return fort + 'er' + FIN.fu[p];
    return doux(['ai', 'as', 'a', 'âmes', 'âtes', 'èrent'][p]);
  }
  const accorder = (pp, g, n) => pp + (g === 'f' ? 'e' : '') + (n === 'p' ? 's' : '');
  /* Toutes les formes justes pour un sujet. Avec « être », « je » peut être une fille ou un garçon, « vous » une ou plusieurs personnes. */
  function formes(v, t, s) {
    if (t !== 'pc' && t !== 'pq') return [simple(v, t, s.p)];
    const etre = avecEtre(v), aux = simple(etre ? 'être' : 'avoir', t === 'pc' ? 'pr' : 'im', s.p), pp = participe(v);
    if (!etre) return [`${aux} ${pp}`];
    const g = s.g ? [s.g] : ['f', 'm'], n = s.n ? [s.n] : s.p === 4 ? ['p', 's'] : s.p === 3 ? ['p'] : ['s'];
    return n.flatMap(x => g.map(y => `${aux} ${accorder(pp, y, x)}`));
  }

  /* ---------- Les sujets ---------- g : genre, n : nombre, k : h humain, a animal, x les deux */
  const SUJETS = [
    { m: 'je', p: 0, k: 'h' }, { m: 'tu', p: 1, k: 'h' }, { m: 'nous', p: 3, k: 'h' }, { m: 'vous', p: 4, k: 'h' },
    { m: 'il', p: 2, g: 'm', n: 's', k: 'x' }, { m: 'elle', p: 2, g: 'f', n: 's', k: 'x' }, { m: 'ils', p: 5, g: 'm', n: 'p', k: 'x' }, { m: 'elles', p: 5, g: 'f', n: 'p', k: 'x' },
    { m: 'la vétérinaire', p: 2, g: 'f', n: 's', k: 'h' }, { m: 'le soigneur', p: 2, g: 'm', n: 's', k: 'h' }, { m: 'Inès et Tom', p: 5, g: 'm', n: 'p', k: 'h', pro: 'ils' },
    { m: 'ma sœur et moi', p: 3, k: 'h', pro: 'nous' }, { m: 'toi et ton frère', p: 4, g: 'm', n: 'p', k: 'h', pro: 'vous' },
    { m: 'les enfants de la classe', p: 5, g: 'm', n: 'p', k: 'h' }, { m: 'toute l\'équipe', p: 2, g: 'f', n: 's', k: 'h', pro: 'elle' }, { m: 'tout le monde', p: 2, g: 'm', n: 's', k: 'h', pro: 'il' },
    { m: 'mes deux cousines', p: 5, g: 'f', n: 'p', k: 'h' },
    { m: 'le renard', p: 2, g: 'm', n: 's', k: 'a' }, { m: 'la louve', p: 2, g: 'f', n: 's', k: 'a' }, { m: 'les loutres', p: 5, g: 'f', n: 'p', k: 'a' },
    { m: 'les loups de la meute', p: 5, g: 'm', n: 'p', k: 'a' }, { m: 'le troupeau de rennes', p: 2, g: 'm', n: 's', k: 'a', pro: 'il' }, { m: 'le chien des bergers', p: 2, g: 'm', n: 's', k: 'a', pro: 'il' },
    { m: 'la jument et son poulain', p: 5, g: 'm', n: 'p', k: 'a', pro: 'ils' }, { m: 'les petits de la lionne', p: 5, g: 'm', n: 'p', k: 'a', pro: 'ils' }
  ];
  /* ---------- Les phrases ---------- verbe : [[qui, fin de la phrase], …] */
  const PHRASES = {
    soigner: [['h', 'un faucon blessé'], ['h', 'les animaux du refuge']], donner: [['h', 'du foin aux ânes'], ['h', 'un bain au chiot']], caresser: [['h', 'le vieux chat']],
    regarder: [['h', 'passer les oies sauvages'], ['x', 'le feu de loin']], trouver: [['h', 'une plume de geai'], ['x', 'un abri sous les rochers']], porter: [['h', 'un seau très lourd']],
    chercher: [['x', 'une source'], ['h', 'des traces dans la boue']], traverser: [['x', 'la rivière'], ['x', 'la route avec prudence']], observer: [['h', 'les étoiles'], ['x', 'une fourmi']],
    'écouter': [['x', 'les bruits de la forêt'], ['h', 'le cœur du lapin']], examiner: [['h', 'la patte du cheval']], 'étudier': [['h', 'les insectes']], oublier: [['x', 'une partie des provisions']], jouer: [['x', 'dans la neige']], crier: [['x', 'très fort']],
    manger: [['x', 'des mûres'], ['h', 'du pain et du fromage']], nager: [['x', 'jusqu\'à l\'île'], ['x', 'sous la glace']], ranger: [['h', 'les flacons de la clinique']], partager: [['x', 'le repas']], plonger: [['x', 'dans l\'eau froide']], voyager: [['x', 'vers le sud']], changer: [['x', 'de chemin']],
    lancer: [['h', 'une balle au chien']], commencer: [['x', 'à avoir froid'], ['h', 'une longue marche']], avancer: [['x', 'sans bruit']], effacer: [['h', 'le tableau']],
    arriver: [['x', 'avant la nuit']], entrer: [['x', 'dans la grange']], rester: [['x', 'près du feu']], tomber: [['x', 'dans un trou'], ['x', 'dans la neige']], monter: [['x', 'sur la colline']], retourner: [['x', 'au bord du lac']],
    'être': [['x', 'au bord de la rivière'], ['x', 'en pleine forme'], ['h', 'en retard']], avoir: [['x', 'faim'], ['x', 'peur de l\'orage'], ['x', 'besoin de calme']],
    aller: [['x', 'vers la forêt'], ['x', 'jusqu\'à la source'], ['h', 'au marché']], faire: [['x', 'le tour de l\'étang'], ['h', 'un nichoir'], ['x', 'beaucoup de bruit']],
    dire: [['h', 'la vérité'], ['h', 'bonjour aux visiteurs'], ['h', 'le nom de chaque oiseau']], venir: [['x', 'près de la maison'], ['x', 'jusqu\'à la clairière']],
    pouvoir: [['x', 'traverser la rivière'], ['x', 'sortir de l\'enclos'], ['h', 'aider les bergers']], voir: [['x', 'un aigle'], ['x', 'une lumière dans la nuit'], ['h', 'des traces de lynx']],
    vouloir: [['x', 'rentrer avant la nuit'], ['x', 'boire à la source'], ['h', 'comprendre les abeilles']], prendre: [['h', 'des notes'], ['x', 'le sentier du lac'], ['h', 'la température du veau']],
    finir: [['x', 'le repas'], ['h', 'le carnet de voyage']], choisir: [['x', 'un abri'], ['h', 'un bandage solide']], grandir: [['x', 'très vite']], bondir: [['x', 'par-dessus la barrière']], 'guérir': [['x', 'en une semaine']], nourrir: [['h', 'les oisillons']], remplir: [['h', 'les mangeoires']], 'réussir': [['x', 'à ouvrir la barrière']], 'obéir': [['x', 'au premier signal']], grossir: [['x', 'avant l\'hiver']],
    nettoyer: [['h', 'la cage du hamster'], ['h', 'la plaie']], essuyer: [['h', 'les pattes du chien']], appeler: [['h', 'le chien'], ['h', 'la vétérinaire de garde']], jeter: [['h', 'une corde dans le puits']], acheter: [['h', 'du foin']], lever: [['x', 'la tête']], promener: [['h', 'le vieux labrador']]
  };
  const accepte = (k, s) => k === 'x' ? true : s.k === k;
  const verbes = Object.keys(PHRASES);
  const maj = t => t.charAt(0).toUpperCase() + t.slice(1);
  const voyelle = t => /^[aeiouyhàâéèêëîïôû]/i.test(t);
  /* Avec « je », le pronom fait partie de la réponse : c'est à l'élève de choisir « je » ou « j' ». */
  const ecrites = (v, t, s) => formes(v, t, s).map(f => s.p === 0 ? (voyelle(f) ? 'j\'' : 'je ') + f : f);
  const avant = s => s.p === 0 ? '' : s.m + ' ';
  const pronom = s => s.pro || (s.m.includes(' ') ? (s.p === 2 ? (s.g === 'f' ? 'elle' : 'il') : s.g === 'f' ? 'elles' : 'ils') : s.m);

  return { TEMPS, SUJETS, PHRASES, verbes, famille, avecEtre, participe, simple, formes, ecrites, avant, pronom, accepte, maj, voyelle, IRREGULIERS, AVEC_ETRE, FORTS };
})();
