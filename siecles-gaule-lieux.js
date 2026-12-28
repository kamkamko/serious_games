/* La Gaule romaine : les six lieux où l'on marche. Mêmes règles que siecles-lieux.js. */
/* La route pavée, avec les ornières des roues, d'un bout à l'autre du lieu. */
const paves = (l, y = 474) => forme(`M-20 ${y}Q${l * .3} ${y - 6} ${l * .6} ${y + 2}T${l + 20} ${y}V${y + 60}Q${l * .7} ${y + 66} ${l * .4} ${y + 58}T-20 ${y + 62}Z`, '#cfc5ad', 'stroke-width="2.5"')
  + trait(fois(Math.ceil(l / 62), i => `M${i * 62} ${y + 3}l${-10 + i % 3 * 9} 56`) + fois(Math.ceil(l / 124), i => `M${i * 124 + 6} ${y + 30}h${50 + i % 3 * 9}`), '#b0a68c', 2.4) + trait(`M-20 ${y + 17}H${l + 20}M-20 ${y + 44}H${l + 20}`, '#a0957a', 4);
/* Des arbres et des bâtiments : [dessin, x, y, taille, options]. */
const batir = l => l.map(([im, x, y, t, o]) => placer(DESSINS[im](o || {}), x, y, t)).join('');
const dallage = (l, c, tr) => forme(`M-20 424H${l + 20}V900H-20Z`, c, NU) + trait(fois(6, i => `M-20 ${436 + i * i * 5 + i * 14}H${l + 20}`) + fois(Math.ceil(l / 90) + 6, i => `M${i * 90 - 40} 424L${i * 90 - 190} 700`), tr, 2);
const compagnon = () => true;

