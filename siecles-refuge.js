/* « La soigneuse des siècles » : le refuge de la Vézère, aujourd'hui. C'est là que l'héroïne vit entre deux voyages.
 *
 * Tous les autres jeux du dépôt y sont le métier de quelqu'un : Colombe soigne les mots, Nour calcule les doses…
 * On leur parle, l'activité s'ouvre par-dessus le monde (Cadre), et chaque bonne réponse rend un peu de lumière à la perle.
 * La perle a deux lumières, celle des mots et celle des savoirs. Il faut les deux pour repartir dans le temps.
 *
 * Ajouter une activité : une personne dans HABITANTS, sa place dans MONDES.refuge.acteurs, son visage dans GENS,
 * et dans la page de l'activité, mission.js. L'état gardé dans la partie : etat.refuge (voir Refuge.neuf). */

/* ---------- Les gens du refuge ---------- */
Object.assign(GENS, {
  colombe: () => personne({ peau: PEAUX[0], cheveux: '#e8e3da', coiffe: 2, habit: '#7a3f6b', bord: '#efd9e6', bas: '#4d3b52', lunettes: true, rides: true, ceinture: false }),
  zelie: () => personne({ peau: PEAUX[3], cheveux: '#2f2320', coiffe: 1, habit: '#c98a2e', bord: '#5b4a3c', bas: '#4b5a63' }),
  samir: () => personne({ peau: PEAUX[1], cheveux: '#2f2320', coiffe: 3, habit: '#3e4a5c', bord: '#e8e0cf', bas: '#5b5048', barbe: '#2f2320', ceinture: false }),
  nour: () => personne({ peau: PEAUX[2], cheveux: '#2f2320', coiffe: 2, habit: '#f4f7f5', bord: '#4f9a86', bas: '#4f9a86', ceinture: false }),
  malo: () => personne({ peau: PEAUX[0], cheveux: '#b5562c', coiffe: 3, habit: '#6d9150', bord: '#e6dcae', bas: '#6b5a48' }),
  rosalie: () => personne({ peau: PEAUX[1], cheveux: '#b9b2a6', coiffe: 1, habit: '#5c6b45', bord: '#cdbf8d', bas: '#5b4a3c', rides: true })
});
const NOMS_REFUGE = { colombe: 'Colombe', zelie: 'Zélie', samir: 'Samir', nour: 'Nour', malo: 'Malo', rosalie: 'Rosalie' };

