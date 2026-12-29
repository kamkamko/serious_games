/* Le Moyen Âge : les six lieux où l\'on marche. Mêmes règles que siecles-lieux.js. */
/* Un carré de plantes surélevé, entouré de planches. */
const planteBande = (x, y, l = 120, g = 1) => rect(x, y, l, 22, 3, '#8a6242') + fois(Math.floor(l / 19), i => ovale(x + 12 + i * 19, y - 5, 9, 13, ['#a9bd98', '#7f9a4e', '#93ab82'][(i + g) % 3], 'stroke-width="2.2"') + ((i + g) % 4 ? '' : rond(x + 12 + i * 19, y - 20, 4.5, '#8a6fc0', 'stroke-width="1.6"')));
/* Un mur de pierres blondes, avec ou sans fenêtres. */
const murBlond = (l, y0, y1, pas = 0) => rect(-20, y0, l + 40, y1 - y0, 0, OCRE, NU) + moellons(-20, y0, l + 40, y1 - y0, 34, OCREJOINT) + (pas ? fois(Math.floor(l / pas), i => plein(pas * .6 + i * pas, y1 - 96, 74, 150, '#bfe0ea') + trait(`M${pas * .6 + i * pas} ${y1 - 96}v-148m-37 80h74`, '#8a6242', 4)) : '');
const chaumes = (l, y, g, t = .5, c = '#c9bd85') => rect(-20, y - 1, l + 40, 40, 0, c, NU) + fois(Math.ceil(l / 330), i => placer(DESSINS.chaumiere(), 90 + i * 330 + alea(g + i) * 120, y, t * (.85 + alea(g * 2 + i) * .3)));
const neigeQuiTombe = (l, n, g) => semis(n, l, 30, 640, g, (x, y, i) => rond(x, y, 2 + i % 3, '#fff', NU));

