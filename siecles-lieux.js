/* « La soigneuse des siècles » : les lieux où l'on marche, un par chapitre. Le moteur est dans siecles-monde.js.
 *
 * Un lieu : l (longueur), xmax (où s'arrête la marche), depart, feu (le feu du soir), ciel, et quatre couches de décor
 * (loin, mi, sol, devant) ; acteurs (gens, bêtes, choses) ; quetes ; murs (passages fermés tant que `si` n'est pas fait).
 * Une quête : qui la donne, but (la ligne en haut de l'écran), si (quêtes à finir avant), ep (épreuve de siecles-chapitres.js ;
 *   1 : même nom que la quête), avant et apres (dialogues), voir ou prendre (acteurs à découvrir ou à ramasser), auto (se déclenche à cet endroit).
 * Les quêtes sans prérequis entre elles se font dans l'ordre que l'on veut : c'est le terrain de jeu. */

/* ---------- Outils de décor ---------- */
const alea = n => { const x = Math.sin(n * 91.7 + 3.1) * 4375.85; return x - Math.floor(x); };
const semis = (n, l, y0, y1, g, f) => fois(n, i => f(Math.round((i + alea(g + i)) * l / n), Math.round(y0 + alea(g * 2.3 + i * 7) * (y1 - y0)), i));
/* Une ligne de collines, de gauche à droite. */
function collines(l, y, haut, pas, c, g = 1, plus = NU) {
  let x = -60, d = `M-60 900V${y}`, i = 0;
  while (x < l + 60) { const n = x + pas * (.7 + alea(g + i) * .6), m = haut * (.45 + alea(g * 3 + i) * .55); d += `C${Math.round(x + (n - x) * .3)} ${Math.round(y - m * 1.25)} ${Math.round(x + (n - x) * .7)} ${Math.round(y - m * 1.25)} ${Math.round(n)} ${y}`; x = n; i++; }
  return forme(`${d}V900Z`, c, plus);
}
const plaine = (l, y, c, bas) => forme(`M-20 ${y}Q${l * .25} ${y - 10} ${l * .5} ${y + 2}T${l + 20} ${y}V900H-20Z`, c, NU) + (bas ? forme(`M-20 590Q${l * .25} 572 ${l * .5} 588T${l + 20} 584V900H-20Z`, bas, NU) : '');
const touffe = (x, y, c = '#8a8b5b') => trait(`M${x - 9} ${y}Q${x - 9} ${y - 9} ${x - 15} ${y - 14}M${x - 2} ${y}Q${x} ${y - 12} ${x - 3} ${y - 21}M${x + 5} ${y}Q${x + 7} ${y - 9} ${x + 14} ${y - 13}`, c, 3);
const galet = (x, y, i) => ovale(x, y, 7 + i % 3 * 3, 4 + i % 2 * 2, ['#a39c8f', '#b9b2a2', '#8f8a80'][i % 3], 'stroke-width="2"');
const fleurs = (x, y, i) => trait(`M${x} ${y}v-12`, '#7f9a4e', 2.5) + rond(x, y - 14, 4, ['#f2d06b', '#e9e2f0', '#d98aa0'][i % 3], 'stroke-width="1.6"');
const monts = (l, y, g, c, neige) => rect(-20, y - 1, l + 40, 300, 0, c, NU) + fois(Math.ceil(l / 170), i => { const x = i * 170 + alea(g + i) * 60, h = 70 + alea(g * 2 + i) * 80; return forme(`M${x - 130} ${y}L${x} ${y - h}L${x + 140} ${y}Z`, c, NU) + (neige ? forme(`M${x - 40} ${y - h * .69}L${x} ${y - h}L${x + 43} ${y - h * .69}L${x + 16} ${y - h * .76}L${x} ${y - h * .64}L${x - 18} ${y - h * .77}Z`, neige, NU) : ''); });
const nuages = (l, y0, y1, g, c = '#fff', o = .6) => `<g opacity="${o}">${semis(Math.ceil(l / 260), l, y0, y1, g, (x, y, i) => forme(`M${x - 50} ${y}Q${x - 54} ${y - 20} ${x - 26} ${y - 20}Q${x - 14} ${y - 40} ${x + 10} ${y - 28}Q${x + 44} ${y - 32} ${x + 50} ${y}Z`, c, NU))}</g>`;
const etoiles1 = (l, n, y1, g) => semis(n, l, 20, y1, g, (x, y, i) => rond(x, y, 1.4 + i % 3 * .6, '#f6efd2', NU));
/* La falaise en surplomb : un toit de pierre, et le mur au fond de l'abri. */
const abriRoche = (x, c = '#cdbfa3', fond = '#a3927a', trait1 = '#b3a383') => forme(`M-20 440V60H${x}Q${x + 14} 160 ${x - 60} 230Q${x - 90} 330 ${x - 70} 440Z`, fond, NU)
  + forme(`M-20-20H${x + 90}Q${x + 110} 66 ${x + 20} 104Q${x - 150} 132 ${x - 330} 150Q${x * .42} 166 ${x * .27} 196Q${x * .16} 236 ${x * .15} 330Q${x * .14} 400 ${x * .1} 446H-20Z`, c)
  + trait(`M10 40Q${x * .5} 66 ${x} 34M40 92Q${x * .4} 112 ${x * .8} 84M10 180Q60 170 110 190M0 270Q50 262 ${x * .13} 280`, trait1, 3)
  + trait(`M${x * .34} 250Q${x * .5} 238 ${x * .62} 252M${x * .5} 330Q${x * .62} 320 ${x * .76} 334`, '#8e7e68', 3);
const herbeau = (l, n, g, c) => semis(n, l, 424, 560, g, (x, y) => touffe(x, y, c));
const devantHerbes = (l, g, c) => semis(Math.ceil(l / 150), l * 1.14, 618, 650, g, (x, y) => `<g transform="translate(${x} ${y}) scale(2)">${touffe(0, 0, c)}</g>`);

/* ---------- Outils d'acteurs ---------- */
const VIDE1 = () => '';
const qqn = (id, nom, pos, plus = {}) => ({ id, nom, pos, d: () => GENS[id](), t: .6, demi: 58, haut: 124, bas: 102, suit: true, ...plus });
const chose = (id, im, pos, t, nom, texte, plus = {}) => ({ id, im, pos, t, nom, info: [nom, texte], ...plus });
const endroit = (id, pos, demi, haut, nom, texte, pied) => ({ id, nom, pos, d: VIDE1, t: 1, demi, haut, bas: 0, pied, fixe: true, info: [nom, texte] });
const aPrendre = (id, im, pos, t, nom, o) => ({ id, im, pos, t, nom, item: true, o });
const tresor = (id, im, pos, t, nom, texte, plus = {}) => ({ id, im, pos, t, nom, info: [nom, texte], tresor: true, ...plus });
/* La perle ne se montre que lorsqu'elle a quelque chose à dire. */
const laPerle = () => ({ id: 'perle', nom: 'La perle qui brille', pos: [0, 0], d: () => DESSINS.lueur(), t: .62, demi: 44, haut: 44, bas: 74, suit: true });
const o1 = (id, ...l) => l.map(t => [id, t]);

