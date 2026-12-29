/* Le royaume de France : les six lieux où l\'on marche. Mêmes règles que siecles-lieux.js. */
/* La Seine au loin, et une rue de maisons à colombages. */
const seine = (l, y = 392, h = 26) => forme(`M-20 ${y}H${l + 20}V${y + h}H-20Z`, '#7fb0c2', NU) + trait(fois(Math.ceil(l / 150), i => `M${i * 150 + 20} ${y + 9 + i % 2 * 7}q16-5 32 0`), '#d5e8ec', 3);
const rueParis = (l, y, g, t = .6, saute = () => false) => fois(Math.ceil(l / (170 * t)), i => { const x = i * 170 * t + 30; return saute(x) ? '' : placer(DESSINS.colombage({ c: ['#efe2c6', '#e6d3ac', '#dfc9a4'][Math.floor(alea(g + i) * 3)], t: ['#a5674a', '#6b7a8c', '#8f5a42'][Math.floor(alea(g * 2 + i) * 3)] }), x, y, t * (.88 + alea(g * 3 + i) * .2)); });
const terreBattue = (l, c = '#d8c79c', b = '#c4b182') => plaine(l, 424, c, b) + semis(Math.ceil(l / 110), l, 450, 600, 31, (x, y) => trait(`M${x} ${y}q22-6 44 0`, b, 3)) + semis(Math.ceil(l / 170), l, 446, 600, 17, galet);