/* f : la lumière qu'on y gagne ; page : l'activité ; premier : la rencontre ; dit : les demandes, à tour de rôle ; merci : au retour. */
const HABITANTS = {
  colombe: { f: 'mots', page: 'orthographe', but: 'Va voir Colombe, à la maison des mots', quoi: 'La maison des mots', choisir: 'Je voudrais choisir une pièce.',
    premier: ['Bonjour ! Moi, c\'est Colombe. Ici, je soigne les mots : ceux qui perdent une lettre, ceux qui cachent un accent.', 'Pour les guérir, on leur donne une place et une image. Après, ils ne s\'échappent plus.'],
    dit: ['Un mot est arrivé ce matin, tout tordu. Il a perdu une lettre en route.', 'J\'ai ouvert une nouvelle porte. Il y a des mots derrière, et ils t\'attendent.', 'Ferme les yeux. Revois la dernière pièce, meuble par meuble. Tu y es ? Alors on continue.', 'Les mots difficiles aiment les visites. Si on les oublie, ils s\'effacent.'],
    merci: ['Écoute. Plus un mot ne se plaint.', 'Ces mots-là ont bonne mine, grâce à toi.', 'Ce soir, refais le tour de la pièce dans ta tête. C\'est le meilleur des remèdes.'] },
  zelie: { f: 'mots', page: 'expedition', but: 'Va voir Zélie, à l\'atelier du temps', quoi: 'L\'atelier du temps', choisir: 'Je voudrais choisir une escale.',
    premier: ['Ne touche pas au levier ! Enfin, si, mais pas celui-là. Moi, c\'est Zélie.', 'Ma machine lit les verbes. Un verbe au mauvais temps, et elle part dans le mauvais siècle.'],
    dit: ['Mon robot a encore mélangé hier et demain. J\'ai besoin de quelqu\'un de sérieux.', 'La machine ronronne. Il lui manque juste la bonne terminaison.', 'On part pour une nouvelle escale. Emporte tes verbes.', 'Hier, je réparais. Demain, je réparerai. Et aujourd\'hui ? À toi de me le dire.'],
    merci: ['L\'aiguille est pile à l\'heure. Beau travail.', 'Le robot a tout noté. Il apprend, lui aussi.', 'Encore une escale comme celle-là, et ma machine saura conjuguer toute seule.'] },
  samir: { f: 'mots', page: 'gazette', but: 'Va voir Samir, à l\'imprimerie', quoi: 'La gazette du refuge', choisir: 'Je voudrais choisir un numéro.',
    premier: ['Bienvenue à La gazette du refuge ! Moi, c\'est Samir. J\'imprime, et toi, tu es la rédactrice en chef.', 'Rien ne part sous la presse avec un accord bancal. C\'est la règle de la maison.'],
    dit: ['Un article vient d\'arriver. Les adjectifs ne s\'entendent plus avec les noms.', 'Les lecteurs attendent le prochain numéro, et moi, j\'attends ta relecture.', 'J\'ai de l\'encre jusqu\'aux coudes. Tu veux bien relire ?', 'Dans cette phrase, qui commande le verbe ? Moi, je m\'y perds.'],
    merci: ['Voilà un texte propre. L\'encre peut sécher.', 'On lance la presse ! Bouche tes oreilles.', 'Les lecteurs vont croire que c\'est facile.'] },
  nour: { f: 'savoirs', page: 'refuge', but: 'Va voir Nour, à l\'infirmerie', quoi: 'L\'infirmerie', choisir: 'Je voudrais choisir un travail.',
    premier: ['Bonjour, collègue. Moi, c\'est Nour, la vétérinaire du refuge.', 'Soigner, c\'est aussi compter : les doses, les rations, les jours. Un zéro de trop, et l\'animal en reçoit dix fois trop.'],
    dit: ['J\'ai des rations à calculer pour tout le refuge. De grands nombres, comme tu les aimes.', 'Mon carnet attend sur le bureau. Viens poser l\'opération avec moi, chiffre par chiffre.', 'Il faut partager sans oublier personne. On vérifie ensemble ?', 'Avant de soigner, je calcule deux fois. À ton tour.'],
    merci: ['Je signe ta feuille. Les doses sont prêtes.', 'Les animaux auront juste ce qu\'il faut. Merci, collègue.', 'Tu cherches, tu vérifies, tu recommences. C\'est exactement le métier.'] },
  malo: { f: 'savoirs', page: 'multiplication', but: 'Va aider Malo avec les gamelles', quoi: 'La tournée des gamelles', choisir: 'Je voudrais choisir un endroit.',
    premier: ['Attention aux gamelles ! Moi, c\'est Malo. Je fais la tournée des repas.', 'Sans les tables de multiplication, je courrais encore.'],
    dit: ['La tournée commence. Tu tiens les tables, je tiens le seau.', 'Tant de bêtes, tant de croquettes chacune. Je perds toujours le compte en route.', 'Tout le monde a faim en même temps. Il me faut quelqu\'un qui calcule de tête.'],
    merci: ['Toutes les gamelles sont pleines. Et la mienne, alors ?', 'Avec toi, on finit avant la pluie.', 'Écoute ça. C\'est le bruit de tout un refuge qui mange.'] },
  rosalie: { f: 'savoirs', page: 'memoire', but: 'Va voir Rosalie, près de la mare', quoi: 'La cabane d\'observation', choisir: 'Je voudrais choisir une planche.',
    premier: ['Chut… Assieds-toi. Moi, c\'est Rosalie. Je regarde les animaux depuis trente ans.', 'Le secret, ce n\'est pas de voir. C\'est de se souvenir de ce que l\'on a vu.'],
    dit: ['J\'ai préparé une planche. Regarde-la bien, car je vais la cacher.', 'Quelque chose a changé sur mon dessin. Sauras-tu dire quoi ?', 'Dix secondes, pas une de plus. Un martin-pêcheur n\'attend jamais plus longtemps.'],
    merci: ['Tu as l\'œil. Souviens-toi de la façon dont tu as fait.', 'Même moi, j\'en avais oublié une.', 'Maintenant, regarde la mare. Tu verras plus de choses qu\'hier.'] },
  ines: { f: 'savoirs', page: 'frises', but: 'Va voir Inès, à la table des cartes', quoi: 'La table des cartes',
    premier: ['Viens voir ma table des cartes. Tes voyages y ont tous leur place.'],
    dit: ['Fais glisser les siècles, et regarde les frontières bouger.', 'Une date toute seule, ça s\'oublie. Une date posée sur une carte, beaucoup moins.', 'Lis quelques étapes, puis essaie un défi. Je veux savoir si tu t\'y retrouves.'],
    merci: ['Une date de plus, c\'est un clou de plus pour accrocher l\'histoire.', 'Je punaise tout ça au mur. On y voit plus clair, non ?'] },
  /* Une chose plutôt qu'une personne : le premier jeu de conjugaison, plus facile que l'expédition. */
  pyramide: { f: 'mots', page: 'conjugaison', quoi: 'La pyramide des verbes', chose: 'Une petite pyramide, en pièces détachées. Zélie a écrit dessus : « Un bon verbe, un bloc. »', oui: 'Construire la pyramide' }
};

/* Les pensionnaires du pré : un nouveau à mesure que l'on aide. Les faits sont vrais. */
const PENSIONNAIRES = [
  ['herisson', 'Le hérisson', 'Il porte environ 5 000 piquants. Quand il a peur, il se roule en boule.', .5], ['ecureuil', 'L\'écureuil roux', 'Il cache des noisettes pour l\'hiver, et il en oublie. Certaines deviennent des arbres.', .5],
  ['lapin', 'Le lapin', 'Ses dents poussent toute sa vie. Il les use en rongeant.', .5], ['hibou', 'Le hibou', 'Il a deux aigrettes de plumes sur la tête. La chouette n\'en a pas.', .5], ['canard', 'Le canard', 'Il étale sur ses plumes une sorte d\'huile qu\'il prend près de sa queue. L\'eau glisse dessus.', .5],
  ['mouton', 'Le mouton', 'Sa laine pousse sans arrêt. On le tond une fois par an.', .62], ['tortue', 'La tortue', 'Sa carapace fait partie de son squelette. Elle ne peut pas en sortir.', .5], ['renard', 'Le renard roux', 'Il mange surtout de petits rongeurs. Il les entend bouger sous la neige.', .6],
  ['heron', 'Le héron', 'En vol, il replie son cou en forme de S.', .62], ['taupe', 'La taupe', 'Elle creuse avec ses pattes en forme de pelle, et mange surtout des vers de terre.', .46], ['cerf', 'Le cerf', 'Ses bois tombent chaque année, puis repoussent.', .74], ['cheval', 'Le cheval', 'Il peut dormir debout. Mais pour rêver, il doit se coucher.', .78]
];

