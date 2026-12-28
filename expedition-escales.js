/* « L'expédition du temps » : les escales, dans l'ordre des programmes du CE2, du CM1 et du CM2.
 * verbes et temps : ce que l'escale travaille. regle : la leçon, courte. modele : [verbe, temps] du tableau.
 * animal et fait : la photo gagnée pour l'album. Les faits sont réels. */
const Escales = (() => {
  const ER = ['soigner', 'donner', 'caresser', 'regarder', 'trouver', 'porter', 'chercher', 'traverser', 'observer', 'écouter', 'examiner', 'étudier', 'oublier', 'jouer', 'crier'];
  const GECER = ['manger', 'nager', 'ranger', 'partager', 'plonger', 'voyager', 'changer', 'lancer', 'commencer', 'avancer', 'effacer'];
  const IR = ['finir', 'choisir', 'grandir', 'bondir', 'guérir', 'nourrir', 'remplir', 'réussir', 'obéir', 'grossir'];
  const HUIT = ['aller', 'faire', 'dire', 'venir', 'pouvoir', 'voir', 'vouloir', 'prendre'];
  const ETRE = ['aller', 'venir', 'arriver', 'entrer', 'rester', 'tomber', 'monter', 'retourner'];
  const CHANGE = ['nettoyer', 'essuyer', 'appeler', 'jeter', 'acheter', 'lever', 'promener'];
  const CE2 = [...ER, ...GECER, 'être', 'avoir', ...HUIT];

  const LISTE = [
    { id: 'pr-er', niveau: 'CE2', titre: 'Le présent en -er', sous: 'soigner, nager, lancer', temps: ['pr'], verbes: [...ER, ...GECER], modele: ['nager', 'pr'],
      regle: ['On entend souvent la même chose, mais on n\'écrit pas pareil : cherche toujours qui fait l\'action.', 'Avec « nous », nager garde un « e » (nageons) et lancer prend une cédille (lançons).'],
      animal: ['renard', {}], fait: 'Le renard écoute une souris qui bouge sous la neige. Il saute, puis il plonge le museau en avant.' },
    { id: 'pr-etre', niveau: 'CE2', titre: 'Les cinq rebelles', sous: 'être, avoir, aller, faire, dire au présent', temps: ['pr'], verbes: ['être', 'avoir', 'aller', 'faire', 'dire'], modele: ['faire', 'pr'],
      regle: ['Seuls trois verbes finissent par « -tes » avec « vous » : vous êtes, vous faites, vous dites.', 'Quatre finissent par « -ont » avec « ils » : ils ont, ils sont, ils vont, ils font.'],
      animal: ['dauphin', {}], fait: 'Chaque grand dauphin a un sifflement à lui, un peu comme un prénom. Les autres font ce sifflement pour l\'appeler.' },
    { id: 'pr-huit', niveau: 'CE2', titre: 'Les métamorphes', sous: 'venir, pouvoir, voir, vouloir, prendre au présent', temps: ['pr'], verbes: ['venir', 'pouvoir', 'voir', 'vouloir', 'prendre'], modele: ['pouvoir', 'pr'],
      regle: ['Je peux, tu peux, je veux, tu veux : un « x ». Il peut, il veut : un « t ».', 'Prendre garde son « d » au singulier : je prends, il prend. Puis il le perd : nous prenons, ils prennent.'],
      animal: ['pieuvre', {}], fait: 'La pieuvre prend un coquillage et sent son goût avec ses ventouses. Elle peut aussi changer de couleur en un instant.' },
    { id: 'im-er', niveau: 'CE2', titre: 'Le pays d\'autrefois', sous: 'l\'imparfait des verbes en -er, être et avoir', temps: ['im'], verbes: [...ER, ...GECER, 'être', 'avoir'], modele: ['crier', 'im'],
      regle: ['Les terminaisons sont les mêmes pour tous les verbes : -ais, -ais, -ait, -ions, -iez, -aient.', 'Le « i » de -ions reste, même après un autre « i » : nous criions. Devant « a », nager garde son « e » : je nageais.'],
      animal: ['mammouth', {}], fait: 'Les mammouths laineux mangeaient surtout de l\'herbe. Leurs défenses poussaient pendant toute leur vie.' },
    { id: 'im-huit', niveau: 'CE2', titre: 'La grotte aux souvenirs', sous: 'l\'imparfait des verbes irréguliers', temps: ['im'], verbes: HUIT, modele: ['voir', 'im'],
      regle: ['Pars du présent avec « nous » : nous prenons donne je prenais, nous faisons donne je faisais.', 'Voir garde son « y » et prend le « i » : nous voyions.'],
      animal: ['cheval', { c: '#c9a06a', k: '#5b3f2a' }], fait: 'Il y a quinze mille ans, des chevaux sauvages vivaient en Europe. Des artistes les voyaient passer et les peignaient dans les grottes.' },
    { id: 'fu-er', niveau: 'CE2', titre: 'Le port de demain', sous: 'le futur des verbes en -er', temps: ['fu'], verbes: [...ER, ...GECER], modele: ['jouer', 'fu'],
      regle: ['Prends l\'infinitif entier et ajoute -ai, -as, -a, -ons, -ez, -ont : c\'est presque le verbe avoir.', 'Le « e » reste même si on ne l\'entend pas : je jouerai, il criera.'],
      animal: ['tortueMer', {}], fait: 'Cette petite tortue nagera longtemps en haute mer. Dans vingt ou trente ans, elle retrouvera la région où elle est née pour y pondre.' },
    { id: 'fu-huit', niveau: 'CE2', titre: 'Les racines cachées', sous: 'le futur des verbes irréguliers', temps: ['fu'], verbes: ['être', 'avoir', ...HUIT], modele: ['voir', 'fu'],
      regle: ['Les terminaisons ne changent pas, mais le début du verbe se transforme : ser-, aur-, ir-, fer-, viendr-, voudr-.', 'Voir et pouvoir prennent deux « r » : je verrai, je pourrai.'],
      animal: ['papillon', {}], fait: 'Cette chenille fera une chrysalide. Dans quelques semaines, elle aura des ailes et ira de fleur en fleur.' },
    { id: 'pc-er', niveau: 'CE2', titre: 'Le train d\'hier', sous: 'le passé composé avec avoir', temps: ['pc'], verbes: [...ER, ...GECER], modele: ['trouver', 'pc'],
      regle: ['Deux mots : avoir au présent, puis le participe passé.', '« é » ou « er » ? Essaie avec prendre : « j\'ai pris », donc « j\'ai trouvé ».'],
      animal: ['oiseau', {}], fait: 'Des savants ont posé une bague légère à la patte de milliers d\'oiseaux. Ils ont ainsi trouvé où ces oiseaux passent l\'hiver.' },
    { id: 'pc-huit', niveau: 'CE2', titre: 'Les participes rares', sous: 'être, avoir, faire, dire, pouvoir, voir, vouloir, prendre au passé composé', temps: ['pc'], verbes: ['être', 'avoir', 'faire', 'dire', 'pouvoir', 'voir', 'vouloir', 'prendre'], modele: ['prendre', 'pc'],
      regle: ['Eu, été, pu, vu, voulu : pas de lettre muette. Pris, dit, fait : une lettre muette.', 'Pour l\'entendre, mets le mot au féminin : une photo prise, une chose dite, une cabane faite.'],
      animal: ['poisson', { c: '#4f6f95' }], fait: 'En 1938, des pêcheurs ont pris un cœlacanthe. Les savants ont vu là un poisson qu\'ils croyaient disparu depuis plus de soixante millions d\'années.' },
    { id: 'pc-etre', niveau: 'CE2', titre: 'Le passage secret', sous: 'le passé composé avec être', temps: ['pc'], verbes: ETRE, modele: ['aller', 'pc'],
      regle: ['Quelques verbes choisissent « être » : aller, venir, arriver, entrer, rester, tomber, monter, retourner.', 'Alors le participe s\'accorde avec le sujet : elle est tombée, elles sont tombées.'],
      animal: ['girafe', {}], fait: 'En 1827, une girafe est arrivée à Paris. Elle est venue à pied depuis Marseille, et des foules sont allées la voir.' },
    { id: 'mix-ce2', niveau: 'CE2', titre: 'Le carrefour des temps', sous: 'les quatre temps mélangés', temps: ['pr', 'im', 'fu', 'pc'], verbes: [...CE2, ...ETRE], modele: null,
      regle: ['Regarde d\'abord le temps demandé, puis qui fait l\'action.', 'Présent : maintenant. Imparfait : autrefois, souvent. Passé composé : hier, une fois. Futur : demain.'],
      animal: ['flamant', {}], fait: 'Ce flamant est né gris. Il a mangé de petites crevettes roses, et ses plumes ont pris leur couleur. Il restera rose tant qu\'il en mangera.' },

    { id: 'ir-1', niveau: 'CM1', titre: 'La vallée du deuxième groupe', sous: 'finir, bondir, nourrir au présent et à l\'imparfait', temps: ['pr', 'im'], verbes: IR, modele: ['finir', 'pr'],
      regle: ['Ces verbes en -ir ajoutent « ss » : nous finissons, ils finissaient.', 'Au présent, le singulier finit par -is, -is, -it.'],
      animal: ['lion', {}], fait: 'Le lion rugit surtout la nuit. Par temps calme, on l\'entend à plusieurs kilomètres.' },
    { id: 'ir-2', niveau: 'CM1', titre: 'La réserve d\'hiver', sous: 'finir, grossir, choisir au futur et au passé composé', temps: ['fu', 'pc'], verbes: IR, modele: ['finir', 'pc'],
      regle: ['Futur : l\'infinitif entier, comme toujours. Je finirai.', 'Passé composé : avoir, puis un participe en « i », sans lettre muette. J\'ai fini.'],
      animal: ['ours', {}], fait: 'Cet ours a grossi tout l\'automne. Il finira l\'hiver bien plus maigre, sans avoir presque rien mangé.' },
    { id: 'change', niveau: 'CM1', titre: 'Les verbes caméléons', sous: 'nettoyer, appeler, jeter, acheter, lever', temps: ['pr', 'fu'], verbes: CHANGE, modele: ['appeler', 'pr'],
      regle: ['Quand le « e » qui suit est muet, le verbe se renforce : j\'appelle, je jette, je lève, je nettoie.', 'Quand on entend la terminaison, il redevient simple : nous appelons, vous nettoyez. Au futur, il reste renforcé : j\'appellerai.'],
      animal: ['ecureuil', {}], fait: 'L\'écureuil oublie une partie de ses graines. Au printemps, certaines lèvent et donnent de jeunes arbres.' },
    { id: 'recits', niveau: 'CM1', titre: 'Le conteur', sous: 'imparfait ou passé composé ?', temps: ['im', 'pc'], verbes: [...CE2, ...ETRE, ...IR], modele: null, recits: true,
      regle: ['L\'imparfait peint le décor : ce qui durait, ce qui se répétait.', 'Le passé composé raconte l\'événement : ce qui est arrivé, une fois. « La nuit tombait quand un hibou a crié. »'],
      animal: ['hibou', {}], fait: 'Un hibou regardait la clairière. Un bruit a craqué derrière lui : il a tourné la tête presque à l\'envers, sans bouger le corps.' },
    { id: 'mix-cm1', niveau: 'CM1', titre: 'La tempête des temps', sous: 'tous les verbes, quatre temps', temps: ['pr', 'im', 'fu', 'pc'], verbes: [...CE2, ...ETRE, ...IR, ...CHANGE], modele: null,
      regle: ['Tout est mélangé. Prends le temps de chercher le sujet : remplace-le par il, elle, nous, vous, ils ou elles.'],
      animal: ['harfang', {}], fait: 'Le harfang des neiges chasse aussi le jour : l\'été, dans l\'Arctique, le soleil ne se couche presque pas. Quand l\'hiver reviendra, il cherchera ses proies dans la pénombre.' },

    { id: 'ps', niveau: 'CM2', titre: 'Le temps des légendes', sous: 'le passé simple, avec il et ils', temps: ['ps'], verbes: [...ER, ...GECER, ...ETRE, 'être', 'avoir', ...HUIT, ...IR], personnes: [2, 5], modele: ['traverser', 'ps'],
      regle: ['C\'est le passé des livres. En -er : il trouva, ils trouvèrent, sans « t ».', 'Les autres : il fit, il vit, il prit, il dit ; il fut, il eut, il put, il voulut ; il vint, ils vinrent.'],
      animal: ['elephant', {}], fait: 'En 218 avant Jésus-Christ, Hannibal traversa les Alpes avec une armée et des éléphants. Le froid et la montagne furent terribles.' },
    { id: 'pq', niveau: 'CM2', titre: 'Avant avant-hier', sous: 'le plus-que-parfait', temps: ['pq'], verbes: [...CE2, ...ETRE, ...IR], modele: ['venir', 'pq'],
      regle: ['Un passé encore plus ancien : être ou avoir à l\'imparfait, puis le participe.', 'J\'avais trouvé, elle était venue. Avec « être », on accorde toujours.'],
      animal: ['ammonite', {}], fait: 'Quand les premiers humains sont apparus, les ammonites avaient disparu depuis plus de soixante millions d\'années.' },
    { id: 'mix-cm2', niveau: 'CM2', titre: 'Le sommet du temps', sous: 'les six temps, tous les verbes', temps: ['pr', 'im', 'fu', 'pc', 'ps', 'pq'], verbes: [...CE2, ...ETRE, ...IR, ...CHANGE], modele: null,
      regle: ['Six temps, tous les verbes. Tu as traversé tout le voyage : à toi.'],
      animal: ['narval', {}], fait: 'Autrefois, on vendait la dent du narval comme une corne de licorne. Des savants ont montré ce que c\'était. On étudie encore à quoi elle sert.' }
  ];

  /* Le récit : {forme juste|verbe}. La phrase ne permet qu'un seul choix. */
  const RECITS = [
    ['La nuit {tombait|tomber} doucement quand, soudain, un hibou {a crié|crier}.', 'La nuit : un décor qui dure. Le cri : un événement.'],
    ['Pendant que les rennes {mangeaient|manger} du lichen, un loup {est arrivé|arriver} d\'un seul bond.', 'Manger dure, l\'arrivée se produit d\'un coup.'],
    ['Autrefois, ma grand-mère {allait|aller} à l\'école à pied, tous les matins.', 'Tous les matins : une habitude, donc l\'imparfait.'],
    ['Hier, à midi pile, la jument {a donné|donner} naissance à un poulain.', 'Hier à midi pile : un événement précis.'],
    ['Le chaton {avait|avoir} froid, alors nous {avons pris|prendre} une couverture.', 'Le froid durait. Ensuite, une action : le passé composé.'],
    ['Chaque été, les hirondelles {venaient|venir} dans la grange. Un jour, elles {sont venues|venir} plus tôt.', 'Chaque été : une habitude. Un jour : une seule fois, avec l\'accord.'],
    ['Il {faisait|faire} très beau. Tout à coup, l\'orage {a commencé|commencer}.', 'Le beau temps est le décor. « Tout à coup » annonce l\'événement.'],
    ['Nous {observions|observer} les étoiles quand une météorite {est tombée|tomber}.', 'Observer durait. « Tombée » s\'accorde avec « météorite ».'],
    ['Le vieux chien {était|être} toujours calme. Mais ce jour-là, il {a aboyé|aboyer} pendant dix minutes.', '« Toujours » : le décor. « Ce jour-là » : une seule fois.'],
    ['Quand la vétérinaire {est entrée|entrer}, le lapin {dormait|dormir} déjà.', 'Elle entre d\'un coup. Le lapin dormait depuis un moment.'],
    ['Avant, on {voyait|voir} beaucoup de loutres ici. Puis elles {sont parties|partir}, un hiver.', '« Avant » : cela durait. « Puis » : un événement, avec l\'accord.'],
    ['Les pêcheurs {rangeaient|ranger} leurs filets quand un dauphin {a sauté|sauter} hors de l\'eau.', 'Ranger durait, le saut est un éclair.']
  ];
  return { LISTE, RECITS };
})();