Object.assign(MONDES, {
  /* ---------- 15. Les écuries du palais ---------- */
  ecuries: {
    l: 2000, depart: [170, 510], feu: [1240, 520], ciel: ['#93c6dc', '#fbeecf'], son: 'oiseaux', habit: COTTE, chien: f => f('ami'), motSoir: 'Le palais s\'endort. Garin a gardé une place près du feu.',
    loin: () => nuages(2000, 80, 180, 14) + collines(2000, 388, 34, 320, '#b6c790', 4) + rueParis(2000, 398, 3, .46),
    mi: () => seine(2000, 398, 24) + rueParis(2000, 424, 8, .56, x => x > 480 && x < 1100),
    sol: () => terreBattue(2000) + batir([['palais', 420, 442, 1.3], ['ecurieRoyale', 980, 442, 1.35], ['forgeRoi', 1410, 442, 1.25]]) + forme('M1580 442H2020V640H1540Z', '#a9c077', NU) + semis(9, 440, 470, 600, 6, (x, y, i) => fleurs(1580 + x, y, i)) + placer(DESSINS.chene(), 1880, 446, 1.15),
    devant: () => devantHerbes(2000, 4, '#8f9a5a'),
    acteurs: [
      qqn('garin', 'Maître Garin, le maréchal du roi', [1130, 468], { dit: f => f('poussiere') ? o1('garin', 'Des portes ouvertes ! Vingt ans que je les ferme pour qu\'ils aient chaud. Vingt ans…') : o1('garin', 'Encore un enfant. Tu sais ce qui arrive aux enfants qui passent derrière un destrier ? Moi non plus : ils volent trop loin.') }),
      qqn('aubin', 'Aubin, le garde', [560, 468], { dit: f => f('plan') ? o1('aubin', 'Je fais le tour du mur chaque nuit. Je connais toutes les chouettes par leur nom.') : o1('aubin', 'Halte ! Ah, une enfant et… pas de chien ? Tant mieux. Le dernier a mangé mon chapeau.') }),
      { id: 'neige', nom: 'Neige, la jument du roi', im: 'palefroi', pos: f => f('poussiere') ? [1690, 480] : [860, 478], t: .84, d: f => DESSINS.palefroi({}), dit: f => f('poussiere') ? [['', 'Elle broute au soleil. Son souffle est lent et léger.']] : [['', 'Elle tousse, baisse la tête, et tousse encore.']] },
      { id: 'ami', nom: 'Un tas de foin qui ronfle', im: 'foin', pos: [1010, 524], t: .7, d: () => DESSINS.foin() + trait('M44-10Q66-18 62-40', ENCRE, 15) + trait('M44-10Q66-18 62-40', ROBES[etat.chien.robe], 8), si: f => !f('ami') },
      endroit('tour', [600, 440], 60, 240, 'Le palais du roi', 'Le roi y juge, y mange et y range ses comptes. Mais il est souvent sur les routes.', [470, 456]),
      endroit('boxes', [980, 440], 120, 130, 'Les écuries', 'Destriers noirs, roncins roux, palefrois clairs. Ça sent le cuir, le foin et le cheval mouillé.', [940, 456]),
      endroit('forgeroi', [1410, 440], 80, 130, 'La forge', 'Le fer rougit, le marteau tombe, l\'eau siffle. Maître Garin fabrique ici tous les fers du roi.', [1380, 456]),
      endroit('pre', [1880, 440], 90, 190, 'Le pré', 'Un carré d\'herbe au milieu de la ville. Les chevaux le regardent toute la journée, par la porte.', [1840, 460]),
      aPrendre('fer', 'ferCheval', [1300, 536], .42, 'Un fer neuf'), aPrendre('clou', 'clous', [700, 540], .42, 'Des clous'), aPrendre('marteau', 'marteau', [1560, 530], .46, 'Le marteau de Garin'),
      tresor('pion', 'pionEchecs', [60, 536], .34, 'Un pion d\'échecs', 'Un cavalier, taillé dans un os. Le jeu d\'échecs est venu de l\'Inde, en passant par la Perse et les pays arabes.'), laPerle()
    ],
    quetes: [
      { id: 'visite', but: 'Découvre la cour du palais', voir: ['tour', 'boxes', 'forgeroi', 'pre'], apres: [['', 'Un palais, une forge, un pré : tout un village, rien que pour le roi et ses chevaux.'], ['', 'Tiens. Dans l\'écurie, un tas de foin est en train de ronfler…']] },
      { id: 'ami', qui: 'ami', but: 'Un tas de foin ronfle, près de l\'écurie', si: ['visite'], avant: [['', 'Tu soulèves une poignée de foin. Une queue. Une deuxième poignée. Une oreille.'], ['moi', '{chien} ! Tu m\'attendais ?'], ['chien', 'Ouaf !']], apres: [['', 'Il se secoue. Il y a du foin partout, jusque dans ta bouche. Mille ans de plus, et il n\'a pas changé.']] },
      { id: 'chevaux', qui: 'garin', but: 'Va parler à Maître Garin', si: ['ami'], ep: 1, avant: o1('garin', 'Tu veux travailler ici ? Avec un chien ? Bon. Une question, une seule.', 'Tu vois un cheval. Moi, j\'en vois cinq sortes. Lesquelles ?'), apres: o1('garin', 'Hum. Le dernier garçon a répondu « un gros et un petit ». Reste encore un peu.') },
      { id: 'plan', qui: 'aubin', but: 'Demande ton chemin à Aubin', si: ['ami'], ep: 1, avant: o1('aubin', 'Perdue ? Tout le monde se perd, à Paris. Cinquante mille habitants, et aucun ne sait expliquer la route !', 'Tiens, je te montre. Imagine que tu es un pigeon.') },
      { id: 'poussiere', qui: 'neige', but: 'Une jument tousse. Va la voir', si: ['chevaux'], ep: 1, avant: [['garin', 'Neige. La préférée du roi. J\'ai tout essayé : du miel, des prières, et même de chanter.'], ['garin', 'Ne me dis pas ce que tu crois. Dis-moi ce que tu vois.']], apres: [['', 'Garin ouvre les portes. Toutes. Le vent traverse l\'écurie, et vingt chevaux lèvent la tête en même temps.'], { id: 'garin', choix: [['Vous l\'avez bien soignée, avec le miel.', [['garin', 'Avec le cœur, peut-être. Mais le cœur ne remplace pas une porte ouverte.']], 'coeur'], ['Pourquoi les portes étaient-elles fermées ?', [['garin', 'Parce que mon maître les fermait. Et son maître aussi. Personne n\'a demandé pourquoi. Continue de demander.']], 'pourquoi']] }] },
      { id: 'outils', qui: 'garin', but: 'Garin veut ferrer Neige', but2: 'Trouve le fer, les clous et le marteau', retour: 'Rapporte les outils à Garin', si: ['poussiere'], prendre: ['fer', 'clou', 'marteau'], avant: o1('garin', 'Pour courir au pré, il lui faut un fer neuf. Et mes outils ne sont jamais où je les pose.', 'Un fer, des clous, mon marteau. Va !'), encore: o1('garin', 'Il en manque. Non, je ne range pas mal. Ce sont les outils qui bougent.'), apres: o1('garin', 'Mon marteau était dans le pré ? Il devait prendre l\'air, lui aussi.') },
      { id: 'ferrer', qui: 'garin', but: 'Aide Garin à ferrer Neige', si: ['outils'], ep: 1 },
      { id: 'avoine', qui: 'garin', but: 'Compte l\'avoine de la semaine', si: ['ferrer'], ep: 1, avant: o1('garin', 'Un cheval qui a faim, c\'est un cheval qui mange ta manche. Il faut commander l\'avoine.') },
      { id: 'marechal', qui: 'aubin', but: 'Aubin doit écrire un mot difficile', si: ['plan', 'poussiere'], ep: 1, avant: o1('aubin', 'Je fais la liste des gens du palais. J\'ai écrit « Garin, marré chaud ». Il paraît que ce n\'est pas ça.') },
      { id: 'imparfait', qui: 'garin', but: 'Garin a envie de raconter', si: ['avoine'], ep: 1, avant: o1('garin', 'Assieds-toi. Pas sur mon enclume.', 'Tu crois que je suis né vieux ? Écoute un peu.') },
      { id: 'frise', qui: 'perle', but: 'Une lueur t\'appelle, près de la forge', la: [1240, 500], si: ['marechal', 'imparfait'], ep: 1, avant: o1('ines', 'J\'ai un mur entier de rois, dans mon bureau. Ils sont tous dans le désordre. Tu m\'aides ?') },
      { id: 'attente', qui: 'perle', but: 'Écoute encore la perle', la: [1240, 500], si: ['frise'], ep: 1, avant: o1('ines', 'Dis-moi une phrase sur ces écuries. Une seule. Il n\'en reste rien, tu sais. Rien que des mots.') }
    ]
  },

  /* ---------- 16. Le mur et le Louvre ---------- */
  muraille: {
    l: 2200, depart: [150, 510], feu: [1960, 520], ciel: ['#88c0dc', '#fcefd2'], son: 'eau', sonSoir: 'grillons', habit: COTTE, chien: compagnon, motSoir: 'Aubin commence sa ronde. Un feu brûle au pied de la tour.',
    loin: () => nuages(2200, 80, 170, 9) + collines(2200, 388, 40, 340, '#adc184', 8) + batir([['peuplier', 90, 392, .5], ['peuplier', 130, 392, .42], ['peuplier', 760, 392, .46]]),
    mi: () => seine(2200, 396, 26) + rueParis(700, 422, 12, .5),
    sol: () => terreBattue(2200, '#d2c395', '#bcab7c') + placer(DESSINS.muraille({ l: 1000, h: 150 }), 200, 440) + batir([['tourParis', 260, 442, 1.1], ['tourParis', 700, 442, 1.1], ['tourParis', 1180, 442, 1.1, { porte: 1 }]]) + placer(DESSINS.louvre(), 1660, 442, 1.12) + forme('M1400 458Q1660 448 1930 458L1950 476Q1660 466 1380 476Z', '#7fb0c2', 'stroke-width="2.5"') + herbeau(2200, 16, 7, '#94985a'),
    devant: () => devantHerbes(2200, 6, '#8a9250'),
    acteurs: [
      qqn('perrine', 'Perrine, la porteuse d\'eau', [480, 468], { dit: f => f('sabots') ? o1('perrine', 'Tu as vu ses pieds ? On dirait des pieds de prince !') : o1('perrine', 'Martin ne fait pas la tête. C\'est sa tête.') }),
      qqn('aubin', 'Aubin, le garde', [1290, 474], { dit: f => f('defense') ? o1('aubin', 'Le plus dangereux, ici, ce n\'est pas l\'ennemi. C\'est l\'escalier, la nuit, sans chandelle.') : o1('aubin', 'Te revoilà. Et avec le chien. Je tiens mon chapeau.') }),
      { id: 'martin', nom: 'Martin, l\'âne', im: 'ane', pos: f => f('sabots') ? [900, 480] : [330, 482], t: .8, d: f => DESSINS.ane({ longs: !f('sabots') }), dit: f => f('sabots') ? [['', 'Il te pousse doucement de la tête. Dans la langue des ânes, c\'est un grand discours.']] : [['', 'Il avance un pied, trébuche, et fait semblant de l\'avoir fait exprès.']] },
      endroit('fente', [700, 440], 60, 180, 'Une tour du mur', 'Trois mètres d\'épaisseur en bas. Par la fente, un garde te fait signe. On ne voit que sa main.', [740, 456]),
      endroit('porte', [1180, 440], 60, 160, 'La porte de la ville', 'On l\'ouvre au lever du soleil et on la ferme le soir. Tant pis pour ceux qui traînent !', [1210, 456]),
      endroit('grossetour', [1660, 420], 100, 300, 'La grosse tour du Louvre', 'Ronde, énorme, entourée d\'eau. Le roi y garde ses trésors, ses parchemins, et parfois ses prisonniers.', [1610, 482]),
      chose('oies', 'oie', [1960, 480], .6, 'Une oie de garde', 'Elle fait plus de bruit que dix soldats. La nuit, personne ne passe sans qu\'elle le raconte à tout le quartier.'),
      aPrendre('rape', 'ciseau', [1420, 536], .5, 'Un outil pour la corne'), aPrendre('paille', 'foin', [980, 540], .5, 'De la paille sèche'),
      tresor('enseigne', 'enseigne', [2150, 536], .32, 'Une enseigne de pèlerin', 'Une petite broche d\'étain. Les voyageurs la cousaient sur leur chapeau, pour montrer jusqu\'où ils avaient marché.'), laPerle()
    ],
    quetes: [
      { id: 'tourdumur', but: 'Longe le mur jusqu\'au château', voir: ['fente', 'porte', 'grossetour'], apres: [['', 'Le mur, la porte, la grosse tour. Même les pigeons ont l\'air de demander la permission.']] },
      { id: 'soinane', qui: 'perrine', but: 'Perrine a un souci avec son âne', but2: 'Trouve un outil pour la corne et de la paille', retour: 'Rapporte tout à Perrine', si: ['tourdumur'], prendre: ['rape', 'paille'], avant: o1('perrine', 'Tu es l\'apprentie de Garin ? Alors regarde Martin. Il tombe tout le temps.', 'Trouve de quoi couper la corne, et de la paille bien sèche. Moi, je lui parle. Il aime qu\'on lui parle.'), encore: o1('perrine', 'Pas encore tout ! Je lui raconte la fin de l\'histoire du renard, en attendant.'), apres: o1('perrine', 'Bon. Il t\'écoute. Enfin, une oreille t\'écoute. L\'autre pense à autre chose.') },
      { id: 'sabots', qui: 'martin', but: 'Examine Martin, l\'âne', si: ['soinane'], ep: 1, apres: [['perrine', 'C\'est ma faute ? Je ne savais pas qu\'il fallait les couper.'], { id: 'perrine', choix: [['Maintenant, tu le sais.', [['perrine', 'Oui. Et je le dirai aux autres. Il y a onze ânes, au chantier.']], 'savoir'], ['Tu l\'as amené, c\'est le plus important.', [['perrine', 'Mon père disait : « ça passera ». Moi, je voyais bien que non.']], 'courage']] }] },
      { id: 'defense', qui: 'aubin', but: 'Aubin fait visiter le château', si: ['tourdumur'], ep: 1, avant: o1('aubin', 'Imagine que tu veux prendre le Louvre. Vas-y, essaie. Je te regarde.') },
      { id: 'tours', qui: 'aubin', but: 'Aide Aubin à compter ses gardes', si: ['defense'], ep: 1, avant: o1('aubin', 'Chaque fois que je compte les tours, je me trompe d\'une. Toujours d\'une. Ça me rend fou.'), apres: o1('aubin', 'Le bout ! J\'oubliais la tour du bout ! Dix ans de ma vie !') },
      { id: 'rues', qui: 'perrine', but: 'Demande à Perrine pourquoi le sol est si dur', si: ['sabots'], ep: 1, avant: o1('perrine', 'Avant, ici, on marchait dans la boue jusqu\'aux genoux. Et ça sentait… Tu veux vraiment savoir ?') },
      { id: 'ombre', qui: 'perrine', but: 'Perrine a une ruse pour mesurer les tours', si: ['rues'], ep: 1, avant: o1('perrine', 'Mon père dit qu\'on ne peut pas mesurer la tour sans grimper dessus. Moi, je dis que si.', 'J\'ai un bâton. Et le soleil.') },
      { id: 'facade', qui: 'perrine', but: 'Regarde le dessin de Perrine', si: ['ombre'], ep: 1, avant: o1('perrine', 'Je dessine sur des morceaux d\'ardoise. Celui-là s\'est cassé en deux. Tu me refais la moitié ?') },
      { id: 'adjectifs', qui: 'aubin', but: 'Aubin écrit un rapport pour le roi', si: ['tours'], ep: 1, avant: o1('aubin', 'Le roi veut des nouvelles du mur. Toutes les semaines ! Il a grandi, tu crois, le mur ?') },
      { id: 'forteresse', qui: 'aubin', but: 'Il manque un mot au rapport d\'Aubin', si: ['adjectifs'], ep: 1, avant: o1('aubin', 'Un beau mot, pour finir. Un mot avec des tours dedans.') },
      { id: 'anglais', qui: 'perle', but: 'Une lueur t\'appelle, près de l\'eau', la: [1860, 510], si: ['facade', 'forteresse'], ep: 1, avant: o1('ines', 'Emma veut des mots pour son film. Et elle veut des chevaliers. Beaucoup de chevaliers.') },
      { id: 'gardes', qui: 'perle', but: 'Écoute encore la perle', la: [1860, 510], si: ['anglais'], ep: 1, avant: o1('ines', 'Il ne reste que le pied de la tour. Dis-moi ce que l\'on voyait d\'en haut.') }
    ]
  },

  /* ---------- 17. Notre-Dame ---------- */
  cathedrale: {
    l: 2100, depart: [150, 510], feu: [1800, 520], ciel: ['#8dc4de', '#fdf0d0'], son: 'village', habit: COTTE, chien: compagnon, motSoir: 'Les marteaux se taisent. Perrine t\'attend près du feu.',
    loin: () => nuages(2100, 80, 170, 16) + rueParis(2100, 404, 5, .48),
    mi: () => rueParis(2100, 424, 19, .6, x => x > 520 && x < 1020),
    sol: () => terreBattue(2100, '#dccfac', '#c6b78e') + placer(DESSINS.notreDame(), 1000, 442, 1.22) + batir([['grueRoue', 1420, 444, 1.12], ['chaumiere', 420, 442, 1]]) + [[1560, 470], [1610, 474], [1584, 446], [640, 462], [692, 466]].map(([x, y]) => rect(x, y - 24, 46, 26, 2, CALCAIRE) + trait(`M${x + 4} ${y - 12}h38`, JOINT, 2)).join('') + placer(DESSINS.mortier(), 1900, 456, .8),
    devant: () => '',
    acteurs: [
      qqn('perrine', 'Perrine', [540, 470], { dit: f => f('pluie') ? o1('perrine', 'Un jour, j\'en ferai une. Pas un monstre. Quelqu\'un de gentil, qui crache quand même.') : o1('perrine', 'Attention à ta tête. Attention à tes pieds. Attention à tout, en fait.') }),
      qqn('eudes', 'Maître Eudes, le chef du chantier', [1240, 470], { dit: f => f('passe') ? o1('eudes', 'Je ne verrai pas les tours finies. Ce n\'est pas grave. Quelqu\'un les verra.') : o1('eudes', 'Une pierre mal posée aujourd\'hui, c\'est un mur qui tombe dans cent ans. Alors on vérifie.') }),
      { id: 'platre', nom: 'Un chat qui secoue ses pattes', im: 'chatChantier', pos: [1820, 512], t: .56, d: f => DESSINS.chatChantier(f('platre') ? { dort: 1 } : { chaux: 1 }), dit: f => f('platre') ? [['', 'Plâtre dort sur le manteau de Maître Eudes. Maître Eudes a froid, mais il ne dit rien.']] : [['', 'Il lève une patte, puis l\'autre. Il miaule tout bas.']] },
      endroit('portail', [1000, 440], 70, 130, 'Le grand portail', 'Des dizaines de personnages de pierre. Ceux qui ne savent pas lire y lisent des histoires.', [980, 456]),
      endroit('verriere', [1010, 260], 70, 80, 'La rose', 'Une fenêtre ronde, de presque dix mètres de large. Quand le soleil la traverse, le sol change de couleur.', [1060, 456]),
      endroit('roue', [1420, 440], 80, 170, 'La grue à roue', 'Quelqu\'un marche dedans, comme un écureuil. Grâce à la roue, un homme seul soulève des blocs énormes.', [1390, 460]),
      endroit('loge', [420, 440], 90, 130, 'La loge des tailleurs', 'On y range les outils, on y mange, on s\'y chauffe l\'hiver. Et on y discute, surtout.', [420, 456]),
      chose('chaufour', 'mortier', [1960, 470], .8, 'Le tas de chaux', 'Une poudre toute blanche, l\'air de rien. N\'y touche pas : elle brûle la peau.'),
      aPrendre('eauclaire', 'seauEau', [260, 536], .5, 'De l\'eau claire'), aPrendre('gants', 'gant', [1660, 540], .46, 'Des gants de cuir'), aPrendre('brosseche', 'brosse', [1120, 540], .46, 'Une brosse sèche'),
      tresor('carreau', 'carreauVerni', [2060, 540], .32, 'Un carreau de terre cuite', 'Un lion jaune sur fond rouge. On en couvrait le sol des églises et des châteaux.'), laPerle()
    ],
    quetes: [
      { id: 'chantier', but: 'Découvre le chantier', voir: ['loge', 'portail', 'verriere', 'roue'], apres: [['', 'Tout le monde sait quoi faire. On dirait une fourmilière, mais avec des marteaux.']] },
      { id: 'metiers', qui: 'eudes', but: 'Présente-toi à Maître Eudes', si: ['chantier'], ep: 1, avant: o1('eudes', 'Tu veux entrer sur mon chantier ? Alors dis-moi qui fait quoi.') },
      { id: 'pluie', qui: 'perrine', but: 'Perrine te montre une bête de pierre', si: ['chantier'], ep: 1 },
      { id: 'charrettes', qui: 'eudes', but: 'Compte les blocs avec Maître Eudes', si: ['metiers'], ep: 1, avant: o1('eudes', 'L\'évêque me demande toujours la même chose : « Quand ? »', 'J\'aimerais bien lui répondre, pour une fois.') },
      { id: 'platreseau', qui: 'platre', but: '{chien} aboie près du tas de chaux', but2: 'Trouve des gants, une brosse et de l\'eau', retour: 'Reviens vite vers le chat', si: ['charrettes', 'pluie'], prendre: ['gants', 'brosseche', 'eauclaire'], avant: [['', 'Un chat gris, les pattes toutes blanches. Il voudrait se lécher.'], ['eudes', 'Plâtre ! Il a traversé la chaux ! Ne le touche pas à mains nues. Trouve des gants, une brosse et de l\'eau.']], encore: o1('eudes', 'Il faut les trois. Les gants d\'abord : je tiens à tes mains.'), apres: o1('eudes', 'Je le tiens. Réfléchis avant de faire. L\'ordre compte.') },
      { id: 'platre', qui: 'platre', but: 'Soigne Plâtre, le chat du chantier', si: ['platreseau'], ep: 1, apres: [['', 'Plâtre est rincé, essuyé, et très vexé. Il s\'installe sur les genoux de Maître Eudes et n\'en bouge plus.'], ['eudes', 'J\'ai du travail, moi. … Bon. Cinq minutes.']] },
      { id: 'chaux', qui: 'eudes', but: 'Maître Eudes explique la chaux', si: ['platre'], ep: 1, avant: o1('eudes', 'Puisque cette poudre t\'a fait peur, il faut la connaître. On a toujours moins peur de ce que l\'on comprend.') },
      { id: 'passe', qui: 'eudes', but: 'Écoute l\'histoire de la cathédrale', si: ['chaux'], ep: 1, avant: o1('eudes', 'Mon premier maître avait connu l\'évêque Maurice. Il racontait cela le soir, à la loge.'), apres: [{ id: 'eudes', choix: [['Ce doit être triste, de ne pas voir la fin.', [['eudes', 'Non. Quand tu plantes un chêne, tu penses à ton ombre, ou à celle des autres ?']], 'triste'], ['Vous aurez quand même construit une cathédrale !', [['eudes', 'Un petit morceau. Mais sans mon petit morceau, il y aurait un trou.']], 'fier']] }] },
      { id: 'rose', qui: 'eudes', but: 'Le verrier a besoin d\'aide pour la petite rose', si: ['passe'], ep: 1, avant: o1('eudes', 'Mon maître verrier a cassé ses lunettes… Ah non, ça n\'existe pas encore. Disons qu\'il voit mal.', 'Prends la commande. Et compte bien : le verre bleu coûte une fortune.') },
      { id: 'cathedrale', qui: 'perrine', but: 'Écris un mot pour Perrine', si: ['rose'], ep: 1, avant: o1('perrine', 'Je sais écrire deux mots : Perrine, et Martin. J\'en voudrais un troisième. Un grand.') },
      { id: 'chant', qui: 'perle', but: 'On entend une flûte, près du portail', la: [860, 500], si: ['cathedrale'], ep: 1, avant: [['', 'Une voix, puis deux, puis trois. Elles ne chantent pas la même chose, et pourtant elles vont ensemble.']] },
      { id: 'tailleurs', qui: 'perle', but: 'Écoute encore la perle', la: [860, 500], si: ['chant'], ep: 1, avant: o1('ines', 'Personne n\'a noté le nom des tailleurs. Écris au moins ce qu\'ils faisaient.') }
    ]
  },

  /* ---------- 18. Les Halles ---------- */
  halles: {
    l: 2000, depart: [150, 510], feu: [1760, 520], ciel: ['#90c6dd', '#fcebc6'], son: 'village', habit: COTTE, chien: compagnon, motSoir: 'On range les étals. Agnès t\'a gardé une galette, près du feu.',
    loin: () => nuages(2000, 80, 170, 22) + rueParis(2000, 404, 7, .5),
    mi: () => rueParis(2000, 426, 23, .64, x => x > 380 && x < 880),
    sol: () => dallage(2000, '#d3c8ad', '#b9ad8e') + placer(DESSINS.halle(), 700, 444, 1.36) + batir([['etalHalle', 1180, 446, 1.25, { i: 1 }], ['etalHalle', 1480, 446, 1.25, { i: 2 }], ['colombage', 1800, 446, 1.35], ['colombage', 190, 446, 1.3, { c: '#e6d3ac', t: '#6b7a8c' }]]),
    acteurs: [
      qqn('agnes', 'Agnès, la marchande', [1080, 470], { dit: f => f('pesee') ? o1('agnes', 'Quatre poids, et tout Paris tient dans ma balance.') : o1('agnes', 'Regarder, c\'est gratuit. Sentir aussi. Goûter, ça dépend de ta tête.') }),
      qqn('garin', 'Maître Garin', [420, 470], { dit: f => f('monnaie') ? o1('garin', 'Mes chevaux auront de plus beaux manteaux que moi. C\'est normal.') : o1('garin', 'Je déteste le marché. Trop de gens, pas assez de chevaux.') }),
      { id: 'rousse', nom: 'Rousse, la poule', im: 'pouleHalles', pos: [1330, 506], t: .56, d: f => DESSINS.pouleHalles(f('rousse') ? {} : { gale: 1 }), dit: f => f('rousse') ? [['', 'Ses pattes brillent d\'huile. Elle marche avec beaucoup de dignité.']] : [['', 'Elle gratte ses pattes l\'une contre l\'autre, sans arrêt.']] },
      endroit('halle', [700, 440], 170, 180, 'La grande halle', 'Un immense toit, et tout Paris dessous. Le soir, on ferme les portes à clé.', [760, 456]),
      endroit('etaldrap', [1480, 440], 80, 130, 'L\'étal des couleurs', 'Des poudres pour teindre : la garance pour le rouge, le pastel pour le bleu, la gaude pour le jaune. Trois plantes !', [1530, 456]),
      endroit('maison', [1800, 440], 70, 200, 'La maison du changeur', 'Il échange les monnaies de tous les pays. Il pèse, il gratte, il mord même les pièces.', [1760, 456]),
      chose('oie2', 'oie', [940, 494], .56, 'Une oie à vendre', 'Elle regarde les acheteurs comme si c\'était elle qui choisissait.'),
      aPrendre('huilenoix', 'huile', [1640, 536], .46, 'De l\'huile'), aPrendre('drap', 'tissu', [560, 536], .46, 'Un rouleau de drap'), aPrendre('safran', 'epices', [1230, 542], .4, 'Un sachet d\'épices'),
      tresor('noix', 'noix', [1950, 538], .3, 'Une coquille de noix', 'Quelqu\'un l\'a vidée, polie et refermée. Dedans, il y a une toute petite prière écrite sur du parchemin.'), laPerle()
    ],
    quetes: [
      { id: 'marche', but: 'Fais le tour du marché', voir: ['halle', 'etaldrap', 'maison'], apres: [['', 'Ça crie, ça sent, ça brille. {chien} a déjà trouvé trois amis et un os.']] },
      { id: 'marchands', qui: 'agnes', but: 'Regarde l\'étal d\'Agnès', si: ['marche'], ep: 1, avant: o1('agnes', 'Ce grain de poivre a plus voyagé que toi. Enfin… je crois. Pourquoi souris-tu ?') },
      { id: 'liste', qui: 'garin', but: 'Garin a une liste de courses', but2: 'Trouve l\'huile, le drap et les épices', retour: 'Rapporte les courses à Garin', si: ['marche'], prendre: ['huilenoix', 'drap', 'safran'], avant: o1('garin', 'De l\'huile pour les sabots. Du drap pour les couvertures. Des épices pour… ça ne te regarde pas.'), encore: o1('garin', 'Il en manque. Dépêche-toi, une dame vient de me demander si j\'étais à vendre.'), apres: o1('garin', 'Les épices ? C\'est pour mes biscuits. Un maréchal a le droit d\'aimer les biscuits.') },
      { id: 'monnaie', qui: 'garin', but: 'Calcule le prix du drap pour Garin', si: ['liste'], ep: 1, avant: o1('garin', 'Des livres, des sous, des deniers… Qui a inventé ça ? Quelqu\'un qui n\'aimait pas les gens.') },
      { id: 'pesee', qui: 'agnes', but: 'Agnès te confie sa balance', si: ['marchands'], ep: 1, avant: o1('agnes', 'On m\'a volé tous mes poids, sauf quatre. Le voleur croyait m\'empêcher de travailler.', 'Il ne savait pas compter.') },
      { id: 'plantes', qui: 'agnes', but: 'Sens les épices d\'Agnès', si: ['pesee'], ep: 1, avant: o1('agnes', 'Ferme les yeux. Ouvre le nez. Et dis-moi : c\'est une fleur, une graine ou une racine ?') },
      { id: 'rousse', qui: 'rousse', but: 'La poule d\'Agnès se gratte. Examine-la', si: ['plantes', 'monnaie'], ep: 1, avant: o1('agnes', 'Rousse pond un œuf par jour depuis deux ans. Depuis un mois, elle ne pense qu\'à ses pattes.'), apres: [{ id: 'agnes', choix: [['Il faudra nettoyer le perchoir chaque semaine.', [['agnes', 'Chaque semaine ! Bon. Elle, au moins, elle me remerciera en œufs.']], 'soin'], ['Elle est très courageuse, votre poule.', [['agnes', 'Elle a tenu tête à un chien, un voleur et ma belle-mère. Alors oui.']], 'brave']] }] },
      { id: 'regles', qui: 'agnes', but: 'Agnès est en colère contre un voisin', si: ['rousse'], ep: 1, avant: o1('agnes', 'Tu vois cet homme, là-bas, avec son grand sourire ? Soulève son poids. Discrètement.') },
      { id: 'homophones', qui: 'agnes', but: 'Aide Agnès à écrire à son frère', si: ['regles'], ep: 1, avant: o1('agnes', 'Mon frère est maître d\'école. Si je fais une faute, il me la renvoie. Entourée.') },
      { id: 'marchandise', qui: 'garin', but: 'Garin a perdu le mot de l\'étiquette', si: ['rousse'], ep: 1, avant: o1('garin', 'Il faut une étiquette sur le paquet. J\'avais écrit « trucs ». Agnès a ri pendant une heure.') },
      { id: 'poivre', qui: 'perle', but: 'Une lueur t\'appelle, près de la maison', la: [1680, 510], si: ['homophones', 'marchandise'], ep: 1, avant: o1('ines', 'Je suis dans la gare des Halles, sous la terre. Il y a un monde fou ! Et toi, que vois-tu ?') }
    ]
  },

  /* ---------- 19. La route de Senlis ---------- */
  bailli: {
    l: 2400, depart: [150, 510], feu: [2160, 520], ciel: ['#7fc0e2', '#fef3d0'], son: 'grillons', habit: COTTE, chien: compagnon, motSoir: 'Les moissonneurs chantent. Louis a demandé à dormir près de votre feu.',
    loin: () => rond(600, 90, 32, '#fbe28a', NU) + nuages(2400, 90, 180, 27) + collines(2400, 386, 40, 380, '#a9bf7e', 5) + forme('M1300 388Q1500 370 1720 388Z', '#e2c465', NU),
    mi: () => collines(2400, 404, 26, 300, '#9ab46c', 9) + semis(12, 2400, 408, 416, 4, (x, y, i) => i % 3 ? placer(DESSINS.chene(), x, y, .42) : placer(DESSINS.peuplier(), x, y, .5)),
    sol: () => plaine(2400, 418, '#b9c47c', '#a3b066') + semis(30, 760, 440, 462, 3, (x, y) => placer(DESSINS.ble(), 860 + x, y, 1.05)) + batir([['chaumiere', 360, 442, 1.25], ['chaumiere', 620, 440, 1.05], ['moulinEau', 1960, 442, 1.2], ['chene', 1700, 446, 1.5]]) + forme('M-20 486Q600 472 1200 488T2420 484V540Q1800 552 1200 542T-20 540Z', '#dcc897', NU) + trait('M-20 500Q600 488 1200 502T2420 498M-20 526Q600 516 1200 530T2420 526', '#c4ad78', 4),
    devant: () => semis(16, 2700, 636, 660, 8, (x, y) => placer(DESSINS.ble(), x, y, 1.8)),
    murs: [{ x: 1480, si: ['royaume'], dit: o1('garin', 'Doucement. Avant d\'aller plus loin, sache chez qui tu marches.') }],
    acteurs: [
      qqn('garin', 'Maître Garin', [240, 470], { pos: f => f('eclair') ? [2060, 474] : [240, 470], dit: f => f('itineraire') ? o1('garin', 'Neige connaît la route. Moi aussi. Mais elle, elle ne se vante pas.') : o1('garin', 'Je l\'ai vu enfant, ce roi. Il montait déjà trop vite.') }),
      qqn('thibaud', 'Thibaud, le bailli', [760, 470], { dit: f => f('redevance') ? o1('thibaud', 'Je suis les yeux et les oreilles du roi. Et ses pieds, surtout. J\'ai fait trente lieues cette semaine.') : o1('thibaud', 'Ne parle pas, je compte. Voilà. J\'ai perdu.') }),
      qqn('louis', 'Un garçon tout seul', [1600, 480], { t: .54, dit: f => f('futur') ? o1('louis', 'Éclair t\'aime bien. Il ne mord presque plus.') : o1('louis', 'Chut. Il a peur. … Lui, pas moi.') }),
      { id: 'eclair', nom: 'Un faucon', im: 'faucon', pos: [1840, 496], t: .54, si: f => !f('vol'), d: f => DESSINS.faucon(f('eclair') ? { repare: 1 } : { casse: 1 }), dit: f => f('eclair') ? [['', 'Il se lisse les plumes, une par une. La neuve aussi.']] : [['', 'Il te fixe de son œil doré. Une plume pend de travers.']] },
      endroit('village', [360, 440], 100, 150, 'Le village', 'Des murs de terre, des toits de paille. Tout le monde est aux champs, même les enfants.', [380, 458]),
      endroit('moisson', [1160, 440], 150, 60, 'La moisson', 'On coupe le blé à la faucille, tige après tige. L\'année prochaine, ce champ se reposera.', [1160, 474]),
      endroit('moulin', [1980, 440], 100, 150, 'Le moulin', 'La rivière pousse la roue, la roue tourne la meule, la meule écrase le grain. L\'eau travaille toute la nuit.', [1930, 458]),
      aPrendre('plumemue', 'plumeFaucon', [1330, 536], .44, 'Une plume de faucon tombée'), aPrendre('gantcuir', 'gant', [2280, 532], .46, 'Un gant de fauconnier'), aPrendre('tige', 'stylet', [900, 538], .5, 'Une fine tige de métal'),
      tresor('bouton', 'boutonBronze', [2360, 540], .34, 'Un bouton de bronze', 'Une fleur de lis, usée à force d\'être touchée. Il est tombé d\'un manteau bien riche, il y a longtemps.'), laPerle()
    ],
    quetes: [
      { id: 'entree', but: 'Traverse le village', voir: ['village', 'moisson'], apres: [['', 'Une vieille femme te tend un morceau de pain encore chaud. Personne ne parle fort, aujourd\'hui.']] },
      { id: 'royaume', qui: 'garin', but: 'Demande à Garin jusqu\'où va le royaume', si: ['entree'], ep: 1, avant: o1('garin', 'Quand j\'étais jeune, les terres du roi, on les traversait en quelques jours. Aujourd\'hui… regarde.'), apres: [{ id: 'roi', choix: [['Vous l\'aimiez bien, le roi Philippe ?', [['garin', 'Il m\'a appelé par mon nom, une fois. En quarante ans. Je m\'en souviens encore.']], 'nom'], ['Que va devenir le royaume ?', [['garin', 'Son fils sera sacré. Et les chevaux mangeront demain matin, comme hier. C\'est rassurant, un cheval.']], 'suite']] }] },
      { id: 'redevance', qui: 'thibaud', but: 'Un homme compte des pièces, près du village', si: ['entree'], ep: 1, avant: o1('thibaud', 'Thibaud, bailli du roi. Enfin, du nouveau roi. Je dois envoyer les comptes à Paris, et mes doigts ne suffisent plus.') },
      { id: 'commun', qui: 'thibaud', but: 'Demande à Thibaud à quoi sert l\'impôt', si: ['redevance'], ep: 1, avant: o1('thibaud', 'Personne n\'aime me voir arriver. Pourtant, qui a réparé ce pont ? Hein ?', 'Et chez toi, à quoi sert l\'argent de tous ?') },
      { id: 'outilsplume', qui: 'louis', but: 'Un garçon est assis tout seul, sous le chêne', but2: 'Trouve une plume, une tige et un gant', retour: 'Rapporte tout au garçon', si: ['royaume'], prendre: ['plumemue', 'tige', 'gantcuir'], avant: [['louis', 'Mon faucon est tombé. Il s\'appelle Éclair. Tu sais soigner les oiseaux ?'], ['louis', 'J\'ai perdu les plumes qu\'il avait laissées l\'an dernier. Et mon gant. Et… un peu tout, aujourd\'hui.']], encore: o1('louis', 'Il en manque encore. Je reste avec lui. Je lui raconte où tu es.'), apres: o1('louis', 'Tu as tout trouvé ! Moi, je n\'ai pas bougé. Je crois qu\'il a moins peur quand je suis là.') },
      { id: 'eclair', qui: 'eclair', but: 'Examine Éclair, le faucon', si: ['outilsplume'], ep: 1, apres: [['louis', 'Mon grand-père vient de mourir. Tout le monde parle de couronne. Personne ne parle de lui.'], { id: 'louis', choix: [['Raconte-moi quelque chose sur lui.', [['louis', 'Il perdait aux échecs contre moi. Exprès. Il croyait que je ne le voyais pas.'], ['', 'Il rit. Puis il s\'essuie le nez dans sa belle manche bleue.']], 'raconte'], ['Tu ne dis rien, et tu t\'assois près de lui.', [['', 'Le vent fait des vagues dans le blé. {chien} pose sa tête sur les genoux du garçon.'], ['louis', '… Merci.']], 'silence']] }] },
      { id: 'rapaces', qui: 'louis', but: 'Louis veut te parler des rapaces', si: ['eclair'], ep: 1, avant: o1('louis', 'Au fait, je m\'appelle Louis. J\'ai neuf ans. Je sais tout sur les faucons. Vas-y, demande !') },
      { id: 'bataille', qui: 'thibaud', but: 'Thibaud raconte Bouvines', si: ['commun', 'eclair'], ep: 1, avant: o1('thibaud', 'J\'y étais. Enfin, pas tout devant. Assez loin, même. Mais j\'ai bien entendu !') },
      { id: 'itineraire', qui: 'garin', but: 'Prépare la route de Reims avec Garin', si: ['rapaces', 'bataille'], ep: 1, avant: o1('garin', 'On nous attend à Reims. Tous les chevaux. La plus petite route, s\'il te plaît : mes genoux comptent aussi les kilomètres.') },
      { id: 'futur', qui: 'louis', but: 'Louis regarde l\'horizon', si: ['itineraire'], ep: 1, avant: o1('louis', 'Tu imagines ce que tu feras, plus tard ? Moi, tout le monde l\'a déjà imaginé à ma place.') },
      { id: 'seigneur', qui: 'thibaud', but: 'Thibaud finit sa lettre', si: ['itineraire'], ep: 1, avant: o1('thibaud', 'J\'écris au… comment dit-on, déjà ? Celui qui possède le château, sur la colline. Un mot plein de lettres.') },
      { id: 'vol', qui: 'perle', but: 'Une lueur t\'appelle, près du moulin', la: [2160, 500], si: ['futur', 'seigneur'], ep: 1, avant: o1('ines', 'J\'entends du vent. Et un oiseau ? Décris-le-moi !') }
    ]
  },

  /* ---------- 20. Reims, le jour du sacre ---------- */
  sacre: {
    l: 2200, depart: [150, 510], feu: [1960, 520], ciel: ['#74bbe2', '#fff2cb'], son: 'village', habit: COTTE, chien: compagnon, motSoir: 'La fête commence. Mais tu as trois amis à saluer, près du feu.',
    loin: () => rond(420, 84, 32, '#fbe28a', NU) + nuages(2200, 80, 160, 33) + collines(2200, 392, 30, 320, '#adc184', 6) + rueParis(2200, 408, 9, .5),
    mi: () => rueParis(2200, 426, 14, .62, x => x > 480 && x < 960) + fois(12, i => lis(100 + i * 180, 300 + i % 2 * 12, .5)),
    sol: () => dallage(2200, '#dccfae', '#c3b48c') + placer(DESSINS.reims(), 940, 444, 1.5) + batir([['pavillon', 300, 446, 1.25], ['pavillon', 1430, 446, 1.35, { c: '#a5432c' }], ['pavillon', 1720, 446, 1.1], ['colombage', 2060, 446, 1.35]]) + trait('M-20 344Q150 384 320 344T660 344T1000 260T1340 344T1680 344T2020 344T2240 344', '#8a6242', 3) + fois(24, i => { const x = 20 + i * 92; return x > 660 && x < 1240 ? '' : forme(`M${x - 11} ${352 + (i % 2) * 8}h22l-11 24z`, ['#2f5f9e', '#e6bf57', '#a5432c'][i % 3], 'stroke-width="2.2"'); }),
    acteurs: [
      qqn('perrine', 'Perrine', [560, 472], { dit: f => f('couronne') ? o1('perrine', 'Il reste ici. Enfin, là-bas. Tout en haut. Tu comprendras.') : o1('perrine', 'Maître Eudes compare les échafaudages. Il dit que les nôtres sont mieux. Il dit toujours ça.') }),
      qqn('garin', 'Maître Garin', [1240, 472], { dit: f => f('abreuver') ? o1('garin', 'Huit cents seaux. Mes bras te remercient de les avoir prévenus.') : o1('garin', 'Trois cents chevaux, et un seul puits. Le roi pense à tout, sauf à ça.') }),
      qqn('dameblanche', 'Dame Blanche, la mère de Louis', [760, 470], { dit: f => f('reine') ? o1('dameblanche', 'On me regarde comme une étrangère. Bientôt, on m\'écoutera.') : o1('dameblanche', 'Tu es l\'amie du faucon. Mon fils ne parle que de toi.') }),
      qqn('louis', 'Louis', [1560, 482], { t: .54, dit: f => f('biscuit') ? o1('louis', 'J\'ai dit non à Biscuit. Il m\'a regardé avec ses grands yeux. J\'ai dit non quand même !') : o1('louis', 'C\'est à cause de moi. Je suis sûr que c\'est à cause de moi.') }),
      { id: 'biscuit', nom: 'Biscuit, le poney', im: 'poney', pos: [1760, 484], t: .74, d: f => DESSINS.poney(f('biscuit') ? { gueri: 1 } : {}), dit: f => f('biscuit') ? [['', 'Les pieds dans l\'eau fraîche, il soupire d\'aise.']] : [['', 'Il ne bouge pas. Il se penche en arrière, comme pour s\'asseoir.']] },
      endroit('nef', [940, 440], 130, 220, 'La cathédrale', 'Des murs tout neufs, et des échafaudages partout. On a tendu des tissus pour cacher les trous.', [900, 458]),
      endroit('tentes', [1430, 440], 90, 160, 'Les tentes des seigneurs', 'Chacun a mis ses couleurs. C\'est à celui qui aura la plus grande, la plus haute, la plus rouge.', [1400, 458]),
      chose('bannieres', 'banniere', [330, 466], .8, 'La bannière du roi', 'Des fleurs de lis d\'or sur un fond bleu. On la reconnaît de très loin.'),
      aPrendre('fil', 'aiguille', [180, 538], .44, 'Du fil d\'or et une aiguille'), aPrendre('drapbleu', 'tissu', [2000, 536], .46, 'Du drap bleu'),
      tresor('sifflet', 'sifflet', [2150, 540], .36, 'Un sifflet en terre cuite', 'Un jouet d\'enfant. Souffle : il marche encore. {chien} n\'est pas content.'), laPerle()
    ],
    quetes: [
      { id: 'arrivee', but: 'Découvre Reims en fête', voir: ['bannieres', 'nef', 'tentes'], apres: [['', 'Une trompette sonne faux. Tout le monde rit, même les évêques.']] },
      { id: 'objets', qui: 'dameblanche', but: 'Une dame te fait signe, devant la cathédrale', si: ['arrivee'], ep: 1, avant: o1('dameblanche', 'Approche. Je suis Blanche. Dans une heure, je serai reine, et j\'ai les mains gelées. En plein mois d\'août !', 'Parlons d\'autre chose. Sais-tu à quoi servent tous ces objets ?') },
      { id: 'abreuver', qui: 'garin', but: 'Garin cherche de l\'eau pour les chevaux', si: ['arrivee'], ep: 1, avant: o1('garin', 'La fête, la fête… Et qui donne à boire aux chevaux ? Personne n\'y a pensé.') },
      { id: 'biscuit', qui: 'biscuit', but: 'Louis t\'appelle : Biscuit ne bouge plus', si: ['objets', 'abreuver'], ep: 1, avant: [['louis', 'Il avait l\'air triste, sur la route. Alors je lui ai donné mon gâteau. Et celui de ma sœur. Et de l\'orge. Beaucoup d\'orge.']], apres: [['louis', 'Je voulais juste qu\'il soit content.'], { id: 'poney', choix: [['Tu l\'aimes. Maintenant, tu sais comment l\'aider.', [['louis', 'Lui dire non, c\'est l\'aider ? C\'est difficile, d\'aimer quelqu\'un.']], 'aimer'], ['Tout le monde se trompe. Tu as appelé à l\'aide.', [['louis', 'Mon père dit qu\'un roi ne se trompe pas.'], ['garin', 'Alors il ne connaît pas assez de chevaux, votre père.']], 'erreur']] }] },
      { id: 'invariables', qui: 'louis', but: 'Aide Louis à écrire sa lettre', si: ['biscuit'], ep: 1, avant: o1('louis', 'Mon maître dit que ces mots-là ne changent jamais. C\'est reposant.') },
      { id: 'couverture', qui: 'dameblanche', but: 'Dame Blanche prépare une surprise', but2: 'Trouve du drap bleu et du fil d\'or', retour: 'Rapporte tout à Dame Blanche', si: ['biscuit'], prendre: ['drapbleu', 'fil'], avant: o1('dameblanche', 'Mon fils ne pourra pas défiler sur Biscuit. Il fait semblant que ce n\'est rien.', 'Brodons une couverture pour ce poney. Il faut du drap bleu et du fil d\'or.'), encore: o1('dameblanche', 'Il en manque. Fais vite : on va bientôt me mettre une couronne sur la tête.'), apres: o1('dameblanche', 'Parfait. Je tiens le tissu, tu tiens l\'aiguille. Une reine peut bien tenir un tissu.') },
      { id: 'broder', qui: 'dameblanche', but: 'Brode la fleur de lis', si: ['couverture'], ep: 1 },
      { id: 'reine', qui: 'dameblanche', but: 'Écoute Dame Blanche', si: ['broder'], ep: 1, avant: o1('dameblanche', 'Ma grand-mère Aliénor est venue me chercher en Espagne. Elle avait presque quatre-vingts ans. À cheval !', 'Elle m\'a dit : « On ne te demandera pas si tu es prête. Sois-le. »') },
      { id: 'republique', qui: 'louis', but: 'Louis te demande comment c\'est, chez toi', si: ['invariables'], ep: 1, avant: o1('louis', 'Chez toi, ton roi, il est gentil ?'), apres: o1('louis', 'Vous choisissez ? Tout le monde choisit ? … Et si les gens se trompent ?', 'Ah. On recommence. C\'est bien, ça.') },
      { id: 'couronne', qui: 'perrine', but: 'Perrine t\'attend devant le portail', si: ['reine', 'republique'], ep: 1, avant: o1('perrine', 'Ça commence ! Tu la vois ? Elle brille ! Écris-moi le mot, vite, je veux le graver.'), apres: [['', 'Le silence tombe sur la place. Puis un cri, énorme, qui sort de toutes les bouches à la fois : « Vive le roi ! »']] },
      { id: 'rois', qui: 'perle', but: 'Une lueur t\'appelle, près des tentes', la: [1300, 508], si: ['couronne'], ep: 1, avant: o1('ines', 'C\'est aujourd\'hui ? Tu y es vraiment ? Oh. … Aide-moi à ranger mes rois, je n\'arrive plus à réfléchir.') },
      { id: 'cloches', qui: 'perle', but: 'Écoute encore la perle', la: [1300, 508], si: ['rois'], ep: 1, avant: o1('ines', 'Qu\'est-ce que c\'est que ce bruit ? On dirait que le ciel sonne !') }
    ]
  }
});