Object.assign(MONDES, {
  /* ---------- 21. Le jardin de l\'abbaye ---------- */
  jardinabbaye: {
    l: 2100, depart: [160, 510], feu: [1760, 520], ciel: ['#9bcfe4', '#fdf1d2'], son: 'oiseaux', habit: BLIAUD, chien: compagnon, motSoir: 'Une cloche sonne, puis plus rien. Sœur Aldegonde a laissé une lampe à l\'infirmerie.',
    loin: () => nuages(2100, 80, 180, 41) + collines(2100, 388, 36, 330, '#b2c88a', 4),
    mi: () => collines(2100, 406, 22, 280, '#9dba72', 9) + semis(8, 2100, 408, 418, 6, (x, y) => placer(DESSINS.chene(), x, y, .4)),
    sol: () => plaine(2100, 422, '#b5c583', '#9fb36c') + placer(DESSINS.cloitre({ n: 9 }), 520, 446, 1.3) + batir([['egliseRomane', 330, 446, 1.35], ['infirmerie', 1420, 446, 1.3], ['rucheePaille', 1700, 456, 1.05], ['rucheePaille', 1790, 452, 1.05], ['chene', 1950, 448, 1.2]]) + [[1890, 330], [1926, 292], [1968, 300], [2010, 326], [1914, 356], [1960, 344], [1994, 362], [1940, 318]].map(([x, y], i) => rond(x, y, 8, i % 3 ? '#fdf3f2' : '#f3c9d2', 'stroke-width="2"') + rond(x, y, 2.6, '#e6bf57', NU)).join('') + [[620, 482, 150], [820, 482, 150], [1020, 482, 150], [700, 552, 170], [940, 552, 170]].map(([x, y, l], i) => planteBande(x, y, l, i)).join(''),
    devant: () => devantHerbes(2100, 5, '#7f9a4e'),
    acteurs: [
      qqn('aldegonde', 'Sœur Aldegonde, l\'infirmière', [1240, 470], { dit: f => f('herisson') ? o1('aldegonde', 'Je lui ai donné un nom : Piquant. Ce n\'est pas très malin, mais il ne s\'est pas plaint.') : o1('aldegonde', 'Je parle à mes plantes. Elles ne répondent pas, c\'est reposant.') }),
      qqn('mahaut', 'Une fille avec de l\'encre sur le nez', [470, 474], { t: .56, dit: f => f('abbaye') ? o1('mahaut', 'À bientôt, au scriptorium. Frotte tes pieds avant d\'entrer !') : o1('mahaut', 'Chut ! Officiellement, je suis en train de copier un psaume.') }),
      { id: 'piquant', nom: 'Un hérisson en plein soleil', im: 'herissonJardin', pos: f => f('herisson') ? [1560, 500] : [900, 526], t: .5, d: f => DESSINS.herissonJardin(f('herisson') ? {} : { faible: 1 }), si: f => f('remedes'), dit: f => f('herisson') ? [['', 'Un tas de feuilles qui ronfle. On ne le dérange pas.']] : [['', 'Une petite boule qui n\'est pas en boule. Quelque chose ne va pas.']] },
      endroit('eglisejardin', [330, 446], 130, 220, 'L\'église', 'Des murs épais, de petites fenêtres arrondies. À l\'intérieur, il fait frais comme dans une grotte.', [350, 458]),
      endroit('galerie', [860, 446], 200, 130, 'Le cloître', 'Des colonnes, deux par deux. Ici, on marche en rond pour réfléchir droit.', [860, 460]),
      endroit('maisonmalades', [1420, 446], 120, 170, 'L\'infirmerie', 'Trois lits, des draps propres et des bouquets secs au plafond. Ça sent la menthe et la fumée.', [1420, 460]),
      endroit('ruchers', [1745, 440], 90, 100, 'Les ruches', 'Des paniers de paille retournés, pleins de bourdonnements. Approche lentement, sans parler.', [1660, 474]),
      aPrendre('linge', 'tissu', [1130, 540], .46, 'Un linge épais'), aPrendre('caissebois', 'caisse', [240, 536], .46, 'Une caisse en bois'), aPrendre('feuilles', 'foin', [1900, 536], .46, 'De l\'herbe bien sèche'),
      tresor('cleabbaye', 'cle', [60, 538], .34, 'Une clé de fer', 'Très lourde, très usée. Elle ouvrait un coffre. Lequel ? Même Sœur Aldegonde a oublié.'), laPerle()
    ],
    quetes: [
      { id: 'visite', but: 'Découvre l\'abbaye', voir: ['eglisejardin', 'galerie', 'maisonmalades', 'ruchers'], apres: [['', 'Des murs, un jardin, des abeilles. On dirait un petit pays, avec son propre silence.']] },
      { id: 'plan', qui: 'aldegonde', but: 'Va parler à la vieille sœur, au jardin', si: ['visite'], ep: 1, avant: o1('aldegonde', 'Un chien ! Et une enfant au bout du chien. Vous tombez bien, je n\'ai plus de genoux pour désherber.', 'Mais d\'abord, le plan. Une abbaye, c\'est comme un corps : chaque partie a son travail.') },
      { id: 'carres', qui: 'aldegonde', but: 'Trace les nouveaux carrés de plantes', si: ['plan'], ep: 1, avant: o1('aldegonde', 'J\'ai compté la corde pour le tour, et les plants pour l\'intérieur. La forme, je l\'ai oubliée.', 'Retrouve-la. Avec deux nombres, on peut dessiner un jardin entier.') },
      { id: 'journee', qui: 'mahaut', but: 'Une fille se cache derrière une colonne', si: ['visite'], ep: 1, avant: o1('mahaut', 'Tu ne m\'as pas vue. … Bon, tu m\'as vue. J\'avais besoin de soleil.', 'Tu sais combien de temps il nous reste, dans une journée, quand tout est décidé d\'avance ? Moi, je l\'ai calculé.') },
      { id: 'remedes', qui: 'aldegonde', but: 'Sœur Aldegonde te montre ses remèdes', si: ['carres'], ep: 1, avant: o1('aldegonde', 'Une abbesse allemande, Hildegarde, m\'écrit des lettres sur les plantes. Quelle tête, cette femme !', 'Dis-moi ce que tu en penses. Et si je me trompe, ne le crie pas : les malades dorment.') },
      { id: 'affaires', qui: 'piquant', but: '{chien} a trouvé une bête au milieu de l\'allée', but2: 'Trouve un linge, une caisse et de l\'herbe sèche', retour: 'Reviens vers le hérisson', si: ['remedes', 'journee'], prendre: ['linge', 'caissebois', 'feuilles'], avant: [['', '{chien} ne jappe pas. Il s\'est couché, le nez à deux pas d\'une boule de piquants.'], ['aldegonde', 'Un hérisson, à midi ? Hum. Mes yeux sont fatigués. Prête-moi les tiens. Et trouve de quoi le porter.']], encore: o1('aldegonde', 'Doucement, mais vite. C\'est tout le métier.'), apres: o1('aldegonde', 'Parfait. Regarde-le bien, avant de le toucher.') },
      { id: 'herisson', qui: 'piquant', but: 'Examine le hérisson', si: ['affaires'], ep: 1, apres: [['', 'Au bout d\'un long moment, un museau sort de la caisse. Il renifle. Il a l\'air de trouver le service correct.'], { id: 'aldegonde', choix: [['Il nous a fait confiance.', [['aldegonde', 'Ou bien il n\'avait pas le choix. Raison de plus pour être doux.']], 'doux'], ['J\'aurais voulu lui donner du lait.', [['aldegonde', 'Moi aussi, autrefois. Je l\'ai fait. Une seule fois. Depuis, j\'apprends avant d\'aider.']], 'apprendre']] }] },
      { id: 'ruches', qui: 'aldegonde', but: 'Sœur Aldegonde surveille les abeilles', si: ['herisson'], ep: 1, avant: o1('aldegonde', 'Vingt mille ouvrières, et pas une qui se plaint. Tu sais ce qu\'elles font vraiment, sur mes pommiers ?') },
      { id: 'imperatif', qui: 'aldegonde', but: 'Lis les consignes de Sœur Aldegonde', si: ['ruches'], ep: 1, avant: o1('aldegonde', 'Je vais dormir une heure. Voici ce que tu dois faire. J\'écris mal, mais je commande bien.') },
      { id: 'abbaye', qui: 'mahaut', but: 'Mahaut a besoin d\'un mot, vite', si: ['herisson'], ep: 1, avant: o1('mahaut', 'L\'abbesse arrive ! Si elle demande, j\'écrivais un mot très important. Lequel ? Euh…') },
      { id: 'frise', qui: 'perle', but: 'Une lueur t\'appelle, près de l\'église', la: [180, 500], si: ['imperatif', 'abbaye'], ep: 1, avant: o1('ines', 'Tu as reculé ? Mais mes fiches sont rangées dans l\'autre sens ! Attends, tout est tombé par terre.') },
      { id: 'sauge', qui: 'perle', but: 'Écoute encore la perle', la: [180, 500], si: ['frise'], ep: 1, avant: o1('ines', 'Il ne reste que des orties, ici. Raconte-moi ce qui poussait. Une phrase, et je le sentirai.') }
    ]
  },

  /* ---------- 22. Le scriptorium ---------- */
  copistes: {
    l: 2000, depart: [150, 510], feu: [1840, 520], ciel: ['#e6d3a8', '#d9c08e'], son: '', sonSoir: 'grillons', habit: BLIAUD, chien: compagnon, motSoir: 'On range les plumes avant la nuit : une chandelle suffirait à tout brûler. Dehors, un petit feu t\'attend.',
    loin: () => murBlond(1560, -300, 430, 260) + rect(1560, -300, 480, 740, 0, '#a9d3e6', NU) + `<g transform="translate(1560 0)">${nuages(480, 90, 160, 3) + collines(480, 392, 26, 240, '#a9c07c', 3)}</g>`,
    mi: () => '',
    sol: () => rect(-20, 424, 1600, 500, 0, '#c39a69', NU) + trait(fois(7, i => `M-20 ${440 + i * 14 + i * i * 4}H1580`), '#a5794c', 3) + forme('M1580 424H2040V924H1580Z', '#b5c583', NU) + trait('M1572-300V446', ENCRE, 26) + trait('M1572-300V446', '#d3b984', 20) + batir([['armoireLivres', 300, 448, 1.5], ['armoireLivres', 1470, 448, 1.4], ['pupitre', 560, 478, 1.35], ['pupitre', 800, 478, 1.35], ['pupitre', 1040, 478, 1.35], ['pupitre', 1270, 478, 1.35]]) + placer(DESSINS.parcheminCadre(), 1690, 416, .95) + semis(6, 420, 480, 600, 4, (x, y, i) => fleurs(1600 + x, y, i)),
    acteurs: [
      qqn('mahaut', 'Mahaut, la jeune copiste', [690, 474], { t: .56, dit: f => f('plume') ? o1('mahaut', 'Tu me raconteras Cluny, hein ? Tout. Même les choses qui ne servent à rien.') : o1('mahaut', 'Parle tout bas. Ici, même les souris portent des chaussons.') }),
      qqn('aldegonde', 'Sœur Aldegonde', [1180, 474], { dit: f => f('messages') ? o1('aldegonde', 'Une lettre pour l\'Allemagne met trois semaines. J\'ai le temps d\'oublier ma question.') : o1('aldegonde', 'Mon herbier est là, sur l\'étagère du haut. Avec son trou à la fin.') }),
      { id: 'capitaine', nom: 'Capitaine, l\'oie', im: 'oieFil', pos: [1800, 494], t: .72, d: f => DESSINS.oieFil(f('oie') ? {} : { fil: 1 }), dit: f => f('oie') ? [['', 'Elle te suit partout, l\'air sévère. Tu fais désormais partie de sa troupe.']] : [['', 'Elle pince tout ce qui approche. Même l\'herbe.']] },
      endroit('armoirelivres', [300, 448], 90, 240, 'L\'armoire aux livres', 'Soixante livres. Pour l\'époque, c\'est un trésor. Certains sont attachés avec une chaîne.', [330, 462]),
      endroit('pupitreun', [560, 460], 60, 120, 'Le premier pupitre', 'Une page commencée. Sur le côté, une petite note : « J\'ai froid aux doigts. » Les copistes écrivaient vraiment cela !', [560, 494]),
      endroit('cadrepeau', [1690, 440], 70, 100, 'Le cadre à parchemin', 'Une peau tendue comme un tambour. Au soleil, elle devient presque transparente.', [1690, 474]),
      aPrendre('encre', 'encrier', [960, 540], .46, 'Un encrier plein'), aPrendre('galle', 'noixGalle', [1900, 540], .44, 'Des noix de galle'), aPrendre('bleu', 'lapis', [420, 540], .42, 'Un éclat de lapis-lazuli'),
      tresor('peignecopiste', 'peigne', [1360, 542], .36, 'Un peigne en os', 'Avec un prénom gravé : « Berthe ». Elle le cherche depuis Noël.'), laPerle()
    ],
    quetes: [
      { id: 'silence', but: 'Découvre la salle des copistes, sans bruit', voir: ['armoirelivres', 'pupitreun', 'cadrepeau'], apres: [['', 'Scritch, scritch. Quelqu\'un éternue. Vingt têtes se relèvent. Vingt têtes se baissent.']] },
      { id: 'peau', qui: 'mahaut', but: 'Demande à Mahaut comment naît une page', si: ['silence'], ep: 1, avant: o1('mahaut', 'Tu vois cette page ? L\'an dernier, elle broutait.', 'Ne fais pas cette tête. Viens, je t\'explique.') },
      { id: 'moutons', qui: 'aldegonde', but: 'Sœur Aldegonde commande des peaux', si: ['silence'], ep: 1, avant: o1('aldegonde', 'L\'abbesse veut un livre immense. Très bien. Mais quelqu\'un a-t-il compté les moutons ?') },
      { id: 'boite', qui: 'mahaut', but: 'La boîte de couleurs de Mahaut est vide', but2: 'Trouve l\'encre, les noix de galle et le bleu', retour: 'Rapporte les couleurs à Mahaut', si: ['peau'], prendre: ['encre', 'galle', 'bleu'], avant: o1('mahaut', 'J\'ai tout renversé ce matin. Ne le dis pas. L\'encre a roulé, les noix de galle aussi, et le bleu… Le bleu vaut plus cher que moi.'), encore: o1('mahaut', 'Il en manque. Regarde aussi dehors, près de l\'oie. Bon courage.'), apres: o1('mahaut', 'Le bleu ! Il a traversé des montagnes et des déserts, et j\'ai failli le perdre sous un tabouret.') },
      { id: 'couleurs', qui: 'mahaut', but: 'Découvre les couleurs de Mahaut', si: ['boite'], ep: 1 },
      { id: 'pupitres', qui: 'mahaut', but: 'Qui s\'assoit où ? Aide Mahaut', si: ['couleurs'], ep: 1, avant: o1('mahaut', 'Quatre copistes, quatre pupitres, et chacune a son caractère. Hier, on a passé une heure à changer de place.') },
      { id: 'oie', qui: 'capitaine', but: 'Un cri dehors ! Va voir l\'oie', si: ['couleurs', 'moutons'], ep: 1, avant: o1('mahaut', 'C\'est Capitaine ! Elle nous donne ses plumes, quand elles tombent. Elle ne les donne pas gentiment, mais elle les donne.'), apres: [['', 'Capitaine pose le pied. Elle fait un pas, puis dix. Puis elle poursuit {chien} autour du cadre. Tout va bien.'], { id: 'mahaut', choix: [['D\'où venait ce fil ?', [['mahaut', 'De mon panier. Je l\'avais laissé dans l\'herbe. … Je vais ramasser tous les autres.']], 'cause'], ['Elle a été drôlement courageuse.', [['mahaut', 'Elle t\'a mordue trois fois.'], ['moi', 'Courageusement.']], 'rire']] }] },
      { id: 'homophones', qui: 'mahaut', but: 'Corrige une page avec Mahaut', si: ['oie', 'pupitres'], ep: 1, avant: o1('mahaut', 'Quand on se trompe, on gratte la peau avec un couteau. Une fois, ça va. Trois fois, il y a un trou.') },
      { id: 'main', qui: 'mahaut', but: 'Mahaut collectionne les mots latins', si: ['homophones'], ep: 1, avant: o1('mahaut', 'Le latin, c\'est comme un jardin. Tu tires sur un mot, et toute la famille vient avec les racines.') },
      { id: 'initiale', qui: 'mahaut', but: 'Dessine une grande lettre', si: ['homophones'], ep: 1, avant: o1('mahaut', 'La première lettre du livre. Je n\'ose pas. Et si je la rate ?', 'Fais-la avec moi. À deux, on a deux fois moins peur.') },
      { id: 'messages', qui: 'aldegonde', but: 'Sœur Aldegonde attend une lettre', si: ['oie'], ep: 1, avant: o1('aldegonde', 'Toi qui viens de si loin… Là-bas, comment envoie-t-on des nouvelles ?') },
      { id: 'verifier', qui: 'mahaut', but: 'Mahaut a trouvé une très vieille erreur', si: ['main', 'initiale'], ep: 1 },
      { id: 'parchemin', qui: 'aldegonde', but: 'Un mot pour la lettre de l\'abbesse', si: ['messages', 'verifier'], ep: 1, avant: o1('aldegonde', 'L\'abbesse écrit ta lettre de voyage. Elle m\'a demandé un mot. J\'ai fait semblant de tousser.') },
      { id: 'plume', qui: 'perle', but: 'Une lueur t\'appelle, près de la porte', la: [1520, 510], si: ['parchemin'], ep: 1, avant: o1('ines', 'Moi, j\'écris sur un clavier. Et toi, tu entends les plumes ? Pour de vrai ? Raconte.') }
    ]
  },

  /* ---------- 23. Le village et les champs ---------- */
  moisson: {
    l: 2400, depart: [150, 510], feu: [2150, 520], ciel: ['#7fc0e2', '#fef3cc'], son: 'grillons', habit: BLIAUD, chien: compagnon, motSoir: 'On danse autour du feu. Guillemin écrit son nom dans la poussière, encore une fois.',
    loin: () => rond(500, 90, 34, '#fbe28a', NU) + nuages(2400, 90, 180, 12) + collines(2400, 386, 42, 380, '#a9c07c', 7) + forme('M1000 392Q1240 366 1500 392Z', '#e2c465', NU) + forme('M1500 392Q1700 374 1880 392Z', '#a5815a', NU),
    mi: () => collines(2400, 406, 24, 320, '#9ab86a', 3) + placer(DESSINS.peuplier(), 700, 414, .5) + placer(DESSINS.peuplier(), 760, 414, .44) + placer(DESSINS.donjonCarre(), 2260, 414, .34),
    sol: () => plaine(2400, 420, '#c4c47c', '#aab266') + semis(34, 780, 440, 462, 5, (x, y) => placer(DESSINS.ble(), 1080 + x, y, 1.05)) + batir([['egliseRomane', 330, 444, 1.1], ['chaumiere', 620, 446, 1.2], ['chaumiere', 860, 444, 1.05], ['grangeMonte', 2040, 446, 1.25]]) + forme('M-20 488Q600 474 1200 490T2420 486V542Q1800 554 1200 544T-20 542Z', '#dcc897', NU) + trait('M-20 502Q600 490 1200 504T2420 500M-20 528Q600 518 1200 532T2420 528', '#c4ad78', 4),
    devant: () => semis(15, 2560, 636, 660, 5, (x, y) => placer(DESSINS.ble(), x, y, 1.8)),
    acteurs: [
      qqn('guillemin', 'Guillemin', [980, 474], { t: .56, dit: f => f('mots') ? o1('guillemin', 'G, U, I, deux L… Pourquoi deux ? Un seul, il s\'ennuyait ?') : o1('guillemin', 'Attention aux tiges coupées : ça pique les chevilles. Regarde, j\'ai des chevilles de vieux.') }),
      qqn('aubree', 'Aubrée, sa mère', [720, 470], { dit: f => f('laine') ? o1('aubree', 'File doucement, file longtemps. Le fil cassé, c\'est toujours le fil pressé.') : o1('aubree', 'Bois un coup d\'eau. On ne moissonne pas la tête vide et le ventre sec.') }),
      { id: 'nuage', nom: 'Nuage, la brebis', im: 'brebis', pos: f => f('brebis') ? [1900, 482] : [1560, 502], t: .7, d: f => DESSINS.brebis(f('brebis') ? {} : { boite: 1 }), dit: f => f('brebis') ? [['', 'Elle trotte sur la paille sèche. Elle bêle après une poule, pour le principe.']] : [['', 'Trois pattes par terre, une en l\'air. Elle attend que tout le monde soit parti pour avancer.']] },
      endroit('eglisevillage', [330, 440], 110, 230, 'L\'église du village', 'On y vient pour prier, pour se marier, et pour apprendre les nouvelles. La cloche dit l\'heure à tout le monde.', [350, 460]),
      endroit('maisonaubree', [620, 440], 90, 140, 'La maison d\'Aubrée', 'Une seule pièce, un feu au milieu, un banc, un coffre. L\'hiver, la brebis dort avec la famille : elle tient chaud.', [590, 460]),
      endroit('grandchamp', [1420, 440], 180, 70, 'Le grand champ', 'Il est à tout le village, en longues bandes. Chacun connaît la sienne au pied près.', [1330, 478]),
      endroit('grangedime', [2040, 440], 130, 170, 'La grange de la dîme', 'On y entasse la part de l\'Église : une gerbe sur dix.', [2000, 462]),
      chose('coq', 'coqVillage', [500, 482], .56, 'Un coq très sûr de lui', 'Il chante à midi, il chante à trois heures, il chante la nuit. Personne n\'ose lui dire.'),
      aPrendre('sel', 'seauEau', [1240, 540], .5, 'Un seau d\'eau propre'), aPrendre('couteau', 'ciseau', [840, 542], .48, 'Un outil bien nettoyé'), aPrendre('litiere', 'foin', [2280, 536], .5, 'De la paille sèche'),
      tresor('toupiebois', 'toupie', [60, 540], .38, 'Une toupie en bois', 'Elle tourne encore très droit. Les enfants du Moyen Âge jouaient aux mêmes jeux que toi.'), laPerle()
    ],
    quetes: [
      { id: 'village', but: 'Découvre le village et ses champs', voir: ['eglisevillage', 'maisonaubree', 'grandchamp', 'grangedime'], apres: [['', 'Tout est petit, serré, vivant. Même les cochons ont l\'air d\'avoir un rendez-vous.']] },
      { id: 'saisons', qui: 'guillemin', but: 'Guillemin te raconte son année', si: ['village'], ep: 1, avant: o1('guillemin', 'À la ville, il paraît que l\'on compte en semaines. Nous, on compte en choses à faire.') },
      { id: 'repos', qui: 'guillemin', but: 'Pourquoi ce champ est-il vide ?', si: ['saisons'], ep: 1 },
      { id: 'jachere', qui: 'guillemin', but: 'Aide Guillemin à prévoir la récolte', si: ['repos'], ep: 1, avant: o1('guillemin', 'Mon père compte sur ses doigts. Après dix, il compte sur les miens.') },
      { id: 'laine', qui: 'aubree', but: 'Va voir Aubrée filer la laine', si: ['village'], ep: 1, avant: o1('aubree', 'Tu regardes ma quenouille comme si c\'était une bête rare. Tes habits, ils poussent sur les arbres ?') },
      { id: 'assiette', qui: 'aubree', but: 'Aubrée t\'invite à manger', si: ['laine'], ep: 1, avant: o1('aubree', 'Assieds-toi. C\'est de la soupe. Hier aussi, c\'était de la soupe. Demain, surprise : soupe.') },
      { id: 'sechage', qui: 'nuage', but: 'Une brebis traîne derrière le troupeau', but2: 'Trouve de l\'eau, un outil propre et de la paille', retour: 'Reviens vers Nuage', si: ['jachere', 'assiette'], prendre: ['sel', 'couteau', 'litiere'], avant: o1('guillemin', 'C\'est Nuage. Je l\'ai nourrie moi-même, quand elle était petite. Elle boite depuis hier.', 'Mon oncle dit que ça passera. Mais deux autres boitent aussi, maintenant.'), encore: o1('guillemin', 'Je reste avec elle. Je lui chante une chanson. Elle déteste, mais ça l\'occupe.'), apres: o1('guillemin', 'Voilà. Je la tiens. Dis-moi quoi regarder.') },
      { id: 'brebis', qui: 'nuage', but: 'Examine Nuage', si: ['sechage'], ep: 1, apres: [['', 'Le soir, tout le troupeau est sur la paille sèche. Guillemin a regardé quatre-vingts pieds. Un par un.'], { id: 'guillemin', choix: [['Tu as sauvé tout le troupeau.', [['guillemin', 'Moi ? … On peut être quelqu\'un d\'important, sans savoir lire ?'], ['moi', 'Oui. Mais je peux aussi t\'apprendre.']], 'fierte'], ['Il faudra vérifier encore demain.', [['guillemin', 'Et après-demain. Et le jour d\'après. Je sais. C\'est ça, garder des bêtes.']], 'soin']] }] },
      { id: 'parts', qui: 'aubree', but: 'Qui reçoit quoi ? Compte les gerbes', si: ['brebis'], ep: 1, avant: o1('aubree', 'Une part pour l\'Église, une part pour le seigneur, une part pour semer. Et nous, on mange ce qui reste.', 'J\'aimerais savoir combien, avant l\'hiver. Pas après.') },
      { id: 'inversion', qui: 'guillemin', but: 'Écoute la chanson de Guillemin', si: ['brebis'], ep: 1, avant: o1('guillemin', 'J\'invente des chansons en travaillant. Dans celle-ci, tout est à l\'envers. C\'est fait exprès !') },
      { id: 'mots', qui: 'guillemin', but: 'Guillemin veut écrire son premier mot', si: ['parts', 'inversion'], ep: 1, avant: o1('guillemin', 'Pas mon nom. Pas encore. Je voudrais écrire ce qu\'on fait. Tous ensemble.') },
      { id: 'gerbes', qui: 'perle', but: 'Une lueur t\'appelle, près de la grange', la: [1820, 508], si: ['mots'], ep: 1, avant: o1('ines', 'Je suis sur un parking. Dessous, il y avait un village. Dis-moi ce que faisaient les enfants.') }
    ]
  },

  /* ---------- 24. Le château ---------- */
  chateaubois: {
    l: 2100, depart: [150, 510], feu: [1880, 520], ciel: ['#8fc6e0', '#fcebc6'], son: 'village', sonSoir: 'grillons', habit: BLIAUD, chien: compagnon, motSoir: 'On remonte le pont. Trente chiens ronflent, et Dame Ermeline compte ses clés.',
    loin: () => nuages(2100, 80, 170, 25) + collines(2100, 386, 44, 360, '#a5be7a', 11) + semis(14, 2100, 390, 396, 9, (x, y) => placer(DESSINS.chene(), x, y, .3)),
    mi: () => placer(DESSINS.palissade({ n: 88 }), -10, 430, 1.22),
    sol: () => terreBattue(2100, '#d6c795', '#c0ad7c') + batir([['donjonCarre', 1000, 446, 1.35], ['ecurie', 1520, 446, 1.2], ['grangeMonte', 400, 446, 1.15], ['chene', 1960, 446, 1.2]]) + herbeau(2100, 14, 3, '#94985a'),
    devant: () => devantHerbes(2100, 8, '#8a9250'),
    acteurs: [
      qqn('ermeline', 'Dame Ermeline', [760, 470], { dit: f => f('epillet') ? o1('ermeline', 'Foudre dort devant ma porte. Il ronfle comme un évêque. Je n\'ai rien dit.') : o1('ermeline', 'Marche droit, parle clair, et essuie tes pieds. Le chien aussi.') }),
      qqn('guillemin', 'Guillemin', [560, 474], { t: .56, dit: f => f('chevalier') ? o1('guillemin', 'Un alphabet entier. Dans ma main. Il pèse moins lourd que je ne croyais.') : o1('guillemin', 'Ne me laisse pas tout seul avec elle. Elle m\'a demandé si j\'avais lavé mes oreilles.') }),
      { id: 'foudre', nom: 'Foudre, le chien de chasse', im: 'chienChasse', pos: f => f('epillet') ? [880, 502] : [1300, 506], t: .6, d: f => DESSINS.chienChasse(f('epillet') ? {} : { epi: 1 }), dit: f => f('epillet') ? [['', 'Il pose sa grosse tête sur ton pied. Tu n\'as plus le droit de bouger.']] : [['', 'Il secoue la tête, encore et encore. Ses oreilles claquent comme des drapeaux.']] },
      endroit('tourcarree', [1000, 360], 110, 260, 'La tour', 'La réserve en bas, la grande salle au milieu, la chambre en haut. Et des courants d\'air à tous les étages.', [1060, 462]),
      endroit('etables', [1520, 440], 120, 140, 'L\'étable', 'Une jument, une vache, un âne, une brebis. Personne n\'est d\'accord sur la meilleure place.', [1480, 460]),
      endroit('chenil', [400, 440], 130, 160, 'Le chenil', 'De la paille propre, trente gamelles, trente noms. Dame Ermeline les connaît tous.', [380, 462]),
      chose('sacs', 'sacBle', [1700, 486], .7, 'Des sacs pour le moulin', 'On les a comptés ce matin. Et hier soir. Dame Ermeline ne se trompe jamais de sac.'),
      aPrendre('torche', 'lampe', [1800, 540], .44, 'Une lampe'), aPrendre('pince', 'compas', [220, 540], .44, 'Une pince fine'), aPrendre('friandise', 'pain', [1130, 542], .42, 'Un bout de pain'),
      tresor('jeton', 'jetonOs', [2040, 542], .36, 'Un pion de jeu en os', 'On y jouait au trictrac, un jeu de dés et de pions, pendant les longues soirées d\'hiver.'), laPerle()
    ],
    quetes: [
      { id: 'cour', but: 'Découvre la cour du château', voir: ['chenil', 'tourcarree', 'etables'], apres: [['', 'Pas de dorures, pas de trompettes. Un château, c\'est surtout une très grosse ferme qui a peur des voisins.']] },
      { id: 'trois', qui: 'ermeline', but: 'Présente ta lettre à Dame Ermeline', si: ['cour'], ep: 1, avant: o1('ermeline', '« Laissez passer cette enfant et son chien. » Hum. C\'est l\'abbesse qui écrit. Bien.', 'Mais sais-tu comment tourne une seigneurie ? Sinon, tu vas gêner tout le monde.') },
      { id: 'moulin', qui: 'ermeline', but: 'Vérifie les comptes du moulin', si: ['trois'], ep: 1, avant: o1('ermeline', 'Le meunier dit un chiffre. Mon régisseur en dit un autre. Et moi, je crois celui qui sait refaire le calcul.') },
      { id: 'boxes', qui: 'guillemin', but: 'Guillemin a un problème à l\'étable', si: ['cour'], ep: 1, avant: o1('guillemin', 'Elle m\'a dit : « Range l\'étable. » Facile, j\'ai pensé. Sauf que la jument mord l\'âne, et que l\'âne le mérite.') },
      { id: 'materiel', qui: 'foudre', but: 'Un chien secoue la tête, près de la tour', but2: 'Trouve une lampe, une pince et du pain', retour: 'Reviens vers Foudre', si: ['moulin', 'boxes'], prendre: ['torche', 'pince', 'friandise'], avant: o1('ermeline', 'C\'est Foudre. Il ne mange plus dans ma main. Il est tombé dans les hautes herbes, hier, pendant la chasse.', 'On me dit que ce n\'est rien. Je n\'aime pas quand on me dit que ce n\'est rien.'), encore: o1('ermeline', 'De la lumière, une pince, et de quoi le consoler. Pas l\'un sans l\'autre.'), apres: o1('ermeline', 'Je lui tiens la tête. Il ne bouge jamais, quand c\'est moi.') },
      { id: 'epillet', qui: 'foudre', but: 'Examine Foudre', si: ['materiel'], ep: 1, apres: [['', 'Un petit épi doré, dans le creux de ta main. Foudre secoue la tête une dernière fois. Plus rien ne pique.'], ['ermeline', 'Tout ce bruit pour ça.'], { id: 'ermeline', choix: [['Vous avez eu raison de vous inquiéter.', [['ermeline', 'Commander, c\'est surtout cela : s\'inquiéter avant les autres. Mais ne le répète pas.']], 'souci'], ['Il faudra regarder ses oreilles après la chasse.', [['ermeline', 'Les trente chiens. Soixante oreilles. Ce sera fait ce soir.']], 'regle']] }] },
      { id: 'oreille', qui: 'ermeline', but: 'Comment entend un chien ?', si: ['epillet'], ep: 1, avant: o1('ermeline', 'Il entend une souris à l\'autre bout de la cour, mais pas quand je l\'appelle. Explique-moi ça.') },
      { id: 'terminaisons', qui: 'ermeline', but: 'Écris l\'affiche du chenil', si: ['oreille'], ep: 1, avant: o1('ermeline', 'Une règle dite s\'oublie. Une règle écrite reste. À condition qu\'elle soit bien écrite.') },
      { id: 'justice', qui: 'guillemin', but: 'Deux voisins se disputent une poule', si: ['epillet'], ep: 1, avant: o1('guillemin', 'Viens voir ! Ils disent tous les deux que la poule est à eux. La poule, elle, ne dit rien.') },
      { id: 'armes', qui: 'ermeline', but: 'Dame Ermeline change son blason', si: ['terminaisons'], ep: 1, avant: o1('ermeline', 'Mon mari voulait un lion. Il n\'en a jamais vu. Moi, je veux une tour : elle, au moins, elle est là.') },
      { id: 'chevalier', qui: 'guillemin', but: 'Guillemin veut un mot de château', si: ['justice', 'armes'], ep: 1, avant: o1('guillemin', 'Je connais « moisson ». Il m\'en faut un deuxième. Un avec un cheval dedans, si possible.') },
      { id: 'anglais', qui: 'perle', but: 'Une lueur t\'appelle, près du grand chêne', la: [1820, 508], si: ['chevalier'], ep: 1, avant: o1('ines', 'Emma tourne dans un vrai château. Elle a déjà perdu une chaussure dans les douves.') },
      { id: 'palissade', qui: 'perle', but: 'Écoute encore la perle', la: [1820, 508], si: ['anglais'], ep: 1, avant: o1('ines', 'De ce château, il reste une bosse dans un pré. Avec des vaches dessus. Que voyait-on, avant ?') }
    ]
  },

  /* ---------- 25. La foire de Chalon ---------- */
  foire: {
    l: 2200, depart: [150, 510], feu: [1980, 520], ciel: ['#97c9de', '#fce9c2'], son: 'village', habit: BLIAUD, chien: compagnon, motSoir: 'Les étals se ferment. On chante en cinq langues, et {chien} a mangé du fromage dans les cinq.',
    loin: () => nuages(2200, 80, 170, 31) + rueParis(2200, 404, 13, .5),
    mi: () => seine(2200, 402, 22) + rueParis(2200, 426, 29, .62, x => x > 220 && x < 620 || x > 1560),
    sol: () => dallage(2200, '#d6c8a5', '#bdab82') + batir([['porteVille', 420, 446, 1.25], ['etalHalle', 800, 446, 1.25, { i: 1 }], ['etalHalle', 1080, 446, 1.25, { i: 2 }], ['etalHalle', 1360, 446, 1.25], ['colombage', 190, 446, 1.2, { c: TORCHIS, t: TUILEROMANE }]]) + forme('M1640 446H2240V900H1600Z', '#a9c077', NU) + batir([['haie', 1720, 448, 1.1], ['chene', 2100, 448, 1.2]]) + semis(9, 540, 470, 620, 6, (x, y, i) => fleurs(1650 + x, y, i)),
    acteurs: [
      qqn('salim', 'Salim, le marchand de Palerme', [960, 470], { dit: f => f('chiffres') ? o1('salim', 'Le vide a un nom, un dessin et une place. N\'est-ce pas une idée magnifique ?') : o1('salim', 'Entre, entre ! Il n\'y a pas de porte, mais entre quand même.') }),
      qqn('guillemin', 'Guillemin', [620, 474], { t: .56, dit: f => f('drap') ? o1('guillemin', 'Ma mère va dire que c\'est trop beau. Et puis elle dormira avec.') : o1('guillemin', 'J\'ai vu un homme avaler une épée. Et un singe ! Enfin, un petit cousin avec un masque.') }),
      { id: 'marguerite', nom: 'Marguerite, la vache', im: 'vacheFoire', pos: [1820, 488], t: .82, d: f => DESSINS.vacheFoire(f('ballon') ? {} : { ballon: 1 }), dit: f => f('ballon') ? [['', 'Elle rumine, les yeux mi-clos. On dirait qu\'elle réfléchit à l\'univers.']] : [['', 'Elle souffle fort, le cou tendu. Son ventre est rond comme un tonneau.']] },
      endroit('porteville', [420, 440], 110, 260, 'La porte de Chalon', 'Pour entrer avec des marchandises, il faut payer. Pour entrer avec un chien, il faut sourire.', [440, 462]),
      endroit('etalepices', [800, 440], 80, 130, 'L\'étal des épices', 'Cannelle, poivre, gingembre. Trois sacs, et la moitié du monde dedans.', [780, 462]),
      endroit('etaltissus', [1360, 440], 80, 130, 'L\'étal des draps', 'Du drap rouge de Flandre, si serré que l\'eau roule dessus.', [1330, 462]),
      chose('changeur', 'deniers', [1200, 486], .62, 'La table du changeur', 'Chaque ville a ses pièces. Il les pèse, il les mord, et il garde un petit quelque chose.'),
      aPrendre('huilefoire', 'huile', [1500, 540], .46, 'De l\'huile'), aPrendre('foinsec', 'foin', [2060, 540], .5, 'Du foin sec'), aPrendre('corde', 'tuyau', [300, 540], .44, 'Un tuyau souple'),
      tresor('defoire', 'de', [2160, 542], .34, 'Un dé en os', 'Les faces opposées font toujours sept, ou presque : celui-ci est truqué !'), laPerle()
    ],
    quetes: [
      { id: 'tourfoire', but: 'Fais le tour de la foire', voir: ['porteville', 'etalepices', 'etaltissus'], apres: [['', 'Tout le monde vend, tout le monde crie. Guillemin a dit « oh » quarante-deux fois. Tu as compté.']] },
      { id: 'routes', qui: 'salim', but: 'Va voir le marchand au turban blanc', si: ['tourfoire'], ep: 1, avant: o1('salim', 'Tu vas à Cluny ? Moi aussi. J\'y apporte un livre à traduire. Voyageons ensemble, la route est moins longue.', 'Mais d\'abord, sais-tu lire une carte ? La mienne a coûté un chameau.') },
      { id: 'jetons', qui: 'salim', but: 'Apprends à compter avec des jetons', si: ['routes'], ep: 1, avant: o1('salim', 'Ici, tout le monde compte avec des jetons. C\'est lent, mais c\'est honnête : chacun voit la table.') },
      { id: 'chiffres', qui: 'salim', but: 'Salim a une façon étrange d\'écrire les nombres', si: ['jetons'], ep: 1, avant: o1('salim', 'Maintenant, regarde. Pas de jetons. Une plume, dix petits dessins. Les gens d\'ici croient que c\'est de la magie.') },
      { id: 'drap', qui: 'guillemin', but: 'Aide Guillemin à acheter du tissu', si: ['tourfoire'], ep: 1, avant: o1('guillemin', 'Ma mère m\'a donné ses pièces. Toutes ses pièces. Si je me trompe, je reste à Chalon pour toujours.') },
      { id: 'secours', qui: 'marguerite', but: 'Quelqu\'un crie, du côté du pré', but2: 'Vite ! De l\'huile, un tuyau et du foin', retour: 'Cours vers Marguerite', si: ['chiffres', 'drap'], prendre: ['huilefoire', 'corde', 'foinsec'], avant: [['', 'Un homme court dans tous les sens, les mains sur la tête. « Ma vache ! Ma seule vache ! »'], ['salim', 'Je connais ce mal. J\'ai vu des hommes le soigner, en Sicile. Il faut de l\'huile, un tuyau, et du foin pour après.']], encore: [['salim', 'Pas encore tout. Vite, mais sans courir près d\'elle : elle a peur.']], apres: [['salim', 'Je tiens le tuyau. Toi, réfléchis pour nous deux.']] },
      { id: 'ballon', qui: 'marguerite', but: 'Soigne Marguerite, vite', si: ['secours'], ep: 1, apres: [['', 'Un long, un très long bruit. Pas très élégant. Toute la foire se tait. Puis toute la foire applaudit.'], { id: 'salim', choix: [['J\'ai eu très peur de me tromper.', [['salim', 'Moi aussi. La peur est une bonne élève, tant que ce n\'est pas elle qui fait la leçon.']], 'peur'], ['Sans vous, je n\'y arrivais pas.', [['salim', 'Et sans toi, personne n\'aurait regardé par terre. Du trèfle ! Il fallait y penser.']], 'equipe']] }] },
      { id: 'panse', qui: 'marguerite', but: 'Écoute le ventre de Marguerite', si: ['ballon'], ep: 1, avant: [['', 'Tu colles ton oreille contre son flanc. Grrroumpf. Glouglou. Ça travaille, là-dedans.']] },
      { id: 'lettres', qui: 'salim', but: 'Écris un reçu pour Salim', si: ['ballon'], ep: 1, avant: o1('salim', 'Un chiffre, on peut l\'allonger d\'un trait de plume. Un mot, c\'est bien plus difficile à truquer.') },
      { id: 'metiers', qui: 'guillemin', but: 'Guillemin joue à deviner les métiers', si: ['ballon'], ep: 1, avant: o1('guillemin', 'Ici, il y a neuf Jean. Alors on dit Jean du four, Jean du moulin… Et moi, on me dira comment ?') },
      { id: 'ensemble', qui: 'salim', but: 'Salim t\'invite à sa table', si: ['lettres'], ep: 1, avant: o1('salim', 'Assieds-toi. Voici Samuel, de Troyes. Nous ne sommes d\'accord sur rien, sauf sur les figues.') },
      { id: 'marchands', qui: 'guillemin', but: 'Un mot pour Guillemin, avant son départ', si: ['metiers', 'panse'], ep: 1, avant: o1('guillemin', 'Demain, je rentre. Donne-moi un mot pour la route. Un long. Il faudra qu\'il dure.') },
      { id: 'langues', qui: 'perle', but: 'Une lueur t\'appelle, près de la haie', la: [1660, 508], si: ['ensemble', 'marchands'], ep: 1, avant: o1('ines', 'Je suis au marché de Chalon. Il y a un monsieur qui vend des figues ! Et toi ?') }
    ]
  },

  /* ---------- 26. Cluny sous la neige ---------- */
  cluny: {
    l: 2200, depart: [150, 510], feu: [1960, 520], ciel: ['#aac3d3', '#f1ebdc'], son: 'vent', habit: BLIAUD, chien: compagnon, motSoir: 'La neige a cessé. Frère Pons a mis une couverture sur Ancien, et une autre sur toi.',
    loin: () => collines(2200, 384, 46, 380, '#c3cbb8', 6) + collines(2200, 396, 30, 300, '#d5d9cb', 3),
    mi: () => neigeQuiTombe(2200, 60, 7) + semis(9, 2200, 408, 416, 8, (x, y) => placer(DESSINS.chene(), x, y, .38)),
    sol: () => plaine(2200, 422, '#eef0ea', '#dfe4e0') + placer(DESSINS.clunyTrois(), 900, 446, 1.45) + batir([['ecurie', 1700, 446, 1.25], ['colombage', 210, 446, 1.3, { c: TORCHIS, t: '#e9ece8' }], ['armoireLivres', 1440, 450, 1.1]]) + forme('M1356 262H1530L1500 214H1386Z', TUILEROMANE) + trait('M1366 262V450M1520 262V450', ENCRE, 14) + trait('M1366 262V450M1520 262V450', '#9a7350', 8) + semis(12, 2200, 470, 620, 3, (x, y) => trait(`M${x} ${y}q26-9 52 0`, '#cdd6d6', 4)),
    devant: () => neigeQuiTombe(2500, 40, 11),
    acteurs: [
      qqn('pons', 'Frère Pons, le moine de l\'écurie', [1560, 470], { dit: f => f('vieux') ? o1('pons', 'Nous avons presque le même âge, lui et moi. Il a meilleur caractère.') : o1('pons', 'Entre, entre, la neige aussi veut se chauffer.') }),
      qqn('salim', 'Salim', [420, 470], { dit: f => f('notes') ? o1('salim', 'Chez moi, il ne neige que sur les montagnes. Ici, il neige dans mes sandales.') : o1('salim', 'J\'ai vu Palerme, Tolède et Le Caire. Mais ça… Laisse-moi me taire un moment.') }),
      { id: 'ancien', nom: 'Ancien, le vieux cheval', im: 'vieuxCheval', pos: [1820, 480], t: .86, d: f => DESSINS.vieuxCheval(f('vieux') ? {} : { maigre: 1 }), dit: f => f('vieux') ? [['', 'Il mange sa bouillie tiède, lentement, en fermant les yeux.']] : [['', 'Il mâche, il mâche, puis il recrache. Il te regarde, un peu gêné.']] },
      endroit('nefcluny', [760, 440], 260, 260, 'La grande nef', 'Tu cries « hé ! » tout doucement. L\'église te répond, longtemps après.', [760, 462]),
      endroit('clochers', [1200, 380], 110, 300, 'Les clochers', 'Tu en comptes cinq. {chien} en compte cinq aussi. Donc c\'est juste.', [1190, 462]),
      endroit('armoirecluny', [1440, 440], 70, 190, 'L\'armoire aux livres', 'Des centaines de livres. Ton cœur bat plus vite que celui d\'un lapin.', [1410, 464]),
      chose('puits', 'seauEau', [560, 486], .6, 'Un seau gelé', 'Il faut casser la glace, le matin, avant de donner à boire aux bêtes.'),
      aPrendre('son', 'sacBle', [2100, 536], .44, 'Du son de blé'), aPrendre('couverture', 'tissu', [300, 538], .48, 'Une couverture de laine'), aPrendre('eauchaude', 'mortier', [1280, 540], .42, 'Un pot d\'eau tiède'),
      tresor('pierretaillee', 'chapiteau', [60, 530], .34, 'Un petit morceau de sculpture', 'Une feuille d\'acanthe, taillée dans la pierre. Dans six cent cinquante ans, on en ramassera des centaines, ici.'), laPerle()
    ],
    quetes: [
      { id: 'arrivee', but: 'Approche-toi de la grande église', voir: ['nefcluny', 'clochers', 'armoirecluny'], apres: [['', 'Tu as mal au cou, à force de regarder en haut. {chien}, lui, regarde les pigeons.']] },
      { id: 'styles', qui: 'salim', but: 'Regarde l\'église avec Salim', si: ['arrivee'], ep: 1, avant: o1('salim', 'Des arcs ronds, comme chez les Romains. J\'ai entendu parler d\'une église, près de Paris, avec des arcs pointus. Des arcs pointus ! Où va le monde ?') },
      { id: 'pas', qui: 'salim', but: 'Mesure l\'église avec tes pas', si: ['styles'], ep: 1, avant: o1('salim', 'La bibliothèque ? Quelqu\'un m\'a dit : au fond. J\'y suis allé. On m\'a dit : non, à l\'autre fond.') },
      { id: 'pains', qui: 'pons', but: 'Frère Pons a besoin d\'aide pour le pain', si: ['arrivee'], ep: 1, avant: o1('pons', 'Il neige, donc il viendra du monde. Personne ne repart d\'ici le ventre vide. C\'est la règle, et c\'est aussi mon avis.') },
      { id: 'bouillie', qui: 'ancien', but: 'Un vieux cheval te regarde', but2: 'Trouve du son, de l\'eau tiède et une couverture', retour: 'Reviens vers Ancien', si: ['pas', 'pains'], prendre: ['son', 'eauchaude', 'couverture'], avant: o1('pons', 'Il s\'appelle Ancien. Il a porté des pierres pour cette église, pendant vingt ans. Maintenant, il ne porte plus rien. Même pas ses joues.', 'On me dit de ne plus m\'en occuper. Je fais semblant d\'être sourd.'), encore: o1('pons', 'Il manque quelque chose. Prends ton temps. Lui, il n\'est plus pressé.'), apres: o1('pons', 'Regarde-le. Dis-moi ce que mes vieux yeux ne voient plus.') },
      { id: 'vieux', qui: 'ancien', but: 'Examine Ancien', si: ['bouillie'], ep: 1, apres: [['', 'Ancien plonge le nez dans le seau. Il en a jusqu\'aux yeux. Frère Pons rit, et s\'essuie le visage avec sa manche.'], { id: 'pons', choix: [['On ne peut pas le guérir ?', [['pons', 'De quoi ? D\'avoir vécu ? Non. Mais ce soir, il a bien mangé. C\'est une victoire.']], 'vivre'], ['Il a de la chance de vous avoir.', [['pons', 'Il m\'a attendu tous les matins pendant vingt ans. La chance, elle est partagée.']], 'amitie']] }] },
      { id: 'dents', qui: 'pons', but: 'Parle de dents avec Frère Pons', si: ['vieux'], ep: 1, avant: o1('pons', 'Ses dents, les miennes… Moi, il m\'en reste onze. Je les connais toutes par leur prénom.') },
      { id: 'notes', qui: 'salim', but: 'On chante, dans l\'église', si: ['vieux'], ep: 1, avant: o1('salim', 'Écoute cet enfant. Il lit la musique sur des lignes, comme on lit un livre. Je n\'avais jamais vu ça.') },
      { id: 'participes', qui: 'pons', but: 'Écris une lettre à Sœur Aldegonde', si: ['dents'], ep: 1, avant: o1('pons', 'Aldegonde ! Elle a soigné ma toux, il y a trente ans. Elle m\'avait interdit de parler pendant une semaine. Écris-lui. Dis-lui que je parle encore.') },
      { id: 'derniere', qui: 'pons', but: 'Frère Pons ouvre l\'armoire aux livres', si: ['participes', 'notes'], ep: 1, avant: [['pons', 'L\'herbier. Le voici. Personne ne l\'a ouvert depuis dix ans.'], ['', 'Tu tournes les pages. La menthe. L\'ortie. Le saule. La sauge. Tes mains tremblent un peu.']], apres: [['', 'Personne ne parle. Ancien souffle, tout doucement, par-dessus la porte.'], ['pons', 'Copie-la bien. Et n\'oublie pas la marge.']] },
      { id: 'bibliotheque', qui: 'salim', but: 'Salim apporte enfin son livre', si: ['derniere'], ep: 1, avant: o1('salim', 'Voilà. Mon livre a traversé la mer pour dormir ici. Écris-moi le nom de cet endroit. Je veux m\'en souvenir.') },
      { id: 'tresors', qui: 'perle', but: 'La perle est toute froide. Écoute-la', la: [660, 508], si: ['bibliotheque'], ep: 1, avant: o1('ines', 'Tu es dedans ? Tu es vraiment dedans ? Touche un mur pour moi. S\'il te plaît.') },
      { id: 'neige', qui: 'perle', but: 'Écoute encore la perle', la: [660, 508], si: ['tresors'], ep: 1, avant: o1('ines', 'Une dernière phrase. Et cette fois, je crois que je sais où chercher ta page.') }
    ]
  }
});