/* ---------- Le décor ---------- */
const DecorRefuge = (() => {
  const BASE = 428;
  const fenetre = (x, y, l = 46, h = 54, c = '#bfe0e6') => rect(x - l / 2, y, l, h, 4, c) + trait(`M${x} ${y}v${h}M${x - l / 2} ${y + h / 2}h${l}`, '#fffaf0', 5) + rect(x - l / 2, y, l, h, 4, 'none') + rect(x - l / 2 - 5, y + h, l + 10, 7, 2, '#e9dcc0');
  const porte = (x, c, l = 54, h = 96) => forme(`M${x - l / 2} ${BASE}V${BASE - h + 18}Q${x} ${BASE - h - 12} ${x + l / 2} ${BASE - h + 18}V${BASE}Z`, c) + rond(x + l / 2 - 10, BASE - h / 2 + 6, 3.4, '#f2d06b');
  /* Une maison de pierre : le mur, quelques pierres, le toit de lauzes. */
  const maison = (x, l, h, mur, toitC, dedans) => rect(x - l / 2, BASE - h, l, h, 3, mur) + fois(9, i => { const a = x - l / 2 + 14 + alea(i + x) * (l - 56), b = BASE - h + 14 + alea(i * 3 + x) * (h - 34); return trait(`M${Math.round(a)} ${Math.round(b)}h${Math.round(16 + alea(i) * 16)}`, '#b9a37e', 3); })
    + forme(`M${x - l / 2 - 22} ${BASE - h + 8}L${x - l / 2 + 26} ${BASE - h - 78}H${x + l / 2 - 26}L${x + l / 2 + 22} ${BASE - h + 8}Z`, toitC) + trait(`M${x - l / 2 - 4} ${BASE - h - 22}H${x + l / 2 + 4}M${x - l / 2 + 12} ${BASE - h - 50}H${x + l / 2 - 12}`, 'rgba(60,40,30,.35)', 3) + dedans;
  const enseigne = (x, y, code) => trait(`M${x - 34} ${y - 26}V${y - 44}H${x + 34}V${y - 26}`, '#6b4f39', 4) + rect(x - 48, y - 28, 96, 50, 8, '#fff6e0') + placer(code, x, y - 3, 1);
  const patte = c => ovale(0, 6, 12, 9, c, NU) + [[-13, -4], [-5, -12], [5, -12], [13, -4]].map(([a, b]) => ovale(a, b, 4.4, 6, c, NU)).join('');
  const livre = () => forme('M0-10Q-14-18-30-12V12Q-14 6 0 14Q14 6 30 12V-12Q14-18 0-10Z', '#fff') + trait('M0-10V14M-22-5q8-2 14 1M-22 3q8-2 14 1M8-4q8-3 14-1M8 4q8-3 14-1', '#7a3f6b', 2.5);
  const journal = () => rect(-26, -16, 52, 32, 3, '#fff') + trait('M-19-8H19M-19 1H-3M-19 8H-3', '#3e4a5c', 3) + rect(4, -2, 15, 12, 1, '#c9d2d8', 'stroke-width="2"');
  const horloge = (x, y, r) => rond(x, y, r, '#fffaf0') + fois(12, i => { const a = i * Math.PI / 6; return trait(`M${(x + Math.sin(a) * r * .78).toFixed(1)} ${(y - Math.cos(a) * r * .78).toFixed(1)}L${(x + Math.sin(a) * r * .9).toFixed(1)} ${(y - Math.cos(a) * r * .9).toFixed(1)}`, ENCRE, 2.5); }) + trait(`M${x} ${y}V${y - r * .62}M${x} ${y}L${x + r * .42} ${y + r * .2}`, ENCRE, 4);
  const pommier = (x, t = 1, c = '#7fae5c') => placer(DESSINS.arbre({ c }), x, BASE - 188 * t, t);
  /* La tente blanche d'Inès, ouverte sur sa table. */
  const tente = x => forme(`M${x - 150} ${BASE - 118}L${x} ${BASE - 206}L${x + 150} ${BASE - 118}Z`, '#fbf7ec') + forme(`M${x - 150} ${BASE - 118}H${x + 150}V${BASE - 96}Q${x + 125} ${BASE - 84} ${x + 100} ${BASE - 96}T${x + 50} ${BASE - 96}T${x} ${BASE - 96}T${x - 50} ${BASE - 96}T${x - 100} ${BASE - 96}T${x - 150} ${BASE - 96}Z`, '#e4d6b4') + trait(`M${x - 142} ${BASE - 100}V${BASE + 6}M${x + 142} ${BASE - 100}V${BASE + 6}`, '#8a6242', 7);
  const fouille = (x, l) => forme(`M${x} 452L${x + 26} 436H${x + l - 26}L${x + l} 452L${x + l - 12} 486H${x + 12}Z`, '#b58e62') + forme(`M${x + 34} 446H${x + l - 34}L${x + l - 24} 476H${x + 24}Z`, '#96714a') + trait(fois(3, i => `M${x + l * (i + 1) / 4} 437V485`) + `M${x + 14} 461H${x + l - 14}`, '#f7f1df', 2.5) + placer(DESSINS.ammonite ? DESSINS.ammonite({}) : '', x + l * .36, 466, .16);
  const imprimerie = x => maison(x, 300, 150, '#e2c9a8', '#7d5b4a', fenetre(x - 92, BASE - 116) + fenetre(x + 92, BASE - 116) + porte(x, '#3e4a5c') + enseigne(x, BASE - 128, journal()));
  const mots = x => maison(x, 270, 164, '#eddcc2', '#8a5674', fenetre(x - 80, BASE - 126, 58, 66, '#f7e3a4') + fenetre(x + 80, BASE - 126, 58, 66, '#f7e3a4') + porte(x, '#7a3f6b') + enseigne(x, BASE - 136, livre()) + rect(x + 74, BASE - 292, 30, 56, 2, '#c9b391') + trait(`M${x + 90} ${BASE - 298}q-12-16 2-30t0-30`, '#fff', 6, 'opacity=".7"'));
  const atelier = x => maison(x, 210, 150, '#dcc7a0', '#557079', porte(x + 52, '#c98a2e') + fenetre(x - 52, BASE - 104)) + rect(x - 42, BASE - 316, 84, 104, 4, '#dcc7a0') + forme(`M${x - 56} ${BASE - 312}L${x} ${BASE - 378}L${x + 56} ${BASE - 312}Z`, '#557079') + horloge(x, BASE - 262, 32);
  const infirmerie = x => maison(x, 430, 176, '#f0e3ca', '#b5674a', fenetre(x - 160, BASE - 128, 54, 62) + fenetre(x - 84, BASE - 128, 54, 62) + fenetre(x + 84, BASE - 128, 54, 62) + fenetre(x + 160, BASE - 128, 54, 62) + porte(x, '#4f9a86', 74, 112) + rond(x, BASE - 214, 34, '#fffaf0') + placer(patte('#4f9a86'), x, BASE - 214, 1.35));
  /* La cabane sur pilotis de Rosalie, avec sa fente pour regarder. */
  const affut = x => trait(`M${x - 62} ${BASE + 8}V${BASE - 60}M${x + 62} ${BASE + 8}V${BASE - 60}M${x - 62} ${BASE - 10}L${x + 62} ${BASE - 56}`, '#7a5a3f', 9) + rect(x - 84, BASE - 158, 168, 104, 4, '#a37b54') + trait(`M${x - 84} ${BASE - 132}h168M${x - 84} ${BASE - 82}h168`, '#7a5a3f', 3) + rect(x - 60, BASE - 124, 120, 28, 4, '#3f332a') + forme(`M${x - 104} ${BASE - 152}L${x - 60} ${BASE - 206}H${x + 60}L${x + 104} ${BASE - 152}Z`, '#6f8a54') + trait(`M${x + 84} ${BASE - 56}L${x + 128} ${BASE + 6}M${x + 96} ${BASE - 40}h18M${x + 108} ${BASE - 22}h18`, '#7a5a3f', 6);
  const mare = x => ovale(x, 470, 190, 44, '#8fc3cf') + trait(`M${x - 110} 466q24-7 48 0M${x + 10} 482q26-7 52 0M${x + 60} 456q18-5 36 0`, '#d9eef1', 4) + placer(DESSINS.nenuphar({ eau: '#8fc3cf' }), x + 90, 474, .5) + placer(DESSINS.roseaux({}), x - 160, 424, .7) + placer(DESSINS.roseaux({}), x + 172, 428, .62);
  const cloture = (x, n) => fois(n, i => placer(DESSINS.barriere({}), x + i * 128, 406, .7));
  const machine = () => trait('M-30 44L-44 62M30 44L44 62', ENCRE, 9) + trait('M-30 44L-44 62M30 44L44 62', '#b98a4a', 4) + ovale(0, 4, 54, 48, '#d9a44c') + ovale(0, 0, 36, 32, '#dff1f4') + trait('M-54 6H-36M36 6H54', '#8a5f28', 5) + horloge(0, -56, 17) + rond(-44, 22, 4, '#8a5f28', NU) + rond(44, 22, 4, '#8a5f28', NU);
  const pyramide = () => fois(4, r => fois(4 - r, i => rect(-56 + r * 14 + i * 28, 34 - r * 24, 27, 23, 3, ['#e3b76a', '#d79b52', '#f0cf8d'][(r + i) % 3]))) + trait('M50 66L70 60M58 74L80 72', '#8a6242', 5);
  const table = () => rect(-96, -20, 192, 15, 4, '#a9794e') + trait('M-80-5V46M80-5V46', '#7a5a3f', 9) + forme('M-78-22L-60-44H64L80-22Z', '#e8efe0') + trait('M-46-26q18-16 34-6t34-8M30-40l10 14', '#5f8fa3', 3.5) + rond(-20, -32, 3.4, '#a5432c', NU) + rond(34, -30, 3.4, '#a5432c', NU);
  const gamelles = () => fois(3, i => forme(`M${-62 + i * 48} 20h36l-6 20h-24Z`, ['#c8693f', '#4f86a3', '#d9a44c'][i]) + ovale(-44 + i * 48, 20, 18, 6, '#8a5f3c'));
  const presse = () => rect(-52, 22, 104, 18, 3, '#4b5560') + rect(-44, -40, 12, 64, 2, '#4b5560') + rect(32, -40, 12, 64, 2, '#4b5560') + rect(-52, -52, 104, 16, 3, '#5d6975') + trait('M0-36V-6M-26-18H40', '#c9a24f', 7) + rect(-30, -8, 60, 11, 2, '#c9a24f') + rect(-34, 12, 68, 9, 1, '#fff');
  const perche = () => trait('M-60 56V-46M60 56V-46M-60-30Q0-4 60-30', '#8a6242', 6) + [[-34, '#f7f1df'], [0, '#fff'], [34, '#f3ead2']].map(([x, c]) => rect(x - 13, x ? -19 : -14, 26, 34, 2, c)).join('') + trait('M-40-8h12M-40 0h12M-6-2H6M-6 6H6M28-8h12M28 0h12', '#7a3f6b', 2.4);
  const lampions = (x0, x1, y) => trait(`M${x0} ${y}Q${(x0 + x1) / 2} ${y + 46} ${x1} ${y}`, '#6b4f39', 2.5) + fois(5, i => { const t = (i + 1) / 6, x = x0 + (x1 - x0) * t, b = y + 92 * t * (1 - t); return forme(`M${x - 9} ${b}h18l-9 17Z`, ['#d9674a', '#f2d06b', '#4f9a86', '#7a3f6b', '#5f8fa3'][i], 'stroke-width="2"'); });
  return {
    BASE, machine, pyramide, table, gamelles, presse, perche,
    loin: l => nuages(l, 80, 190, 3) + collines(l, 372, 60, 330, '#a9c79a', 2) + collines(l, 392, 40, 260, '#8fb57c', 8),
    mi: l => collines(l, 408, 26, 300, '#9cc07a', 5) + semis(14, l, 398, 408, 4, (x, y, i) => placer(DESSINS.arbre({ c: ['#6c9a55', '#7aa65c', '#86b06a'][i % 3] }), x, y - 62, .34)),
    sol: l => plaine(l, 410, '#b9cf86', '#a5bf74') + forme(`M-20 474Q${l * .25} 462 ${l * .5} 474T${l + 20} 470V536Q${l * .75} 546 ${l * .5} 538T-20 540Z`, '#e4d3a6', NU) + herbeau(l, 34, 4, '#7f9f54') + semis(26, l, 556, 606, 9, fleurs) + semis(18, l, 480, 530, 12, (x, y, i) => galet(x, y, i))
      + forme('M-20 430V120H60Q96 150 84 210Q128 250 112 320Q150 380 128 430Z', '#d9c9a4') + trait('M-10 170Q40 160 80 186M-10 260Q50 250 104 268M-10 350Q60 340 124 356', '#b8a47c', 3) + fouille(150, 210) + tente(560)
      + pommier(760, .78) + mots(1010) + lampions(1150, 1310, BASE - 170) + atelier(1420) + pommier(1640, .7, '#88b464') + infirmerie(1960) + placer(DESSINS.nichoir({}), 2216, 338, .74) + imprimerie(2440) + pommier(2670, .84) + cloture(2760, 6) + affut(3590) + mare(3930),
    devant: l => devantHerbes(l, 5, '#7f9a4e')
  };
})();

