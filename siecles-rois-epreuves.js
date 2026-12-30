/* Le temps des rois : ses patients, et ses deux épreuves nouvelles (les coquilles de l\'imprimerie, l\'écluse).
 * Les patients suivent le modèle de siecles-soins.js, les épreuves celui de siecles-epreuves.js. */
Object.assign(PATIENTS, {
  perpetue: {
    nom: 'Perpétue, la tortue de Perrine', image: 'perpetue', gueri: { dort: 1 }, cadre: [-102, -62, 208, 124], dessin: f => DESSINS.perpetue(f ? { dort: 1 } : { reveil: 1 }),
    signes: [['oeil', 82, 24, 16, 'Les yeux', 'À peine ouverts, et un peu creux. On est en décembre : elle devrait dormir.', 'réveillée en plein hiver'], ['main', 0, -18, 26, 'La carapace', 'Chaude d\'un côté, celui de la cheminée. Froide de l\'autre.', 'une carapace chauffée par le feu'], ['main', 32, 38, 13, 'Les pattes', 'Molles. Elles bougent au ralenti, puis s\'arrêtent.', 'des gestes très lents'], ['oeil', -84, 44, 16, 'Autour d\'elle', 'Une salade toute neuve. Elle ne l\'a pas touchée.', 'elle ne mange pas']],
    causes: [['Le feu l\'a réveillée trop tôt de son sommeil d\'hiver', ['réveillée en plein hiver', 'une carapace chauffée par le feu', 'des gestes très lents', 'elle ne mange pas']], ['Elle est très vieille, et elle va mourir', ['une carapace abîmée', 'elle dort même en été']], ['Elle a faim', ['elle se jette sur la salade', 'elle cherche partout']]],
    gestes: [['L\'éloigner de la cheminée', 1], ['La peser et bien la regarder', 1], ['La remettre dans une caisse de feuilles sèches', 1], ['Choisir une pièce fraîche, où il ne gèle jamais', 1], ['La poser dehors, dans la neige', 0], ['La forcer à manger de la salade', 0], ['La garder au chaud, près du feu', 0]],
    indice: 'Pour bien dormir, il lui faut du frais, ni gel ni chaleur. Une cave, par exemple.', sait: 'La tortue d\'Hermann hiberne quatre ou cinq mois, vers 5 degrés. S\'il gèle, elle meurt. S\'il fait trop chaud, elle se réveille et s\'épuise. Aujourd\'hui, si elle a maigri, on demande l\'avis d\'un vétérinaire avant de la rendormir.'
  },
  virgule: {
    nom: 'Virgule, le chaton de l\'imprimerie', image: 'virgule', gueri: {}, cadre: [-76, -78, 152, 152], dessin: f => DESSINS.virgule(f ? {} : { teigne: 1 }),
    signes: [['oeil', 31, -46, 13, 'Près de l\'oreille', 'Un rond parfait, sans un poil. La peau fait de petites écailles.', 'un rond sans poils'], ['main', -25, 24, 15, 'Le flanc', 'Un autre rond ! Les poils du bord sont cassés tout court.', 'plusieurs ronds, aux poils cassés'], ['oeil', -4, -10, 14, 'Le museau', 'Frais et propre. Il a envie de jouer avec ta manche.', 'il est en pleine forme'], ['oeil', 17, 58, 13, 'La patte sur le bras de Toussaint', 'Toussaint relève sa manche. Il a le même rond rouge, juste là où Virgule s\'endort.', 'Toussaint a le même rond']],
    causes: [['La teigne : un champignon minuscule qui pousse sur la peau', ['un rond sans poils', 'plusieurs ronds, aux poils cassés', 'il est en pleine forme', 'Toussaint a le même rond']], ['Il s\'est brûlé avec de la colle chaude', ['une seule plaie', 'il a très mal']], ['Il s\'est battu avec un rat', ['des traces de dents', 'du sang séché']]],
    gestes: [['L\'installer quelque temps dans une pièce à part', 1], ['Se laver les mains après chaque caresse', 1], ['Nettoyer son panier et la brosse', 1], ['Montrer le bras de Toussaint à un médecin', 1], ['Le prêter à tous les enfants de la rue', 0], ['Gratter les croûtes avec l\'ongle', 0], ['Le chasser de l\'atelier', 0]],
    indice: 'Toussaint et Virgule ont la même chose. Comment empêcher ce voyage d\'une peau à l\'autre ?', sait: 'La teigne se soigne très bien, avec un médicament donné par le vétérinaire, pendant plusieurs semaines. Un chaton malade n\'est pas un chaton méchant : on le protège, et on se protège.'
  },
  versasoie: {
    nom: 'Les vers à soie de Toinette', image: 'versSoie', gueri: {}, cadre: [-98, -58, 196, 126], dessin: f => DESSINS.versSoie(f ? {} : { mue: 1 }),
    signes: [['oeil', 20, -30, 15, 'La tête', 'Levée, toute droite, sans bouger. On dirait qu\'ils prient.', 'la tête levée, immobile'], ['oeil', -40, 26, 16, 'La peau', 'Mate et un peu ridée, comme un habit trop petit.', 'une peau devenue trop petite'], ['oeil', 62, 26, 14, 'Les feuilles', 'Fraîches, mais pas une seule trace de dents depuis ce matin.', 'ils ne mangent plus'], ['main', 6, 46, 13, 'La claie', 'Sèche et propre. Aucune mauvaise odeur, aucun ver mou.', 'une litière propre et sèche']],
    causes: [['Ils changent de peau : c\'est la mue', ['la tête levée, immobile', 'une peau devenue trop petite', 'ils ne mangent plus', 'une litière propre et sèche']], ['Une moisissure les a rendus malades', ['une litière humide', 'des vers mous, qui sentent mauvais']], ['Ils n\'aiment pas ces feuilles', ['ils partent chercher ailleurs', 'ils bougent beaucoup']]],
    gestes: [['Ne pas les toucher', 1], ['Leur laisser du calme et de l\'air', 1], ['Garder la claie bien sèche', 1], ['Redonner des feuilles quand ils bougeront de nouveau', 1], ['Les secouer pour les réveiller', 0], ['Les arroser d\'eau fraîche', 0], ['Tirer sur la vieille peau', 0]],
    indice: 'Et si ce n\'était pas une maladie ? Que fais-tu quand quelqu\'un dort profondément ?', sait: 'Soigner, c\'est parfois comprendre qu\'il ne faut rien faire. La mue dure environ une journée. Le ver à soie dépend entièrement de nous : après des milliers d\'années d\'élevage, il ne sait plus vivre dans la nature.'
  },
  carpe: {
    nom: 'La vieille carpe du bassin vide', image: 'carpe', gueri: {}, cadre: [-112, -64, 224, 134], dessin: f => DESSINS.carpe(f ? {} : { souffre: 1 }),
    signes: [['oeil', -78, -18, 16, 'La bouche', 'Grande ouverte, juste à la surface. Elle avale de l\'air, encore et encore.', 'elle cherche de l\'air à la surface'], ['oeil', -40, -10, 14, 'Les ouïes', 'Elles s\'ouvrent et se ferment très vite.', 'des ouïes qui battent très vite'], ['main', 24, 12, 18, 'La peau', 'Glissante, couverte d\'une couche de mucus. Aucune blessure.', 'une peau intacte'], ['main', 70, 52, 17, 'L\'eau', 'Presque aussi chaude que ta main, et toute trouble. On a vidé le bassin hier.', 'une eau chaude et peu profonde']],
    causes: [['Il n\'y a plus assez d\'oxygène dans cette eau', ['elle cherche de l\'air à la surface', 'des ouïes qui battent très vite', 'une peau intacte', 'une eau chaude et peu profonde']], ['Elle a faim, et elle attend du pain', ['elle vient quand on approche', 'elle nage normalement']], ['Un hameçon est resté dans sa bouche', ['un fil qui pend', 'du sang']]],
    gestes: [['Remplir un grand baquet avec l\'eau fraîche du canal', 1], ['Se mouiller les mains avant de la prendre', 1], ['La garder hors de l\'eau le moins longtemps possible', 1], ['La tenir droite dans l\'eau, jusqu\'à ce qu\'elle parte seule', 1], ['La frotter avec un linge sec', 0], ['La laisser respirer un peu dans l\'herbe', 0], ['La lancer de loin dans le canal', 0]],
    indice: 'Un poisson ne respire pas l\'air avec des poumons. Et ce mucus, à quoi peut-il servir ?', sait: 'L\'eau chaude contient moins d\'oxygène que l\'eau froide. Quand on vide un canal pour le réparer, on fait encore des pêches de sauvetage. Des mains sèches abîment le mucus, qui protège le poisson des maladies.'
  },
  perruque: {
    nom: 'Perruque, le perroquet qui perd ses plumes', image: 'perruque', gueri: {}, cadre: [-84, -72, 168, 224], dessin: f => DESSINS.perruque(f ? {} : { nu: 1 }),
    signes: [['oeil', -7, 26, 18, 'La poitrine', 'La peau est nue. Elle est saine : ni boutons, ni petites bêtes.', 'une peau nue, sans parasites'], ['oeil', -8, -44, 18, 'La tête', 'Toutes ses plumes sont là. C\'est le seul endroit que son bec ne peut pas atteindre !', 'la tête a toutes ses plumes'], ['oeil', 60, 128, 20, 'Par terre', 'Des plumes entières. Il vient d\'en tirer une autre, sous tes yeux.', 'il s\'arrache lui-même les plumes'], ['oreille', 26, 24, 14, 'Sa voix', 'Il répète toujours le même mot, tout bas. « Bonsoir. Bonsoir. Bonsoir. » Il est seul dans sa cage depuis l\'automne.', 'il est seul, sans rien à faire']],
    causes: [['Il s\'ennuie, et il s\'arrache les plumes', ['une peau nue, sans parasites', 'la tête a toutes ses plumes', 'il s\'arrache lui-même les plumes', 'il est seul, sans rien à faire']], ['Un autre oiseau l\'attaque', ['des plumes manquent sur la tête', 'des griffures']], ['C\'est la saison où il change de plumes', ['de nouvelles plumes poussent partout', 'la peau n\'est jamais nue']]],
    gestes: [['Vérifier d\'abord qu\'il n\'a pas une maladie de peau', 1], ['L\'installer dans une grande volière', 1], ['Cacher ses graines, pour qu\'il les cherche', 1], ['Lui parler et jouer avec lui chaque jour', 1], ['Lui attacher le bec', 0], ['Crier quand il tire une plume', 0], ['Couvrir sa cage toute la journée', 0]],
    indice: 'Dans la forêt, un perroquet vole, cherche sa nourriture et discute avec les autres toute la journée. Et ici ?', sait: 'C\'est une vraie maladie, qui a parfois plusieurs causes. Un vétérinaire cherche d\'abord un problème de peau. Dans une étude, des perroquets qui devaient chercher leur nourriture ont retrouvé de plus belles plumes en un mois.'
  },
  bonne: {
    nom: 'Bonne, la chienne du roi', image: 'bonne', gueri: {}, cadre: [-120, -90, 236, 172], dessin: f => DESSINS.bonne(f ? {} : { choco: 1 }),
    signes: [['oeil', -90, -40, 17, 'Le museau', 'Des miettes brunes dans les moustaches. Ça sent le sucre et la vanille.', 'des miettes brunes au museau'], ['oeil', -94, 66, 18, 'Le tapis', 'Elle a vomi deux fois. C\'est brun aussi.', 'elle a vomi'], ['main', 6, 12, 22, 'Le ventre', 'Tendu. Et tout son corps tremble un peu.', 'elle tremble'], ['oeil', 84, -22, 18, 'La queue', 'Elle s\'agite, se couche, se relève. Impossible de la calmer.', 'elle ne tient pas en place']],
    coeur: { bpm: 160, norme: 'Chez une chienne de cette taille au repos, on compte souvent entre 70 et 120 battements par minute.', juste: 2 },
    causes: [['Elle a mangé du chocolat : pour un chien, c\'est un poison', ['des miettes brunes au museau', 'elle a vomi', 'elle tremble', 'elle ne tient pas en place']], ['Elle a couru trop longtemps à la chasse', ['elle est fatiguée et dort', 'des coussinets usés']], ['Elle est triste parce que le roi est sorti', ['elle attend devant la porte', 'son cœur bat normalement']]],
    gestes: [['Appeler un vétérinaire tout de suite', 1], ['Dire combien elle en a mangé, et son poids', 1], ['La garder au calme, sans jamais la laisser seule', 1], ['Ranger tout le chocolat en hauteur', 1], ['La faire vomir soi-même avec de l\'eau salée', 0], ['Attendre demain, pour voir', 0], ['Lui donner du lait et un biscuit', 0]],
    indice: 'En 1682, il n\'y a pas encore d\'école vétérinaire. Mais Inès, elle, a un téléphone. Et le temps compte !', sait: 'Le chocolat contient de la théobromine. Notre corps l\'élimine vite, celui du chien très lentement : son cœur s\'emballe. Plus le chocolat est noir, plus c\'est grave. Le raisin et l\'oignon sont dangereux aussi.'
  }
});

