/* Les cartes du jeu de mémoire. Une carte fait 800 × 880.
 *
 * objets  : [identifiant, dessin, x, y, taille, options]. Options communes : miroir (retourné), absent (pas sur la carte).
 * erreurs : la réserve où le jeu en pioche 7, jamais deux sur le même objet.
 *   i = objet touché, d = difficulté (1 visible, 2 moyenne, 3 subtile), t = ce qu'il y avait sur la carte ;
 *   puis ce qui change : o (options), cache (il disparaît), ajout (il apparaît), pos (il se déplace),
 *   miroir (il se retourne). « zone » [x, y, largeur, hauteur] remplace la zone à toucher si le dessin est trop étalé.
 * Les calculs changés restent toujours justes : on ne montre jamais un résultat faux. */
const SCENES = [
{
  id: 'mare', nom: 'La mare', couverture: 'grenouille', ton: '#cfe8ee',
  fond: `<rect width="800" height="880" fill="#d9eff5"/><path d="M0 250Q160 190 330 236T640 214T800 240V400H0Z" fill="#a9cf93"/><path d="M0 330Q200 290 420 318T800 306V880H0Z" fill="#8fcbdc"/><path d="M90 470h90M560 420h110M330 640h80M640 700h90M60 640h60" stroke="#c5e8f0" stroke-width="7" stroke-linecap="round"/><path d="M0 800Q200 740 420 790T800 770V880H0Z" fill="#9bc381"/>`,
  objets: [
    ['soleil', 'soleil', 110, 100, 1], ['nuage', 'nuage', 400, 90, 1.1], ['oiseau', 'oiseau', 660, 120, 1.25, { long: true }],
    ['roseaux', 'roseaux', 90, 330, 1.45], ['heron', 'heron', 655, 330, 1.35], ['libellule', 'libellule', 300, 245, 1.2],
    ['canard', 'canard', 360, 425, 1.2], ['caneton1', 'caneton', 498, 455, 1], ['caneton2', 'caneton', 588, 462, 1],
    ['nenuphar', 'nenuphar', 185, 560, 1.25], ['grenouille', 'grenouille', 195, 520, 1.25], ['poisson', 'poisson', 460, 580, 1.2],
    ['tetards', 'tetards', 640, 610, 1.15], ['tortue', 'tortue', 170, 765, 1.25], ['escargot', 'escargot', 645, 785, 1.15],
    ['caillou', 'caillou', 420, 790, 1.2], ['papillon', 'papillon', 500, 260, .9, { absent: true }]
  ],
  erreurs: [
    { i: 'grenouille', d: 1, o: { c: '#6fa8dc' }, t: 'La grenouille était verte.' },
    { i: 'grenouille', d: 3, o: { dort: true }, t: 'La grenouille avait les yeux ouverts.' },
    { i: 'heron', d: 2, o: { poisson: true }, t: "Le héron n'avait rien dans le bec." },
    { i: 'heron', d: 2, o: { patte: true }, t: 'Le héron avait les deux pattes dans l\'eau.' },
    { i: 'canard', d: 2, o: { c: '#b0522f' }, t: 'La tête du canard était verte.' },
    { i: 'caneton2', d: 1, cache: true, t: 'Il y avait deux canetons.' },
    { i: 'libellule', d: 1, o: { c: '#d6473b' }, t: 'La libellule était bleue.' },
    { i: 'nuage', d: 1, cache: true, t: 'Il y avait un nuage.' },
    { i: 'soleil', d: 3, pos: [215, 100], t: 'Le soleil était tout à gauche.' },
    { i: 'roseaux', d: 3, o: { n: 2 }, t: 'Il y avait trois roseaux bruns.' },
    { i: 'poisson', d: 2, miroir: true, t: 'Le poisson nageait vers la gauche.' },
    { i: 'poisson', d: 1, o: { c: '#9b7fd0' }, t: 'Le poisson était orange.' },
    { i: 'tetards', d: 3, o: { n: 2 }, t: 'Il y avait trois têtards.' },
    { i: 'tortue', d: 2, miroir: true, t: 'La tortue regardait à droite.' },
    { i: 'escargot', d: 2, o: { c: '#7fb04f' }, t: "La coquille de l'escargot était brune." },
    { i: 'papillon', d: 1, ajout: true, t: "Il n'y avait pas de papillon." },
    { i: 'oiseau', d: 1, o: { c: '#e8b93c' }, t: 'Le martin-pêcheur était bleu.' },
    { i: 'caillou', d: 1, cache: true, t: 'Il y avait un gros caillou au bord.' }
  ],
  faits: ['Une grenouille respire avec ses poumons, mais aussi par la peau.', 'Avant de voler, la libellule vit sous l\'eau. Selon les espèces, cela dure des mois ou des années.', 'Le héron pêche en restant immobile. Il attend que le poisson passe.']
},
{
  id: 'foret', nom: 'La forêt en automne', couverture: 'renard', ton: '#f3dcbd',
  fond: `<rect width="800" height="880" fill="#fbecd2"/><path d="M0 300L70 170L130 290L200 150L280 300L360 180L440 300L520 160L600 300L680 190L750 290L800 220V460H0Z" fill="#e6cfa0"/><path d="M0 420Q200 370 420 410T800 390V880H0Z" fill="#c9b36a"/><path d="M0 640Q240 590 460 640T800 610V880H0Z" fill="#b39a55"/>`,
  objets: [
    ['arbre', 'arbre', 160, 250, 1.35], ['hibou', 'hibou', 160, 180, 1.05], ['nid', 'nid', 90, 268, .9],
    ['nuage', 'nuage', 420, 90, .95], ['oiseau', 'oiseau', 640, 110, 1.1, { c: '#c96a5a', v: '#f3dfc2' }], ['feuille', 'feuille', 370, 250, .85],
    ['cerf', 'cerf', 600, 365, 1.35], ['ecureuil', 'ecureuil', 350, 440, 1.15], ['souche', 'souche', 100, 595, 1.15],
    ['herisson', 'herisson', 340, 650, 1.2], ['champignon', 'champignon', 520, 600, 1.15], ['petitchampi', 'champignon', 632, 625, .8, { c: '#c98f4e', n: 0 }],
    ['renard', 'renard', 620, 760, 1.35], ['lapin', 'lapin', 200, 795, 1.15], ['coccinelle', 'coccinelle', 370, 800, .95], ['gland', 'gland', 465, 750, 1.1],
    ['papillon', 'papillon', 480, 195, .85, { absent: true }]
  ],
  erreurs: [
    { i: 'hibou', d: 2, o: { dort: true }, t: 'Le hibou avait les yeux ouverts.' },
    { i: 'nid', d: 3, o: { n: 2 }, t: 'Il y avait trois œufs dans le nid.' },
    { i: 'feuille', d: 2, o: { c: '#7bb44e' }, t: 'La feuille qui tombait était orange.' },
    { i: 'cerf', d: 2, o: { bois: false }, t: 'Le cerf avait des bois sur la tête.' },
    { i: 'cerf', d: 2, miroir: true, t: 'Le cerf regardait à gauche.' },
    { i: 'ecureuil', d: 3, o: { gland: false }, t: 'L\'écureuil tenait un gland.' },
    { i: 'ecureuil', d: 1, o: { c: '#8f8a86' }, t: "L'écureuil était roux." },
    { i: 'herisson', d: 1, o: { pomme: false }, t: 'Le hérisson portait une pomme.' },
    { i: 'herisson', d: 2, o: { pomme: '#8cc063' }, t: 'La pomme du hérisson était rouge.' },
    { i: 'champignon', d: 1, o: { c: '#7a86c9' }, t: 'Le grand champignon était rouge.' },
    { i: 'champignon', d: 3, o: { n: 2 }, t: 'Le grand champignon avait trois points.' },
    { i: 'petitchampi', d: 1, cache: true, t: 'Il y avait un petit champignon brun.' },
    { i: 'renard', d: 2, miroir: true, t: 'Le renard regardait à gauche.' },
    { i: 'renard', d: 3, o: { q: '#43352b' }, t: 'Le bout de la queue du renard était blanc.' },
    { i: 'lapin', d: 2, o: { oreille: true }, t: 'Le lapin avait les deux oreilles dressées.' },
    { i: 'lapin', d: 1, o: { c: '#8b8794' }, t: 'Le lapin était beige.' },
    { i: 'coccinelle', d: 1, o: { c: '#f2b134' }, t: 'La coccinelle était rouge.' },
    { i: 'oiseau', d: 1, cache: true, t: 'Il y avait un oiseau dans le ciel.' },
    { i: 'papillon', d: 1, ajout: true, t: "Il n'y avait pas de papillon." },
    { i: 'gland', d: 2, cache: true, t: 'Il y avait un gland par terre.' },
    { i: 'nuage', d: 3, pos: [505, 80], t: 'Le nuage était plus à gauche.' }
  ],
  faits: ['Un hérisson adulte porte plus de 5 000 piquants.', 'Le cerf perd ses bois chaque année, puis ils repoussent.', 'Le hibou ne peut pas bouger ses yeux. Il tourne la tête, jusqu\'à trois quarts de tour.']
},
{
  id: 'cabinet', nom: 'Le cabinet vétérinaire', couverture: 'chien', ton: '#f3d9d2',
  fond: `<rect width="800" height="880" fill="#f9ece0"/><path d="M0 40H800" stroke="#f0d9c5" stroke-width="80"/><rect y="600" width="800" height="280" fill="#d9b48c"/><path d="M0 600H800" stroke="#b98a55" stroke-width="10"/><path d="M0 700H800M0 790H800M180 600V700M520 600V700M340 700V790M660 700V790" stroke="#c79f74" stroke-width="4"/>`,
  objets: [
    ['horloge', 'horloge', 90, 105, 1.2, { h: 3 }], ['tableau', 'tableau', 310, 120, 1.2], ['calendrier', 'calendrier', 520, 112, 1.1], ['affiche', 'affiche', 690, 130, 1.25],
    ['flacons', 'flacons', 180, 285, 1.25], ['stethoscope', 'stethoscope', 395, 300, 1.05], ['perroquet', 'perroquet', 700, 355, 1.25],
    ['table', 'table', 330, 525, 1.25], ['chien', 'chien', 230, 440, 1.2], ['balance', 'balance', 470, 463, 1.15],
    ['caisse', 'caisse', 330, 660, 1.2], ['plante', 'plante', 690, 660, 1.2], ['aquarium', 'aquarium', 560, 800, 1.05],
    ['gamelle', 'gamelle', 380, 812, 1.05], ['lapin', 'lapin', 190, 790, 1.15, { c: '#fdf8ee' }], ['souris', 'souris', 470, 405, .8, { absent: true }]
  ],
  erreurs: [
    { i: 'horloge', d: 2, o: { h: 9 }, t: "L'horloge indiquait 3 heures." },
    { i: 'horloge', d: 3, o: { h: 3, m: 30 }, t: "L'horloge indiquait 3 heures pile." },
    { i: 'tableau', d: 2, o: { a: '7 × 9 = 63' }, t: 'En haut du tableau, on lisait 7 × 8 = 56.' },
    { i: 'tableau', d: 3, o: { b: '24 ÷ 4 = 6' }, t: 'En bas du tableau, on lisait 24 ÷ 6 = 4.' },
    { i: 'calendrier', d: 2, o: { n: '71' }, t: 'Le calendrier indiquait le 17. Et le 71 du mois n\'existe pas !' },
    { i: 'calendrier', d: 3, o: { n: '19' }, t: 'Le calendrier indiquait le 17.' },
    { i: 'affiche', d: 1, o: { dessin: 'os' }, t: "Sur l'affiche, il y avait une empreinte de patte." },
    { i: 'flacons', d: 2, o: { n: 3 }, t: 'Il y avait quatre flacons.' },
    { i: 'flacons', d: 3, o: { c1: '#e07a6c' }, t: 'Le premier flacon était vert.' },
    { i: 'stethoscope', d: 1, cache: true, t: 'Il y avait un stéthoscope au mur.' },
    { i: 'perroquet', d: 1, o: { c: '#4f9a5c' }, t: 'Le perroquet était rouge.' },
    { i: 'perroquet', d: 3, o: { queue: '#f7c948' }, t: 'La queue du perroquet était bleue.' },
    { i: 'chien', d: 2, o: { pansement: false }, t: 'Le chien avait un pansement à la patte.' },
    { i: 'chien', d: 2, o: { collier: '#d6473b' }, t: "Le chien n'avait pas de collier." },
    { i: 'balance', d: 2, o: { t: '21 kg' }, t: 'La balance indiquait 12 kg.' },
    { i: 'caisse', d: 1, o: { vide: true }, t: 'Il y avait un chat dans la caisse.' },
    { i: 'plante', d: 2, o: { c: '#5a9ec4' }, t: 'Le pot de la plante était orange.' },
    { i: 'aquarium', d: 3, o: { n: 3 }, t: "Il y avait deux poissons dans l'aquarium." },
    { i: 'gamelle', d: 3, o: { t: 'MAX' }, t: 'Sur la gamelle, on lisait MIA.' },
    { i: 'gamelle', d: 1, o: { c: '#7c69b0' }, t: 'La gamelle était orange.' },
    { i: 'lapin', d: 2, o: { oreille: true, c: '#fdf8ee' }, t: 'Le lapin avait les deux oreilles dressées.' },
    { i: 'souris', d: 1, ajout: true, t: "Il n'y avait pas de souris sur la balance." }
  ],
  faits: ['La température normale d\'un chien est d\'environ 38,5 °C. Pour toi, ce serait de la fièvre.', 'Les dents du lapin poussent toute sa vie. Il les use en mangeant du foin.', 'Un chat adulte dort souvent plus de 12 heures par jour.']
},
{
  id: 'ferme', nom: 'La ferme', couverture: 'vache', ton: '#dcebc6',
  fond: `<rect width="800" height="880" fill="#dff1f7"/><path d="M0 300Q220 210 430 280T800 240V500H0Z" fill="#b9d98f"/><path d="M0 420Q220 370 480 410T800 380V880H0Z" fill="#9ccb74"/><path d="M0 700Q260 650 500 690T800 670V880H0Z" fill="#8aba62"/><path d="M200 440Q260 560 180 700T220 880H330Q280 760 330 640T290 440Z" fill="#e3cd9c"/>`,
  objets: [
    ['soleil', 'soleil', 545, 95, .95], ['nuage', 'nuage', 365, 75, .9], ['grange', 'grange', 190, 265, 1.35],
    ['tracteur', 'tracteur', 470, 330, 1.25], ['pommier', 'pommier', 680, 300, 1.15], ['botte', 'botte', 390, 470, .85],
    ['vache', 'vache', 610, 530, 1.25], ['mouton', 'mouton', 120, 530, 1.2], ['cheval', 'cheval', 400, 640, 1.05],
    ['cochon', 'cochon', 640, 700, 1.15], ['seau', 'seau', 530, 790, 1], ['poule', 'poule', 90, 690, 1.15],
    ['oeufs', 'oeufs', 90, 800, 1.1], ['poussins', 'poussins', 300, 800, 1.1], ['chat', 'chat', 690, 810, .95], ['souris', 'souris', 410, 840, .8, { absent: true }]
  ],
  erreurs: [
    { i: 'grange', d: 2, o: { ouverte: true }, t: 'La porte de la grange était fermée.' },
    { i: 'grange', d: 1, o: { c: '#6f98b8' }, t: 'La grange était rouge.' },
    { i: 'tracteur', d: 1, o: { c: '#3b7ea6' }, t: 'Le tracteur était vert.' },
    { i: 'tracteur', d: 2, miroir: true, t: "L'avant du tracteur était à gauche." },
    { i: 'pommier', d: 3, o: { n: 4 }, t: 'Il y avait cinq pommes dans l\'arbre.' },
    { i: 'pommier', d: 2, o: { c: '#f7d24a' }, t: 'Les pommes étaient rouges.' },
    { i: 'vache', d: 2, o: { cloche: false }, t: 'La vache portait une cloche.' },
    { i: 'vache', d: 1, o: { taches: '#b8683a' }, t: 'Les taches de la vache étaient noires.' },
    { i: 'vache', d: 1, o: { taches: 0 }, t: 'La vache avait des taches.' },
    { i: 'mouton', d: 1, o: { c: '#5b5048', t: '#8a7a6d' }, t: 'Le mouton avait la laine blanche.' },
    { i: 'mouton', d: 2, miroir: true, t: 'Le mouton regardait à gauche.' },
    { i: 'cheval', d: 3, o: { etoile: true }, t: "Le cheval n'avait pas de tache blanche sur le front." },
    { i: 'cheval', d: 2, o: { k: '#f0d9a0' }, t: 'La crinière du cheval était brune.' },
    { i: 'cochon', d: 2, o: { boue: true }, t: 'Le cochon était tout propre.' },
    { i: 'poule', d: 1, o: { c: '#b8683a' }, t: 'La poule était blanche.' },
    { i: 'oeufs', d: 3, o: { n: 2 }, t: 'Il y avait trois œufs.' },
    { i: 'poussins', d: 2, o: { n: 2 }, t: 'Il y avait trois poussins.' },
    { i: 'chat', d: 3, o: { dort: true }, t: 'Le chat avait les yeux ouverts.' },
    { i: 'chat', d: 1, o: { c: '#8f8a86' }, t: 'Le chat était roux.' },
    { i: 'seau', d: 2, o: { lait: false }, t: 'Le seau était plein de lait.' },
    { i: 'souris', d: 1, ajout: true, t: "Il n'y avait pas de souris." },
    { i: 'botte', d: 2, cache: true, t: 'Il y avait une botte de paille.' }
  ],
  faits: ['La vache a un estomac à quatre poches. Elle avale son herbe, puis la remâche plus tard.', 'Un poussin sort de l\'œuf après environ 21 jours, soit trois semaines.', 'Le cochon transpire très peu. Il se roule dans la boue pour se rafraîchir.']
},
{
  id: 'recif', nom: 'Le récif', couverture: 'pieuvre', ton: '#bfe0ec',
  fond: `<rect width="800" height="880" fill="#8ecfe0"/><path d="M0 0H800V120Q600 160 400 120T0 130Z" fill="#b3e2ec"/><path d="M0 480Q200 440 400 480T800 460V880H0Z" fill="#74bcd2"/><path d="M0 700Q180 650 380 690T800 660V880H0Z" fill="#f0d9a0"/><path d="M100 800q30-10 60 0M520 840q30-10 60 0M330 780q20-8 40 0" stroke="#d9bd7c" stroke-width="6" stroke-linecap="round" fill="none"/>`,
  objets: [
    ['dauphin', 'dauphin', 190, 130, 1.2], ['tortue', 'tortueMer', 600, 130, 1.3], ['bulles', 'bulles', 390, 180, 1],
    ['meduse', 'meduse', 100, 320, 1.15], ['poissonraye', 'poisson', 300, 330, 1.3, { raies: 3 }], ['poissonjaune', 'poisson', 500, 300, 1.1, { c: '#f7d24a', miroir: true }],
    ['hippocampe', 'hippocampe', 690, 350, 1.35], ['corail', 'corail', 110, 610, 1.45], ['pieuvre', 'pieuvre', 380, 530, 1.4],
    ['anemone', 'anemone', 640, 610, 1.25], ['algue', 'algue', 540, 620, .9], ['etoile', 'etoileMer', 270, 760, 1.1],
    ['crabe', 'crabe', 470, 765, 1.1], ['coquillage', 'coquillage', 680, 790, 1.15], ['oursin', 'oursin', 110, 790, 1.1], ['poissonbleu', 'poisson', 230, 450, .85, { c: '#5a7fc9', absent: true }]
  ],
  erreurs: [
    { i: 'dauphin', d: 2, miroir: true, t: 'Le dauphin nageait vers la gauche.' },
    { i: 'tortue', d: 2, o: { c: '#5aa06a' }, t: 'La carapace de la tortue était brune.' },
    { i: 'tortue', d: 2, miroir: true, t: 'La tortue nageait vers la gauche.' },
    { i: 'bulles', d: 3, o: { n: 3 }, t: 'Il y avait quatre bulles.' },
    { i: 'meduse', d: 1, o: { c: '#f7d24a' }, t: 'La méduse était rose.' },
    { i: 'poissonraye', d: 3, o: { raies: 2 }, t: 'Le poisson orange avait trois raies.' },
    { i: 'poissonraye', d: 2, o: { raies: 0 }, t: 'Le poisson orange avait des raies blanches.' },
    { i: 'poissonjaune', d: 1, cache: true, t: 'Il y avait un poisson jaune.' },
    { i: 'poissonjaune', d: 2, miroir: true, t: 'Le poisson jaune nageait vers la droite.' },
    { i: 'hippocampe', d: 1, o: { c: '#6fbf9a' }, t: "L'hippocampe était jaune." },
    { i: 'corail', d: 1, o: { c: '#a98be0' }, t: 'Le corail était rose orangé.' },
    { i: 'pieuvre', d: 2, o: { dort: true }, t: 'La pieuvre avait les yeux ouverts.' },
    { i: 'pieuvre', d: 1, o: { c: '#ef8a5a' }, t: 'La pieuvre était violette.' },
    { i: 'anemone', d: 2, o: { c: '#f7d24a' }, t: "L'anémone était rose." },
    { i: 'etoile', d: 3, o: { n: 6 }, t: "L'étoile de mer avait cinq bras." },
    { i: 'crabe', d: 2, o: { pince: false }, t: 'Le crabe avait deux pinces.' },
    { i: 'crabe', d: 1, o: { c: '#5a7fc9' }, t: 'Le crabe était rouge.' },
    { i: 'coquillage', d: 3, o: { perle: true }, t: "Il n'y avait pas de perle dans le coquillage." },
    { i: 'oursin', d: 1, cache: true, t: 'Il y avait un oursin dans le coin.' },
    { i: 'poissonbleu', d: 1, ajout: true, t: "Il n'y avait pas de poisson bleu." },
    { i: 'algue', d: 2, cache: true, t: "Il y avait une algue verte." }
  ],
  faits: ['La pieuvre a trois cœurs, et son sang est bleu.', "Chez les hippocampes, c'est le papa qui porte les bébés dans sa poche.", "Quand une étoile de mer perd un bras, il peut repousser."]
},
{
  id: 'savane', nom: 'La savane', couverture: 'elephant', ton: '#f6e0a8',
  fond: `<rect width="800" height="880" fill="#fdeec4"/><path d="M0 320Q200 280 420 310T800 290V880H0Z" fill="#f0cf86"/><path d="M0 560Q240 520 480 560T800 530V880H0Z" fill="#e6bd6c"/><path d="M430 700Q560 660 800 690V880H400Q360 760 430 700Z" fill="#8fcbdc"/><path d="M30 620l8-26 8 26M60 830l8-26 8 26M330 700l8-26 8 26M770 580l8-26 8 26" stroke="#b08a3a" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  objets: [
    ['soleil', 'soleil', 440, 95, 1, { c: '#f0893a' }], ['acacia', 'acacia', 160, 170, 1.05], ['oiseau', 'oiseau', 430, 208, .95, { c: '#7c69b0', v: '#fbe3a4' }],
    ['girafe', 'girafe', 680, 300, 1.25], ['elephant', 'elephant', 200, 440, 1.3], ['termitiere', 'termitiere', 420, 330, 1],
    ['autruche', 'autruche', 530, 350, 1], ['zebre', 'zebre', 480, 560, 1.15], ['lion', 'lion', 160, 690, 1.25],
    ['suricate1', 'suricate', 660, 580, 1], ['suricate2', 'suricate', 730, 595, 1], ['serpent', 'serpent', 385, 690, .85],
    ['flamant', 'flamant', 590, 750, 1.15], ['tortue', 'tortue', 300, 810, 1.05], ['poisson', 'poisson', 710, 800, .85, { c: '#6f98b8' }], ['papillon', 'papillon', 340, 250, .8, { absent: true }]
  ],
  erreurs: [
    { i: 'soleil', d: 3, pos: [330, 90], t: 'Le soleil était plus à droite.' },
    { i: 'soleil', d: 2, o: { c: '#f7d24a' }, t: 'Le soleil était orange.' },
    { i: 'acacia', d: 2, o: { c: '#d9a03c' }, t: "Les feuilles de l'arbre étaient vertes." },
    { i: 'oiseau', d: 1, cache: true, t: 'Il y avait un oiseau violet.' },
    { i: 'girafe', d: 2, miroir: true, t: 'La girafe regardait à gauche.' },
    { i: 'girafe', d: 2, o: { t: '#6b8f4e' }, t: 'Les taches de la girafe étaient brunes.' },
    { i: 'elephant', d: 2, o: { defense: false }, t: "L'éléphant avait une défense blanche." },
    { i: 'elephant', d: 3, o: { oreille: '#e5a9a4' }, t: "L'oreille de l'éléphant était grise." },
    { i: 'termitiere', d: 1, cache: true, t: 'Il y avait une termitière.' },
    { i: 'autruche', d: 1, o: { c: '#b8683a' }, t: "Les plumes de l'autruche étaient noires." },
    { i: 'zebre', d: 1, o: { sans: true }, t: 'Le zèbre avait des rayures sur le corps.' },
    { i: 'zebre', d: 3, o: { k: '#c9672f' }, t: 'La crinière du zèbre était noire.' },
    { i: 'lion', d: 3, o: { dort: true }, t: 'Le lion avait les yeux ouverts.' },
    { i: 'lion', d: 1, o: { c: '#4d4a47' }, t: 'La crinière du lion était brun roux.' },
    { i: 'suricate2', d: 1, cache: true, t: 'Il y avait deux suricates.' },
    { i: 'suricate1', d: 3, o: { bras: true }, t: 'Le suricate de gauche ne levait pas le bras.' },
    { i: 'serpent', d: 2, o: { c: '#d6473b' }, t: 'Le serpent était vert.' },
    { i: 'serpent', d: 2, miroir: true, t: 'La tête du serpent était à gauche.' },
    { i: 'flamant', d: 1, o: { c: '#8ab8e0' }, t: 'Le flamant était rose.' },
    { i: 'tortue', d: 2, miroir: true, t: 'La tortue allait vers la droite.' },
    { i: 'poisson', d: 2, cache: true, t: "Il y avait un poisson dans l'eau." },
    { i: 'papillon', d: 1, ajout: true, t: "Il n'y avait pas de papillon." }
  ],
  faits: ['La girafe a sept vertèbres dans le cou. Toi aussi : les siennes sont juste beaucoup plus longues.', "Chaque zèbre a ses propres rayures. Il n'y en a pas deux pareils.", 'Un suricate monte la garde pendant que les autres cherchent à manger.']
},
{
  id: 'banquise', nom: "La nuit de l'Arctique", couverture: 'ours', ton: '#c9d3ea',
  fond: `<rect width="800" height="880" fill="#33477a"/><path d="M0 330L120 230L220 310L330 220L460 330L580 240L700 320L800 260V480H0Z" fill="#5d76a8"/><path d="M0 380Q200 340 420 370T800 350V880H0Z" fill="#e6f1f7"/><path d="M0 640Q160 600 330 640Q470 690 640 640Q740 620 800 640V880H0Z" fill="#6fa3c4"/><path d="M520 720h90M80 700h70M330 840h90M690 850h70" stroke="#a9cde0" stroke-width="6" stroke-linecap="round"/>`,
  objets: [
    ['aurore', 'aurore', 400, 125, 2.05], ['lune', 'lune', 100, 90, 1.05], ['etoiles', 'etoiles', 400, 60, 1.15],
    ['harfang', 'harfang', 690, 120, 1.15], ['tente', 'tente', 160, 330, 1.25], ['iceberg', 'iceberg', 430, 325, 1.1],
    ['traineau', 'traineau', 660, 345, 1.15], ['ours', 'ours', 200, 510, 1.2], ['ourson', 'ours', 400, 545, .6],
    ['renard', 'renard', 620, 510, 1.2, { c: '#f7fafc', p: '#d3dde6', q: '#dbe6ee' }], ['phoque', 'phoque', 130, 660, 1.1], ['macareux', 'macareux', 720, 640, 1.1],
    ['morse', 'morse', 320, 715, 1.1], ['narval', 'narval', 650, 800, 1.1], ['poisson', 'poisson', 125, 810, 1.1, { c: '#f2a03d' }], ['macareux2', 'macareux', 530, 620, .8, { absent: true }]
  ],
  erreurs: [
    { i: 'aurore', d: 1, zone: [190, 95, 400, 130], o: { c: '#d68be0' }, t: "L'aurore boréale était verte." },
    { i: 'lune', d: 2, o: { pleine: true }, t: 'La lune était un croissant.' },
    { i: 'etoiles', d: 3, o: { n: 4 }, t: 'Il y avait cinq étoiles.' },
    { i: 'harfang', d: 3, o: { dort: true }, t: 'La chouette blanche avait les yeux ouverts.' },
    { i: 'harfang', d: 1, cache: true, t: 'Il y avait une chouette blanche.' },
    { i: 'tente', d: 1, o: { c: '#4f9a5c' }, t: 'La tente était orange.' },
    { i: 'tente', d: 2, o: { drapeau: false }, t: 'Il y avait un drapeau sur la tente.' },
    { i: 'traineau', d: 2, o: { caisse: false }, t: 'Il y avait une caisse jaune sur le traîneau.' },
    { i: 'traineau', d: 3, o: { c: '#c9503f' }, t: 'La grande caisse du traîneau était bleue.' },
    { i: 'ours', d: 2, o: { dort: true }, t: "La maman ourse avait l'œil ouvert." },
    { i: 'ourson', d: 1, cache: true, t: 'Il y avait un ourson.' },
    { i: 'ourson', d: 2, miroir: true, t: "L'ourson regardait à gauche." },
    { i: 'renard', d: 1, o: { c: '#e07b39', p: '#5b4030', q: '#fff' }, t: 'Le renard polaire était blanc.' },
    { i: 'renard', d: 2, miroir: true, t: 'Le renard regardait à gauche.' },
    { i: 'phoque', d: 1, o: { balle: '#e0564a' }, t: "Le phoque n'avait pas de ballon." },
    { i: 'macareux', d: 3, o: { c: '#7ba7c9' }, t: 'Le bec du macareux était orange.' },
    { i: 'macareux2', d: 1, ajout: true, t: "Il n'y avait qu'un seul macareux." },
    { i: 'morse', d: 2, o: { defense: false }, t: 'Le morse avait deux défenses.' },
    { i: 'narval', d: 2, o: { corne: false }, t: 'Le narval avait une longue corne.' },
    { i: 'poisson', d: 2, miroir: true, t: 'Le poisson nageait vers la gauche.' },
    { i: 'poisson', d: 1, o: { c: '#8cc063' }, t: 'Le poisson était orange.' }
  ],
  faits: ["Sous sa fourrure, la peau de l'ours blanc est noire.", 'La corne du narval est en fait une dent, qui peut dépasser 2 mètres.', "Le renard polaire change de manteau : blanc l'hiver, brun l'été."]
},
{
  id: 'table', nom: 'La table de la naturaliste', couverture: 'loupe', ton: '#e8d3b4',
  fond: `<rect width="800" height="880" fill="#d9ab78"/><path d="M0 176H800M0 352H800M0 528H800M0 704H800" stroke="#c39360" stroke-width="5"/><path d="M80 90q60-14 120 0M480 270q80-16 150 0M120 450q70-14 130 0M540 620q70-16 140 0M200 800q80-16 150 0" stroke="#c99a68" stroke-width="5" fill="none" stroke-linecap="round"/>`,
  objets: [
    ['cadre', 'cadre', 120, 120, 1.25], ['microscope', 'microscope', 350, 130, 1.3], ['thermometre', 'thermometre', 500, 130, 1.15], ['bocal', 'bocal', 670, 140, 1.4],
    ['ammonite', 'ammonite', 110, 330, 1.25], ['carnet', 'carnet', 390, 385, 1.55], ['boussole', 'boussole', 690, 360, 1.35],
    ['tasse', 'tasse', 100, 520, 1.2], ['loupe', 'loupe', 640, 540, 1.3], ['nid', 'nid', 290, 590, 1.2], ['empreintes', 'empreintes', 470, 620, 1.1],
    ['plume', 'plume', 110, 710, 1.2], ['regle', 'regle', 370, 730, 1.35], ['crayon', 'crayon', 330, 815, 1.05], ['feuille', 'feuille', 690, 730, 1.25, { c: '#d6473b' }], ['escargot', 'escargot', 540, 815, 1, { absent: true }]
  ],
  erreurs: [
    { i: 'cadre', d: 1, o: { c: '#f2a03d' }, t: 'Le papillon du cadre était bleu.' },
    { i: 'microscope', d: 2, miroir: true, t: 'Le microscope penchait à gauche.' },
    { i: 'microscope', d: 1, o: { c: '#d9705f' }, t: 'Le microscope était bleu-gris.' },
    { i: 'thermometre', d: 3, o: { h: 98 }, t: 'Le rouge du thermomètre montait moins haut.' },
    { i: 'bocal', d: 3, o: { n: 2 }, t: 'Il y avait trois coccinelles dans le bocal.' },
    { i: 'bocal', d: 2, o: { c: '#4f9a5c' }, t: 'Le couvercle du bocal était rouge.' },
    { i: 'ammonite', d: 1, cache: true, t: 'Il y avait un fossile en spirale.' },
    { i: 'carnet', d: 2, o: { a: '6 × 8', b: '= 48' }, t: 'Dans le carnet, on lisait 6 × 9 = 54.' },
    { i: 'carnet', d: 3, o: { cm: '5 cm' }, t: 'Sous la feuille du carnet, on lisait 8 cm.' },
    { i: 'carnet', d: 2, o: { page: 'champignon' }, t: 'Dans le carnet, il y avait une feuille dessinée.' },
    { i: 'boussole', d: 3, o: { a: 90 }, t: "L'aiguille rouge montrait le nord." },
    { i: 'boussole', d: 1, cache: true, t: 'Il y avait une boussole.' },
    { i: 'tasse', d: 3, o: { fumee: false }, t: 'La tasse fumait encore.' },
    { i: 'tasse', d: 1, o: { c: '#f7d24a' }, t: 'La tasse était bleue.' },
    { i: 'loupe', d: 2, o: { vu: false }, t: 'On voyait une coccinelle dans la loupe.' },
    { i: 'nid', d: 1, o: { c: '#f7e3c8' }, t: 'Les œufs du nid étaient bleus.' },
    { i: 'nid', d: 3, o: { n: 2 }, t: 'Il y avait trois œufs dans le nid.' },
    { i: 'empreintes', d: 3, o: { n: 2 }, t: 'Il y avait trois empreintes sur la feuille.' },
    { i: 'plume', d: 1, o: { c: '#d9705f' }, t: 'La plume était bleue.' },
    { i: 'crayon', d: 2, o: { c: '#7c69b0' }, t: 'Le crayon était vert.' },
    { i: 'regle', d: 2, o: { c: '#a9d5e0' }, t: 'La règle était jaune.' },
    { i: 'feuille', d: 1, o: { c: '#7bb44e' }, t: 'La grande feuille était rouge.' },
    { i: 'escargot', d: 1, ajout: true, t: "Il n'y avait pas d'escargot." }
  ],
  faits: ['Les ammonites vivaient dans la mer au temps des dinosaures. Ce sont des cousines de la pieuvre.', 'Une plume est faite de kératine, comme tes ongles et tes cheveux.', "L'aiguille d'une boussole est un petit aimant. La Terre aussi se comporte comme un aimant, et l'attire."]
}
];

const ASTUCES = [
  'Fais le tour de l\'image comme une promenade, toujours dans le même sens, et nomme ce que tu vois.',
  'Dis les mots dans ta tête, en boucle : « grenouille, héron, canard… grenouille, héron, canard… »',
  'Compte ce qui est en plusieurs exemplaires : trois œufs, deux canetons…',
  'Colle une couleur à chaque chose : « grenouille verte, poisson orange ».',
  'Invente une petite histoire où les animaux se rencontrent.',
  "Partage l'image en quatre coins, et retiens deux choses dans chaque coin.",
  'Remarque de quel côté regarde chaque animal.',
  'Range chaque animal dans une pièce de ta maison : le hibou dans la cuisine, le renard dans ton lit…'
];

/* ---------- Mise en dessin ---------- */
const parErreur = (scene, liste) => { const m = {}; liste.forEach(n => { m[scene.erreurs[n].i] = scene.erreurs[n]; }); return m; };

/* Le contenu SVG d'une carte. « liste » contient les numéros des erreurs à appliquer. */
function dessinerScene(scene, liste = []) {
  const modifs = parErreur(scene, liste);
  return scene.fond + `<g stroke="${ENCRE}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">` + scene.objets.map(([id, dessin, x, y, s, o = {}]) => {
    const e = modifs[id] || {};
    if (e.cache || (o.absent && !e.ajout)) return '';
    const [px, py] = e.pos || [x, y], miroir = !!o.miroir !== !!e.miroir;
    return `<g data-id="${id}" transform="translate(${px} ${py}) scale(${miroir ? -s : s} ${s})">${DESSINS[dessin]({ ...o, ...e.o })}</g>`;
  }).join('') + '</g>';
}