/* ---------- Le lieu ---------- */
const LONG_REFUGE = 4060;
MONDES.refuge = {
  l: LONG_REFUGE, xmax: 3730, depart: [720, 502], feu: [820, 500], ciel: ['#a9d5e4', '#f6efd2'], son: 'oiseaux', quetes: [],
  habit: { habit: '#6f9fb0', bord: '#e8f0f2', bas: '#50606e', ceinture: false },
  chien: () => !!etat.finis.chiot || !!etat.chap.chiot && etat.chap.chiot.q.debut === 1,
  loin: () => DecorRefuge.loin(LONG_REFUGE), mi: () => DecorRefuge.mi(LONG_REFUGE), sol: () => DecorRefuge.sol(LONG_REFUGE), devant: () => DecorRefuge.devant(LONG_REFUGE),
  actives: () => Refuge.actives(), but: () => Refuge.but(), agir: a => Refuge.agir(a), plus: () => Refuge.jauges(), quitter: () => ecranTitre(), carnet: () => carteVoyages(),
  acteurs: [
    { id: 'perle', nom: 'La perle', pos: [470, 486], d: () => (Refuge.enRoute() ? DESSINS.lueur() : placer(PERLES.dent[1](), 0, 0, 1.7)) + placer(DESSINS.caillou({ c: '#c9bb9c' }), 0, 52, .62), t: .72, demi: 48, haut: 48, bas: 80 },
    endroit('fouilles', [255, 484], 90, 50, 'Le chantier de fouilles', 'C\'est ici qu\'Inès a trouvé la perle. On gratte la terre au pinceau, couche par couche : la plus profonde est la plus ancienne.', [255, 496]),
    { id: 'cartes', nom: 'La table des cartes', pos: [570, 456], d: DecorRefuge.table, t: .72, demi: 100, haut: 50, bas: 50 },
    qqn('ines', 'Inès, l\'archéologue', [652, 470]),
    { id: 'feuRefuge', nom: 'Le feu de la veillée', pos: [850, 474], d: () => DESSINS.feu({ eteint: !Refuge.aRaconter() }), t: .6, demi: 52, haut: 70, bas: 48 },
    qqn('colombe', 'Colombe, la gardienne des mots', [1090, 464]),
    { id: 'perche', nom: 'Les mots au séchage', pos: [920, 446], d: DecorRefuge.perche, t: .66, demi: 70, haut: 54, bas: 60, info: ['Les mots au séchage', 'Colombe les lave, les répare, puis les suspend. « Nénuphar » sèche depuis hier.'] },
    { id: 'machine', nom: 'La machine à remonter le temps', pos: [1300, 462], d: DecorRefuge.machine, t: .8, demi: 58, haut: 76, bas: 66, info: ['La machine de Zélie', 'Elle avance d\'une seconde par seconde. Zélie dit que c\'est un bon début.'] },
    qqn('zelie', 'Zélie, l\'horlogère', [1384, 470]),
    { id: 'pyramide', nom: 'La pyramide des verbes', pos: [1560, 478], d: DecorRefuge.pyramide, t: .74, demi: 82, haut: 44, bas: 76 },
    qqn('nour', 'Nour, la vétérinaire', [1900, 466]),
    { id: 'gamelles', nom: 'Les gamelles', pos: [2130, 500], d: DecorRefuge.gamelles, t: .7, demi: 70, haut: 8, bas: 44, info: ['Les gamelles', 'Chacune porte un nom. L\'ordre de la tournée ne change jamais : les bêtes aussi ont leurs habitudes.'] },
    qqn('malo', 'Malo, le soigneur', [2226, 474]),
    { id: 'presse', nom: 'La presse', pos: [2300, 446], d: DecorRefuge.presse, t: .7, demi: 58, haut: 56, bas: 44, info: ['La presse', 'On encre les lettres, on pose la feuille, on serre. Chaque lettre est en relief, et à l\'envers.'] },
    qqn('samir', 'Samir, l\'imprimeur', [2520, 468]),
    ...PENSIONNAIRES.map(([im, nom, texte, t], i) => ({ id: `pre${i}`, im, nom, pos: [2790 + i % 6 * 128 + (i > 5 ? 60 : 0), i > 5 ? 520 : 462], t, demi: 74, haut: 74, bas: 74, si: () => i < Refuge.pensionnaires(), info: [nom, texte] })),
    qqn('rosalie', 'Rosalie, la naturaliste', [3650, 474]),
    endroit('mare', [3900, 470], 150, 50, 'La mare', 'Des libellules, des grenouilles, et parfois un héron. Dans une mare, tout le monde a besoin de tout le monde.', [3724, 500]),
    tresor('plumeRefuge', 'plume', [3700, 540], .32, 'Une plume de martin-pêcheur', 'Elle paraît bleue, mais elle ne contient pas de couleur bleue. C\'est la lumière qui joue dedans.', { o: { c: '#3f8fc4' } })
  ]
};