Object.assign(MONDES, {
  /* ---------- 9. Le relais ---------- */
  relaisroute: {
    l: 1900, depart: [180, 510], feu: [1120, 520], ciel: ['#8cc3dc', '#f8ebcb'], son: 'oiseaux', habit: TUNIQUE, chien: f => f('ami'), motSoir: 'La nuit tombe sur le relais. Un feu t\'attend dans la cour.',
    loin: () => nuages(1900, 90, 200, 21) + collines(1900, 384, 62, 340, '#b6c08e', 5) + placer(DESSINS.rempart({ l: 520 }), 520, 336, .5) + batir([['tourGauloise', 520, 338, .5], ['tourGauloise', 660, 338, .5], ['tourGauloise', 780, 338, .5]]),
    mi: () => collines(1900, 402, 30, 280, '#a9b87a', 8) + batir([['cypres', 120, 410, .9], ['cypres', 160, 410, .7], ['olivier', 520, 412, .7], ['olivier', 900, 412, .8], ['cypres', 1240, 410, .8], ['olivier', 1480, 412, .7]]),
    sol: () => plaine(1900, 412, '#d9c08a', '#c4a768') + herbeau(1900, 18, 4, '#a39a55') + batir([['auberge', 330, 442, 1.25], ['ecurie', 860, 440, 1.3], ['forge', 1330, 440, 1.25]]) + paves(1900),
    devant: () => devantHerbes(1900, 5, '#8f8a4c'),
    acteurs: [
      qqn('sabina', 'Sabina, l\'aubergiste', [430, 462], { dit: f => f('rations') ? o1('sabina', 'Qui dort au relais mange au relais. Bêtes comprises !') : o1('sabina', 'Bienvenue ! Essuie tes pieds. Ceux du chien aussi.') }),
      qqn('vitalis', 'Vitalis, le médecin des mules', [1010, 468], { dit: f => f('grisette') ? o1('vitalis', 'Une mule ne se plaint pas. C\'est à nous de deviner.') : o1('vitalis', 'Mulomedicus : médecin des mules. C\'est un vrai métier, et on y sent très mauvais !') }),
      qqn('tasgo', 'Tasgo, le garçon d\'écurie', [780, 474], { dit: f => f('soin') ? o1('tasgo', 'Grisette aime qu\'on lui gratte le front. Ne le dis à personne.') : o1('tasgo', 'Je dois finir l\'écurie avant midi.') }),
      qqn('lucco', 'Lucco, le marchand', [1560, 466], { dit: f => f('empire') ? o1('lucco', 'Un jour, je verrai l\'Égypte. J\'ai déjà acheté le chapeau.') : o1('lucco', 'Tu cherches des peignes ? Des lampes ? J\'ai tout !') }),
      { id: 'grisemule', nom: 'Grisette, la mule', im: 'mule', pos: [1160, 474], t: .82, d: f => DESSINS.mule({ leve: !f('grisette'), semelle: f('grisette') }), dit: f => f('grisette') ? [['', 'Grisette pose son pied, le regarde, puis te souffle dans les cheveux.']] : [['', 'Elle garde un pied en l\'air. Ses longues oreilles pendent. Il faut prévenir quelqu\'un.']] },
      { id: 'ami', nom: 'Un chien inconnu', pos: [250, 520], d: () => DESSINS.chienDebout({ c: ROBES[etat.chien.robe], langue: 1 }), t: .56, demi: 86, haut: 60, bas: 66, si: f => !f('ami') },
      endroit('cuisine', [330, 440], 90, 130, 'L\'auberge', 'On y mange, on y dort, et l\'on y raconte les nouvelles de tout l\'Empire.', [326, 456]),
      endroit('stalles', [880, 436], 60, 120, 'L\'écurie', 'Les messagers changent ici de cheval. Celui qui est fatigué se repose, un autre repart.', [886, 456]),
      endroit('feuforge', [1330, 440], 80, 130, 'La forge', 'Le forgeron répare les roues, les outils et les hipposandales.', [1300, 456]),
      chose('puitsrelais', 'puits', [620, 468], .8, 'Le puits', 'L\'eau est fraîche et propre. Dans un relais, on en tire toute la journée pour les bêtes.'),
      chose('ornieres', 'borne', [1760, 470], .85, 'La voie Domitienne', 'Elle va de l\'Italie à l\'Espagne. À force de passer, les roues ont creusé la pierre.', { o: { t: 'XV' } }),
      aPrendre('foin', 'foin', [1010, 534], .5, 'Du foin'), aPrendre('brosse', 'brosse', [640, 540], .5, 'Une brosse'), aPrendre('seau', 'seau', [500, 532], .5, 'Un seau'),
      tresor('de', 'de', [1840, 540], .3, 'Un dé à jouer', 'Taillé dans un os. Les voyageurs jouaient le soir, comme nous. Sur un dé, deux faces opposées font toujours 7.'), laPerle()
    ],
    quetes: [
      { id: 'tour', but: 'Découvre le relais', voir: ['cuisine', 'puitsrelais', 'stalles', 'feuforge', 'ornieres'], apres: [['', 'Un endroit pour manger, un pour dormir, un pour réparer : tout ce qu\'il faut sur une longue route.'], ['', 'Mais on te suit depuis un moment. Tu entends de petites pattes, derrière toi…']] },
      { id: 'ami', qui: 'ami', but: 'Quelqu\'un te suit. Retourne-toi !', si: ['tour'], avant: [['', 'Un chien. Le même poil. Le même regard. Il penche la tête, comme s\'il te connaissait depuis quinze mille ans.'], ['moi', '{chien} ?'], ['chien', 'Ouaf !']], apres: [['', 'Tu ne sais pas comment c\'est possible. Lui non plus. Mais il s\'assoit sur ton pied, et c\'est réglé.']] },
      { id: 'latin', qui: 'sabina', but: 'Va saluer Sabina, à l\'auberge', si: ['ami'], ep: 1, avant: o1('sabina', 'Salve ! Tu comprends quand je parle ? Aqua. Canis. Schola.', 'On dirait que oui. Voyons ça !'), apres: o1('sabina', 'Tu comprends vite. D\'où viens-tu ? Non, ne dis rien. J\'aime mieux deviner.') },
      { id: 'soin', qui: 'tasgo', but: 'Aide le garçon de l\'écurie', but2: 'Trouve du foin, une brosse et un seau', retour: 'Rapporte tout à Tasgo', si: ['ami'], prendre: ['foin', 'brosse', 'seau'], avant: o1('tasgo', 'Vingt-six bêtes, et je suis tout seul.', 'Si tu me trouves du foin, une brosse et un seau, je te présente la plus têtue.'), encore: o1('tasgo', 'Il en manque encore. Regarde le long de la route.'), apres: [['tasgo', 'Merci. D\'habitude, personne ne me demande si j\'ai besoin d\'aide.'], { id: 'tasgo', choix: [['Tu travailles ici depuis longtemps ?', [['tasgo', 'Depuis tout petit. Sabina est ma tante. Elle raconte que je suis né dans le foin.']], 'question'], ['À deux, on finira avant midi.', [['tasgo', 'Avant midi ! Alors j\'aurai le temps de voir passer les chars.']], 'aide']] }] },
      { id: 'rations', qui: 'sabina', but: 'Calcule le foin avec Sabina', si: ['latin'], ep: 1, avant: o1('sabina', 'Le marchand de foin arrive. S\'il me vend trop, je perds de l\'argent. S\'il me vend trop peu, les mules mangeront mon toit.') },
      { id: 'empire', qui: 'lucco', but: 'Parle à Lucco, le marchand', si: ['ami'], ep: 1, avant: o1('lucco', 'Je viens de Trèves, tout au nord. Vingt et un jours de route, et deux roues cassées !', 'Tu veux voir ma carte ? Elle est un peu tachée. C\'est de la sauce de poisson.') },
      { id: 'grisette', qui: 'grisemule', but: 'Une mule garde un pied en l\'air. Va la voir', si: ['soin', 'latin'], ep: 1, avant: [['vitalis', 'Ah, tu l\'as remarquée aussi ! Approche-toi par l\'épaule, jamais par-derrière.'], ['vitalis', 'Regarde, écoute, touche. Puis dis-moi ce que tu penses.']], apres: [['vitalis', 'Regarder, écouter, toucher… Qui t\'a appris cela ?'], ['moi', 'Une grand-mère. Il y a très, très longtemps.']] },
      { id: 'hippo', qui: 'vitalis', but: 'Écris le nom de la semelle avec Vitalis', si: ['grisette'], ep: 1, avant: o1('vitalis', 'Mon apprenti précédent écrivait ce mot avec un seul p. La mule en était vexée.') },
      { id: 'present', qui: 'vitalis', but: 'Vitalis a une grande nouvelle', si: ['hippo'], ep: 1, avant: o1('vitalis', 'J\'ai besoin d\'une aide sur la route de Nîmes. Toi, par exemple.', 'Mais d\'abord, montre-moi que tu sais tenir une écurie.') },
      { id: 'frise', qui: 'perle', but: 'Une lueur t\'appelle, près du puits', la: [560, 500], si: ['rations', 'empire', 'present'], ep: 1, avant: [['', 'La perle est tiède. La voix d\'Inès arrive de très loin.'], ['ines', 'Je suis perdue dans mes dates ! Aide-moi.']] },
      { id: 'chariots', qui: 'perle', but: 'Écoute encore la perle', la: [560, 500], si: ['frise'], ep: 1, avant: o1('ines', 'Les traces dans la pierre… Dis-moi ce que tu vois passer. Je l\'écrirai dans mon carnet.') }
    ]
  },

  /* ---------- 10. La colline d'Alésia racontée ---------- */
  oppidum: {
    l: 1700, depart: [160, 510], feu: [860, 500], ciel: ['#4c5779', '#eeb68c'], son: 'grillons', habit: TUNIQUE, chien: compagnon, motSoir: 'Banona ravive le feu. Va t\'asseoir près d\'elle.',
    loin: () => etoiles1(1700, 26, 190, 4) + rond(420, 120, 26, '#fbeeb8', NU) + collines(1700, 388, 46, 320, '#7d7f86', 3),
    mi: () => collines(1700, 404, 30, 300, '#77805f', 6) + batir([['cypres', 80, 412, .8], ['olivier', 620, 412, .8], ['cypres', 1500, 412, .9]]),
    sol: () => plaine(1700, 414, '#a99a6b', '#8f8056') + batir([['rempart', 930, 438, 1.5, { l: 560 }], ['tourGauloise', 960, 440, 1.6], ['tourGauloise', 1290, 440, 1.6], ['tourGauloise', 1640, 440, 1.6], ['maisonGauloise', 330, 440, 1.25], ['maisonGauloise', 640, 436, 1.05]]) + semis(12, 1700, 450, 600, 9, galet) + herbeau(1700, 24, 7, '#7d7a48'),
    devant: () => devantHerbes(1700, 8, '#5f5f3a'),
    acteurs: [
      qqn('banona', 'Banona, la conteuse', [760, 466], { dit: f => f('passe') ? o1('banona', 'Une histoire, c\'est comme un feu : si personne ne la nourrit, elle s\'éteint.') : o1('banona', 'J\'ai soixante-dix ans, ou soixante-douze. Je me suis arrêtée de compter, c\'était triste.') }),
      qqn('tasgo', 'Tasgo', [470, 470], { dit: f => f('melange') ? o1('tasgo', 'Moi, je parle gaulois à mes mules, et latin aux clients.') : o1('tasgo', 'D\'ici, on voit toute la route. Elle ne s\'arrête jamais.') }),
      qqn('vitalis', 'Vitalis', [1180, 470], { dit: f => f('fosse') ? o1('vitalis', 'Tant de fossés, tant de jours… Et personne pour compter les chevaux perdus.') : o1('vitalis', 'Mon genou me dit qu\'il va faire beau. Il se trompe une fois sur deux.') }),
      { id: 'oiseau', nom: 'Un oiseau noir', im: 'martinet', pos: [1440, 526], t: .5, si: f => !f('martinet'), dit: [['', 'Il ouvre ses longues ailes, les referme, et n\'avance pas.']] },
      endroit('mur', [1120, 440], 90, 130, 'Le vieux rempart', 'Des milliers de pierres, posées sans mortier. Par endroits, il a cinq mètres d\'épaisseur.', [1090, 456]),
      endroit('latour', [1290, 440], 70, 180, 'La tour', 'Pleine de pierres jusqu\'en haut. On surveillait la plaine et la rivière depuis son sommet.', [1330, 456]),
      endroit('hutte2', [330, 440], 90, 140, 'La maison de Banona', 'Des murs de terre, un toit de chaume, et un feu au milieu. Elle ne veut pas de tuiles : « Ça ne sent rien, une tuile. »', [330, 456]),
      { id: 'foyer2', nom: 'Le feu', pos: [860, 500], d: () => DESSINS.feu({}), t: .55, demi: 52, haut: 70, bas: 48, si: f => !f('colline'), info: ['Le feu de Banona', 'Elle l\'allume tous les soirs d\'été, pour ceux qui voudraient une histoire.'] },
      tresor('torque', 'torque', [1650, 530], .34, 'Un torque', 'Un collier rigide, porté par des guerriers et par des femmes puissantes. Celui-ci est en bronze, pas en or.'), laPerle()
    ],
    quetes: [
      { id: 'monter', but: 'Explore la colline', voir: ['hutte2', 'mur', 'latour'], apres: [['', 'La plaine est rose. En bas, la route brille comme un ruban.'], ['', 'Tasgo, Vitalis, Banona… Tu choisis avec qui parler en premier.']] },
      { id: 'melange', qui: 'tasgo', but: 'Parle avec Tasgo', si: ['monter'], ep: 1, avant: o1('tasgo', 'Banona dit que je suis gaulois. Sabina dit que je suis romain.', 'Et si j\'étais les deux ?'), apres: o1('tasgo', 'Alors je suis un mélange. Comme la soupe. C\'est bon, la soupe.') },
      { id: 'gaule', qui: 'banona', but: 'Assieds-toi près de Banona', si: ['monter'], ep: 1, avant: o1('banona', 'Pour comprendre une guerre, il faut d\'abord un pays. Donne-moi ce bâton.') },
      { id: 'passe', qui: 'banona', but: 'Écoute l\'histoire d\'Alésia', si: ['gaule'], ep: 1, avant: o1('banona', 'La grand-mère de ma grand-mère tenait cette histoire de sa grand-mère.', 'Je te la donne. Fais attention à chaque verbe : ils sont fragiles.'), apres: [{ id: 'alesia', choix: [['Il aurait dû continuer à se battre !', [['banona', 'Peut-être. Mais ses hommes mouraient de faim. Que vaut une victoire, s\'il n\'y a plus personne pour la voir ?']], 'combat'], ['Il a voulu sauver les siens.', [['banona', 'Certains le disent. César, lui, raconte la scène autrement. On ne saura jamais tout.']], 'paix']] }] },
      { id: 'fosse', qui: 'vitalis', but: 'Compte les fossés avec Vitalis', si: ['passe'], ep: 1, avant: o1('vitalis', 'Tu imagines ? Creuser autour d\'une colline entière, avec des pelles et des paniers !') },
      { id: 'preuve', qui: 'banona', but: 'Demande à Banona si tout est vrai', si: ['passe'], ep: 1, avant: o1('banona', 'Tu fronces les sourcils. Bien ! Il ne faut pas croire une histoire juste parce qu\'elle est belle.') },
      { id: 'martinet', qui: 'oiseau', but: '{chien} a trouvé quelque chose près du mur', si: ['melange', 'preuve'], ep: 1, avant: [['', 'Un oiseau sombre, à plat sur la pierre. Ses ailes sont presque plus longues que lui.'], ['tasgo', 'Un martinet ! Ils dorment en volant, tu savais ?']], apres: [['', 'Tu montes sur le mur. Tu ouvres la main. Il attend, il sent le vent…'], ['', 'Et il part. D\'un coup, comme une flèche.'], ['tasgo', 'Regarde-le ! Il a déjà traversé toute la plaine !']] },
      { id: 'guerrier', qui: 'banona', but: 'Écris un mot pour Banona', si: ['martinet', 'fosse'], ep: 1, avant: o1('banona', 'Je n\'ai jamais appris à écrire. Écris-moi un mot, un seul : celui de mon ancêtre.') },
      { id: 'anglais', qui: 'perle', but: 'Une lueur t\'appelle, près de la maison', la: [240, 490], si: ['guerrier'], ep: 1, avant: o1('ines', 'Mon amie Emma est arrivée de Londres. Elle veut tout savoir sur ta colline !') },
      { id: 'colline', qui: 'perle', but: 'Écoute encore la perle', la: [240, 490], si: ['anglais'], ep: 1, avant: o1('ines', 'Je suis debout au même endroit que toi. Raconte-moi ce que l\'on voyait d\'ici.') }
    ]
  },

  /* ---------- 11. La route ---------- */
  voie: {
    l: 2500, depart: [150, 510], feu: [2260, 520], ciel: ['#7fc3e2', '#fdf0c9'], son: 'grillons', habit: TUNIQUE, chien: compagnon, motSoir: 'Il fait enfin doux. Installe-toi au bivouac.',
    loin: () => rond(560, 90, 34, '#fbe28a', NU) + collines(2500, 384, 40, 360, '#c3cb97', 4) + forme('M900 386H1800V398H900Z', '#7fb0c2', NU),
    mi: () => collines(2500, 402, 26, 300, '#b3bd7e', 7) + semis(13, 2500, 406, 416, 3, (x, y, i) => i % 3 ? placer(DESSINS.olivier(), x, y, .6) : placer(DESSINS.cypres(), x, y, .6)),
    sol: () => plaine(2500, 414, '#dcc68c', '#c9ad6b') + semis(16, 2500, 424, 452, 14, (x, y) => placer(DESSINS.lavande(), x, y, .7)) + batir([['olivier', 420, 444, 1.3], ['olivier', 1340, 444, 1.55], ['olivier', 1760, 440, 1.2], ['olivier', 2360, 444, 1.4], ['puits', 1500, 436, 1.2]]) + paves(2500),
    devant: () => devantHerbes(2500, 11, '#a89a4e'),
    murs: [{ x: 1020, si: ['milles'], dit: o1('vitalis', 'Une minute ! Avant d\'aller plus loin, je veux savoir combien il reste de route. Les mules aussi.') }, { x: 1900, si: ['soleil'], dit: [['', '{chien} ne te suit pas. Quelque chose ne va pas. Reviens vers lui.']] }],
    acteurs: [
      qqn('vitalis', 'Vitalis', [560, 464], { pos: f => f('soleil') ? [2130, 466] : f('milles') ? [1240, 464] : [560, 464], dit: f => f('soleil') ? o1('vitalis', 'Aujourd\'hui, on marche tôt le matin et tard le soir. Midi, c\'est pour les lézards.') : o1('vitalis', 'J\'ai soif. Tu as soif ? Même la route a soif.') }),
      qqn('tasgo', 'Tasgo', [760, 470], { pos: f => f('soleil') ? [2360, 470] : f('milles') ? [1420, 480] : [760, 470], dit: f => f('ecole') ? o1('tasgo', 'A, B, C, D… Après, il y a une lettre qui ressemble à un peigne.') : o1('tasgo', 'Tu entends ? On dirait que les arbres grincent. Ce sont les cigales.') }),
      { id: 'mules', nom: 'Les mules', im: 'mule', pos: f => f('soleil') ? [1980, 470] : f('milles') ? [1130, 470] : [320, 470], t: .8, d: () => DESSINS.mule({ bat: 1, semelle: 1 }), dit: [['', 'Grisette avance sans se presser. Elle a retrouvé ses quatre pieds.']] },
      chose('borne15', 'borne', [900, 462], 1, 'La borne', 'MP XV : quinze milles. On lit aussi le nom d\'un empereur, qui voulait que tout le monde sache qui avait réparé la route.', { o: { t: 'XV' } }),
      chose('borne12', 'borne', [2060, 460], 1, 'Une autre borne', 'MP XII. Trois de moins ! On avance.', { o: { t: 'XII' } }),
      chose('lezard', 'lezard', [1650, 540], .5, 'Un lézard ocellé', 'Il se chauffe tôt le matin. À midi, il file à l\'ombre : c\'est le soleil qui règle la chaleur de son corps.'),
      aPrendre('gourde', 'eau', [1690, 474], .5, 'De l\'eau du puits'), aPrendre('linge', 'peauPliee', [1330, 536], .5, 'Un linge'),
      tresor('cigale', 'cigale', [2440, 520], .34, 'Une mue de cigale', 'La cigale a passé des années sous la terre. Un soir d\'été, elle est sortie de cette peau vide, et elle s\'est envolée.'), laPerle()
    ],
    quetes: [
      { id: 'bornes', qui: 'vitalis', but: 'Demande à Vitalis comment lire les pierres', ep: 1, avant: o1('vitalis', 'I, V, X, L, C : avec cinq lettres, on va loin. On va même jusqu\'à Rome !'), apres: o1('vitalis', 'Te voilà capable de lire toutes les routes de l\'Empire.') },
      { id: 'milles', qui: 'borne15', but: 'Avance jusqu\'à la borne et lis-la', si: ['bornes'], ep: 1, avant: [['', 'MP XV. Quinze milles jusqu\'à Nemausus.'], ['vitalis', 'Quinze, oui, mais depuis la borne d\'avant, on a déjà marché !']], apres: [['vitalis', 'Tant que ça ? Mes sandales demandent si l\'on est sûr du calcul.']] },
      { id: 'homophones', qui: 'tasgo', but: 'Rejoins Tasgo, à l\'ombre', si: ['milles'], ep: 1, avant: o1('tasgo', 'Le fils d\'un client m\'a donné sa vieille tablette. J\'apprends en cachette.', 'Mais il y a des mots qui font le même bruit. C\'est de la triche !') },
      { id: 'ecole', qui: 'tasgo', but: 'Regarde la tablette de Tasgo', si: ['homophones'], ep: 1, avant: o1('tasgo', 'Et toi, où as-tu appris ? Dans une école ? Avec des filles ?'), apres: [{ id: 'ecole', choix: [['Chez moi, tous les enfants y vont.', [['tasgo', 'Tous ? Même ceux des écuries ?'], ['moi', 'Même eux.'], ['tasgo', 'Alors j\'aimerais bien voir chez toi.']], 'tous'], ['Je t\'apprendrai une lettre par jour.', [['tasgo', 'Une par jour ? D\'accord. Commence par le T. Il me servira tout de suite.']], 'lettres']] }] },
      { id: 'secheresse', qui: 'vitalis', but: 'Observe les plantes avec Vitalis', si: ['milles'], ep: 1, avant: o1('vitalis', 'Pas une goutte depuis deux lunes. Et pourtant, regarde : tout vit !') },
      { id: 'secours', qui: 'vitalis', but: '{chien} titube ! Préviens Vitalis', but2: 'Trouve de l\'eau et un linge', retour: 'Reviens vite vers Vitalis', si: ['ecole', 'secheresse'], prendre: ['gourde', 'linge'], avant: [['', '{chien} avance de travers. Puis il se couche, d\'un coup, près du puits.'], ['vitalis', 'Le soleil ! Vite : de l\'eau du puits, et un linge. Cours, mais reste à l\'ombre quand tu peux.']], encore: o1('vitalis', 'Il faut les deux : l\'eau et le linge.'), apres: o1('vitalis', 'Bien. Maintenant, garde la tête froide et examine-le.') },
      { id: 'soleil', qui: 'perchien', but: '{chien} est couché près du puits. Soigne-le', si: ['secours'], ep: 1, apres: [['', 'Peu à peu, son souffle ralentit. Il lève une paupière. Il voit que tu es là. Il la referme.'], ['vitalis', 'Tu as fait ce qu\'il fallait, dans le bon ordre. On ne repart pas avant ce soir.']] },
      { id: 'climat', qui: 'vitalis', but: 'Rattrape Vitalis, plus loin sur la route', si: ['soleil'], ep: 1, avant: o1('vitalis', 'Ici, l\'été brûle et l\'automne noie. Il faut connaître son pays, si l\'on veut y soigner.') },
      { id: 'mediterranee', qui: 'tasgo', but: 'Tasgo montre l\'horizon', si: ['climat'], ep: 1, avant: o1('tasgo', 'La ligne bleue, là-bas. C\'est la mer ! Tu sais écrire son nom ? Il est long comme une journée.') },
      { id: 'droite', qui: 'perle', but: 'Une lueur t\'appelle, près de l\'olivier', la: [2300, 500], si: ['mediterranee'], ep: 1, avant: o1('ines', 'Je viens de retrouver un morceau de borne. Lis-moi ce qu\'elle racontait aux voyageurs.') }
    ]
  },

  /* ---------- 12. La villa ---------- */
  domaine: {
    l: 2000, depart: [150, 510], feu: [1720, 510], ciel: ['#93c8df', '#fbe6b9'], son: 'oiseaux', habit: TUNIQUE, chien: compagnon, motSoir: 'Les vendangeurs se reposent enfin. Un feu brûle près de leurs chambres.',
    loin: () => nuages(2000, 90, 190, 9) + collines(2000, 384, 50, 330, '#aebf83', 5),
    mi: () => collines(2000, 402, 26, 260, '#9fb572', 3) + semis(22, 2000, 406, 418, 6, (x, y) => placer(DESSINS.vigne(), x, y, .5)) + batir([['cypres', 330, 412, 1], ['cypres', 1070, 412, 1]]),
    sol: () => plaine(2000, 414, '#cdb574', '#b99a5a') + batir([['villa', 700, 442, 1.2], ['logis', 1660, 440, 1.2], ['pressoir', 1300, 442, .95]]) + semis(9, 330, 434, 450, 3, (x, y) => placer(DESSINS.vigne(), x, y, .95)) + herbeau(2000, 18, 5, '#9a8f4c'),
    devant: () => semis(12, 2280, 640, 660, 5, (x, y) => placer(DESSINS.vigne(), x, y, 1.7)),
    acteurs: [
      qqn('marcus', 'Marcus, le propriétaire', [520, 466], { dit: f => f('pluriels') ? o1('marcus', 'Mes chevaux, mes tonneaux, mes couteaux… J\'ai oublié quelque chose. Les clous !') : o1('marcus', 'Tu as vu cette colonne ? Elle vient de très loin. Elle a coûté plus cher que le bœuf.') }),
      qqn('vitalis', 'Vitalis', [900, 468], { dit: f => f('droits') ? o1('vitalis', 'Tasgo a de bonnes mains et de bons yeux. Il ne lui manque que les lettres.') : o1('vitalis', 'Un bœuf qui recule, c\'est un bœuf qui parle. Il faut écouter la phrase jusqu\'au bout.') }),
      qqn('tasgo', 'Tasgo', [1500, 472], { dit: f => f('droits') ? o1('tasgo', 'Le droit de jouer ? C\'est vraiment écrit ? Relis-moi ça.') : o1('tasgo', 'Les vendangeurs dorment à six par chambre. Au relais, j\'ai la mule pour moi tout seul.') }),
      qqn('lucco', 'Lucco, le marchand', [1130, 466], { dit: f => f('machine') ? o1('lucco', 'Dans le Nord, une bête et un homme récoltent un champ entier. Ici, on me rit au nez !') : o1('lucco', 'Encore toi ! Le monde est petit. L\'Empire, un peu moins.') }),
      { id: 'boeuf', nom: 'Rufus, le bœuf', im: 'boeufJoug', pos: [320, 474], t: .84, d: f => DESSINS.boeufJoug({ soigne: f('rufus'), joug: f('coussin') }), dit: f => f('coussin') ? [['', 'Rufus rumine. Son coussin est un peu de travers, et il a l\'air très élégant.']] : [['', 'Il recule dès que l\'on tend la main vers son cou.']] },
      endroit('maison', [700, 440], 120, 130, 'La maison de Marcus', 'Des colonnes, un jardin, un sol chauffé. Une seule famille y habite.', [700, 456]),
      endroit('logis', [1660, 440], 120, 90, 'Les chambres des travailleurs', 'De petites pièces, l\'une contre l\'autre. Il faut beaucoup de monde pour faire vivre un tel domaine.', [1660, 456]),
      endroit('presse', [1300, 440], 90, 130, 'Le pressoir', 'On écrase le raisin aux pieds. Puis cette grande poutre presse ce qui reste.', [1290, 456]),
      chose('jarre', 'dolium', [1420, 470], .95, 'Une grande jarre', 'Un dolium. On l\'enterre jusqu\'au col, pour que le vin reste frais.'),
      chose('mouton', 'mouton', [1880, 462], .62, 'Un mouton', 'On vient de le tondre. Il a l\'air étonné d\'être si léger.'), aPrendre('laine', 'laine', [1800, 520], .5, 'De la laine'), aPrendre('toile', 'peauPliee', [1000, 536], .5, 'Un morceau de toile'), aPrendre('fil', 'aiguille', [640, 536], .4, 'Une aiguille et du fil'),
      tresor('lampe', 'lampe', [1940, 540], .4, 'Une lampe à huile', 'En terre, avec un petit trou pour la mèche. Quelqu\'un a gravé dessous : « Je suis à Quieta. » Pas question de la lui emprunter !'), laPerle()
    ],
    quetes: [
      { id: 'visite', but: 'Fais le tour du domaine', voir: ['maison', 'presse', 'jarre', 'logis'], apres: [['', 'Les vignes, le pressoir, les jarres : tu peux suivre le raisin, du début à la fin.']] },
      { id: 'rufus', qui: 'boeuf', but: 'Va voir Rufus, le bœuf qui recule', si: ['visite'], ep: 1, avant: [['', 'Un bœuf énorme. Des yeux très doux. Il fait un pas en arrière.'], ['vitalis', 'Je te laisse faire. Je reste juste là.']], apres: [['marcus', 'Quinze jours de repos ? En pleine vendange ?'], ['vitalis', 'Quinze jours, ou plus de bœuf du tout.']] },
      { id: 'laine', qui: 'vitalis', but: 'Vitalis a une idée pour le joug', but2: 'Trouve de la laine, de la toile et du fil', retour: 'Rapporte tout à Vitalis', si: ['rufus'], prendre: ['laine', 'toile', 'fil'], avant: o1('vitalis', 'Quand la plaie sera guérie, le joug frottera encore. Il lui faut un coussin.', 'De la laine, une toile, une aiguille et du fil : cherche dans tout le domaine !'), encore: o1('vitalis', 'Pas encore tout. La laine, c\'est du côté du mouton. Oui, je sais, c\'est logique.'), apres: o1('vitalis', 'Parfait. Mes doigts sont trop gros pour coudre. Les tiens sont exactement à la bonne taille.') },
      { id: 'coussin', qui: 'vitalis', but: 'Couds le coussin de Rufus', si: ['laine'], ep: 1 },
      { id: 'remplir', qui: 'lucco', but: 'Aide Lucco à charger ses amphores', si: ['visite'], ep: 1, avant: o1('lucco', 'Un bateau attend à Narbonne. Si je me trompe d\'une seule amphore, on m\'accusera de l\'avoir bue !') },
      { id: 'machine', qui: 'lucco', but: 'Regarde le dessin de Lucco', si: ['remplir'], ep: 1, avant: o1('lucco', 'Tu soignes les bœufs, alors ceci va te plaire. Chez nous, la bête ne tire pas la machine : elle la pousse !') },
      { id: 'liquides', qui: 'tasgo', but: 'Tasgo fait une expérience', si: ['visite'], ep: 1, avant: o1('tasgo', 'J\'ai le droit de goûter l\'huile. Pas le vin. Regarde, j\'ai une idée.') },
      { id: 'pluriels', qui: 'marcus', but: 'Marcus fait ses comptes', si: ['coussin', 'machine'], ep: 1, avant: o1('marcus', 'Mon secrétaire a mal à la main. Écris pour moi : la liste de tout ce que je possède.') },
      { id: 'prix', qui: 'marcus', but: 'Calcule le prix du vin pour Marcus', si: ['pluriels'], ep: 1, avant: o1('marcus', 'Et maintenant, l\'argent. Lucco compte en deniers, moi en sesterces, et personne n\'est d\'accord.') },
      { id: 'droits', qui: 'tasgo', but: 'Va parler à Tasgo', si: ['liquides', 'prix'], ep: 1, avant: [['tasgo', 'Marcus a un fils de mon âge. Un professeur vient chez lui, rien que pour lui.'], ['tasgo', 'Moi, j\'apprends sur un bout de cire, entre deux seaux d\'eau.']], apres: [{ id: 'amitie', choix: [['Ce n\'est pas juste.', [['tasgo', 'Non. Mais tu m\'apprends, toi. Ça compte.']], 'juste'], ['Tu es mon ami. On apprendra ensemble.', [['tasgo', '… Tu peux le redire ? Je voudrais m\'en souvenir ce soir.']], 'ami']] }] },
      { id: 'amphore', qui: 'perle', but: 'Une lueur t\'appelle, près des jarres', la: [1380, 510], si: ['droits'], ep: 1, avant: o1('ines', 'J\'ai des centaines de morceaux de poterie devant moi. Comment s\'écrit le nom de ce vase, déjà ?') },
      { id: 'vendange', qui: 'perle', but: 'Écoute encore la perle', la: [1380, 510], si: ['amphore'], ep: 1, avant: o1('ines', 'Il fait froid sur mon chantier. Raconte-moi les vendanges, ça me réchauffera.') }
    ]
  },

  /* ---------- 13. Le pont ---------- */
  aqueduc: {
    l: 2200, depart: [150, 510], feu: [1900, 520], ciel: ['#8fc0d6', '#f8e6c4'], son: 'eau', habit: TUNIQUE, chien: compagnon, motSoir: 'Celer va mieux. Gaius prépare la soupe au bord de l\'eau.',
    loin: () => nuages(2200, 80, 170, 12) + collines(2200, 384, 90, 420, '#aab98a', 6),
    mi: () => collines(2200, 408, 24, 260, '#98ab74', 5),
    sol: () => placer(DESSINS.pontGard({ l: 1500, ciel: '#c6dcd8' }), 260, 436, 1.12) + plaine(2200, 424, '#d6c698', '#bfa977') + forme('M560 428Q900 418 1280 430Q1330 440 1290 456Q900 470 560 456Q520 440 560 428Z', '#7fb0be', 'stroke-width="2.5"') + trait('M640 440q24-6 48 0M820 446q24-6 48 0M1010 438q24-6 48 0M1170 446q24-6 48 0', '#e2f2f6', 3.5) + semis(18, 2200, 470, 600, 5, galet) + batir([['olivier', 90, 440, 1.2], ['olivier', 2090, 442, 1.4], ['grue', 1750, 442, 1]]) + herbeau(2200, 14, 9, '#8f8f52'),
    devant: () => devantHerbes(2200, 13, '#7f8a4c'),
    acteurs: [
      qqn('gaius', 'Gaius, le gardien de l\'eau', [600, 476], { pos: f => f('piles') ? [1500, 474] : [600, 476], dit: f => f('colique') ? o1('gaius', 'Écoute le pont. Tu entends ? C\'est l\'eau qui passe, là-haut. Elle ne dort jamais.') : o1('gaius', 'Le cheval ! Le cheval d\'abord !') }),
      qqn('vitalis', 'Vitalis', [1000, 486], { dit: f => f('colique') ? o1('vitalis', 'La colique, c\'est l\'ennemie de tous les chevaux. Cette nuit, on se relaiera.') : o1('vitalis', 'Regarde ses flancs. Ne le quitte pas des yeux.') }),
      qqn('tasgo', 'Tasgo', [1260, 484], { dit: f => f('cycle') ? o1('tasgo', 'Alors l\'eau que je bois a déjà été un nuage ? Et la mer ?') : o1('tasgo', 'Je n\'ose pas lever la tête. J\'ai peur que ça me tombe dessus.') }),
      { id: 'celer', nom: 'Celer, le cheval de la poste', im: 'chevalPoste', pos: [820, 484], t: .8, d: f => DESSINS.chevalPoste({ flanc: !f('colique') }), dit: f => f('colique') ? [['', 'Il marche un peu, s\'arrête, repart. Son ventre fait un bruit de ruisseau.']] : [['', 'Il gratte le sol. Il regarde son ventre, encore et encore.']] },
      endroit('arches', [420, 440], 80, 200, 'Les arches', 'Trois rangs, l\'un sur l\'autre. L\'eau passe tout en haut, dans un canal couvert.', [420, 470]),
      endroit('gardon', [1130, 440], 80, 60, 'Le Gardon', 'La rivière est tranquille aujourd\'hui. Après un gros orage, elle peut monter de plusieurs mètres.', [1130, 470]),
      endroit('roue', [1720, 442], 90, 180, 'La grue', 'Des hommes marchent dans la grande roue, comme des hamsters. La corde s\'enroule, et la pierre monte.', [1690, 462]),
      chose('croute', 'calcaire', [1600, 520], .5, 'Un bout de canal', 'L\'eau a laissé une croûte blanche : du calcaire. Il faut la gratter, année après année.'),
      tresor('marque', 'marqueTailleur', [2140, 530], .5, 'La marque d\'un tailleur', 'Des lettres et un nombre, gravés pour savoir où poser la pierre. Un mode d\'emploi vieux de deux mille ans !'), laPerle()
    ],
    quetes: [
      { id: 'colique', qui: 'celer', but: 'Un cheval a mal. Cours le voir !', ep: 1, avant: [['gaius', 'Il est arrivé au galop cette nuit. Il a vidé un sac de grain entier, et depuis…'], ['vitalis', 'Tout un sac ? Approche-toi doucement. Parle-lui.']], apres: [['vitalis', 'Maintenant, on attend. C\'est long, et c\'est très important.'], ['gaius', 'Alors attendons ensemble. Et je vous montre mon pont !']] },
      { id: 'regarder', but: 'Découvre le pont pendant que Celer se repose', voir: ['arches', 'gardon', 'croute', 'roue'], si: ['colique'], apres: [['', 'Pas de mortier dans les grands rangs du bas : les pierres se tiennent toutes seules, par leur poids.']] },
      { id: 'trajet', qui: 'gaius', but: 'Suis le chemin de l\'eau avec Gaius', si: ['regarder'], ep: 1, avant: o1('gaius', 'On me dit : « Gaius, tu gardes un pont. » Pas du tout ! Je garde une rivière.') },
      { id: 'descente', qui: 'gaius', but: 'Calcule la pente avec Gaius', si: ['trajet'], ep: 1, avant: o1('gaius', 'Tu sais combien elle descend, à chaque kilomètre ? La longueur de mon avant-bras !') },
      { id: 'piles', qui: 'gaius', but: 'Répare le canal', si: ['descente'], ep: 1, avant: o1('gaius', 'Un morceau s\'est affaissé après l\'orage. Si la pente est fausse, Nîmes n\'aura pas d\'eau ce soir.'), apres: o1('gaius', 'Elle avance ! Tu l\'entends ? Tu viens de donner à boire à une ville entière.') },
      { id: 'cycle', qui: 'tasgo', but: 'Réponds à la question de Tasgo', si: ['regarder'], ep: 1, avant: o1('tasgo', 'Et la source, elle vient d\'où ? Et l\'eau d\'avant la source ? Et celle d\'avant ?') },
      { id: 'participes', qui: 'gaius', but: 'Écris l\'histoire du pont pour Gaius', si: ['piles'], ep: 1, avant: o1('gaius', 'Mon grand-père a tiré des pierres ici. Son nom n\'est écrit nulle part. Aide-moi à raconter.') },
      { id: 'partage', qui: 'vitalis', but: 'Vitalis pense déjà à Nîmes', si: ['piles', 'cycle'], ep: 1, avant: o1('vitalis', 'Là-bas, un bassin rond coupe la rivière en morceaux. Les thermes, les fontaines, les riches. Voyons qui boit quoi.'), apres: [{ id: 'eau', choix: [['Moi, j\'aurais donné plus aux fontaines.', [['vitalis', 'Les fontaines, c\'est pour tout le monde. Tu ferais une bonne magistrate.']], 'fontaines'], ['Il faut aussi laver les rues.', [['vitalis', 'Tu as déjà senti une ville en été, toi. Tu as raison.']], 'rues']] }] },
      { id: 'anglais', qui: 'perle', but: 'Une lueur t\'appelle, au bord de l\'eau', la: [1360, 510], si: ['participes', 'partage'], ep: 1, avant: o1('ines', 'Emma filme le pont du Gard, et elle a oublié tous ses mots français !') },
      { id: 'aqueduc', qui: 'perle', but: 'Écoute encore la perle', la: [1360, 510], si: ['anglais'], ep: 1, avant: o1('ines', 'Un mot pour mon panneau, avec un « que » au milieu et un c tout seul à la fin.') },
      { id: 'traverse', qui: 'perle', but: 'Une dernière phrase pour Inès', la: [1360, 510], si: ['aqueduc'], ep: 1, avant: o1('ines', 'Et la phrase du jour. Lis-la, ferme les yeux, puis écris-la.') }
    ]
  },

  /* ---------- 14. La ville ---------- */
  ville: {
    l: 2700, depart: [150, 510], feu: [2300, 520], ciel: ['#8cc6e0', '#fdeec9'], son: 'oiseaux', habit: TUNIQUE, chien: f => f('ruelles'), motSoir: 'La ville s\'endort. Tes amis t\'attendent autour du feu.',
    loin: () => nuages(2700, 80, 170, 15) + collines(2700, 384, 50, 380, '#b6c08e', 4) + batir([['tourGauloise', 900, 344, .5]]),
    mi: () => fois(24, i => { const x = i * 118 + alea(i) * 30, y = 416; return rect(x - 46, y - 74 - i % 3 * 16, 92, 80 + i % 3 * 16, 0, ['#e8d9b8', '#dcc8a0', '#efe2c6'][i % 3], 'stroke-width="2.5"') + forme(`M${x - 54} ${y - 72 - i % 3 * 16}L${x - 40} ${y - 96 - i % 3 * 16}H${x + 40}L${x + 54} ${y - 72 - i % 3 * 16}Z`, TUILE, 'stroke-width="2.5"') + rect(x - 24, y - 56, 14, 18, 1, '#5b4a3c', NU) + rect(x + 10, y - 56, 14, 18, 1, '#5b4a3c', NU); }),
    sol: () => dallage(2700, '#dccfae', '#c3b48c') + batir([['porte', 200, 444, 1.15], ['etal', 520, 446, 1.05], ['temple', 900, 444, 1.2], ['bassin', 1210, 486, .8], ['thermes', 1530, 444, 1.15], ['amphitheatre', 2060, 444, 1.3], ['cypres', 1300, 440, .9], ['cypres', 2480, 440, 1], ['cypres', 2600, 440, .85]]),
    acteurs: [
      qqn('hedone', 'Hédone, le médecin', [640, 468], { dit: f => f('marche') ? o1('hedone', 'Mes malades demandent souvent où est le médecin. Je leur réponds : « Devant vous. »') : o1('hedone', 'Tu cherches quelqu\'un ? Ou plutôt quelque chien ?') }),
      qqn('marcus', 'Marcus', [1420, 468], { dit: f => f('bain') ? o1('marcus', 'Aux thermes, on lave son corps, et on salit la réputation des voisins.') : o1('marcus', 'En ville, je porte ma toge. Elle est lourde, elle gratte, elle est magnifique.') }),
      qqn('vitalis', 'Vitalis', [1120, 474], { dit: f => f('chatte') ? o1('vitalis', 'Parfois, soigner, c\'est seulement ne pas déranger.') : o1('vitalis', 'Trop de monde. Pas assez de mules. Vivement la route !') }),
      qqn('tasgo', 'Tasgo', [2330, 474], { dit: f => f('economies') ? o1('tasgo', etat.souvenirs.amitie === 'ami' ? 'Tu m\'as dit que j\'étais ton ami. J\'y ai pensé tous les soirs.' : 'Douze mois. Je les ai gravés sur ma tablette. J\'en effacerai un à chaque lune.') : o1('tasgo', 'Ils crient fort, là-dedans ! On doit les entendre jusqu\'au relais.') }),
      { id: 'minette', nom: 'Une chatte dans un panier', im: 'chatte', pos: [2560, 500], t: .5, d: f => DESSINS.chatte({ petits: f('chatte') }), dit: f => f('chatte') ? [['', 'Trois petites boules de poil tètent, les yeux fermés. Leur mère ronronne.']] : [['', 'Elle miaule doucement. Elle a l\'air de chercher la paix.']] },
      endroit('maisoncarree', [900, 440], 110, 200, 'Le temple du forum', 'Il est dédié à deux jeunes princes de Rome. Il est toujours debout : on l\'appelle la Maison Carrée.', [900, 460]),
      endroit('arenes', [2060, 440], 150, 220, 'L\'amphithéâtre', 'Trente-quatre rangs de gradins. Les plus riches sont en bas, près de la piste. Les plus pauvres, tout en haut.', [2060, 460]),
      endroit('bains', [1530, 440], 110, 160, 'Les thermes', 'De la vapeur, des rires, des plongeons. Presque tout le monde y va.', [1560, 460]),
      chose('chateau', 'bassin', [1210, 486], .8, 'Le bassin de l\'eau', 'La rivière de Gaius arrive ici ! Elle repart par des trous ronds, vers chaque quartier.'),
      tresor('crocodile', 'asNimes', [2670, 530], .36, 'Un as de Nîmes', 'Une pièce de bronze, avec un crocodile attaché à un palmier. Il rappelle que Rome a conquis l\'Égypte. C\'est encore l\'emblème de Nîmes !'), laPerle()
    ],
    quetes: [
      { id: 'ruelles', qui: 'hedone', but: '{chien} a filé ! Demande de l\'aide à Hédone', ep: 1, avant: [['hedone', 'Un chien avec une langue énorme ? Il a couru après un chat, dans les ruelles.'], ['hedone', 'D\'ici, je vois tout le quartier. Dis-moi le chemin, je le lui crierai.']], apres: [['chien', 'Ouaf ! Ouaf !'], ['hedone', 'Le chat a gagné. Comme toujours.']] },
      { id: 'voirville', but: 'Découvre la ville', voir: ['maisoncarree', 'chateau', 'bains', 'arenes'], si: ['ruelles'], apres: [['', 'Autour du temple, la grande place s\'appelle le forum. On y vend, on y juge, on s\'y dispute.'], ['', 'Tu as mal au cou, à force de lever la tête.']] },
      { id: 'marche', qui: 'hedone', but: 'Fais les courses d\'Hédone', si: ['ruelles'], ep: 1, avant: o1('hedone', 'Le vendeur d\'onguents est honnête, mais il compte très mal. Vérifie ta monnaie !') },
      { id: 'digestion', qui: 'hedone', but: 'Réponds à la question du médecin', si: ['marche'], ep: 1, avant: o1('hedone', 'Vitalis dit que tu soignes les ventres des chevaux. Et ceux des gens, tu les connais ?'), apres: o1('hedone', 'On m\'a dit cent fois qu\'une femme ne pouvait pas soigner. J\'ai soigné ceux qui le disaient.') },
      { id: 'bain', qui: 'marcus', but: 'Marcus sort des thermes', si: ['voirville'], ep: 1, avant: o1('marcus', 'Toi, tu n\'es jamais allée aux thermes ! Écoute bien. Il y a un ordre, et l\'on ne plaisante pas avec l\'ordre.') },
      { id: 'chaleur', qui: 'marcus', but: 'Devine comment le sol chauffe', si: ['bain'], ep: 1, avant: o1('marcus', 'Là-dedans, sans sandales, on se brûle les pieds. Pourtant, je n\'ai jamais vu de feu. Mystère !') },
      { id: 'tesselles', qui: 'marcus', but: 'Termine la mosaïque des thermes', si: ['chaleur'], ep: 1, avant: o1('marcus', 'J\'ai payé cette mosaïque, et l\'artisan s\'est foulé le poignet. La moitié ! J\'ai une moitié de mosaïque !') },
      { id: 'chatte', qui: 'minette', but: 'Derrière l\'amphithéâtre, quelqu\'un miaule', si: ['voirville', 'digestion'], ep: 1, avant: [['', 'Un vieux panier, dans un coin d\'ombre. Deux yeux dorés te regardent.'], ['vitalis', 'Tiens, une chatte ! C\'est encore rare, par ici. Doucement, elle ne te connaît pas.']], apres: [['', 'Tu t\'assois un peu plus loin. {chien} aussi, sans un bruit. On attend.'], ['', 'Et puis, un tout petit cri. Un deuxième. Un troisième !'], { id: 'chatons', choix: [['On pourrait en garder un ?', [['vitalis', 'Pas avant deux ou trois mois. Pour l\'instant, ils ont besoin de leur mère.']], 'garder'], ['Chut. On les laisse tranquilles.', [['vitalis', 'Voilà. Tu as compris tout le métier.']], 'calme']] }] },
      { id: 'avis', qui: 'tasgo', but: 'Rejoins Tasgo, devant l\'amphithéâtre', si: ['chatte'], ep: 1, avant: o1('tasgo', 'Tout le monde parle en même temps. Qui dit vrai ? Et qui dit seulement ce qu\'il pense ?') },
      { id: 'economies', qui: 'tasgo', but: 'Compte les pièces de Tasgo', si: ['avis', 'tesselles'], ep: 1, avant: [['tasgo', 'Vitalis veut bien me prendre comme apprenti ! Mais il me faudrait une mule à moi.'], ['tasgo', 'J\'ai compté trois fois. J\'ai trouvé trois résultats. À toi.']], apres: [['tasgo', 'Douze mois ! Un tour des saisons, et j\'aurai ma mule !'], ['chien', 'Ouaf !']] },
      { id: 'lettre', qui: 'tasgo', but: 'Aide Tasgo à écrire sa lettre', si: ['economies'], ep: 1, avant: o1('tasgo', 'Ma première lettre. Lucco la portera à Banona, et Sabina la lui lira.', 'Il me faut hier, aujourd\'hui et demain dans la même page !') },
      { id: 'amphi', qui: 'perle', but: 'Une lueur t\'appelle, près des cyprès', la: [2440, 510], si: ['lettre'], ep: 1, avant: o1('ines', 'Je suis à Nîmes, sur les gradins. Il ne me manque qu\'un mot pour ma carte postale.') },
      { id: 'pierre', qui: 'perle', but: 'Écoute encore la perle', la: [2440, 510], si: ['amphi'], ep: 1, avant: o1('ines', 'Dernière phrase. Je crois que ton ami Tasgo l\'aurait aimée.') }
    ]
  }
});
/* Dans la rue, c'est le chien lui-même que l'on va voir quand il a trop chaud. */
MONDES.voie.acteurs.push({ id: 'perchien', nom: 'Ton chien, couché', pos: [1520, 520], d: () => DESSINS.chienCouche({ c: ROBES[etat.chien.robe] }), t: .56, demi: 98, haut: 40, bas: 68, si: f => f('ecole') && f('secheresse') && !f('soleil') });
MONDES.voie.chien = f => !(f('ecole') && f('secheresse')) || f('soleil');