const MONDES = {
  /* ---------- 1. L'abri ---------- */
  abri: {
    l: 1560, xmax: 1300, depart: [700, 500], feu: [560, 490], ciel: ['#9dbccb', '#f3dfbb'], son: 'vent', sonSoir: 'vent',
    loin: () => nuages(1560, 90, 190, 4) + monts(1560, 372, 7, '#b4c0bd', '#eef3f1') + collines(1560, 380, 40, 260, '#a9b294', 3),
    mi: () => collines(1560, 400, 34, 300, '#b3ae80', 9) + semis(9, 1560, 392, 404, 5, (x, y) => bouleau(x, y, .55)),
    sol: () => plaine(1560, 410, '#c9ba8d', '#b5a477') + herbeau(1560, 20, 6) + semis(16, 1300, 440, 600, 12, galet) + abriRoche(840) + forme('M1346 404Q1312 440 1336 486Q1366 540 1310 610Q1280 700 1300 900H1600V398Z', '#6f9fb0', 'stroke-width="2.5"') + trait('M1400 440Q1430 434 1462 441M1380 500Q1420 492 1462 502M1370 570Q1410 562 1450 572M1480 470Q1506 465 1530 471', '#d5e8ec', 3.5) + bouleau(1120, 424, 1.5) + bouleau(1190, 418, 1.2) + bouleau(1250, 424, 1.35),
    devant: () => devantHerbes(1560, 3, '#8a8450'),
    acteurs: [
      qqn('oumi', 'Oumi, ta grand-mère', [640, 462], { dit: f => f('tente') ? o1('oumi', 'Une soigneuse regarde, écoute, puis touche. Toujours dans cet ordre.') : o1('oumi', 'Fais d\'abord le tour du camp. Tes yeux sont tes premiers outils.') }),
      qqn('tao', 'Tao, ton cousin', [330, 470], { dit: f => f('commun') ? o1('tao', 'Mon feu tiendra jusqu\'au matin. Enfin, je crois.') : o1('tao', 'Pas maintenant, j\'essaie de rallumer le feu !') }),
      qqn('sira', 'Sira, la pisteuse', [1000, 460], { dit: f => f('meteo') ? o1('sira', 'Le vent tourne. Tu le sens sur ta joue ?') : o1('sira', 'Je regarde l\'autre rive. Les rennes ne sont pas encore là.') }),
      endroit('abri', [220, 430], 70, 150, 'L\'abri', 'La falaise protège du vent et de la pluie. Le matin, le soleil réchauffe la pierre.', [230, 446]),
      chose('peaux', 'peaux', [446, 440], .95, 'La tente', 'Des peaux cousues, tendues sur des perches. On la démonte quand le clan repart.'),
      { id: 'foyer', nom: 'Le feu', pos: [560, 490], d: f => DESSINS.feu({ eteint: !f('bois') }), t: .62, demi: 52, haut: 70, bas: 48, si: f => !f('vent'), info: ['Le feu', 'Il éclaire, il chauffe, il cuit, et il tient les loups à distance. Ce soir, il est presque éteint.'] },
      endroit('riviere', [1340, 500], 50, 90, 'La rivière', 'La Vézère donne à boire, et des saumons la remontent.', [1286, 500]),
      endroit('bouleaux', [1186, 428], 80, 130, 'Les bouleaux', 'Il fait trop froid et trop sec pour une vraie forêt. Ce pays d\'herbe rase s\'appelle une steppe.', [1150, 446]),
      chose('silexAbri', 'silex', [760, 540], .4, 'Le silex', 'Une pierre qui se casse en lames très coupantes. C\'est le couteau du clan.'),
      aPrendre('bois1', 'branche', [1080, 520], .5, 'Une branche sèche'), aPrendre('bois2', 'branche', [1240, 480], .5, 'Une branche fine'), aPrendre('bois3', 'branche', [900, 540], .5, 'Une grosse branche'),
      { id: 'harfang', nom: 'La chouette harfang', im: 'harfangBlesse', pos: [1170, 510], t: .62, si: f => f('meteo'), o: {}, d: f => DESSINS.harfangBlesse({ soignee: f('chouette') }), haut: 58, bas: 66, dit: [['', 'Elle dort, enveloppée dans la peau. Tu t\'éloignes sur la pointe des pieds.']] },
      tresor('plume', 'plume', [70, 520], .34, 'Une plume de chouette', 'Son bord est doux comme une frange. C\'est pour cela qu\'une chouette vole sans bruit.', { o: { c: '#fbf8ef' } }), laPerle()
    ],
    quetes: [
      { id: 'camp', but: 'Découvre le camp', voir: ['abri', 'peaux', 'foyer', 'riviere', 'bouleaux', 'silexAbri'], apres: [['', 'Tu connais maintenant chaque coin du camp. Tout le monde a besoin d\'un coup de main.'], ['', 'Un point brillant au-dessus de quelqu\'un ? C\'est qu\'on t\'attend. Tu choisis par qui commencer.']] },
      { id: 'tente', qui: 'oumi', but: 'Aide Oumi avec la grande tente', si: ['camp'], ep: 1, avant: o1('oumi', 'Regarde ce trou. Hier, j\'ai reçu la pluie dans l\'oreille.', 'Je vais coudre une nouvelle tente, bien plus grande. Mais je ne veux pas manquer de fil. Combien de points ?'), apres: o1('oumi', 'Tant que ça ! Mes doigts ont mal rien que d\'y penser.') },
      { id: 'bois', qui: 'tao', but: 'Va voir Tao, près du feu', but2: 'Ramasse des branches sèches', retour: 'Rapporte les branches à Tao', si: ['camp'], prendre: ['bois1', 'bois2', 'bois3'], avant: o1('tao', 'Le feu a faim. Moi aussi, mais lui, il passe d\'abord.', 'Tu veux bien me trouver trois branches sèches, du côté des bouleaux ?'), encore: o1('tao', 'Encore un peu de bois, et il repart !'), apres: [['tao', 'Trois branches ! Moi, j\'en avais trouvé une. Elle était mouillée.'], { id: 'feu', choix: [['Montre-moi comment tu l\'allumes.', [['tao', 'On frappe la pierre, on protège l\'étincelle, et on souffle. Doucement ! Comme sur le nez d\'un bébé.']], 'apprendre'], ['La prochaine fois, on y va à deux.', [['tao', 'D\'accord. Tu porteras le bois, et je porterai les bonnes idées.']], 'ensemble']] }] },
      { id: 'commun', qui: 'tao', but: 'Parle avec Tao de la nuit qui vient', si: ['bois'], ep: 1, avant: o1('tao', 'C\'est mon tour de veiller sur le camp. Je ne sais pas par quoi commencer.') },
      { id: 'conjugue', qui: 'sira', but: 'Va parler à Sira, au bord de l\'eau', si: ['camp'], ep: 1, avant: o1('sira', 'Ce soir, je raconterai notre vie aux petits. Je sais lire le sol, mais je mélange mes mots.', 'Aide-moi à bien dire.') },
      { id: 'meteo', qui: 'sira', but: 'Observe le ciel avec Sira', si: ['conjugue'], ep: 1, avant: o1('sira', 'Lève la tête. Le ciel de ce matin, et le pays où l\'on vit : ce n\'est pas la même chose.'), apres: [['sira', 'Chut. Quelque chose a bougé, dans l\'herbe.']] },
      { id: 'chouette', qui: 'harfang', but: 'Cherche ce qui bouge près des bouleaux', si: ['meteo'], ep: 1, avant: [['', 'Une chouette toute blanche est posée dans l\'herbe. Elle te fixe de ses yeux d\'or.'], ['moi', 'Je ne vais pas te faire de mal. Je regarde, c\'est tout.']], apres: [['', 'Dans le noir, sous la peau, la chouette s\'apaise. Elle ne claque plus du bec.'], ['sira', 'Tu as des mains de soigneuse. Oumi avait raison.']] },
      { id: 'paleo', qui: 'perle', but: 'Une lueur t\'appelle, près de l\'abri', la: [800, 480], si: ['tente', 'commun', 'chouette'], ep: 1, avant: [['', 'La perle de ton collier est tiède. Une voix te parvient, de très loin. C\'est Inès !'], ['ines', 'J\'écris l\'étiquette de la perle. Tu te souviens du nom de ton époque ?']] },
      { id: 'vent', qui: 'perle', but: 'Écoute encore la perle', la: [800, 480], si: ['paleo'], ep: 1, avant: o1('ines', 'Et maintenant, une phrase pour mon carnet de fouilles. Lis-la bien, puis écris-la de mémoire.') }
    ]
  },

  /* ---------- 2. Le chiot ---------- */
  chiot: {
    l: 1300, depart: [860, 500], feu: [250, 500], ciel: ['#4c5c70', '#c99b7d'], son: 'vent',
    loin: () => etoiles1(1300, 30, 240, 2) + monts(1300, 380, 3, '#6d7a86') + collines(1300, 384, 36, 280, '#70766f', 5),
    mi: () => collines(1300, 402, 40, 260, '#7c775c', 2),
    sol: f => plaine(1300, 412, '#a08d6c', '#8a7759') + abriRoche(760, '#8f806c', '#6d604f', '#7a6c59') + semis(15, 1300, 440, 610, 8, galet) + herbeau(1300, 12, 3, '#74704a') + placer(DESSINS.rocher({ c: '#8a8071' }), 330, 424, 1.1) + placer(DESSINS.rocher({ c: '#7d7466' }), 520, 420, .9) + bouleau(1010, 420, 1.3) + forme('M1100 470Q1180 448 1320 456V520Q1190 536 1100 470Z', '#7fa3b0', 'stroke-width="2.5"') + trait('M1160 482Q1190 476 1220 483M1220 502Q1250 496 1280 503', '#d5e8ec', 3) + (f('soins') ? placer(DESSINS.mousse(), 424, 520, .9) : ''),
    devant: () => devantHerbes(1300, 6, '#6b6642'),
    acteurs: [
      qqn('oumi', 'Oumi', [580, 458], { dit: o1('oumi', 'Soigner, c\'est souvent attendre. C\'est le plus difficile.') }),
      qqn('tao', 'Tao', [180, 462], { dit: f => f('soins') ? o1('tao', 'Il a remué une oreille ! Je l\'ai vu !') : o1('tao', 'Je reste loin. J\'ai trop peur de le réveiller.') }),
      { id: 'petit', nom: 'Le chiot', pos: [424, 512], d: f => chiotCouche({ couvert: f('soins'), eveil: f('futur') }), t: .8, demi: 90, haut: 34, bas: 56, dit: f => f('futur') ? [['chien', '…'], ['', 'Il pousse ta main du bout du nez. Il est chaud, juste comme il faut.']] : [['', 'Il dort. Son souffle est rapide, mais régulier.']] },
      aPrendre('eau', 'eau', [1090, 520], .5, 'De l\'eau, dans une coquille'), aPrendre('peau', 'peauPliee', [760, 460], .5, 'Une peau bien sèche'), aPrendre('mousse', 'mousse', [950, 540], .5, 'De la mousse douce'),
      tresor('pelote', 'caillou', [1230, 556], .3, 'Une pelote de chouette', 'Une petite boule grise, pleine de poils et d\'os minuscules. La chouette recrache ce qu\'elle ne digère pas. On y lit son menu !', { o: { c: '#7d756a' } }), laPerle()
    ],
    quetes: [
      { id: 'nom', qui: 'petit', but: 'Approche-toi du chiot, tout doucement', ep: 1 },
      { id: 'examen', qui: 'petit', but: 'Examine {chien}', si: ['nom'], ep: 1, apres: o1('oumi', 'Tu as regardé, touché, compté, et tu as compris. C\'est exactement cela, soigner.', 'Maintenant, il lui faut ce que tu as choisi. Et vite.') },
      { id: 'soins', qui: 'oumi', but: 'Demande à Oumi ce qu\'il faut trouver', but2: 'Trouve de l\'eau, une peau et de la mousse', retour: 'Rapporte tout à Oumi', si: ['examen'], prendre: ['eau', 'peau', 'mousse'], avant: o1('oumi', 'De l\'eau du ruisseau, une peau bien sèche, et de la mousse pour sa couche.', 'Moi, je reste avec lui. Va !'), encore: o1('oumi', 'Il manque encore quelque chose. Cherche des deux côtés du bouleau.'), apres: [['', 'Tu glisses la mousse sous le chiot, puis la peau par-dessus. Tu trempes ton doigt dans l\'eau et tu l\'approches de sa gueule.'], ['', 'Une petite langue rose. Une goutte. Puis une autre.'], ['oumi', 'Il a bu. Continue. Je crois qu\'il a envie de vivre.']] },
      { id: 'gorgees', qui: 'petit', but: 'Veille {chien}, jour après jour', si: ['soins'], ep: 1, avant: [['', 'Les jours passent. Matin et soir, tu comptes ses gorgées.']] },
      { id: 'animaux', qui: 'tao', but: 'Va voir Tao, il a une question', si: ['soins'], ep: 1, avant: o1('tao', 'Sira dit que {chien} est un peu loup. Moi, je dis qu\'il est un peu marmotte. Il dort tout le temps !', 'Au fond, qui est de la même famille que qui ?') },
      { id: 'anglais', qui: 'perle', but: 'La perle brille, près du bouleau', la: [980, 484], si: ['soins'], ep: 1, avant: [['ines', 'Tu m\'entends ? Emma, notre vétérinaire anglaise, veut tout savoir de ton chiot. Voici ses mots.']] },
      { id: 'futur', qui: 'oumi', but: 'Demande à Oumi s\'il guérira', si: ['gorgees'], ep: 1, avant: [['moi', 'Oumi… est-ce qu\'il guérira ?'], ['oumi', 'Assieds-toi. Je vais te dire comment je vois la suite.']], apres: [['', 'Au creux de la peau, un œil s\'ouvre. Puis l\'autre. {chien} te regarde.'], ['moi', 'Bonjour, toi.']] },
      { id: 'museau', qui: 'perle', but: 'Raconte à Inès ce que tu as vu', la: [700, 490], si: ['futur', 'anglais', 'animaux'], ep: 1, avant: o1('ines', 'Il a ouvert les yeux ? Je le note dans mon carnet ! Aide-moi avec ce mot.') },
      { id: 'yeux', qui: 'perle', but: 'Écris la fin de la page avec Inès', la: [700, 490], si: ['museau'], ep: 1, avant: o1('ines', 'Une dernière phrase, et cette page sera la tienne.') }
    ]
  },

  /* ---------- 3. La piste ---------- */
  piste: {
    l: 2760, depart: [120, 500], feu: [2560, 500], ciel: ['#8fb8cf', '#f6e8cd'], son: 'vent', chien: () => true,
    loin: () => nuages(2760, 80, 210, 8) + monts(2760, 376, 5, '#b9c6cc', '#f4f8f8') + collines(2760, 384, 34, 330, '#b9bf97', 4),
    mi: f => collines(2760, 400, 26, 360, '#c3bd86', 6) + semis(7, 2760, 394, 402, 9, (x, y) => bouleau(x, y, .4)) + (f('empreinte') ? fois(9, i => placer(DESSINS.renne({ c: i % 3 ? '#94775b' : '#a58a6c' }), 1500 + i * 52, 384 + i % 2 * 8, .2)) : ''),
    sol: () => plaine(2760, 412, '#cfc58f', '#bdb27b') + semis(18, 2760, 420, 600, 21, (x, y, i) => ovale(x, y, 46 + i % 4 * 18, 9 + i % 3 * 4, '#eef2ee', NU)) + herbeau(2760, 44, 13, '#93914f') + semis(18, 2760, 440, 600, 2, galet) + fois(9, i => `<g transform="translate(${380 + i * 34} ${500 + i % 2 * 12}) rotate(90) scale(.2)" opacity=".8">${TRACES.renne}</g>`) + fois(26, i => `<g transform="translate(${1060 + i * 58} ${520 + i % 2 * 14}) rotate(90) scale(.2)" opacity=".7">${TRACES.renne}</g>`) + placer(DESSINS.rocher({}), 1290, 424, 1.2) + semis(8, 2760, 420, 430, 31, (x, y, i) => i % 2 ? placer(DESSINS.lichen({}), x, y, .5) : placer(DESSINS.herbe({}), x, y - 14, .6)),
    devant: () => devantHerbes(2760, 5, '#8c8947'),
    murs: [{ x: 800, si: ['pister'], dit: o1('sira', 'Attends ! On ne sait pas encore de quel côté ils sont partis. Il faut d\'abord lire le sol.') }, { x: 1080, si: ['epine'], dit: [['', '{chien} ne te suit pas. Il a mal à la patte. Tu ne peux pas le laisser là.']] }, { x: 2060, si: ['absence', 'compte'], dit: o1('sira', 'Pas si vite. Viens d\'abord réfléchir avec moi.') }],
    acteurs: [
      qqn('sira', 'Sira', f => f('absence') ? [2300, 460] : f('epine') ? [1230, 462] : [330, 462], { dit: f => f('loups') ? o1('sira', 'Écoute. Le sol tremble. Ils arrivent.') : o1('sira', 'Une bonne pisteuse marche peu, et regarde beaucoup.') }),
      { id: 'mammouth', nom: 'Le mammouth, au loin', im: 'mammouth', pos: [1500, 418], t: .62, fixe: true, pied: [1410, 470], d: () => DESSINS.mammouth({}), info: ['Le mammouth', 'Il t\'a vue. Il arrache une touffe d\'herbe avec sa trompe, et te laisse tranquille.'] },
      { id: 'hermine', nom: 'L\'hermine', im: 'hermine', pos: [1730, 500], t: .42, fixe: true, info: ['L\'hermine', 'Elle disparaît entre deux pierres, puis ressort dix pas plus loin.'] },
      chose('lichenP', 'lichen', [640, 440], .42, 'Du lichen', 'Il craque sous le pied. Même en plein hiver, le renne le trouve sous la neige, à l\'odeur.'),
      chose('boisP', 'branche', [2160, 540], .5, 'Un bois de renne', 'Il est tombé tout seul, comme chaque année. Un nouveau est déjà en train de pousser sur la tête du renne.'),
      tresor('lagopede', 'lagopede', [1010, 440], .4, 'Un lagopède', 'Tu as failli marcher dessus ! Blanc sur la neige, il est presque invisible. Au printemps, ses plumes deviendront brunes.'), laPerle()
    ],
    quetes: [
      { id: 'empreintes', qui: 'sira', but: 'Rejoins Sira', ep: 1, avant: [['sira', 'Stop ! Regarde où tu allais poser le pied.'], ['moi', 'Une trace…'], ['sira', 'Six bêtes sont passées ici ce matin. Chacune a signé son nom.']] },
      { id: 'pister', qui: 'sira', but: 'Suis la piste avec Sira', la: [700, 466], si: ['empreintes'], ep: 1, avant: o1('sira', 'À toi de nous guider, maintenant. À chaque croisement, choisis la bonne piste. Je me tais.'), apres: o1('sira', 'Tu ne m\'as même pas regardée une seule fois. C\'est bien. Tu regardais le sol.') },
      { id: 'epine', auto: 930, but: 'Avance dans la steppe', si: ['pister'], ep: 1, avant: [['chien', 'Kaï !'], ['', '{chien} s\'est arrêté net. Il garde une patte en l\'air.']], apres: [['', '{chien} lèche sa patte, la pose, puis fait trois tours sur lui-même.'], ['chien', 'Ouaf !']] },
      { id: 'compte', qui: 'sira', but: 'Monte sur le rocher avec Sira', si: ['epine'], ep: 1, avant: o1('sira', 'Du haut de ce rocher, on voit tout le troupeau. Compte vite, il bouge !') },
      { id: 'froid', qui: 'mammouth', but: 'Observe le mammouth, de loin', si: ['epine'], ep: 1, avant: [['', 'Le vent soulève ses longs poils. Il fait plus froid que dans une glacière, et il a l\'air très à l\'aise.'], ['moi', 'Comment fait-il pour ne pas geler ?']] },
      { id: 'chaine', qui: 'hermine', but: 'Quelque chose file entre les pierres', si: ['epine'], ep: 1, avant: [['', 'Une hermine passe, un campagnol dans la gueule. Au-dessus d\'elle, une ombre blanche tourne en silence.'], ['moi', 'Et toi, qui te mange ?']] },
      { id: 'absence', qui: 'sira', but: 'Réfléchis avec Sira', la: [1930, 462], si: ['compte', 'froid', 'chaine'], ep: 1, avant: o1('sira', 'Une année, quand j\'avais ton âge, les rennes ne sont pas venus. Pas un seul.', 'Imagine. Que se passe-t-il, alors ?') },
      { id: 'accords', qui: 'perle', but: 'La perle brille plus loin', la: [2140, 484], si: ['absence'], ep: 1, avant: o1('ines', 'Raconte-moi ce que tu vois ! J\'écris vite, alors vérifie mes accords.') },
      { id: 'empreinte', qui: 'perle', but: 'Aide encore Inès', la: [2140, 484], si: ['accords'], ep: 1, avant: o1('ines', 'Je dois écrire le nom de ces traces sur ma boîte. Zut, comment s\'écrit ce mot ?') },
      { id: 'loups', qui: 'perle', but: 'Suis la lueur, jusqu\'à la crête', la: [2470, 486], si: ['empreinte'], ep: 1, avant: [['', 'Là-bas, derrière le troupeau, des ombres grises marchent en file. {chien} ne bouge plus une oreille.'], ['ines', 'Des loups ! Vite, une phrase, avant qu\'ils ne disparaissent.']] }
    ]
  },

  /* ---------- 4. La mer ---------- */
  mer: {
    l: 2760, depart: [110, 500], feu: [2060, 510], ciel: ['#86b7cf', '#f7e9cb'], son: 'eau', sonSoir: 'mer', chien: () => true,
    loin: () => nuages(2760, 70, 220, 14) + collines(1000, 384, 46, 300, '#a9b98d', 3),
    mi: () => collines(1280, 402, 34, 280, '#a8b56f', 8) + semis(7, 1100, 394, 404, 4, (x, y) => bouleau(x, y, .55)),
    sol: () => rect(1560, 366, 1200, 90, 0, '#5d8da1', NU) + trait('M1640 366H2800', '#7fa9b8', 3) + trait(fois(16, i => `M${1660 + i * 70} ${382 + i % 3 * 12}q14-6 28 0`), '#cfe3e8', 3)
      + forme('M1330 440Q1420 344 1560 352Q1700 366 1800 440Z', '#cfcb90', NU) + forme('M-20 414Q500 402 1100 414Q1500 410 1660 420Q1900 440 2100 428T2500 432T2800 428V900H-20Z', '#c0c084', NU) + forme('M1500 440Q1640 416 1800 430T2100 428T2500 432T2800 428V900H1420Q1440 500 1500 440Z', '#ead9b0', NU) + trait('M1700 424Q1800 420 1900 432T2100 430T2500 434T2800 430', '#fff', 7)
      + forme('M-20 590Q700 574 1400 588T2800 586V900H-20Z', '#b1ab70', NU) + forme('M1430 588Q2100 576 2800 586V900H1430Z', '#dccaa0', NU)
      + forme('M-20 424Q160 420 300 440Q480 466 640 440Q860 412 1040 440Q1200 466 1330 452Q1300 480 1180 482Q1000 478 860 460Q700 452 560 480Q400 496 240 464Q120 446-20 452Z', '#6f9fb0', 'stroke-width="2.5"') + trait('M80 436q18-5 36 0M340 462q18-5 36 0M600 456q18-5 36 0M960 450q18-5 36 0', '#d5e8ec', 3)
      + semis(12, 420, 460, 560, 3, (x, y) => ovale(x + 1010, y, 40, 9, '#7fa7a4', NU) + trait(`M${x + 1000} ${y}V${y - 34}M${x + 1010} ${y}V${y - 46}M${x + 1019} ${y}V${y - 30}`, '#7c8a45', 4) + rect(x + 1007, y - 56, 6, 13, 3, '#7a5236', 'stroke-width="1.5"')) + herbeau(1500, 22, 5, '#7f8a45') + semis(12, 1500, 500, 600, 7, fleurs) + `<g transform="translate(1600 0)">${semis(26, 1160, 460, 620, 9, (x, y, i) => i % 4 ? galet(x, y, i) : placer(DESSINS.coquillage({ c: '#f0dcc4' }), x, y, .12))}</g>`,
    devant: () => semis(10, 1500, 620, 650, 2, (x, y) => `<g transform="translate(${x} ${y}) scale(2)">${touffe(0, 0, '#7f8a45')}</g>`),
    murs: [{ x: 1040, si: ['haltes'], dit: o1('tao', 'Avant le marais, on décide où l\'on s\'arrête. Sinon {chien} va encore boire dans ma gourde.') }, { x: 1250, si: ['marais'], dit: o1('tao', 'Le marais ! Là, on s\'enfonce jusqu\'au ventre. Il faut préparer le chemin.') }],
    acteurs: [
      qqn('tao', 'Tao', f => f('plage') ? [1930, 462] : f('haltes') ? [1140, 470] : [560, 466], { dit: f => f('plage') ? o1('tao', 'Je n\'ai jamais vu autant d\'eau. Et elle bouge toute seule !') : o1('tao', 'Il suffit de suivre l\'eau. L\'eau sait où elle va.') }),
      chose('saumonM', 'saumon', [380, 520], .36, 'Un saumon', 'Il remonte de la mer jusqu\'à la rivière où il est né. Vous vous croisez : il fait le chemin à l\'envers.'),
      chose('heronM', 'heron', [1360, 480], .5, 'Un héron', 'Immobile sur une patte. Il attend qu\'un poisson oublie sa présence.'),
      aPrendre('coq1', 'coquillage', [1860, 540], .28, 'Un coquillage jaune', { c: '#f0cf73' }), aPrendre('coq2', 'coquillage', [2060, 470], .28, 'Un coquillage rose', { c: '#eeb0a0' }), aPrendre('coq3', 'coquillage', [2230, 548], .28, 'Un coquillage blanc', { c: '#fbf4e6' }), aPrendre('coq4', 'coquillage', [2620, 520], .28, 'Un coquillage strié', { c: '#c99b7a' }),
      { id: 'phoque', nom: 'Le phoque', im: 'phoque', pos: [2440, 488], t: .72, si: f => f('plage'), pied: [2290, 500], dit: [['', 'Il bâille. Tu vois toutes ses dents. Tu restes à bonne distance.']] },
      tresor('ammonite', 'ammonite', [2700, 470], .3, 'Une ammonite', 'Un coquillage de pierre, vieux de plus de 66 millions d\'années. Même pour le clan de la Rivière, c\'était déjà un très vieux trésor.'), laPerle()
    ],
    quetes: [
      { id: 'carte', qui: 'perle', but: 'La perle brille au bord de l\'eau', la: [300, 500], ep: 1, avant: [['tao', 'La mer ? C\'est par là. Ou par là. Bref, c\'est au bout.'], ['ines', 'Attends, j\'ai mieux. Je pose une carte de ton époque devant moi. Ferme les yeux, tu vas la voir.']] },
      { id: 'mots', qui: 'tao', but: 'Rattrape Tao', si: ['carte'], ep: 1, avant: o1('tao', 'Tiens, une autre rivière vient se jeter dans la nôtre ! Ça doit bien avoir un nom, tout ça.') },
      { id: 'haltes', qui: 'tao', but: 'Prépare les haltes avec Tao', la: [880, 470], si: ['mots'], ep: 1, avant: [['chien', '…'], ['tao', '{chien} tire la langue. Il lui faut de l\'eau à chaque halte. Combien en prévoir ?']] },
      { id: 'marais', auto: 1160, but: 'Avance jusqu\'au marais', si: ['haltes'], ep: 1, avant: [['tao', 'De la boue partout, et des roseaux plus hauts que moi.'], ['moi', '{chien} est léger. S\'il trouve le passage, on le suivra pas à pas.']], apres: [['tao', 'Je n\'ai perdu qu\'une chaussure ! Et ça sent… le sel ?']] },
      { id: 'plage', auto: 1760, but: 'Traverse la grande plaine', si: ['marais'], ep: 1, recit: true, apres: [['tao', 'Des coquillages ! Il y en a partout ! Aide-moi !']] },
      { id: 'coquilles', qui: 'tao', but: 'Rejoins Tao sur la plage', but2: 'Ramasse des coquillages', retour: 'Montre tes coquillages à Tao', si: ['plage'], prendre: ['coq1', 'coq2', 'coq3', 'coq4'], avant: o1('tao', 'Il m\'en faut quatre, tous différents. Pas les cassés, hein !'), encore: o1('tao', 'Regarde aussi loin derrière le phoque. Sans le déranger !'), apres: [['tao', 'Oh… celui-là, on dirait un coucher de soleil.'], { id: 'coquillage', choix: [['Il est pour toi.', [['tao', 'Pour moi ? Je le garderai jusqu\'à ce que je sois vieux. Au moins vingt ans !']], 'donner'], ['Je le garde pour Oumi.', [['tao', 'Bonne idée. Elle dira qu\'elle n\'en veut pas, puis elle le portera tous les jours.']], 'oumi']] }] },
      { id: 'phoque', qui: 'phoque', but: 'Une bête est couchée sur le sable', si: ['plage'], ep: 1, avant: [['', 'Une grosse bête ronde est étendue sur le sable. {chien} s\'aplatit et gronde tout bas.'], ['moi', 'Assis, {chien}. On observe d\'abord.']], apres: [['', 'Le phoque ouvre un œil, soupire, et se rendort.'], ['moi', 'Aujourd\'hui, je n\'ai rien fait. Et c\'était le bon soin.']] },
      { id: 'niveau', qui: 'perle', but: 'Parle à Inès de la mer', la: [2180, 490], si: ['plage'], ep: 1, avant: o1('ines', 'Tu es au bord de l\'Atlantique ? Sur ma carte à moi, l\'endroit où tu es se trouve au fond de l\'eau !') },
      { id: 'imparfait', qui: 'tao', but: 'Raconte la journée avec Tao', si: ['coquilles', 'phoque'], ep: 1, avant: o1('tao', 'Quand on rentrera, il faudra tout raconter. Et bien raconter. On s\'entraîne ?') },
      { id: 'coquillage', qui: 'perle', but: 'Inès t\'appelle encore', la: [2180, 490], si: ['imparfait', 'niveau'], ep: 1, avant: o1('ines', 'J\'ai justement un de ces petits objets dans ma boîte de fouilles. Tu m\'aides à écrire son nom ?') },
      { id: 'brillait', qui: 'perle', but: 'Garde ce paysage dans une phrase', la: [2180, 490], si: ['coquillage'], ep: 1, avant: o1('ines', 'Regarde bien la mer, encore une fois. Voilà la phrase pour t\'en souvenir.') }
    ]
  },

  /* ---------- 5. L'atelier ---------- */
  atelier: {
    l: 1460, depart: [200, 500], feu: [700, 500], ciel: ['#6f8496', '#e8b57e'], son: 'vent', chien: () => true,
    loin: () => nuages(1460, 80, 200, 5, '#f3d9b8', .5) + monts(1460, 376, 2, '#97a3a6', '#e6ecea') + collines(1460, 384, 40, 300, '#b39a68', 7),
    mi: () => collines(1460, 402, 30, 280, '#c08e4c', 4) + semis(8, 1460, 394, 404, 6, (x, y) => bouleau(x, y, .55)),
    sol: () => plaine(1460, 412, '#bda272', '#a68c5f') + abriRoche(1010, '#c2b092', '#96846b', '#a89578') + semis(14, 1460, 440, 610, 4, galet) + semis(22, 1460, 440, 620, 17, (x, y, i) => ovale(x, y, 6, 3.4, ['#d99a3a', '#c56a35', '#e3c05a'][i % 3], `stroke-width="1.4" transform="rotate(${i * 40} ${x} ${y})"`)) + ovale(420, 520, 170, 42, '#b07f52', 'stroke-width="3"') + trait('M276 520l-10 4M564 520l10 4M330 552l-6 8M512 552l6 8', '#7a5331', 3) + bouleau(1190, 420, 1.4) + bouleau(1330, 424, 1.25) + trait('M1040 446V330M1150 446V330M1034 342H1156', '#7a5236', 6) + fois(4, i => forme(`M${1056 + i * 24} 344v30q8 10 14 0v-30Z`, '#a5563c', 'stroke-width="2.5"')),
    devant: () => devantHerbes(1460, 9, '#94793f'),
    acteurs: [
      qqn('oumi', 'Oumi', [620, 460], { dit: o1('oumi', 'Un point serré, un point serré, un point serré. Et on respire.') }),
      qqn('tao', 'Tao', [880, 462], { d: () => GENS.tao(), dit: f => f('coupure') ? o1('tao', 'Regarde mon pansement ! Il est plus beau que ma main.') : o1('tao', 'Je taille une lame. Ne me fais pas rire, ça coupe.') }),
      qqn('sira', 'Sira', [1090, 462], { dit: o1('sira', 'La viande sèche. Quand les feuilles tombent, il faut déjà penser à la neige.') }),
      chose('outil1', 'aiguille', [320, 520], .5, 'L\'aiguille', 'Une aiguille en os, si fine qu\'elle ressemble aux nôtres. Son trou s\'appelle le chas.'), chose('outil2', 'propulseur', [420, 512], .5, 'Le propulseur', 'Un bâton à crochet. Il allonge le bras, et la sagaie part plus vite et plus loin.'), chose('outil3', 'harpon', [516, 528], .5, 'Le harpon', 'Ses barbes retiennent le poisson.'), chose('outil4', 'lampe', [372, 556], .42, 'La lampe', 'Une pierre creuse, de la graisse et une mèche. Elle éclaire sans presque fumer.'), chose('outil5', 'silex', [470, 562], .36, 'La lame de silex', 'Taillée d\'un coup précis. Elle coupe, elle gratte, elle perce.'),
      { id: 'foyer', nom: 'Le feu', pos: [736, 508], d: () => DESSINS.feu({}), t: .6, demi: 52, haut: 70, bas: 48, si: f => !f('tendon'), dit: [['', 'Tu réchauffes tes doigts. L\'automne pique déjà.']] },
      tresor('feuilleA', 'feuille', [1400, 540], .3, 'Une feuille de bouleau', 'Verte en été, dorée en automne. Le vert s\'en va, et le jaune, caché dessous, se montre enfin.'), laPerle()
    ],
    quetes: [
      { id: 'outils', but: 'Regarde les outils posés sur la peau', voir: ['outil1', 'outil2', 'outil3', 'outil4', 'outil5'], apres: o1('oumi', 'Tu les as tous dans les yeux ? Bien. Maintenant, mettons-les dans tes mains.') },
      { id: 'renne', qui: 'sira', but: 'Rejoins Sira, près de la viande qui sèche', si: ['outils'], ep: 1, avant: o1('sira', 'Un renne nous a donné sa vie. On lui doit de ne rien jeter. Sais-tu à quoi sert chaque partie ?') },
      { id: 'collier', qui: 'tao', but: 'Aide Tao avec son grand collier', si: ['outils'], ep: 1, avant: o1('tao', 'Je perce nos coquillages de la mer ! J\'ai une idée précise du collier. Enfin… presque précise.') },
      { id: 'motif', qui: 'tao', but: 'Regarde la baguette de Tao', si: ['collier'], ep: 1, avant: o1('tao', 'Et ça, c\'est ma baguette secrète. Il y a une règle. Trouve-la, et tu sauras la suite.') },
      { id: 'coupure', qui: 'tao', but: 'Tao a crié ! Cours le voir', si: ['motif'], ep: 1, avant: [['tao', 'Aïe ! Le silex a glissé…'], ['', 'Un peu de sang coule dans sa paume. Tao est devenu tout pâle.'], ['moi', 'Assieds-toi. Montre-moi ta main.']], apres: [['tao', 'Ça pique moins. Tu crois que je pourrai encore jouer de la flûte ?'], ['moi', 'Tu en jouais avant ?'], ['tao', 'Non. Mais je pourrais commencer.']] },
      { id: 'etats', qui: 'oumi', but: 'Observe la glace et le feu avec Oumi', si: ['outils'], ep: 1, avant: o1('oumi', 'Pose ce morceau de glace près du feu, et ne le quitte pas des yeux. La matière aussi se transforme.') },
      { id: 'moufle', qui: 'oumi', but: 'Apprends à coudre avec Oumi', si: ['etats'], ep: 1, avant: o1('oumi', 'L\'hiver arrive, et tu n\'as pas de moufles. Je ne vais pas te les coudre.', 'Je vais te regarder les coudre.'), apres: o1('oumi', 'Le secret d\'une bonne couture, c\'est le même écart entre chaque point.') },
      { id: 'homophones', qui: 'perle', but: 'La perle brille sous les bouleaux', la: [1260, 486], si: ['renne', 'moufle'], ep: 1, avant: o1('ines', 'J\'écris le panneau du musée sur ton atelier. Il y a des mots qui se ressemblent trop. Au secours !') },
      { id: 'aiguille', qui: 'perle', but: 'Termine le panneau avec Inès', la: [1260, 486], si: ['homophones', 'coupure'], ep: 1, avant: o1('ines', 'Il me manque le nom du plus petit objet de la vitrine.') },
      { id: 'tendon', qui: 'perle', but: 'Écris la dernière phrase du panneau', la: [1260, 486], si: ['aiguille'], ep: 1, avant: o1('ines', 'Et voici la phrase que les visiteurs liront en dernier.') }
    ]
  },

  /* ---------- 6. La grotte ---------- */
  grotte: {
    l: 2260, depart: [150, 500], feu: [250, 505], ciel: ['#2b2019', '#4a3627'], son: 'grotte', noir: true, motSoir: 'Reviens à l\'entrée. Oumi a allumé un feu.',
    loin: null, mi: null,
    sol: f => rect(-20, -20, 2300, 940, 0, '#cdb78d', NU) + collines(2260, 330, 70, 420, '#d8c49b', 2) + collines(2260, 420, 60, 380, '#c4ad82', 7) + forme('M-20-20H2280V70Q2100 130 1900 84T1500 96T1100 74T700 104T300 78T-20 120Z', '#8f7755') + fois(26, i => { const x = 40 + i * 86, y = 84 + alea(i) * 16, h = 30 + alea(i + 9) * 60; return forme(`M${x - 11} ${y}L${x} ${y + h}L${x + 12} ${y}Z`, '#a98f68', 'stroke-width="2.5"'); })
      + plaine(2260, 424, '#a78d63', '#8f7650') + semis(20, 2260, 440, 610, 5, galet) + fois(7, i => { const x = 420 + i * 270; return forme(`M${x - 22} 440Q${x - 8} ${380 - i % 3 * 26} ${x} ${360 - i % 3 * 26}Q${x + 9} ${380 - i % 3 * 26} ${x + 24} 440Z`, '#b69c72', 'stroke-width="2.5"'); }) + trait('M300 190Q420 170 560 200M900 230Q1040 210 1180 236M1500 200Q1620 186 1760 210', '#b8a075', 3)
      + (f('symetrie') ? peinture('renne', 1290, 300, .42) : ''),
    devant: null,
    acteurs: [
      qqn('oumi', 'Oumi', [240, 460], { dit: o1('oumi', 'Parle tout bas. La grotte répète tout ce qu\'on lui dit.') }),
      qqn('tao', 'Tao', [1390, 462], { dit: o1('tao', 'J\'ai de la peinture jusque dans les oreilles.') }),
      { id: 'chienDehors', nom: '{chien}', pos: [70, 520], d: () => chiotCouche({ eveil: 1 }), t: .62, demi: 90, haut: 34, bas: 56, dit: [['', '{chien} garde l\'entrée. Il n\'aime pas le noir, et il a décidé que c\'était son poste.']] },
      ...[['p1', 'mammouth', 460, 280, .46, '#33302f', 'Un mammouth', 'Le trait suit une bosse de la roche : son dos semble sortir du mur.'], ['p2', 'cheval', 640, 250, .46, '#a5432c', 'Un cheval', 'Sa crinière est noire, son corps rouge. Quand la flamme bouge, il galope.'], ['p3', 'main', 790, 320, .5, '#a5432c', 'Une main', 'Quelqu\'un a posé sa main ici, et soufflé de l\'ocre autour. Elle a la taille de la tienne.'], ['p4', 'bison', 930, 270, .46, '#33302f', 'Un bison', 'Il baisse la tête. Son œil te suit.'], ['p5', 'ours', 1090, 300, .42, '#a5432c', 'Un ours', 'À côté, de vraies griffures d\'ours rayent la pierre. Il a dormi ici avant vous.'], ['p6', 'cerf', 550, 340, .32, '#33302f', 'Un cerf', 'Ses bois montent comme des branches.']]
        .map(([id, im, x, y, t, c, nom, texte]) => ({ id, im, nom, pos: [x, y], t, fixe: true, d: () => `<g class="fresque">${DESSINS[im]({ c, k: '#33302f', o: 1 })}</g>`, pied: [x, 446], info: [nom, texte], plat: true })),
      { id: 'chauve', nom: 'Quelque chose, au plafond', im: 'chauveSouris', pos: [1700, 330], t: .62, fixe: true, plat: true, pied: [1690, 450], d: () => DESSINS.chauveSouris({ gouttes: 1 }), dit: [['', 'Elle dort. Tu passes sans lever ta lampe.']] },
      { id: 'paroi', nom: 'La paroi vide', pos: [2080, 380], d: () => rond(0, -60, 62, '#e2d0a8', NU + ' opacity=".55"'), t: 1, demi: 70, haut: 130, bas: 0, fixe: true, plat: true, pied: [2060, 450], dit: f => f('fresque') ? [['', 'Ta peinture est là. Elle sèche doucement.']] : [['', 'Une belle paroi lisse. Il n\'y a encore rien dessus.']] },
      tresor('cristalG', 'cristal', [2200, 520], .34, 'Un cristal de calcite', 'Goutte après goutte, l\'eau laisse un peu de roche. Il a fallu des siècles pour ce petit morceau brillant.'), laPerle()
    ],
    quetes: [
      { id: 'peintures', but: 'Trouve les peintures, et retiens-les bien', voir: ['p1', 'p2', 'p3', 'p4', 'p5', 'p6'], apres: [['moi', 'Six peintures. On dirait qu\'elles m\'attendaient.']] },
      { id: 'memoire', qui: 'oumi', but: 'Rejoins Oumi dans le noir', la: [1210, 462], si: ['peintures'], ep: 1, avant: [['oumi', 'Donne-moi ta lampe.'], ['', 'Elle souffle. Il fait noir comme sous la terre. C\'est normal : tu es sous la terre.'], ['oumi', 'Et maintenant, dis-moi ce que tu vois.']] },
      { id: 'ocre', qui: 'tao', but: 'Prépare la peinture avec Tao', si: ['memoire'], ep: 1, avant: o1('tao', 'Je dois peindre toute une troupe de chevaux. Si je prépare trop d\'ocre, elle sèche. Pas assez, et mon dernier cheval n\'aura pas de pattes.') },
      { id: 'symetrie', qui: 'tao', but: 'Finis le renne de Tao', si: ['ocre'], ep: 1, avant: o1('tao', 'J\'ai peint la moitié d\'une tête de renne. L\'autre moitié doit être pareille, mais à l\'envers. Et là, je bloque.'), apres: o1('tao', 'Il est magnifique ! On dira que c\'est moi qui l\'ai fait. Bon, d\'accord : que c\'est nous.') },
      { id: 'preuves', qui: 'perle', but: 'Inès t\'appelle dans le noir', la: [880, 490], si: ['memoire'], ep: 1, avant: o1('ines', 'Les visiteurs me demandent toujours : « Pourquoi peignaient-ils ? » Je dois séparer ce que l\'on sait de ce que l\'on imagine.') },
      { id: 'flute', qui: 'oumi', but: 'Écoute : Oumi joue quelque part', la: [1560, 462], si: ['symetrie'], ep: 1, avant: [['', 'Un son très doux glisse sur les murs. La grotte entière se met à chanter.'], ['oumi', 'Écoute d\'abord. Ensuite, réponds-moi.']] },
      { id: 'chauve', qui: 'chauve', but: 'Lève les yeux, tout doucement', si: ['flute'], ep: 1, avant: [['', 'Une petite boule sombre pend au plafond, la tête en bas.'], ['tao', 'Elle est morte ?'], ['moi', 'Chut. Je vais regarder.']], apres: [['tao', 'Dormir tout l\'hiver, la tête en bas… Moi, je tomberais.']] },
      { id: 'pluriel', qui: 'perle', but: 'Décris la paroi à Inès', la: [1130, 490], si: ['preuves', 'flute'], ep: 1, avant: o1('ines', 'Décris-moi la paroi, comme si je n\'avais pas de lampe.') },
      { id: 'mammouth', qui: 'perle', but: 'La lueur a bougé', la: [1840, 490], si: ['chauve', 'pluriel'], ep: 1, avant: o1('ines', 'Il y en a donc un vrai, sur le mur ? Écris son nom. Attention, il est plein de pièges.') },
      { id: 'chevaux', qui: 'perle', but: 'Écris une phrase pour les visiteurs', la: [1840, 490], si: ['mammouth'], ep: 1, avant: o1('ines', 'Cette phrase sera peinte à l\'entrée de l\'exposition. Rien que ça !') },
      { id: 'fresque', qui: 'paroi', but: 'Va jusqu\'à la paroi vide', si: ['chevaux'], ep: 1, avant: [['oumi', 'Cette place est libre depuis toujours. Je crois qu\'elle est pour toi.']], apres: [['oumi', 'Un jour, quelqu\'un lèvera sa lampe ici, et il pensera à toi.']] }
    ]
  },

  /* ---------- 7. L'hiver ---------- */
  hiver: {
    l: 2460, depart: [620, 500], feu: [430, 500], ciel: ['#7f97ab', '#e6e9e6'], son: 'vent', chien: () => true,
    meteo: f => f('chercher') && !f('froid') ? 'tempete' : 'neige',
    teleporte: (f, s) => f('froid') && !f('histoire') && s.pos[0] > 1000 ? [560, 500] : null,
    loin: () => monts(2460, 376, 4, '#aebcc6', '#fff') + collines(2460, 384, 40, 320, '#d3dde1', 6),
    mi: () => collines(2460, 402, 34, 300, '#e2e9ea', 3) + semis(12, 2460, 394, 404, 7, (x, y) => bouleau(x, y, .55)),
    sol: () => plaine(2460, 412, '#f1f5f3', '#dfe8ea') + abriRoche(820, '#b3aa99', '#857b6c', '#9c9382') + forme('M-20-20H912Q924 6 880 14Q700 26 500 18T-20 26Z', '#fbfdfd', NU) + forme('M900 470Q1010 446 1130 462Q1210 478 1180 510Q1060 540 940 520Q870 500 900 470Z', '#c9e0e8', 'stroke-width="2.5"') + trait('M960 480l40 14l-12 20M1080 478l-30 22', '#9cc0cd', 2.5) + semis(20, 1300, 440, 600, 5, (x, y) => ovale(x + 1160, y, 40, 8, '#dbe6ea', NU)) + bouleau(1340, 420, 1.3) + bouleau(1620, 424, 1.1) + bouleau(1880, 420, 1.4) + placer(DESSINS.rocher({ c: '#c4cdd2' }), 1500, 426, 1) + bouleau(2220, 430, 2.6) + forme('M2120 440Q2220 416 2330 442Q2226 460 2120 440Z', '#fff', NU),
    devant: () => semis(16, 2800, 620, 650, 3, (x, y) => ovale(x, y, 90, 24, '#f7fafa', NU)),
    murs: [{ x: 1240, si: ['chercher'], dit: [['', 'Le vent siffle. Sans une très bonne raison, personne ne s\'éloigne du feu.']] }],
    acteurs: [
      qqn('oumi', 'Oumi', [330, 462], { dit: o1('oumi', 'L\'hiver est long, mais il n\'a jamais gagné. Pas une seule fois.') }),
      qqn('sira', 'Sira', [900, 470], { la: null, dit: o1('sira', 'La glace est épaisse d\'une main. On peut y aller, un par un.') }),
      { ...qqn('tao', 'Tao', f => f('froid') ? [660, 466] : [2260, 486]), si: f => f('chercher'), d: f => personne({ peau: PEAUX[3], cheveux: '#2f2320', coiffe: 3, habit: '#c29a66', triste: !f('froid'), couvert: true }), dit: o1('tao', 'Ma cheville va mieux. Ma fierté, un peu moins.') },
      { id: 'foyer', nom: 'Le feu', pos: [470, 500], d: () => DESSINS.feu({}), t: .62, demi: 52, haut: 70, bas: 48, si: f => !f('neige'), dit: [['', 'Le feu craque. Tout le clan dort en rond autour de lui.']] },
      chose('trou', 'trouGlace', [1040, 500], .6, 'Le trou dans la glace', 'L\'eau est noire et immobile. Dessous, les saumons passent.', { plat: true }),
      chose('renardH', 'renard', [1420, 520], .36, 'Un renard polaire', 'Il penche la tête, écoute sous la neige, puis plonge le nez en avant. Raté !', { o: { c: '#fbfdfd' }, d: () => DESSINS.renard({ c: '#f4f7f8' }) }),
      tresor('lievreH', 'lapin', [2410, 520], .34, 'Un lièvre variable', 'Brun en été, blanc en hiver. Tu ne l\'aurais jamais vu sans le bout noir de ses oreilles.', { d: () => DESSINS.lapin({ c: '#fbfdfd' }) }), laPerle()
    ],
    quetes: [
      { id: 'reserve', qui: 'oumi', but: 'Fais les comptes avec Oumi', ep: 1, avant: o1('oumi', 'Je n\'aime pas ce que je vois dans la réserve. Compte avec moi. Et ne te trompe pas : tout le clan en dépend.'), apres: o1('oumi', 'C\'est ce que je craignais. Il va falloir pêcher.') },
      { id: 'saumons', qui: 'sira', but: 'Va pêcher sous la glace avec Sira', la: [960, 474], si: ['reserve'], ep: 1, avant: o1('sira', 'J\'ai noté chaque journée de pêche. Dis-moi si nous avons bien travaillé.') },
      { id: 'hivers', qui: 'oumi', but: 'Demande à Oumi où sont passées les bêtes', si: ['reserve'], ep: 1, avant: [['moi', 'Où sont passés tous les animaux ?'], ['oumi', 'Certains sont partis, d\'autres dorment, et d\'autres nous regardent en ce moment même.']] },
      { id: 'chercher', qui: 'sira', but: 'Sira t\'appelle, c\'est urgent !', la: [960, 474], si: ['saumons', 'hivers'], avant: [['sira', '{moi} ! Tao est parti relever les pièges ce matin. Il n\'est pas rentré.'], ['', 'Le vent se lève. En un instant, on ne voit plus la falaise.'], ['chien', 'Ouaf !'], ['sira', '{chien} a senti quelque chose. Suis-le ! Je garde le feu allumé pour vous guider.']] },
      { id: 'froid', qui: 'tao', but: 'Suis {chien} dans la tempête', si: ['chercher'], ep: 1, avant: [['tao', '{moi} ? C\'est toi ? Ou c\'est un rêve ?'], ['', 'Il est assis au pied du grand bouleau. Il parle lentement. {chien} s\'est déjà couché sur ses pieds.']], apres: [['', '{chien} contre lui, ta main dans la sienne, un pas après l\'autre. Enfin, une lueur orange : le feu de Sira.'], ['oumi', 'Vous voilà. Tous les trois. Asseyez-vous.']] },
      { id: 'histoire', qui: 'oumi', but: 'Raconte tout à Oumi', si: ['froid'], ep: 1, avant: o1('oumi', 'Respire. Puis raconte, depuis le début, et dans l\'ordre.') },
      { id: 'fraternite', qui: 'tao', but: 'Va t\'asseoir près de Tao', si: ['froid'], ep: 1, avant: o1('tao', 'Je ne marcherai pas avant le printemps. Je ne sers plus à rien.') },
      { id: 'anglais', qui: 'perle', but: 'La perle brille au bord de la glace', la: [840, 500], si: ['froid'], ep: 1, avant: o1('ines', 'Tu grelottes ! Emma t\'envoie une lettre, pour te réchauffer.') },
      { id: 'temps', qui: 'perle', but: 'Raconte ta semaine à Inès', la: [840, 500], si: ['anglais', 'histoire'], ep: 1, avant: o1('ines', 'Hier, aujourd\'hui, demain : je mélange tout, dans ton histoire ! Remets-moi les temps en ordre.') },
      { id: 'longtemps', qui: 'perle', but: 'Trouve le mot d\'Inès', la: [180, 500], si: ['temps', 'fraternite'], ep: 1, avant: o1('ines', 'Il me manque un seul mot pour dire combien cet hiver a duré.') },
      { id: 'neige', qui: 'perle', but: 'Écris la dernière phrase de l\'hiver', la: [180, 500], si: ['longtemps'], ep: 1, avant: o1('ines', 'Écoute. Une goutte tombe du toit de pierre. La neige commence à fondre.') }
    ]
  },

  /* ---------- 8. Le village ---------- */
  village: {
    l: 1960, depart: [140, 500], feu: [980, 505], ciel: ['#86c1da', '#f8efcf'], son: 'village', chien: f => f('vache'), habit: { habit: '#9fb06a' },
    loin: () => nuages(1960, 80, 210, 11) + collines(1960, 384, 46, 340, '#a3c07e', 5),
    mi: () => collines(1960, 402, 30, 320, '#8fb064', 8) + semis(9, 1960, 330, 340, 6, (x, y, i) => placer(DESSINS.arbre({ c: i % 2 ? '#6c9a55' : '#7aa65c' }), x, y, .36)),
    sol: f => plaine(1960, 412, '#b5c678', '#9fb364') + forme('M1330 432Q1500 418 1960 424V560Q1640 580 1330 548Z', '#e2bd55', 'stroke-width="2.5"') + semis(34, 620, 440, 545, 4, (x, y) => trait(`M${x + 1335} ${y}V${y - 34}`, '#c49a35', 4) + ovale(x + 1335, y - 40, 5, 11, '#ecc65a', 'stroke-width="1.6"')) + placer(DESSINS.hutte(), 300, 372, 1.35) + placer(DESSINS.hutte(), 890, 376, 1.2) + herbeau(1300, 18, 7, '#7c9447') + semis(22, 1300, 450, 610, 9, fleurs) + (f('poteaux') ? placer(DESSINS.enclos({}), 1190, 424, .9) + placer(DESSINS.chevre({}), 1190, 420, .5) : fois(3, i => trait(`M${1120 + i * 60} 440V404`, '#a27b50', 7))),
    devant: () => semis(12, 2200, 622, 650, 2, (x, y) => `<g transform="translate(${x} ${y}) scale(2)">${touffe(0, 0, '#7c9447')}</g>`),
    murs: [{ x: 700, si: ['vache'], dit: o1('maya', 'Attends ! Et ma vache ? Je t\'en prie, elle d\'abord.') }],
    acteurs: [
      qqn('maya', 'Maya', f => f('vache') ? [780, 462] : [430, 466], { dit: o1('maya', 'Ici, chaque journée a son travail. Et chaque travail a sa chanson.') }),
      qqn('davo', 'Davo, le bâtisseur', [1080, 466], { dit: f => f('poteaux') ? o1('davo', 'L\'enclos tient ! La chèvre l\'a déjà testé trois fois.') : o1('davo', 'La chèvre s\'est encore échappée. C\'est elle qui commande, ici.') }),
      { id: 'vache', nom: 'La vache de Maya', im: 'vacheNeo', pos: [570, 492], t: .8, d: f => DESSINS.vacheNeo({ gonfle: !f('vache') }), info: ['La vache', 'Elle rumine, tranquille. Elle a pour ancêtre l\'aurochs, un grand bovin sauvage. Elle donne du lait, de la viande et du travail.'] },
      endroit('maison', [890, 440], 90, 140, 'La maison', 'Des murs de bois et de terre, un toit de chaume. On y vit toute l\'année.', [880, 452]),
      endroit('champ', [1420, 470], 70, 70, 'Le champ de blé', 'On sème, on attend, on récolte. Le blé cultivé est né au Proche-Orient.', [1340, 500]),
      chose('pots', 'pot', [990, 470], .5, 'Les poteries', 'De la terre cuite pour garder le grain et cuire la soupe.', { si: () => true }), chose('meuleV', 'meule', [740, 536], .5, 'La meule', 'On y écrase le grain pour faire de la farine.'), chose('hacheV', 'hache', [1240, 520], .5, 'La hache polie', 'Une pierre polie pendant des heures, pour couper les arbres.'),
      aPrendre('g1', 'gerbe', [1440, 540], .4, 'Une gerbe de blé'), aPrendre('g2', 'gerbe', [1600, 500], .4, 'Une gerbe bien dorée'), aPrendre('g3', 'gerbe', [1740, 548], .4, 'Une gerbe un peu lourde'), aPrendre('g4', 'gerbe', [1880, 510], .4, 'La dernière gerbe'),
      tresor('herissonV', 'herisson', [1925, 446], .3, 'Un hérisson', 'Il se roule en boule. Attends un peu… Un petit nez ressort. Il mange les limaces du jardin : c\'est un ami des paysans.'), laPerle()
    ],
    quetes: [
      { id: 'vache', qui: 'vache', but: 'Suis Maya jusqu\'à sa vache', ep: 1, avant: [['maya', 'Elle a mangé du trèfle tout mouillé, ce matin. Depuis, elle gonfle comme une outre !'], ['moi', 'Je la regarde. Tenez-lui la tête, doucement.']], apres: [['', 'La vache fait un rot énorme. Le plus beau rot de toute la Préhistoire.'], ['maya', 'Tu l\'as sauvée ! Tiens, le chien du village te suit. D\'habitude, il ne suit personne.'], ['', 'Il a les yeux de {chien}. Exactement les mêmes.'], ['moi', 'Viens… {chien}.']] },
      { id: 'village', but: 'Découvre le village', si: ['vache'], voir: ['maison', 'champ', 'vache', 'pots', 'meuleV', 'hacheV'], apres: [['moi', 'Personne ne repart, ici. Ils restent toute l\'année au même endroit !']] },
      { id: 'temps', qui: 'maya', but: 'Raconte le clan de la Rivière à Maya', si: ['village'], ep: 1, avant: o1('maya', 'Tu dis que ta grand-mère suivait les rennes ? Et qu\'elle n\'avait ni champ, ni maison ? Explique-moi !') },
      { id: 'frise', qui: 'perle', but: 'La perle brille près de l\'entrée', la: [200, 500], si: ['temps'], ep: 1, avant: o1('ines', 'Tu viens de sauter dix mille ans d\'un coup ! Remettons tout cela dans l\'ordre, avant que tu aies le tournis.') },
      { id: 'moisson', qui: 'maya', but: 'Propose ton aide à Maya', but2: 'Ramasse les gerbes dans le champ', retour: 'Rapporte les gerbes à Maya', si: ['village'], prendre: ['g1', 'g2', 'g3', 'g4'], avant: o1('maya', 'L\'orage arrive, et quatre gerbes sont encore dans le champ. Tu cours vite ?'), encore: o1('maya', 'Va jusqu\'au bout du champ, il en reste !'), apres: [['maya', 'Toutes au sec ! Tu mérites la première galette.'], { id: 'galette', choix: [['On la partage avec Davo ?', [['maya', 'Bien sûr. Mais surveille-le : il prend toujours la plus grosse part.']], 'partager'], ['J\'en garde un bout pour {chien}.', [['chien', 'Ouaf !'], ['maya', 'Il a compris le mot « galette ». Ce chien est très savant.']], 'chien']] }] },
      { id: 'grains', qui: 'maya', but: 'Compte les grains avec Maya', si: ['moisson'], ep: 1, avant: o1('maya', 'Voilà le moment le plus important de l\'année. Si l\'on mange tout, on ne sème plus rien.') },
      { id: 'poteaux', qui: 'davo', but: 'Aide Davo à finir l\'enclos', si: ['village'], ep: 1, avant: o1('davo', 'J\'ai planté trois poteaux, au hasard. La chèvre est passée entre. Il me faut un vrai plan.') },
      { id: 'texte', qui: 'perle', but: 'Inès a découvert quelque chose', la: [1150, 500], si: ['poteaux', 'frise'], ep: 1, avant: o1('ines', 'Écoute ça ! Je lis un article sur une vache de l\'époque de Maya. Son crâne raconte une drôle d\'histoire.') },
      { id: 'autrefois', qui: 'davo', but: 'Parle avec Davo du temps d\'Oumi', si: ['poteaux'], ep: 1, avant: o1('davo', 'Nos anciens disent qu\'autrefois, personne n\'avait de maison. C\'est vrai, ça ?') },
      { id: 'neolithique', qui: 'perle', but: 'Donne un nom à cette époque', la: [1300, 500], si: ['texte', 'autrefois', 'grains'], ep: 1, avant: o1('ines', 'Une nouvelle époque, donc une nouvelle étiquette. Tu connais déjà la moitié du mot !') },
      { id: 'paysans', qui: 'perle', but: 'Écris la dernière phrase du voyage', la: [1300, 500], si: ['neolithique'], ep: 1, avant: o1('ines', 'Encore une phrase… et je crois qu\'il sera temps de rentrer.') }
    ]
  }
};
Object.values(MONDES).forEach(m => m.quetes.forEach(q => { if (q.ep === 1) q.ep = q.id; }));
/* Les trésors cachés, un par lieu : on ne les annonce pas, on les trouve en se promenant. */
const TRESORS = Object.values(MONDES).flatMap(m => m.acteurs.filter(a => a.tresor));