/* ---------- Une activité par-dessus le monde ---------- */
/* Le cadre prend tout l'écran. Le bouton « retour » du téléphone le referme, il ne quitte pas le jeu. */
const Cadre = (() => {
  let o = null;
  function ouvrir(src, titreCadre, { eclat, fin } = {}) {
    if (o) return;
    const cadre = h('iframe', { src, title: titreCadre }), voile = h('div', { class: 'voile-frise' }, cadre, h('p', { class: 'eclat', role: 'status' }));
    o = { cadre, voile, eclat, fin, avant: document.activeElement, y: window.scrollY, pousse: false };
    Son.ambiance(null); app.inert = true; document.body.append(voile); cadre.addEventListener('load', () => cadre.focus());
    try { history.pushState({ cadre: 1 }, ''); o.pousse = true; } catch (e) { /* sans historique, les boutons de l'activité suffisent */ }
  }
  function fermer(parHistorique) {
    if (!o) return;
    const x = o; o = null; x.voile.remove(); app.inert = false;
    if (x.pousse && !parHistorique) history.back();
    if (x.fin) x.fin(); else if (x.avant && x.avant.isConnected) x.avant.focus({ preventScroll: true });
    if (!/^(perles|monde)$/.test(app.className)) window.scrollTo(0, x.y);
  }
  let t = 0;
  function annoncer1(texte) { if (!o) return; const p = o.voile.lastElementChild; p.textContent = texte; p.classList.add('vu'); clearTimeout(t); t = setTimeout(() => p.classList.remove('vu'), 4200); }
  window.addEventListener('message', e => {
    if (!o || e.source !== o.cadre.contentWindow || typeof e.data !== 'string') return;
    if (e.data === 'mission:fermer' || e.data === 'frises:fermer') { fermer(false); return; }
    const m = /^mission:eclat:(\d(?:\.\d{1,20})?)$/.exec(e.data); if (m && o.eclat) o.eclat(Math.min(3, Number(m[1])));
  });
  window.addEventListener('popstate', () => fermer(true));
  return { ouvrir, fermer, annoncer: annoncer1, get ouvert() { return !!o; } };
})();