/* ---------- Les coquilles : trouver les mots faux d\'un texte imprimé, puis les réécrire ---------- */
/* q.v : des textes, une phrase par ligne. {faux|juste} marque une coquille. Rien ne dit où elles sont, seulement combien il en reste. */
const motsImprimes = lignes => lignes.flatMap((l, n) => l.split(' ').map(t => { const c = t.match(/^(.*)\{([^|]+)\|([^}]+)\}(.*)$/); return c ? { n, avant: c[1], mot: c[2], juste: c[3], apres: c[4] } : { n, avant: '', mot: t, juste: null, apres: '' }; }));
EPREUVES.coquilles = (q, ctx) => {
  const lignes = q.v[ctx.v % q.v.length], mots = motsImprimes(lignes), faux = mots.map((x, i) => x.juste ? i : -1).filter(i => i >= 0), m = ctx.memo, message = zoneMessage();
  const page = h('div', { class: 'page-imprimee' }), reste = h('p', { class: 'note' }), basZone = h('div', {}), sortie = { haut: [reste, page, message], bas: basZone };
  m.ok = Array.isArray(m.ok) ? m.ok.filter(i => faux.includes(i)) : []; m.rate = Number(m.rate) || 0; m.don = Number(m.don) || 0; m.cl = Number(m.cl) || 0; m.e = Number(m.e) || 0; m.txt = typeof m.txt === 'string' ? m.txt : '';
  if (!faux.includes(m.sel) || m.ok.includes(m.sel)) m.sel = null;
  if (m.sel !== null && !m.txt) m.txt = mots[m.sel].mot;
  const solution = () => `Les mots corrigés : ${faux.map(i => mots[i].juste).join(', ')}.`;
  const ed = Curseur.creer({ lire: () => m.txt, ecrire: t => { m.txt = t; ctx.sauver(); }, maj: () => maj(), max: 21, cle: () => m.sel, ferme: () => m.sel === null });
  const toucher = (i, ev) => {
    if (m.ok.includes(i)) return;
    if (m.sel === i) { ed.placer(ev); return; }
    if (mots[i].juste) { m.sel = i; m.e = 0; m.txt = mots[i].mot; annoncer(message, 'Bien vu, ce mot est faux. Corrige-le.'); }
    else {
      m.sel = null; m.rate++; m.cl++;
      const n = mots[faux.find(j => !m.ok.includes(j))].n;
      annoncer(message, m.cl < 3 ? `« ${mots[i].mot.replace(/[.,:]$/, '')} » est bien écrit. Relis lentement, un mot après l'autre.` : `« ${mots[i].mot.replace(/[.,:]$/, '')} » est bien écrit. Regarde plutôt la ligne ${n + 1}.`, true);
    }
    ctx.sauver(); maj();
  };
  const valider = () => {
    if (m.sel === null) { annoncer(message, 'Touche d\'abord un mot faux.'); return; }
    if (!net(m.txt)) { annoncer(message, 'Écris le mot en entier, puis valide.'); return; }
    if (net(m.txt) === mots[m.sel].mot) { annoncer(message, 'Tu n\'as encore rien changé dans ce mot.'); return; }
    const x = mots[m.sel], bon = net(m.txt).toLowerCase() === x.juste.toLowerCase(), essai = net(m.txt).toLowerCase();
    if (!bon) { m.rate++; m.e++; }
    if (bon || m.e >= 3) {
      if (!bon) m.don++;
      m.ok.push(m.sel); m.sel = null; m.txt = ''; m.e = 0; m.cl = 0; ctx.sauver();
      if (m.ok.length === faux.length) { ctx.fini(m.don ? 1 : m.rate ? 2 : 3, solution()); return; }
      maj(); annoncer(message, bon ? 'Corrigé !' : `C'était « ${x.juste} ».`, !bon); return;
    }
    ctx.sauver(); maj();
    annoncer(message, m.e === 1 ? 'Pas encore. Relis toute la phrase : de qui, de quoi parle-t-elle ?' : sansAccent(essai) === sansAccent(x.juste) ? 'Il ne manque qu\'un accent, ou il y en a un de trop.' : `Il faut ${x.juste.length} lettres, et la fin est « -${x.juste.slice(-2)} ».`, true);
  };
  const maj = () => {
    const n = faux.length - m.ok.length; reste.textContent = `Il reste ${pluriel(n, 'coquille', 'coquilles')}.`;
    page.replaceChildren(q.titre ? h('h3', {}, q.titre) : '', ...lignes.map((_, k) => h('p', {}, mots.map((x, i) => x.n !== k ? null : [x.avant, h('button', { type: 'button', class: 'mot-imprime' + (m.ok.includes(i) ? ' corrige' : m.sel === i ? ' actif' : ''), 'data-m': i, clic: ev => toucher(i, ev) }, m.ok.includes(i) ? x.juste : x.mot), x.apres, ' ']))));
    if (m.sel !== null) ed.peindre(page.querySelector(`[data-m="${m.sel}"]`));
    clavier.hidden = m.sel === null;
  };
  const clavier = clavierLettres(ed, valider);
  basZone.append(clavier); sortie.touche = k => m.sel !== null && clavier.touche(k);
  maj(); return sortie;
};

