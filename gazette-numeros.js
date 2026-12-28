/* « La gazette du refuge » : les numéros du journal, dans l'ordre des programmes du CE2, du CM1 et du CM2.
 *
 * Chaque ligne de `textes` est une question :
 *   G consigne|groupe donné|réponse/autre réponse|pourquoi    un groupe à réécrire
 *   S phrase où *mot* commande le verbe {verbe|infinitif|pronom}
 *   T phrase avec des trous {réponse/autre réponse|mot donné|pourquoi}
 *   C phrase // phrase, où [faux|juste|pourquoi] marque une erreur
 *   D phrase à écrire en entier
 * pourquoi : « tortues fp » (s'accorde avec tortues, féminin pluriel), « tortues elles » (sujet tortues, on peut dire elles),
 *   « >les » (« les » annonce le pluriel), ou une explication libre.
 * consigne : ce qu'on demande pour les trous. aide : l'indice de la 2e erreur, quand l'explication donnerait la réponse.
 * Tout ce qui est raconté sur les animaux est vrai : vérifier avant d'ajouter. */
const Gazette = (() => {
  const LISTE = [
    { id: 'pl-s', niveau: 'CE2', titre: 'Le pluriel en -s', sous: 'des petits loups gris', nom: 'Le pluriel avec -s',
      regle: ['Quand le petit mot du début est au pluriel, tout le groupe suit : le nom et tous ses adjectifs prennent un « s ».', 'Un mot qui finit déjà par s, x ou z ne bouge pas : une souris, des souris.'], exemples: ['la tortue verte → **les tortues vertes**'],
      animal: ['herisson', { pomme: false }], une: 'Le hérisson se met en boule', article: 'Le hérisson porte plusieurs milliers de piquants. Au moindre danger, il se roule en boule et attend.',
      textes: `
G au pluriel|un petit loup gris|des petits loups gris/de petits loups gris|« gris » finit déjà par un « s ».
G au pluriel|la tortue verte|les tortues vertes|Le nom et l'adjectif prennent un « s ».
G au pluriel|mon lapin blanc|mes lapins blancs|Le nom et l'adjectif prennent un « s ».
G au pluriel|cette grande girafe|ces grandes girafes|« cette » devient « ces », et tout le groupe suit.
G au pluriel|un ours brun|des ours bruns|« ours » finit déjà par un « s », mais pas « brun ».
G au pluriel|la souris rapide|les souris rapides|« souris » finit déjà par un « s », mais pas « rapide ».
G au pluriel|une plume légère|des plumes légères|Le nom et l'adjectif prennent un « s ».
G au pluriel|son chien fidèle|ses chiens fidèles|« son » devient « ses », et tout le groupe suit.
G au singulier|ces souris grises|cette souris grise|« souris » garde son « s » : il fait partie du mot.
G au singulier|des marmottes endormies|une marmotte endormie|Le « e » reste, car « marmotte » est féminin.
T Les {petits|petit|hérissons mp} {hérissons|hérisson|>les} naissent avec des piquants {blancs|blanc|piquants mp} et {mous|mou|piquants mp}.
T La chouette a deux {grands|grand|yeux mp} yeux {ronds|rond|yeux mp} et des plumes {douces|douce|plumes fp}.
T Ces {trois|trois|Un nombre ne prend jamais de « s ».} {jeunes|jeune|loutres fp} {loutres|loutre|>ces} glissent sur la boue.
T Le refuge accueille des {tortues|tortue|>des} {blessées|blessée|tortues fp} et une souris {grise|gris|souris fs}.
T Mes {bottes|botte|>mes} sont pleines de {feuilles|feuille|Il y en a plusieurs.} {mortes|morte|feuilles fp}.
T Les {longues|longue|oreilles fp} {oreilles|oreille|>les} du lapin entendent les {bruits|bruit|>les} {lointains|lointain|bruits mp}.
T Plusieurs {canards|canard|« plusieurs » annonce le pluriel.} {sauvages|sauvage|canards mp} se posent sur l'étang {calme|calme|étang ms}.
C Les [petit|petits|écureuils mp] écureuils cachent des glands. // Ils oublient quelques [cachette|cachettes|« quelques » annonce le pluriel.] sous la neige.
C Une loutre a des moustaches très [sensible|sensibles|moustaches fp]. // Elles l'aident à trouver les [poisson|poissons|>les] dans l'eau trouble.
C Ces [jeune|jeunes|chouettes fp] chouettes quittent le nid. // Leur plumage [clair|clair|plumage ms] est encore léger. // Elles ont des [griffe|griffes|>des] pointues.
C Le castor a deux grandes dents [orange|orange|« orange », comme le fruit, ne change pas.]. // Il coupe des branches et des [tronc|troncs|>des] [épais|épais|« épais » finit déjà par un « s ».]. // Ses barrages forment des étangs [profond|profonds|étangs mp].
C La souris [grise|grise|souris fs] a mangé trois noix. // Elle a laissé des [trace|traces|>des] [fine|fines|traces fp] dans la farine.
C Les abeilles visitent les fleurs [jaune|jaunes|fleurs fp]. // Elles rapportent des [grain|grains|>des] de pollen sur leurs pattes.
D Les petits hérissons ont des piquants blancs.
D Trois jeunes loutres jouent dans les roseaux verts.
D Des souris grises cachent des graines rondes.
D Mes deux tortues préfèrent les salades fraîches.` },

    { id: 'fem-e', niveau: 'CE2', titre: 'Le féminin en -e', sous: 'une petite renarde rusée', nom: 'Le féminin avec -e',
      regle: ['Au féminin, le nom et l\'adjectif prennent un « e », même si on ne l\'entend pas : une renarde rusée.', 'Parfois la consonne se double : une chienne, une lionne, gentille. Un mot qui finit déjà par « e » ne bouge pas : rouge.'], exemples: ['un lion endormi → **une lionne endormie**'],
      animal: ['lion', {}], une: 'Le lion et sa crinière', article: 'Une crinière épaisse entoure la tête du lion adulte. La lionne n\'en a presque jamais. C\'est elle qui chasse le plus souvent, avec ses sœurs.',
      textes: `
G au féminin|un petit renard rusé|une petite renarde rusée|Chaque mot prend un « e ».
G au féminin|un chat gris|une chatte grise|« chat » double son « t ».
G au féminin|un lion endormi|une lionne endormie|« lion » double son « n ».
G au féminin|un ours brun|une ourse brune|Chaque mot prend un « e ».
G au féminin|un chien perdu|une chienne perdue|« chien » double son « n ».
G au féminin|le voisin bavard|la voisine bavarde|Chaque mot prend un « e ».
G au féminin|un cousin gentil|une cousine gentille|« gentil » double son « l ».
G au féminin|un ami fatigué|une amie fatiguée|Le « e » ne s'entend pas, mais il s'écrit.
G au féminin|un grand éléphant têtu|une grande éléphante têtue|Chaque mot prend un « e ».
G au masculin|une marchande pressée|un marchand pressé|Au masculin, le « e » du féminin s'en va.
T La {petite|petit|renarde fs} renarde est {née|né|renarde fs} dans un terrier {profond|profond|terrier ms}.
T Une chatte {perdue|perdu|chatte fs} dort sur la chaise {bleue|bleu|chaise fs}.
T Cette tortue {âgée|âgé|tortue fs} a une carapace {dure|dur|carapace fs} et {ronde|rond|carapace fs}.
T La {jolie|joli|chienne fs} {chienne|chien|« la » annonce le féminin.} {noire|noir|chienne fs} attend sa maîtresse.
T Une {bonne|bon|odeur fs} odeur {sucrée|sucré|odeur fs} attire l'abeille.
T Ma {meilleure|meilleur|amie fs} {amie|ami|C'est une fille : « amie » prend un « e ».} soigne une oie {blessée|blessé|oie fs}.
T La nuit {tombée|tombé|nuit fs}, la {petite|petit|chauve-souris fs} chauve-souris sort de sa grotte {sombre|sombre|« sombre » finit déjà par un « e ».}.
C Une lionne [endormi|endormie|lionne fs] protège ses petits. // Sa queue [doré|dorée|queue fs] chasse les mouches.
C La forêt est encore [gelé|gelée|forêt fs]. // Une biche [prudent|prudente|biche fs] cherche une [petit|petite|mousse fs] mousse à brouter.
C Ma chatte [noir|noire|chatte fs] est très [malin|maligne|« malin » devient « maligne ».]. // Elle sait ouvrir la porte du placard.
C Le lapin [blanche|blanc|lapin ms] mange une carotte [cru|crue|carotte fs]. // La paille [mouillé|mouillée|paille fs] doit être changée.
C Une oie [bruyant|bruyante|oie fs] garde la ferme. // C'est une [bon|bonne|gardienne fs] gardienne, très [têtu|têtue|gardienne fs].
C L'eau [salé|salée|eau fs] de la mer porte la tortue. // Sa nageoire avant est [long|longue|nageoire fs].
D La petite renarde rusée attend la nuit tombée.
D Une chienne perdue dort sur une couverture bleue.
D Cette lionne fatiguée reste une bonne chasseuse.
D Ma tortue est née dans une île lointaine.` },

    { id: 'pl-x', aide: 'Regarde la fin du mot : -eau, -eu, -al ou -ou ?', niveau: 'CE2', titre: 'Les pluriels en -x', sous: 'des chevaux, des hiboux', nom: 'Les pluriels en -x et en -aux',
      regle: ['Les mots en -eau, -au et -eu prennent un « x ». Les mots en -al deviennent -aux.', 'En -ou, on met un « s », sauf pour sept mots : bijou, caillou, chou, genou, hibou, joujou, pou.'], exemples: ['un cheval, un oiseau, un hibou → **des chevaux, des oiseaux, des hiboux**', 'Exceptions : **des pneus, des yeux bleus, des festivals**'],
      animal: ['hibou', {}], une: 'Les hiboux tournent la tête', article: 'Les yeux des hiboux ne bougent presque pas. Pour regarder de côté, ils tournent la tête, parfois jusqu\'à voir derrière leur dos.',
      textes: `
G au pluriel|un cheval brun|des chevaux bruns|-al devient -aux.
G au pluriel|le petit oiseau bleu|les petits oiseaux bleus|-eau prend un « x », mais « bleu » prend un « s ».
G au pluriel|un hibou blanc|des hiboux blancs|« hibou » est l'un des sept mots en -oux.
G au pluriel|un animal sauvage|des animaux sauvages|-al devient -aux.
G au pluriel|un trou profond|des trous profonds|« trou » ne fait pas partie des sept mots : il prend un « s ».
G au pluriel|un beau château|des beaux châteaux/de beaux châteaux|-eau prend un « x ».
G au pluriel|un cheveu court|des cheveux courts|-eu prend un « x ».
G au pluriel|un journal régional|des journaux régionaux|-al devient -aux, pour le nom et pour l'adjectif.
G au pluriel|un chou rouge|des choux rouges|« chou » est l'un des sept mots en -oux.
G au pluriel|un festival original|des festivals originaux|« festival » est une exception, mais pas « original ».
G au pluriel|le nouveau bateau|les nouveaux bateaux|-eau prend un « x ».
G au singulier|des signaux lumineux|un signal lumineux|-aux redevient -al, et « lumineux » garde son « x ».
T Les {hiboux|hibou|L'un des sept mots en -oux.} chassent les petits {animaux|animal|-al devient -aux.} de la prairie.
T Les {chameaux|chameau|-eau prend un « x ».} marchent sur des {cailloux|caillou|L'un des sept mots en -oux.} {brûlants|brûlant|cailloux mp}.
T Deux {taureaux|taureau|-eau prend un « x ».} dorment près des {agneaux|agneau|-eau prend un « x ».} et des {chevaux|cheval|-al devient -aux.}.
T Le vétérinaire examine les {genoux|genou|L'un des sept mots en -oux.} et les {os|os|« os » finit déjà par un « s ».} de la jument.
T Les {corbeaux|corbeau|-eau prend un « x ».} font des {jeux|jeu|-eu prend un « x ».} {amusants|amusant|jeux mp} avec les branches.
T Les {coucous|coucou|« coucou » ne fait pas partie des sept mots.} pondent dans les nids d'autres {oiseaux|oiseau|-eau prend un « x ».}.
C Les [chevals|chevaux|-al devient -aux.] peuvent dormir debout. // Leurs [genous|genoux|L'un des sept mots en -oux.] se bloquent.
C Les castors choisissent des [lieus|lieux|-eu prend un « x ».] calmes. // Leurs barrages ralentissent les [ruisseau|ruisseaux|-eau prend un « x ».]. // De nouveaux [animals|animaux|-al devient -aux.] viennent y vivre.
C Deux [hibous|hiboux|L'un des sept mots en -oux.] nichent dans la grange. // Ils entrent par des [troux|trous|« trou » prend un « s ».] du toit.
C Les [moineau|moineaux|-eau prend un « x ».] se baignent dans la poussière. // Ils se débarrassent ainsi des [pous|poux|L'un des sept mots en -oux.].
C Le singe cherche les [pous|poux|L'un des sept mots en -oux.] de son frère. // Il écarte les poils avec des gestes [spécials|spéciaux|-al devient -aux.].
C Le refuge a reçu trois [cadeau|cadeaux|-eau prend un « x ».]. // Ce sont des [journals|journaux|-al devient -aux.] pour la litière et deux [seau|seaux|-eau prend un « x ».] neufs.
D Les hiboux et les oiseaux ont des yeux ronds.
D Deux chevaux sauvages boivent dans les ruisseaux.
D Ces animaux cachent des bijoux dans des trous.
D Les agneaux sautent sur des cailloux plats.` },

    { id: 'fem-son', niveau: 'CE2', titre: 'Les féminins sonores', sous: 'une lectrice attentive', nom: 'Les féminins qui changent (-rice, -euse, -ive, -ère)',
      regle: ['Au féminin, la fin change et on l\'entend : -eux devient -euse, -if devient -ive, -er devient -ère.', 'Les noms en -teur donnent souvent -trice : une lectrice. D\'autres en -eur donnent -euse : une nageuse.'], exemples: ['beau, vieux, blanc, doux, roux, long → **belle, vieille, blanche, douce, rousse, longue**'],
      animal: ['renard', {}], une: 'La renarde rousse écoute la neige', article: 'Une renarde rousse entend une souris bouger sous la neige. Silencieuse, elle bondit et plonge le museau en avant.',
      textes: `
G au féminin|un lecteur attentif|une lectrice attentive|-teur devient -trice, et -if devient -ive.
G au féminin|un loup furieux|une louve furieuse|« loup » devient « louve », et -eux devient -euse.
G au féminin|un nageur prudent|une nageuse prudente|« nageur » devient « nageuse ».
G au féminin|un beau lapin blanc|une belle lapine blanche|« beau » devient « belle », et « blanc » devient « blanche ».
G au féminin|un directeur sérieux|une directrice sérieuse|-teur devient -trice, et -eux devient -euse.
G au féminin|un vieux fermier|une vieille fermière|« vieux » devient « vieille », et -er devient -ère.
G au féminin|un chat roux|une chatte rousse|« roux » devient « rousse », avec deux « s ».
G au féminin|un jumeau sportif|une jumelle sportive|-eau devient -elle, et -if devient -ive.
G au féminin|un écolier curieux|une écolière curieuse|-er devient -ère, et -eux devient -euse.
G au féminin|un infirmier doux|une infirmière douce|« doux » devient « douce ».
G au féminin|un soigneur inquiet|une soigneuse inquiète|« inquiet » prend un accent grave : « inquiète ».
G au masculin|une nouvelle actrice joyeuse|un nouvel acteur joyeux|Devant une voyelle, « nouveau » devient « nouvel ».
T La {vieille|vieux|jument fs} jument {blanche|blanc|jument fs} marche dans l'herbe {fraîche/fraiche|frais|herbe fs}.
T Une louve {craintive|craintif|louve fs} et {silencieuse|silencieux|louve fs} suit la rivière.
T La {première|premier|nageuse fs} {nageuse|nageur|« la » annonce le féminin.} de la colonie est une otarie {joueuse|joueur|otarie fs}.
T Sa fourrure {épaisse|épais|fourrure fs} et {rousse|roux|fourrure fs} la protège du froid.
T La girafe a une {longue|long|langue fs} langue et une démarche {gracieuse|gracieux|démarche fs}.
T Une {belle|beau|chouette fs} chouette {discrète|discret|chouette fs} surveille la clairière {entière|entier|clairière fs}.
C Notre [directeur|directrice|« elle », dans la phrase suivante, montre que c'est une femme.] adore les reptiles. // Elle a dessiné une [beau|belle|vipère fs] vipère.
C La loutre est une [nageur|nageuse|« une » annonce le féminin.] très [actif|active|nageuse fs]. // Sa fourrure est [épais|épaisse|fourrure fs].
C Une poule [peureux|peureuse|poule fs] se cache sous la table. // Son œuf est posé sur la paille [sec|sèche|paille fs].
C La jument est [nerveux|nerveuse|jument fs] ce matin. // Une voix [doux|douce|voix fs] la rassure. // Elle retrouve sa place [habituel|habituelle|place fs].
C Cette chèvre est [gourmand|gourmande|chèvre fs] et [curieux|curieuse|chèvre fs]. // Elle a mangé la chemise [neuf|neuve|chemise fs] du fermier.
C La tortue a une vie très [long|longue|vie fs]. // Sa peau [sèche|sèche|peau fs] forme des écailles. // Elle est [lent|lente|tortue fs], mais très [résistant|résistante|tortue fs].
D Une vieille louve silencieuse traverse la forêt.
D La directrice est une lectrice très attentive.
D Cette jument blanche est nerveuse et craintive.
D Une belle chatte rousse dort dans l'herbe sèche.` },

    { id: 'sv', consigne: 'Écris les verbes au présent.', aide: 'Demande : qui est-ce qui fait l\'action ?', niveau: 'CE2', titre: 'Le chef du verbe', sous: 'les louveteaux jouent', nom: 'L\'accord du verbe avec son sujet',
      regle: ['Le verbe obéit à son sujet. Demande « qui est-ce qui… ? » : la réponse est le sujet.', 'Remplace le sujet par il, elle, ils ou elles. Deux sujets ensemble font un pluriel : le chat et le chien dorment.'], exemples: ['Les **chouettes** (elles) chass**ent** la nuit.'],
      animal: ['dauphin', {}], une: 'Les dauphins dorment à moitié', article: 'Les dauphins dorment avec une moitié du cerveau à la fois. L\'autre moitié reste éveillée, et ils remontent respirer.',
      textes: `
S Les *louveteaux* {jouent|jouer|ils} devant la tanière.
S La *chouette* {avale|avaler|elle} les souris tout entières.
S Le *chat* et le *chien* {partagent|partager|ils} le même panier.
S Chaque matin, les *hirondelles* {attrapent|attraper|elles} des moucherons.
S Mon *frère* et *moi* {soignons|soigner|nous} un pigeon.
S Dans la mare, un *têtard* {devient|devenir|il} une grenouille.
S *Toi* et ta *sœur* {remplissez|remplir|vous} les gamelles.
S La nuit, les *hérissons* {cherchent|chercher|ils} des vers.
S Sous la glace, le *phoque* {creuse|creuser|il} un trou pour respirer.
S Les *abeilles* {dansent|danser|elles} pour montrer le chemin des fleurs.
T Les fourmis {portent|porter|fourmis elles} des charges énormes et {suivent|suivre|fourmis elles} une piste d'odeurs.
T La baleine {remonte|remonter|baleine elle} à la surface et {souffle|souffler|baleine elle} très haut.
T Le renard et le blaireau {creusent|creuser|renard et blaireau ils} des terriers. Parfois, ils les {partagent|partager|« ils », juste avant « les ».}.
T Les canetons {suivent|suivre|canetons ils} leur mère. Elle les {protège|protéger|C'est elle qui protège : « les » n'est pas le sujet.}.
T Au printemps, les cerfs {perdent|perdre|cerfs ils} leurs bois, puis de nouveaux bois {poussent|pousser|bois ils}.
T Mes voisins et moi {construisons|construire|Voisins et moi, c'est « nous ».} un nichoir. Une mésange l'{observe|observer|mésange elle}.
C Les manchots se [serre|serrent|manchots ils] les uns contre les autres. // Chacun [passe|passe|« chacun » est au singulier.] son tour au chaud. // Le vent [souffles|souffle|vent il] très fort.
C Les chauves-souris [pousse|poussent|chauves-souris elles] de petits cris. // L'écho leur [indiquent|indique|écho il] les obstacles.
C Le pic [tapes|tape|pic il] sur le tronc. // Les insectes [sort|sortent|insectes ils] du bois. // Sa langue les [attrapent|attrape|langue elle].
C Deux suricates [monte|montent|suricates ils] la garde. // Un cri les [prévient|prévient|cri il] du danger. // Tous [cours|courent|« tous » est au pluriel : ils courent.] vers le terrier.
C Mon père et ma mère [soigne|soignent|père et mère ils] un cygne. // Il [mord|mord|cygne il] un peu, mais il [guérit|guérit|cygne il]. // Tu les [aides|aides|Avec « tu », le verbe prend un « s ».] et tu [écrit|écris|Avec « tu », le verbe prend un « s ».] l'article.
C Les saumons [remonte|remontent|saumons ils] la rivière. // L'ours les [attendent|attend|ours il] au milieu du courant.
D Les fourmis portent des feuilles et suivent une piste.
D Le renard et la renarde creusent un terrier.
D La baleine remonte et souffle très haut.
D Les canetons nagent et leur mère les surveille.` },

    { id: 'sv-piege', consigne: 'Écris les verbes au présent.', aide: 'Demande : qui est-ce qui fait l\'action ?', niveau: 'CE2', titre: 'Les sujets piégés', sous: 'le chien des voisins aboie', nom: 'Le sujet loin du verbe, ou caché',
      regle: ['Le mot juste avant le verbe n\'est pas toujours le chef : le chien des voisins aboie. Qui aboie ? Le chien.', '« les », « nous » ou « leur » juste avant le verbe ne le commandent pas : elle les soigne.'], exemples: ['La **maman** des louveteaux les surveill**e**.'],
      animal: ['elephant', {}], une: 'La doyenne des éléphants guide le troupeau', article: 'Chez les éléphants, la plus vieille femelle guide souvent le troupeau. Elle se souvient des points d\'eau, même très éloignés.',
      textes: `
S Le *chien* des voisins {aboie|aboyer|il} toute la nuit.
S Les *plumes* du hibou {étouffent|étouffer|elles} le bruit du vol.
S La *maman* des louveteaux {guette|guetter|elle} le moindre bruit.
S Les *dents* du castor {poussent|pousser|elles} toute sa vie.
S Les louveteaux ont faim : leur *mère* les {nourrit|nourrir|elle}.
S Le *vol* des étourneaux {dessine|dessiner|il} des vagues dans le ciel.
S Les *traces* de l'ours {traversent|traverser|elles} la clairière.
S La *reine* des abeilles {pond|pondre|elle} des centaines d'œufs par jour.
S Les *yeux* du caméléon {bougent|bouger|ils} chacun de leur côté.
S Le vétérinaire arrive : les *chevaux* le {reconnaissent|reconnaître|ils}.
T Les bois du cerf {tombent|tomber|bois ils} chaque année. La ramure des vieux mâles {pèse|peser|ramure elle} plusieurs kilos.
T La trompe des éléphants {contient|contenir|trompe elle} des milliers de muscles. Ils la {trempent|tremper|C'est « ils », les éléphants, qui trempent la trompe.} dans l'eau.
T Le troupeau de vaches {rentre|rentrer|troupeau il} à l'étable. Le fermier les {compte|compter|fermier il}.
T Les petits de la chatte {ouvrent|ouvrir|petits ils} les yeux après une dizaine de jours. Elle les {lèche|lécher|C'est « elle » qui lèche.}.
T Les couleurs du papillon {éloignent|éloigner|couleurs elles} parfois les oiseaux. Le goût de ses ailes les {dégoûte/dégoute|dégoûter|goût il}.
T Le gardien des tortues nous {montre|montrer|gardien il} un œuf. Nous le {regardons|regarder|C'est « nous » qui regardons.} sans le toucher.
C La colonie de fourmis [travaillent|travaille|colonie elle] sans chef. // Les œufs de la reine [donne|donnent|œufs ils] surtout des ouvrières.
C Les poils de la loutre [garde|gardent|poils ils] l'air. // Cette couche de bulles la [protègent|protège|couche elle] du froid.
C Le cri des grues [annoncent|annonce|cri il] l'automne. // Nous les [regardons|regardons|C'est « nous » qui regardons.] passer. // Leur vol en V les [aident|aide|vol il] à économiser leurs forces.
C Les enfants de ma classe [visite|visitent|enfants ils] le refuge. // La soigneuse des rapaces leur [présentent|présente|soigneuse elle] une buse. // Elle les [regarde|regarde|C'est « elle » qui regarde.] sans bouger.
C Le museau des taupes [touchent|touche|museau il] la terre. // Leurs pattes avant la [creuse|creusent|pattes elles] très vite.
C Les griffes du chat [rentre|rentrent|griffes elles] dans ses pattes. // Quand il les [sorts|sort|C'est « il », le chat, qui sort ses griffes.], attention !
D Le chien des voisins garde les moutons.
D Les plumes du hibou étouffent le bruit.
D Leur mère les protège et les nourrit.
D La reine des abeilles pond beaucoup d'œufs.` },

    { id: 'grand-ce2', niveau: 'CE2', titre: 'Le grand numéro', sous: 'tout le CE2, mélangé', sources: ['pl-s', 'fem-e', 'pl-x', 'fem-son', 'sv', 'sv-piege'],
      regle: ['Cette fois, rien ne te dit quelle règle utiliser. Pour chaque nom : combien ? masculin ou féminin ? Pour chaque verbe : qui est-ce qui ?'],
      animal: ['cheval', { c: '#c9a06a', k: '#5b3f2a' }], une: 'Les chevaux dorment debout', article: 'Les chevaux peuvent se reposer debout, car leurs pattes se bloquent toutes seules. Pour rêver, ils doivent quand même se coucher.' },

    { id: 'pp-etre', consigne: 'Écris chaque participe passé, bien accordé.', aide: 'Il y a deux sujets. Sont-ils du même genre ?', niveau: 'CM1', titre: 'Le participe avec être', sous: 'elles sont arrivées', nom: 'Le participe passé avec être',
      regle: ['Avec « être », le participe passé s\'accorde avec le sujet, comme un adjectif : elles sont parties.', 'S\'il y a au moins un masculin dans le groupe, on met le masculin pluriel : le loup et la louve sont partis.'], exemples: ['L\'**oie** est arrivé**e**. Les **oies** sont arrivé**es**.'],
      animal: ['oiseau', {}], une: 'Les hirondelles sont revenues', article: 'Les hirondelles sont parties en Afrique avant l\'hiver. Au printemps, beaucoup sont revenues au même nid.',
      textes: `
T Les hirondelles sont {revenues|revenir|hirondelles fp} d'Afrique au printemps.
T La tortue est {sortie|sortir|tortue fs} de l'eau, puis elle est {retournée|retourner|tortue fs} à la mer.
T Les louveteaux sont {nés|naître|louveteaux mp} aveugles. Leur mère est {restée|rester|mère fs} près d'eux.
T Le loup et la louve sont {partis|partir|Un masculin et un féminin : masculin pluriel.} à la chasse.
T Deux cigognes sont {arrivées|arriver|cigognes fp} hier. Un héron est {venu|venir|héron ms} les voir.
T Les traces sont {recouvertes|recouvrir|traces fp} par la neige. Le terrier est {caché|cacher|terrier ms}.
T La chatte est {montée|monter|chatte fs} dans l'arbre et ses petits sont {tombés|tomber|petits mp} dans la paille.
T Les brebis sont {tondues|tondre|brebis fp} au printemps par le berger.
T L'ourse est {entrée|entrer|ourse fs} dans sa tanière. Ses oursons sont {nourris|nourrir|oursons mp} pendant l'hiver.
T Les baleines sont {protégées|protéger|baleines fp} par une loi. Elles étaient {chassées|chasser|baleines fp} autrefois.
T Ma sœur et ma cousine sont {allées|aller|Deux féminins : féminin pluriel.} au refuge.
T La plaie est {nettoyée|nettoyer|plaie fs}, le pansement est {posé|poser|pansement ms} et les gamelles sont {remplies|remplir|gamelles fp}.
C Les anguilles sont [né|nées|anguilles fp] dans l'océan. // Elles sont [venu|venues|anguilles fp] grandir dans nos rivières.
C La jument est [tombé|tombée|jument fs] dans le fossé. // Les pompiers sont [arrivé|arrivés|pompiers mp] avec des sangles. // Elle est [sauvé|sauvée|jument fs].
C Le papillon est [sortie|sorti|papillon ms] de sa chrysalide. // Ses ailes étaient [plié|pliées|ailes fp] et humides.
C Trois buses sont [soigné|soignées|buses fp] au refuge. // Hier, la plus jeune est [repartie|repartie|la plus jeune fs] dans la forêt. // Les deux autres sont [resté|restées|les deux autres fp].
C La biche et le cerf sont [passées|passés|Un féminin et un masculin : masculin pluriel.] près de l'étang. // Leurs empreintes sont [resté|restées|empreintes fp] dans la boue.
C Les œufs sont [caché|cachés|œufs mp] sous le sable. // La tortue est [parti|partie|tortue fs] sans se retourner.
D Les hirondelles sont revenues et les oisillons sont nés.
D La tortue est sortie de l'eau pendant la nuit.
D Les traces du loup sont restées dans la neige.
D Deux chouettes blessées sont arrivées au refuge.` },

    { id: 'noyau', consigne: 'Écris les verbes au présent.', aide: 'Demande : qui est-ce qui fait l\'action ?', niveau: 'CM1', titre: 'Le chef très loin', sous: 'sous la pierre dorment des salamandres', nom: 'Le sujet long, ou placé après le verbe',
      regle: ['Dans un long sujet, un seul nom commande : c\'est le noyau. Les loups qui vivent dans cette forêt hurlent.', 'Le sujet peut venir après le verbe : sous la pierre dorment des salamandres. Pose toujours la question « qui est-ce qui ? ».'], exemples: ['Dans le nid piaill**ent** trois **oisillons**.'],
      animal: ['grenouille', {}], une: 'Au fond de la mare chantent les grenouilles', article: 'Au printemps, au bord des mares, chantent les grenouilles mâles. Chaque espèce a son chant, que les femelles reconnaissent.',
      textes: `
S Les *loups* qui vivent dans cette forêt {hurlent|hurler|ils} le soir.
S Sous la pierre {dorment|dormir|elles} des *salamandres*.
S Le *nid* que les cigognes ont bâti sur les toits {pèse|peser|il} très lourd.
S Dans le tronc creux {vit|vivre|elle} une *famille* d'écureuils.
S Les *œufs* que la poule a pondus dans la paille {éclosent|éclore|ils} ce matin.
S Au sommet des falaises {nichent|nicher|ils} des *macareux*.
S La *chouette* aux grands yeux noirs {tourne|tourner|elle} la tête.
S Les *animaux* que soigne la vétérinaire {repartent|repartir|ils} dans la nature.
S Au fond des océans {brillent|briller|ils} d'étranges *poissons*.
S La *meute* de loups que suivent les biologistes {traverse|traverser|elle} la vallée.
T Les petits du kangourou, à la naissance, {mesurent|mesurer|petits ils} environ deux centimètres.
T Dans la ruche {travaillent|travailler|abeilles elles} des milliers d'abeilles. À l'entrée {veillent|veiller|gardiennes elles} les gardiennes.
T Le chant des baleines à bosse {traverse|traverser|chant il} l'océan. Au loin l'{entendent|entendre|baleines elles} d'autres baleines.
T Les tortues qui naissent sur cette plage {reviennent|revenir|tortues elles} y pondre des années plus tard.
T Près des étangs {arrivent|arriver|hérons ils} les hérons que {photographie|photographier|classe elle} notre classe.
T La marmotte, avec ses petits, {dort|dormir|marmotte elle} tout l'hiver. Leur cœur {bat|battre|cœur il} très lentement.
C Les empreintes que laisse le blaireau [montre|montrent|empreintes elles] cinq doigts. // Dans son terrier [habite|habitent|blaireaux ils] parfois plusieurs blaireaux.
C Sur la plage [arrive|arrivent|tortues elles] les tortues. // La première des femelles [creusent|creuse|la première elle] un trou.
C Le bruit des vagues [couvrent|couvre|bruit il] les cris. // Les manchots qui reviennent de la pêche [appelle|appellent|manchots ils] leur petit. // Chacun [reconnaît|reconnaît|« chacun » est au singulier.] sa voix.
C Les fleurs que visite l'abeille [donne|donnent|fleurs elles] du nectar. // Dans les alvéoles [mûrissent|mûrit|miel il] le miel.
C Au bord du lac [nage|nagent|castors ils] deux castors. // Leur queue, large et plate, [frappent|frappe|queue elle] l'eau en cas de danger.
C La soigneuse des loutres [prépare|prépare|soigneuse elle] les poissons. // Derrière la vitre [attend|attendent|visiteurs ils] les visiteurs. // Les plus petits [colle|collent|les plus petits ils] leur nez au verre.
D Sous les feuilles mortes dorment des hérissons.
D Les loups qui vivent ici hurlent le soir.
D Au sommet des falaises nichent des oiseaux blancs.
D Le nid des cigognes pèse très lourd.` },

    { id: 'jumeaux', consigne: 'Écris le mot qui convient.', aide: 'Essaie de le remplacer par avait, était, avaient, étaient ou il.', niveau: 'CM1', titre: 'Les faux jumeaux', sous: 'a et à, ses et ces, on et ont', nom: 'a / à, et / est, son / sont, ses / ces, on / ont',
      regle: ['Remplace pour savoir. a → avait. est → était. sont → étaient. ont → avaient. Si la phrase marche, c\'est le verbe.', '« ses », ce sont les siens. « ces », ce sont ceux que l\'on montre. « on », c\'est « il ».'], exemples: ['Il **a** faim (il avait faim). Il pense **à** manger.'],
      animal: ['pieuvre', {}], une: 'La pieuvre a trois cœurs', article: 'La pieuvre a trois cœurs et son sang est bleu. Ses bras ont des ventouses qui sentent le goût des choses.',
      textes: `
T La pieuvre {a|a, à|On peut dire « avait » : c'est le verbe avoir.} trois cœurs {et|et, est|On peut dire « et puis ».} son sang {est|et, est|On peut dire « était » : c'est le verbe être.} bleu.
T Les louveteaux {sont|son, sont|On peut dire « étaient » : c'est le verbe être.} nés. Le mâle rapporte {son|son, sont|C'est le sien : son gibier.} gibier.
T {On|On, Ont|On peut dire « il ».} voit deux hérons. Ils {ont|on, ont|On peut dire « avaient » : c'est le verbe avoir.} de longues pattes.
T La lionne lèche {ses|ses, ces|Ce sont les siens.} petits. Regarde {ces|ses, ces|On les montre.} traces, là, sur le sable !
T Le castor {a|a, à|On peut dire « avait » : c'est le verbe avoir.} une queue plate. Elle sert {à|a, à|On ne peut pas dire « avait ».} nager {et|et, est|On peut dire « et puis ».} {à|a, à|On ne peut pas dire « avait ».} prévenir du danger.
T Les abeilles {ont|on, ont|On peut dire « avaient » : c'est le verbe avoir.} deux paires d'ailes. {On|On, Ont|On peut dire « il ».} en croise parfois {à|a, à|On ne peut pas dire « avait ».} Paris.
T {Ces|Ses, Ces|On les montre.} deux oursons {sont|son, sont|On peut dire « étaient » : c'est le verbe être.} frères. Leur mère {est|et, est|On peut dire « était » : c'est le verbe être.} tout près.
T Le hérisson {est|et, est|On peut dire « était » : c'est le verbe être.} en boule : {ses|ses, ces|Ce sont les siens.} piquants le protègent.
T Quand {on|on, ont|On peut dire « il ».} approche, les marmottes {ont|on, ont|On peut dire « avaient » : c'est le verbe avoir.} peur {et|et, est|On peut dire « et puis ».} sifflent.
T Le manchot {a|a, à|On peut dire « avait » : c'est le verbe avoir.} posé {son|son, sont|C'est le sien : son œuf.} œuf sur {ses|ses, ces|Ce sont les siennes.} pattes.
T La girafe {a|a, à|On peut dire « avait » : c'est le verbe avoir.} sept vertèbres dans le cou, comme nous. Les siennes {sont|son, sont|On peut dire « étaient » : c'est le verbe être.} géantes.
T Le chat {et|et, est|On peut dire « et puis ».} le lynx {ont|on, ont|On peut dire « avaient » : c'est le verbe avoir.} des moustaches : elles servent {à|a, à|On ne peut pas dire « avait ».} se repérer.
C La chauve-souris [à|a|On peut dire « avait » : c'est le verbe avoir.] des ailes de peau. // Elle [et|est|On peut dire « était » : c'est le verbe être.] le seul mammifère qui vole vraiment.
C [Ont|On|On peut dire « il ».] reconnaît le merle mâle [a|à|On ne peut pas dire « avait ».] son bec jaune. // Les femelles [son|sont|On peut dire « étaient » : c'est le verbe être.] brunes.
C Le cygne protège [ces|ses|Ce sont les siens.] petits. // Les cygneaux [sont|sont|On peut dire « étaient » : c'est le verbe être.] gris. // Plus tard, ils [on|ont|On peut dire « avaient » : c'est le verbe avoir.] des plumes blanches.
C L'escargot rentre dans [sont|son|C'est le sien : son abri.] abri quand il fait sec. // Sa langue [est|est|On peut dire « était » : c'est le verbe être.] couverte de dents minuscules [est|et|On peut dire « et puis ».] râpe les feuilles.
C Regarde [ses|ces|On les montre.] deux oiseaux, là-haut ! // Ce [son|sont|On peut dire « étaient » : c'est le verbe être.] des milans. // Leur queue [à|a|On peut dire « avait » : c'est le verbe avoir.] la forme d'un V.
C Les zèbres [on|ont|On peut dire « avaient » : c'est le verbe avoir.] tous des rayures différentes. // [Ont|On|On peut dire « il ».] peut les reconnaître [à|à|On ne peut pas dire « avait ».] leur dessin.
D La pieuvre a trois cœurs et son sang est bleu.
D On dit que les zèbres ont tous un dessin différent.
D Les oursons sont à l'abri et leur mère a faim.
D Le merle est noir et ses petits sont bruns.` },

    { id: 'grand-cm1', niveau: 'CM1', titre: 'Le numéro spécial', sous: 'tout, du CE2 au CM1', sources: ['pp-etre', 'noyau', 'jumeaux', 'pl-x', 'fem-son', 'sv-piege'],
      regle: ['Relis comme une vraie rédactrice en chef, trois fois : une fois pour les groupes du nom, une fois pour les verbes, une fois pour les petits mots (a, à, est, et).'],
      animal: ['tortueMer', {}], une: 'Les tortues marines reviennent', article: 'Les tortues marines sont capables de traverser un océan. Devenues adultes, les femelles retournent pondre dans la région où elles sont nées.' },

    { id: 'attribut', aide: 'Il y a deux sujets. Sont-ils du même genre ?', niveau: 'CM2', titre: 'Les verbes miroirs', sous: 'elles semblent endormies', nom: 'L\'attribut du sujet',
      regle: ['Être, sembler, paraître, devenir, rester sont comme un miroir : l\'adjectif placé après s\'accorde avec le sujet.', 'Cherche le noyau du sujet, même s\'il est loin : les plumes de la chouette sont douces.'], exemples: ['Les **marmottes** semblent endormi**es**.'],
      animal: ['ours', {}], une: 'Les ours polaires ont la peau noire', article: 'Sous leur fourrure, les ours polaires ont la peau noire. Leurs poils paraissent blancs, mais ils sont transparents.',
      textes: `
T Les marmottes semblent {endormies|endormi|marmottes fp}, mais elles restent {attentives|attentif|marmottes fp}.
T La plume de la chouette est {douce|doux|plume fs} et {silencieuse|silencieux|plume fs}.
T Les bois du cerf deviennent {durs|dur|bois mp} et {pointus|pointu|bois mp} en été.
T Les poils de l'ours polaire paraissent {blancs|blanc|poils mp}, mais ils sont {transparents|transparent|poils mp}.
T La panthère noire semble toute {noire|noir|panthère fs}, mais ses taches restent {visibles|visible|taches fp} de près.
T Le lion et la lionne sont {puissants|puissant|Un masculin et un féminin : masculin pluriel.}. Leurs griffes sont {rétractiles|rétractile|griffes fp}.
T Les œufs du flamant sont {blancs|blanc|œufs mp}. Ses plumes deviennent {roses|rose|plumes fp} grâce à sa nourriture.
T La peau des grenouilles doit rester {humide|humide|peau fs}. Leurs doigts sont {fins|fin|doigts mp}.
T Les nouvelles pensionnaires du refuge paraissent {inquiètes|inquiet|pensionnaires fp}, puis elles deviennent {joueuses|joueur|pensionnaires fp}.
T Les abeilles qui dansent sont {précises|précis|abeilles fp} : leurs sœurs semblent {attentives|attentif|sœurs fp}.
T Les petits du manchot restent {fragiles|fragile|petits mp}. Leur duvet est {gris|gris|duvet ms} et {épais|épais|duvet ms}.
T Ces vieilles tortues sont {immenses|immense|tortues fp}, {lentes|lent|tortues fp} et très {solides|solide|tortues fp}.
C Les écailles du serpent paraissent [mouillé|mouillées|écailles fp]. // En réalité, elles sont [sec|sèches|écailles fp].
C Les louves de cette meute sont [prudent|prudentes|louves fp]. // Leur territoire est [immenses|immense|territoire ms]. // Leurs hurlements semblent [lointaines|lointains|hurlements mp].
C La coquille des escargots est [enroulés|enroulée|coquille fs]. // Leurs antennes sont [mobile|mobiles|antennes fp].
C Les plumes du martin-pêcheur paraissent [bleu|bleues|plumes fp]. // Son bec est [longs|long|bec ms] et [pointu|pointu|bec ms]. // Ses plongeons sont [précises|précis|plongeons mp].
C Les juments de l'écurie restent [calme|calmes|juments fp]. // Leur crinière devient [emmêlé|emmêlée|crinière fs] en hiver.
C Le corbeau et la pie sont très [intelligentes|intelligents|Un masculin et un féminin : masculin pluriel.]. // Leur mémoire paraît [étonnants|étonnante|mémoire fs].
D Les marmottes semblent endormies, mais elles restent attentives.
D Les plumes de la chouette sont douces et silencieuses.
D Ces louves paraissent calmes, mais elles sont inquiètes.
D Les bois du cerf deviennent durs et pointus.` },

    { id: 'pp-avoir', consigne: 'Écris chaque participe passé. Accorde-le s\'il le faut.', aide: 'Demande « quoi ? » ou « qui ? » après le verbe. La réponse est-elle écrite avant ?', niveau: 'CM2', titre: 'Le participe avec avoir', sous: 'les traces qu\'il a laissées', nom: 'Le participe passé avec avoir',
      regle: ['Avec « avoir », le participe ne s\'accorde jamais avec le sujet : elles ont mangé.', 'Mais demande « quoi ? » ou « qui ? ». Si la réponse est écrite avant le verbe, il s\'accorde avec elle : les graines qu\'elles ont mangées.'], exemples: ['Elle a soigné les buses. **Ces buses**, elle les a soigné**es**.'],
      animal: ['ecureuil', {}], une: 'Les noisettes qu\'il a oubliées', article: 'L\'écureuil n\'a pas retrouvé toutes les graines qu\'il a cachées. Celles qu\'il a oubliées peuvent germer et devenir des arbres.',
      textes: `
T L'écureuil a {caché|cacher|caché quoi ? des noisettes, placées après : pas d'accord.} des noisettes. Il a oublié celles qu'il a {enterrées|enterrer|enterré quoi ? celles (les noisettes), placé avant : féminin pluriel.}.
T Les louves ont {hurlé|hurler|Avec avoir, jamais d'accord avec le sujet.} toute la nuit. Je les ai {entendues|entendre|entendu qui ? « les » (les louves), placé avant : féminin pluriel.}.
T Voici la buse que nous avons {soignée|soigner|soigné qui ? la buse, placée avant : féminin singulier.}. Elle a {repris|reprendre|repris quoi ? des forces, placées après : pas d'accord.} des forces.
T Les traces que le lynx a {laissées|laisser|laissé quoi ? les traces, placées avant : féminin pluriel.} sont fraîches.
T La poule a {pondu|pondre|pondu quoi ? trois œufs, placés après : pas d'accord.} trois œufs. Le fermier les a {ramassés|ramasser|ramassé quoi ? « les » (les œufs), placé avant : masculin pluriel.}.
T Quelle belle photo tu as {prise|prendre|pris quoi ? la photo, placée avant : féminin singulier.} ! Les biches t'ont {regardé/regardée|regarder|regardé qui ? « t' » : si tu es une fille, « regardée » ; un garçon, « regardé ».}.
T Les castors ont {construit|construire|construit quoi ? une hutte, placée après : pas d'accord.} une hutte. Ils l'ont {couverte|couvrir|couvert quoi ? « l' » (la hutte), placé avant : féminin singulier.} de boue.
T Les cigognes ont {traversé|traverser|traversé quoi ? la mer, placée après : pas d'accord.} la mer. Je les ai {vues|voir|vu qui ? « les » (les cigognes), placé avant : féminin pluriel.} revenir.
T La plume que tu as {trouvée|trouver|trouvé quoi ? la plume, placée avant : féminin singulier.} vient d'un geai. Il l'a {perdue|perdre|perdu quoi ? « l' » (la plume), placé avant : féminin singulier.} en été.
T Les vétérinaires ont {examiné|examiner|examiné qui ? la jument, placée après : pas d'accord.} la jument. Les remèdes qu'ils ont {donnés|donner|donné quoi ? les remèdes, placés avant : masculin pluriel.} sont efficaces.
T Combien de fourmis as-tu {comptées|compter|compté quoi ? les fourmis, placées avant : féminin pluriel.} ? Moi, j'en ai {compté|compter|Avec « en », le participe ne change pas.} cent.
T Les abeilles ont {visité|visiter|visité quoi ? les fleurs, placées après : pas d'accord.} les fleurs que nous avons {semées|semer|semé quoi ? les fleurs, placées avant : féminin pluriel.}.
C Les tortues ont [creusées|creusé|creusé quoi ? un trou, placé après : pas d'accord.] un trou. // Les œufs qu'elles ont [pondu|pondus|pondu quoi ? les œufs, placés avant : masculin pluriel.] sont ronds.
C La chatte a [cachée|caché|caché qui ? ses petits, placés après : pas d'accord.] ses petits. // Nous les avons [trouvé|trouvés|trouvé qui ? « les » (les petits), placé avant : masculin pluriel.] dans le grenier.
C Les mésanges ont [mangées|mangé|Avec avoir, jamais d'accord avec le sujet.] toute la matinée. // Les graines que j'ai [versé|versées|versé quoi ? les graines, placées avant : féminin pluriel.] ont [disparu|disparu|Avec avoir, jamais d'accord avec le sujet.].
C La louve a [traversée|traversé|traversé quoi ? la rivière, placée après : pas d'accord.] la rivière. // Un garde l'a [aperçu|aperçue|aperçu qui ? « l' » (la louve), placé avant : féminin singulier.] à l'aube.
C Voici les radios que la vétérinaire a [fait|faites|fait quoi ? les radios, placées avant : féminin pluriel.]. // La patte que le chien a [cassé|cassée|cassé quoi ? la patte, placée avant : féminin singulier.] va guérir.
C Les saumons ont [remontés|remonté|remonté quoi ? la rivière, placée après : pas d'accord.] la rivière. // Les ours les ont [attendu|attendus|attendu qui ? « les » (les saumons), placé avant : masculin pluriel.] près des rochers.
D Les noisettes qu'il a cachées ont germé.
D La louve a traversé la rivière que nous avons suivie.
D Les traces que le lynx a laissées sont fraîches.
D Elles ont mangé les graines que j'ai versées.` },

    { id: 'grand-cm2', niveau: 'CM2', titre: 'La grande édition', sous: 'tout, mélangé, comme au collège', sources: ['attribut', 'pp-avoir', 'pp-etre', 'noyau', 'jumeaux', 'pp-avoir', 'attribut'],
      regle: ['Chaque mot qui peut changer pose une question. Un adjectif : avec quel nom ? Un verbe : qui est-ce qui ? Un participe : être ou avoir ?'],
      animal: ['narval', {}], une: 'La corne du narval est une dent', article: 'La longue corne torsadée du narval est en réalité une dent. Chez certains mâles, elle a dépassé deux mètres.' }
  ];

  /* ---------- Lire les textes ---------- */
  const GENRES = { ms: 'masculin singulier', mp: 'masculin pluriel', fs: 'féminin singulier', fp: 'féminin pluriel' };
  function raison(t) {
    let m;
    if (!t) return '';
    if (t[0] === '>') return `« ${t.slice(1)} » annonce le pluriel.`;
    if ((m = /^(.+) (ms|mp|fs|fp)$/.exec(t))) return `s'accorde avec « ${m[1]} », ${GENRES[m[2]]}.`;
    if ((m = /^(.+) (il|elle|ils|elles)$/.exec(t))) return `le sujet est « ${m[1]} », on peut dire « ${m[2]} ».`;
    return t;
  }
  const trou = s => { const [r, base, p] = s.slice(1, -1).split('|'); return { accept: r.split('/'), base, pourquoi: raison(p), code: p || '' }; };
  const LIRE = {
    G: l => { const [sens, source, r, p] = l.split('|'); return { sens, source, accept: r.split('/'), pourquoi: p }; },
    S: l => ({ bouts: l.split(/(\{[^}]+\})/).map(b => b[0] === '{' ? trou(b) : b) }),
    T: l => ({ bouts: l.split(/(\{[^}]+\})/).filter(Boolean).map(b => b[0] === '{' ? trou(b) : b) }),
    // Un mot juste entre crochets n'est là que pour rappeler une règle : ce n'est pas une erreur.
    C: l => ({ lignes: l.split(' // ').map(x => x.replace(/\[([^|\]]+)\|([^|\]]+)\|([^\]]+)\]/g, (y, f, j, p) => f === j ? j : `[${f}|${j}|${raison(p)}]`)) }),
    D: l => ({ phrase: l })
  };
  LISTE.forEach(n => {
    n.q = { G: [], S: [], T: [], C: [], D: [] };
    (n.textes || '').trim().split('\n').filter(Boolean).forEach(l => n.q[l[0]].push(LIRE[l[0]](l.slice(2))));
    delete n.textes;
  });
  return { LISTE };
})();