/* ---------- La vie du refuge ---------- */
const Refuge = (() => {
  const FAMILLES = { mots: 'mots', savoirs: 'savoirs' }, RESERVE = 2, PAR_BETE = 10;
  /* mots et savoirs : la lumière gagnée ; total : tout ce qui a été gagné ; reste : la part de point de savoir pas encore comptée ;
   * fois et dernier : combien de fois et quand on a aidé chacun ; cours : l'activité ouverte ; retour : le chapitre dont on revient. */
  const neuf = () => ({ mots: 0, savoirs: 0, total: 0, reste: 0, tour: 0, fois: {}, dernier: {}, cours: null, retour: null, lieu: 'refuge', betes: 1, dit: [], q: { debut: 1 }, sac: [], vus: [], pos: [...MONDES.refuge.depart], memos: {}, reprises: [], notes: [], dire: null });
  function nettoyer1(b, partie) {
    const r = neuf(), nb = (v, max) => typeof v === 'number' && v >= 0 && v <= max ? v : null;
    if (!b || typeof b !== 'object') { r.lieu = Object.keys(partie.chap)[0] || 'refuge'; if (Object.keys(partie.finis).length) { r.mots = r.savoirs = 8; } return r; } // une partie d'avant le refuge peut repartir tout de suite
    ['mots', 'savoirs'].forEach(f => { r[f] = nb(b[f], 8 * RESERVE) ?? 0; }); r.total = nb(b.total, 1e6) ?? 0; r.reste = nb(b.reste, 1) ?? 0; r.tour = ent(b.tour, 0, 1e6) ? b.tour : 0; r.betes = ent(b.betes, 1, PENSIONNAIRES.length) ? b.betes : 1;
    Object.keys(HABITANTS).forEach(id => { ['fois', 'dernier'].forEach(k => { if (b[k] && ent(b[k][id], 0, 1e6)) r[k][id] = b[k][id]; }); });
    if (typeof b.cours === 'string' && Object.hasOwn(HABITANTS, b.cours)) r.cours = b.cours;
    if (typeof b.retour === 'string' && chapitre(b.retour)) r.retour = b.retour;
    if (typeof b.lieu === 'string' && (b.lieu === 'veillee' || chapitre(b.lieu))) r.lieu = b.lieu;
    if (Array.isArray(b.dit)) r.dit = ['intro', 'marche'].filter(x => b.dit.includes(x));
    if (Array.isArray(b.vus)) r.vus = MONDES.refuge.acteurs.map(a => a.id).filter(i => b.vus.includes(i));
    if (Array.isArray(b.pos) && ent(b.pos[0], 0, LONG_REFUGE) && ent(b.pos[1], 0, 620)) r.pos = [b.pos[0], b.pos[1]];
    return r;
  }
  const R = () => etat.refuge;
  /* La lumière qu'il faut pour repartir : rien pour le premier voyage, peu au début, davantage ensuite. */
  const besoin = () => { const n = Object.keys(etat.finis).length; return !n ? 0 : n < 3 ? 4 : n < 8 ? 6 : 8; };
  const plein = f => R()[f] >= besoin() - 1e-6, prete = () => plein('mots') && plein('savoirs');
  const enCours = () => CHAPITRES.find(c => etat.chap[c.id]), suivant = () => enCours() || CHAPITRES.find(c => !etat.finis[c.id]);
  const enRoute = () => !!enCours() || !!suivant() && (prete() || etat.ouvert);
  const aRaconter = () => !!etat.veillee || dus().length > 0;
  const pensionnaires = () => Math.min(PENSIONNAIRES.length, 1 + Math.floor(R().total / PAR_BETE));

  function lumiere(f, v, points) {
    const avant = plein(f);
    R()[f] = Math.min(Math.max(4, besoin()) * RESERVE, R()[f] + v); R().total += v;
    if (points) { R().reste += v; const n = Math.floor(R().reste + 1e-9); etat.pts += n; R().reste = Math.max(0, R().reste - n); }
    sauver();
    if (!avant && plein(f) && suivant() && !enCours()) Cadre.annoncer(prete() ? 'La perle brille : tu peux repartir dans le temps.' : `La perle a toute sa lumière des ${FAMILLES[f]}.`);
  }
  /* Partir pour un nouveau chapitre prend la lumière de la perle ; y renoncer la rend. */
  const partir = (sens = -1) => { const b = besoin(); if (!etat.ouvert) ['mots', 'savoirs'].forEach(f => { R()[f] = Math.min(Math.max(4, b) * RESERVE, Math.max(0, R()[f] + sens * b)); }); };

  /* Ceux qui ont besoin d'aide : d'abord la lumière qui manque le plus, et la personne que l'on n'a pas vue depuis longtemps. */
  function actives() {
    const gens = Object.keys(HABITANTS).filter(id => !HABITANTS[id].chose), age = id => R().dernier[id] || 0, tri = f => gens.filter(id => HABITANTS[id].f === f).sort((a, b) => age(a) - age(b)).map(id => ({ id, qui: id, but: HABITANTS[id].but }));
    const perle1 = { id: 'perle', qui: 'perle', but: '' }, feu = aRaconter() && dus().length >= 4 ? [{ id: 'feu', qui: 'feuRefuge', but: 'Raconte tes savoirs, au coin du feu' }] : [];
    if (enRoute()) return [perle1, ...feu];
    const [un, deux] = ['mots', 'savoirs'].filter(f => !suivant() || !plein(f)).sort((a, b) => R()[a] - R()[b]).map(tri);
    return [...(deux ? [un[0], deux[0], un[1]] : un.slice(0, 2)), ...feu]; // trois personnes au plus appellent en même temps, mais on peut parler à tout le monde
  }
  const but = () => {
    const c = enCours(), s = suivant();
    if (c) return `La perle t'attend : ${c.titre}`;
    if (enRoute()) return `La perle brille ! Prochain voyage : ${s.titre}`;
    return actives()[0].but;
  };
  function jauges() {
    const b = besoin(), une = f => { const n = Math.min(1, R()[f] / b); return h('div', { class: `jauge j-${f}`, role: 'img', 'aria-label': `Lumière des ${FAMILLES[f]} : ${Math.round(n * 100)} %` }, h('span', {}, f === 'mots' ? 'Mots' : 'Savoirs'), h('i', {}, h('b', { style: `width:${Math.round(n * 100)}%` }))); };
    return suivant() && !enCours() && !etat.ouvert && besoin() ? h('div', { class: 'jauges' }, dessin(perle('dent')), une('mots'), une('savoirs')) : null;
  }

  /* ---------- Parler et agir ---------- */
  const lignes = (id, l) => l.map(t => [id, t]);
  function agir(a) {
    if (a.id === 'perle') { voirPerle(); return true; }
    if (a.id === 'cartes') { proposer('ines'); return true; }
    if (a.id === 'feuRefuge') { if (aRaconter()) veillee(); else Monde.parler([['', 'Le feu dort. Rien à raconter pour l\'instant : tes savoirs sont encore bien frais.']]); return true; }
    if (Object.hasOwn(HABITANTS, a.id)) { proposer(a.id); return true; }
    return false;
  }
  function proposer(id) {
    const P = HABITANTS[id], n = R().fois[id] || 0, tot = ['Plus tard.', []];
    if (P.chose) { Monde.parler([['', P.chose], { choix: [[P.oui, [], null, () => ouvrir(id, 'suite')], tot] }]); return; }
    const texte = n ? [P.dit[(n - 1) % P.dit.length]] : [...P.premier, P.dit[0]];
    Monde.parler([...lignes(id, texte), { choix: id === 'ines' ? [['La France, siècle par siècle', [], null, () => ouvrir(id, 'suite', '#aventure-france')], ['Le monde, siècle par siècle', [], null, () => ouvrir(id, 'suite', '#aventure-monde')], tot] : [['D\'accord, j\'y vais.', [], null, () => ouvrir(id, 'suite')], [P.choisir, [], null, () => ouvrir(id, 'choix')], tot] }]);
  }
  function voirPerle() {
    const c = enCours(), s = suivant(), carte = ['Regarder la carte de mes voyages', [], null, () => carteVoyages()], rester = ['Rester au refuge', []];
    if (c) { Monde.parler([['', `Tu poses le doigt sur la perle. « ${noms(c.titre)} » t'attend, là où tu l'as laissé.`], { choix: [['Y retourner', [], null, () => jouer(c.id)], carte, rester] }]); return; }
    if (!s) { Monde.parler([['', 'La perle est tranquille. Elle t\'a montré tous ses voyages, et tu peux les revivre quand tu veux.'], { choix: [carte, rester] }]); return; }
    if (enRoute()) { Monde.parler([['', `La perle est chaude. Prochain voyage : « ${noms(s.titre)} ». ${s.date}.`], { choix: [['Partir', [], null, () => jouer(s.id)], carte, rester] }]); return; }
    const manque1 = ['mots', 'savoirs'].filter(f => !plein(f)).map(f => `la lumière des ${FAMILLES[f]}`).join(' et ');
    Monde.parler([['', `La perle est pâle. Il lui manque ${manque1}. Elle la reprend quand tu apprends en aidant les gens du refuge.`], { choix: [['D\'accord.', []], carte] }]);
  }

  /* ---------- Aller travailler, puis rentrer ---------- */
  let gagne = 0, attente = null;
  function ouvrir(id, mode, plus = id === 'ines' ? '#aventure-france' : '') {
    const P = HABITANTS[id]; gagne = 0;
    R().fois[id] = (R().fois[id] || 0) + 1; R().cours = id; sauver();
    Cadre.ouvrir(`${P.page}.html?mission=${mode}${plus}`, P.quoi, {
      eclat: v => { gagne += v; lumiere(P.f, v, id !== 'ines'); }, // les dates des frises ont déjà leurs points (Frises.recolter)
      fin: () => { R().cours = null; if (gagne >= 1) R().dernier[id] = ++R().tour; Frises.recolter(); sauver(); attente = id; Monde.entrer('refuge'); }
    });
  }
  function remercier() {
    const id = attente; attente = null;
    if (!id || gagne < 1) return null;
    const P = HABITANTS[id], qui = P.chose ? 'zelie' : id, l = HABITANTS[qui].merci, dit = [[qui, l[(R().fois[id] || 1) % l.length]]], n = pensionnaires();
    if (n > R().betes) { dit.push(['malo', `Un nouveau pensionnaire est arrivé au pré : ${PENSIONNAIRES[n - 1][1].replace(/^L/, 'l')}. Tu viendras le voir ?`]); R().betes = n; sauver(); }
    if (enRoute() && !enCours()) dit.push(['', 'Contre ton cou, la perle s\'est mise à briller.']);
    gagne = 0; return dit;
  }
  /* En arrivant : la première fois, puis au retour de chaque voyage. */
  function arriver() {
    const r = R(), c = r.retour && chapitre(r.retour); r.retour = null;
    if (!r.dit.includes('intro')) {
      r.dit.push('intro'); sauver();
      return [['ines', c ? `Te voilà, ${etat.moi.nom} ! Tu n'as disparu qu'une seconde.` : `Bienvenue au refuge, ${etat.moi.nom} ! C'est ici que tu vis, entre deux voyages.`], ['ines', prete() || enCours() ? 'La perle brille encore. Mais chaque voyage lui prend sa lumière.' : 'Regarde la perle : elle est toute pâle. Elle a donné sa lumière pour ton voyage.'], ['ines', 'Je crois qu\'elle la reprend quand on apprend et quand on aide. Ici, ce n\'est pas l\'ouvrage qui manque !'], ['', 'Un point brillant au-dessus de quelqu\'un ? C\'est qu\'on t\'attend. Tu choisis qui aider.']];
    }
    if (!c) return null;
    sauver();
    return [['ines', `Te revoilà ! « ${noms(c.titre)} » : je l'écris dans mon carnet de fouilles.`], ['ines', suivant() ? enRoute() ? 'Et la perle brille déjà. Prends quand même le temps de souffler.' : 'La perle est pâle. Ici, tout le monde a besoin d\'un coup de main : ça tombe bien.' : 'Tu as fait tous les voyages de la perle. Le refuge, lui, a toujours besoin de toi.']];
  }
  const entree = () => { const l = arriver() || remercier(); if (l) Monde.parler(l); };
  return { neuf, nettoyer: nettoyer1, actives, but, agir, jauges, ouvrir, entree, lumiere, partir, prete, enRoute, enCours, suivant, aRaconter, pensionnaires, besoin, plein };
})();