/* ---------- L\'écluse : ouvrir les portes et les vannes dans le bon ordre ---------- */
/* Deux barques : la première monte, la seconde descend. L\'eau obéit toujours aux mêmes règles, et c\'est elle qui répond.
 * m.e : bassin vide (0) ou plein (1). pb, ph : portes du bas et du haut ; vb, vh : vannes. m.b : la barque est en bas (0), dans le bassin (1), en haut (2). */
EPREUVES.ecluse = (q, ctx) => {
  const m = ctx.memo, message = zoneMessage(), rang = h('p', { class: 'note' }), zone = h('div', { class: 'scene ecluse' });
  const bit = k => { m[k] = m[k] ? 1 : 0; };
  if (m.e === undefined) m.e = 1;
  ['e', 'pb', 'ph', 'vb', 'vh', 't'].forEach(bit); m.b = [0, 1, 2].includes(m.b) ? m.b : 0; m.rate = Number(m.rate) || 0; m.suite = Number(m.suite) || 0;
  let occupe = false;
  const X = [62, 205, 340], Y = () => m.b === 0 ? 172 : m.b === 2 ? 112 : m.e ? 112 : 172;
  zone.innerHTML = `<svg viewBox="0 0 400 236" role="img" aria-label="Une écluse vue de côté" stroke="${ENCRE}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><rect width="400" height="236" fill="#dff0f2" stroke="none"/><path d="M-5 96Q100 70 220 88T405 60V240H-5Z" fill="#b9c98a" stroke="none"/>
<rect x="-6" y="172" width="146" height="40" fill="${EAUCANAL}" stroke="none"/><rect x="270" y="112" width="136" height="42" fill="${EAUCANAL}" stroke="none"/><rect x="140" y="92" width="130" height="122" fill="#a8946a" stroke="none"/><path d="M140 112H270M140 132H270M140 152H270M140 172H270M140 192H270" stroke="#8d7a55" stroke-width="2"/>
<g class="eau-bassin"><rect x="140" y="112" width="130" height="102" fill="${EAUCANAL}" stroke="none"/><path d="M140 112H270" stroke="#dff1f2"/></g><path d="M-5 172H140M270 112H405" stroke="#dff1f2"/><g class="barque">${placer(DESSINS.barquePoste(), 0, 0, .46)}</g>
<path d="M-6 212H270V152H406V240H-6Z" fill="#cbb27c"/><path d="M20 226h26M90 222h22M170 228h30M290 172h26M340 196h24M300 218h30" stroke="#a98f5c"/>
<g class="porte bas"><rect x="133" y="88" width="14" height="124" fill="#7a5236"/></g><g class="porte haut"><rect x="263" y="88" width="14" height="66" fill="#7a5236"/></g>
<g class="vanne bas"><rect x="120" y="190" width="38" height="16" rx="3" fill="#4a5560"/><path class="flux" d="M154 198H126M134 192l-8 6 8 6" stroke="#fff"/></g><g class="vanne haut"><path d="M284 146V176H258" fill="none" stroke="#4a5560" stroke-width="12"/><path class="flux" d="M284 150V176H262M270 170l-8 6 8 6" fill="none" stroke="#fff"/></g></svg>`;
  const s = c => zone.querySelector(c), bouton = (nom, clic, classe = '') => h('button', { type: 'button', class: classe, clic: () => { if (!occupe) clic(); } }, nom);
  const maj = () => {
    rang.textContent = m.t ? 'Barque 2 sur 2 : elle descend.' : 'Barque 1 sur 2 : elle monte.';
    s('.eau-bassin').style.transform = `translateY(${m.e ? 0 : 60}px)`; s('.barque').style.transform = `translate(${X[m.b]}px, ${Y()}px)`;
    [['pb', '.porte.bas'], ['ph', '.porte.haut'], ['vb', '.vanne.bas'], ['vh', '.vanne.haut']].forEach(([k, c]) => s(c).classList.toggle('ouverte', !!m[k]));
    [[bPb, 'pb', 'Porte du bas'], [bPh, 'ph', 'Porte du haut'], [bVb, 'vb', 'Vanne du bas'], [bVh, 'vh', 'Vanne du haut']].forEach(([b, k, n]) => { b.replaceChildren(h('b', {}, n), h('small', {}, m[k] ? 'ouverte' : 'fermée')); b.classList.toggle('actif', !!m[k]); b.setAttribute('aria-pressed', String(!!m[k])); });
  };
  /* La prochaine bonne action, pour l\'aide. */
  const prochaine = () => {
    const [porte, vanne, autreP, autreV, niveau] = m.t ? [['ph', 'la porte du haut'], ['vh', 'la vanne du haut'], ['pb', 'la porte du bas'], ['vb', 'la vanne du bas'], 1] : [['pb', 'la porte du bas'], ['vb', 'la vanne du bas'], ['ph', 'la porte du haut'], ['vh', 'la vanne du haut'], 0];
    const [p, v, ap, av, n] = m.b === 1 ? [autreP, autreV, porte, vanne, 1 - niveau] : [porte, vanne, autreP, autreV, niveau];
    if (m[p[0]]) return 'fais avancer la barque';
    if (m.e === n) return `ouvre ${p[1]}`;
    if (m[ap[0]]) return `ferme ${ap[1]}`;
    if (m[av[0]]) return `ferme ${av[1]}`;
    return `ouvre ${v[1]}`;
  };
  const non = t => { m.rate++; m.suite++; ctx.sauver(); annoncer(message, m.suite >= 3 ? `${t} Essaie ceci : ${prochaine()}.` : t, true); };
  const oui = (t = '') => { m.suite = 0; ctx.sauver(); annoncer(message, t); maj(); };
  const attendre = (ms, f) => { occupe = true; setTimeout(() => { occupe = false; f(); }, ms); };
  const porte = (k, haut) => {
    if (m[k]) { m[k] = 0; oui(); return; }
    if (m.e !== (haut ? 1 : 0)) { non('La porte ne bouge pas : l\'eau est plus haute d\'un côté, et elle pousse très fort.'); return; }
    m[k] = 1; oui();
  };
  const vanne = (k, haut) => {
    if (m[k]) { m[k] = 0; oui(); return; }
    if (haut ? m.pb || m.vb : m.ph || m.vh) { non(haut ? 'L\'eau entrerait en haut et sortirait en bas. Le bassin ne se remplirait jamais.' : 'L\'eau du haut coulerait sans fin. Quelque chose est resté ouvert de l\'autre côté.'); return; }
    m[k] = 1; const change = m.e !== (haut ? 1 : 0); m.e = haut ? 1 : 0;
    oui(change ? (haut ? 'L\'eau arrive. Le bassin se remplit…' : 'L\'eau s\'en va. Le bassin se vide…') : 'Rien ne bouge : l\'eau est déjà à cette hauteur.');
    if (change) attendre(1300, () => {});
  };
  const avancer = () => {
    const vers = m.b + (m.t ? -1 : 1), k = Math.min(m.b, vers) === 0 ? 'pb' : 'ph';
    if (!m[k]) { non('Boum ! La porte est fermée devant la barque.'); return; }
    m.b = vers; oui(m.b === 1 ? 'La barque est dans le bassin.' : '');
    if (m.b === (m.t ? 0 : 2)) attendre(1100, () => {
      if (m.t) { ctx.fini(!m.rate ? 3 : m.rate <= 4 ? 2 : 1, 'Pour monter : bassin vide, la barque entre, on ferme en bas, on remplit, on ouvre en haut. Pour descendre, c\'est l\'inverse. Et l\'on ne laisse jamais les deux côtés ouverts.'); return; }
      m.t = 1; m.b = 2; ctx.sauver(); annoncer(message, 'Elle est passée ! Une autre barque arrive d\'en haut, et elle veut descendre.'); maj();
    });
  };
  const bPb = bouton('', () => porte('pb', false)), bPh = bouton('', () => porte('ph', true)), bVb = bouton('', () => vanne('vb', false)), bVh = bouton('', () => vanne('vh', true)), bA = bouton('Avancer la barque', avancer, 'ok');
  maj();
  return { haut: [rang, zone, message], bas: h('div', { class: 'ecluse-touches' }, bPb, bPh, bVb, bVh, bA), touche: () => false };
};
