/* Le grand vocabulaire (8 à 10 ans), première partie : mots invariables et verbes.
 *
 * Une ligne = un mot :  article | mot, lettres pièges entre crochets | phrase | image | définition | aide
 * Une ligne qui commence par « + » partage le meuble de la ligne précédente (gros / grosse). */
const CORPUS = [];
CORPUS.push({
  id: 'invariables', titre: 'Les petits mots qui ne changent jamais', mur: '#fdf0cf', sol: '#dcc188', pieces: [
    ['temps1', 'Le temps qui passe', '⏰', `
|aujour[d'h]ui|{Aujourd'hui}, le chaton ouvre les yeux.|📅|Le jour où nous sommes.|Quatre petits mots cachés : au, jour, d', hui. L'apostrophe est la petite griffe du chat.
|[h]ier|{Hier}, il dormait encore contre sa mère.|⬅️|Le jour juste avant aujourd'hui.|Le « h » est une chaise vide : hier est déjà parti.
|dem[ain]|{Demain}, nous irons voir les poulains.|➡️|Le jour juste après aujourd'hui.|« main », comme « main » : demain, tends la main au jour suivant.
|m[ain]ten[ant]|Il faut partir {maintenant}.|⏱️|Tout de suite, en ce moment.|Il y a « main » au début : je le tiens dans ma main maintenant.
|bient[ô]t|Le train arrive {bientôt}.|🚂|Dans peu de temps.|« bien » + « tôt ». Le « ô » porte son chapeau, il est prêt à partir.
|t[ô]t|Le coq se lève très {tôt}.|🐓|De bonne heure, ou en avance.|Le « ô » a mis son bonnet de nuit : il est encore trop tôt.
|tar[d]|Le hibou se couche {tard}.|🦉|Après l'heure habituelle.|Le « d » muet s'est endormi. Il se réveille dans « tarder ».
|toujour[s]|Mon chien est {toujours} content de me voir.|♾️|Tout le temps, à chaque fois.|« tou » + « jours » : tous les jours, donc avec un « s ».
|jam[ais]|Le poisson rouge ne parle {jamais}.|🚫|À aucun moment.|Il y a « mais » à la fin : jamais, non mais !
|souv[ent]|Le lapin remue {souvent} son nez.|🔁|Beaucoup de fois.|« ent », comme « vent » : le vent souffle souvent.
|parfoi[s]|Il pleut {parfois} en plein soleil.|🌦️|De temps en temps.|« par » + « fois ». Le « s » muet de « fois » est là, lui aussi.
|d[é]j[à]|Le poussin sait {déjà} marcher.|🐥|Plus tôt qu'on ne le pensait.|Deux accents opposés, comme deux ailes : é monte, à descend.
`],
    ['temps2', 'Avant, pendant, après', '⏳', `
|av[ant]|Lave tes mains {avant} de manger.|🧼|Plus tôt que quelque chose.|« ant », comme « gant » : je mets mes gants avant de sortir.
|apr[ès]|Le calme revient {après} l'orage.|🌈|Plus tard que quelque chose.|« près » est caché dedans : a-près, avec le même accent et le même « s ».
|p[en]d[ant]|Le loir dort {pendant} tout l'hiver.|🐿️|Durant un certain temps.|Deux sons pareils, deux écritures : d'abord « en », ensuite « an », dans l'ordre e puis a.
|longt[em]p[s]|La tortue vit très {longtemps}.|🐢|Durant une longue durée.|« long » + « temps » : deux mots collés.
|autrefoi[s]|{Autrefois}, on voyageait à cheval.|🏇|Il y a très longtemps.|« autre » + « fois » : c'était une autre fois.
|[en]suite|Lis la question, {ensuite} réponds.|2️⃣|Après cela.|« en » + « suite » : voici la suite.
|pui[s]|Il renifle, {puis} il mange.|👃|Après cela, ensuite.|Le « s » muet est le petit chemin vers la suite.
|[en]f[in]|Le printemps est {enfin} là.|🏁|Après une longue attente.|« en » + « fin » : on arrive à la fin.
|[en]core|Le chiot veut {encore} jouer.|🎾|Une nouvelle fois, ou toujours.|« en » au début, comme au début de « ensemble ».
|aussit[ô]t|Je l'appelle, il arrive {aussitôt}.|⚡|Tout de suite après.|« aussi » + « tôt » : aussi tôt que possible !
|soud[ain]|{Soudain}, une ombre traverse le jardin.|😮|Tout à coup, sans prévenir.|« ain », comme « main » : soudain, une main sur mon épaule !
|d'abor[d]|Mets {d'abord} tes bottes.|🥾|Pour commencer.|L'apostrophe, puis « abord » : le « d » s'entend dans « aborder ».
`],
    ['lieu1', 'Où est la souris ?', '🐭', `
|i[c]i|Viens {ici}, petite souris !|📍|À l'endroit où je suis.|Un « c » tout doux entre deux « i » bien droits, comme deux gardiens.
|l[à-]ba[s]|Le nid est {là-bas}, dans le chêne.|👉|Loin d'ici, à un endroit que l'on montre.|Le trait d'union est le doigt qui montre, là-bas.
|lo[in]|La Lune est très {loin}.|🌙|À une grande distance.|« oin », comme « foin » : la grange à foin est loin.
|pr[ès]|Le faon reste {près} de sa mère.|🦌|À une petite distance.|L'accent se penche tout près du « s ».
|ded[an]s|Ouvre la boîte et regarde {dedans}.|📦|À l'intérieur.|« de » + « dans » : le mot « dans » est dedans !
|de[h]or[s]|Le chat veut aller {dehors}.|🐈|À l'extérieur.|Le « h » est la porte au milieu du mot : on la pousse pour sortir.
|de[ss]us|Le chat saute sur le lit et dort {dessus}.|🔝|Sur quelque chose.|Deux « s » pour faire « sss ». « sus » finit avec un « u », comme « plus » haut.
|de[ss]ou[s]|La souris se cache {dessous}.|🔻|Sous quelque chose.|« des » + « sous » : le mot « sous » est caché dessous.
|dev[ant]|Le chien attend {devant} la porte.|🐕|En face, du côté de l'avant.|« ant », comme « avant » : devant, à l'avant.
|de[rr]i[è]re|Le lapin se cache {derrière} le buisson.|🌳|À l'arrière.|Deux « r », comme deux grandes oreilles qui dépassent derrière le buisson.
|partou[t]|Il y a des plumes {partout} !|🕊️|Dans tous les endroits.|« par » + « tout » : le « t » de « tout » est là.
|[ai][ll]eur[s]|Les cigognes partent {ailleurs} en hiver.|✈️|Dans un autre endroit.|« ail », comme « aile » : on s'envole ailleurs. Et un « s » à la fin.
`],
    ['lieu2', 'Autour de la cabane', '🏕️', `
|sou[s]|Le hérisson dort {sous} les feuilles.|🍂|Plus bas que quelque chose.|Le « s » est un ver de terre, caché sous le mot.
|che[z]|Le renard rentre {chez} lui.|🦊|Dans la maison de quelqu'un.|Le « z » est l'éclair du toit : vite, on rentre chez soi !
|ver[s]|Le papillon vole {vers} la fleur.|🌼|Dans la direction de.|Le « s » est la route qui tourne vers la fleur.
|[en]tre|Le pont passe {entre} deux rochers.|🌉|Au milieu de deux choses.|« en », comme « ensemble » : entre amis, on est ensemble.
|c[on]tre|Le chaton se serre {contre} sa mère.|🐈|Tout près, en touchant ; ou à l'opposé de.|« contre » est caché dans « rencontre ».
|[au]tour|Les abeilles volent {autour} de la ruche.|🐝|En faisant le tour.|« au » + « tour » : on fait le tour.
|jus[que]|Il nage {jusque} dans la grotte.|🏊|Sans s'arrêter avant.|« que », comme « presque » et « lorsque ».
|[à] traver[s]|La souris passe {à travers} la haie.|🐁|D'un côté à l'autre.|Deux mots. Le « s » s'entend presque dans « traverser ».
|au[-]de[ss]us|L'aigle plane {au-dessus} de la vallée.|🦅|Plus haut que quelque chose.|Le trait d'union est l'aigle qui plane au milieu du mot.
|debou[t]|La marmotte se tient {debout}.|🧍|Sur ses pieds.|« de » + « bout » : le « t » est debout, au bout du mot.
|voil[à]|{Voilà} le vétérinaire !|🎉|Sert à montrer ce qui est là.|« voi » + « là » : vois là ! L'accent montre l'endroit.
|s[an]s|Le ver de terre avance {sans} pattes.|🐛|Quand quelque chose manque.|Un « s » au début, un « s » à la fin. Sans eux, il ne reste que « an ».
`],
    ['quantite', 'Combien de graines ?', '🌻', `
|b[eau]cou[p]|L'éléphant boit {beaucoup} d'eau.|🐘|En grande quantité.|« beau » + « coup » : un beau coup ! Le « p » reste muet.
|a[ss]e[z]|Il y a {assez} de foin pour l'hiver.|🌾|Autant qu'il en faut.|Deux « s » pour remplir le panier, et un « z » qui dit stop.
|tro[p]|Le lapin a mangé {trop} de carottes.|🥕|Plus qu'il ne faut.|Le « p » a trop mangé : regarde son gros ventre.
|tr[ès]|Le colibri est {très} petit.|🐦|Beaucoup, énormément.|« ès », comme « près » : même accent, même « s ».
|m[oin]s|La souris pèse {moins} que le chat.|➖|En plus petite quantité.|« oin », comme « loin ». Et un « s » muet, comme dans « plus ».
|aut[ant]|Il y a {autant} de chiens que de niches.|⚖️|La même quantité.|« au » + « tant » : le « t » final est muet.
|c[om]b[ien]|{Combien} de pattes a une araignée ?|🔢|Quelle quantité.|Devant un « b », on met un « m ». Et « bien » est à la fin.
|pres[que]|Le chiot est {presque} aussi grand que son père.|🤏|Pas tout à fait.|« pres » sans accent, puis « que ».
|[en]v[i]ron|Le chat pèse {environ} quatre kilos.|🧮|À peu près.|« en » + « viron » : on fait un tour, comme un avion qui vire.
|dav[an]tage|Le veau réclame {davantage} de lait.|🍼|Plus, encore plus.|« avantage » est caché dedans : en avoir davantage est un avantage.
|surtou[t]|N'oublie {surtout} pas de l'abreuver.|❗|Avant tout, principalement.|« sur » + « tout » : le « t » muet est toujours là.
|mi[eux]|Le poulain va {mieux} ce matin.|🐴|D'une meilleure façon.|« eux », comme « yeux » : ses yeux brillent, il va mieux.
`],
    ['maniere', "La façon de faire", '🐌', `
|[en]s[em]ble|Les loups chassent {ensemble}.|🐺|Les uns avec les autres.|« en », puis « em » devant le « b ». Les deux sons vivent ensemble.
|vr[ai]m[ent]|Cette chenille est {vraiment} belle.|✅|En vérité, pour de vrai.|« vrai » + « ment » : sans « e » entre les deux.
|dou[c]em[ent]|Caresse {doucement} le poussin.|🐤|Avec délicatesse.|« douce » + « ment » : le mot « douce » est entier.
|l[en]tem[ent]|L'escargot avance {lentement}.|🐌|Sans aller vite.|« lente » + « ment » : la tortue est lente.
|rapidem[ent]|Le guépard court {rapidement}.|🐆|Très vite.|« rapide » + « ment » : le mot « rapide » est entier.
|s[im]plem[ent]|Il suffit {simplement} d'attendre.|👌|Sans complication.|« im » devant le « p ». Puis « simple » + « ment ».
|[h]eureusem[ent]|{Heureusement}, le chat est retrouvé.|🍀|Par chance.|« heureuse » + « ment » : elle est heureuse, avec son « h ».
|e[x]pr[ès]|Je ne l'ai pas fait {exprès} !|🙊|En le voulant.|« ex » + « près ». Le « x » croise les doigts : promis, pas exprès !
|c[omm]ent|{Comment} vole la chauve-souris ?|❔|De quelle façon.|Deux « m », comme deux ailes de chauve-souris.
|[ain]si|C'est {ainsi} que l'on fait le miel.|🍯|De cette façon.|« ain », comme « pain » : c'est ainsi que l'on fait le pain.
|plut[ô]t|Prends {plutôt} le petit chemin.|🛤️|De préférence.|« plu » + « tôt » : le « ô » garde son chapeau de « tôt ».
|b[ien]|Le chien a {bien} dormi.|👍|D'une bonne façon.|« ien », comme « chien » : bien, mon chien !
`],
    ['relier', "L'atelier des liens", '🔗', `
|[qu]an[d]|{Quand} le soleil se lève, le coq chante.|🌅|Au moment où.|Le « d » muet attend quand même, au bout de la file.
|lors[que]|Le chien aboie {lorsque} le facteur arrive.|📬|Au moment où, quand.|« lors » + « que » : deux mots collés.
|co[mm]e|Il est rusé {comme} un renard.|🦊|De la même façon que.|Deux « m » jumeaux : l'un est comme l'autre.
|pour[qu]oi|{Pourquoi} les chats ronronnent-ils ?|🤔|Pour quelle raison.|« pour » + « quoi » : pour quoi faire ?
|par[c]e [qu]e|Il tremble {parce que} l'eau est froide.|🥶|Pour la raison que.|Deux mots séparés. « ce », comme « ce ».
|pui[s]que|Rentrons, {puisque} la nuit tombe.|🌃|Comme, étant donné que.|« puis » + « que » : deux mots collés.
|don[c]|Il pleut, {donc} les escargots sortent.|☔|Par conséquent.|Le « c » claque à la fin : donc !
|[c]ar|Il se cache, {car} il a peur.|🙈|Parce que.|Avec un « c » : le « quart » d'heure, c'est un autre mot.
|m[ais]|Il est petit, {mais} très courageux.|🐹|Sert à opposer deux idées.|« ais », comme « jamais ».
|[c]epend[ant]|Il est tard ; {cependant}, je n'ai pas sommeil.|🌜|Pourtant, mais.|« ce » + « pendant » : pendant ce temps.
|pourt[ant]|Il fait froid, {pourtant} l'ours sort.|🐻|Malgré cela.|« pour » + « tant » : avec un « t » muet.
|malgr[é]|Nous sortons {malgré} la pluie.|🌧️|Sans se laisser arrêter par.|« mal » + « gré », avec un accent aigu, comme « degré ».
`]
  ]
});
CORPUS.push({
  id: 'verbes', titre: 'Les verbes : agir, dire, penser', mur: '#d9ecf7', sol: '#9fc0d6', pieces: [
    ['bouger', 'La piste de course', '🐎', `
|cou[r]ir|Le poulain aime {courir} dans le pré.|🐎|Se déplacer très vite sur ses jambes.|Un seul « r » au milieu : quand on court, on manque d'air !
|m[ar]cher|Le poussin apprend à {marcher}.|🐾|Avancer en posant un pied devant l'autre.|« marche » + « r » : on monte une marche.
|gr[im]per|Le chat veut {grimper} à l'arbre.|🧗|Monter en s'accrochant.|« im » devant le « p » : la règle du « m ».
|gli[ss]er|Le pingouin adore {glisser} sur la glace.|⛸️|Avancer sans effort sur une surface lisse.|Les deux « s » sont les deux traces des patins.
|na[g]er|Le canard sait {nager}.|🏊|Avancer dans l'eau.|« ge » fait « j » : la nageoire du poisson aussi.
|v[o]ler|L'oisillon rêve de {voler}.|🕊️|Se déplacer dans l'air.|Un seul « l », comme « aile » : on vole avec ses ailes.
|traver[s]er|La tortue va {traverser} la route.|🚸|Aller d'un côté à l'autre.|« travers » + « er » : à travers la route.
s'|[en]fuir|La gazelle réussit à s'{enfuir}.|💨|Partir vite pour échapper à un danger.|« en » + « fuir » : on fuit au loin.
|de[sc]endre|Le chaton n'ose pas {descendre}.|⬇️|Aller vers le bas.|« sc » : le « s » et le « c » sont deux marches d'escalier.
|att[ein]dre|La girafe peut {atteindre} les feuilles.|🦒|Réussir à toucher ou à arriver.|« ein », comme « peinture » et « peindre ».
|pour[s]uivre|Le chien veut {poursuivre} le ballon.|⚽|Courir derrière pour rattraper.|« pour » + « suivre » : on suit pour attraper.
|r[am]per|Le serpent doit {ramper} dans l'herbe.|🐍|Avancer sur le ventre.|« am » devant le « p » : la règle du « m ».
`],
    ['soigner', "L'infirmerie", '🩹', `
|s[oign]er|La vétérinaire va {soigner} le hérisson.|🩺|S'occuper d'un malade pour qu'il aille mieux.|« soi » + « gner » : « gn », comme « agneau ».
|[gu]érir|Le renard va {guérir} vite.|💪|Retrouver la santé.|Sans le « u », on lirait « gérir ». Le « u » protège le « g ».
|e[x]am[in]er|Il faut {examiner} sa patte.|🔍|Regarder avec attention.|« exam », comme « examen ». Le « x » marque l'endroit à regarder.
|p[es]er|Je vais {peser} le chaton.|⚖️|Mesurer le poids.|Un seul « s », qui fait « z », comme « poser ».
|m[es]urer|On peut {mesurer} sa queue.|📏|Trouver la longueur ou la taille.|« mesure » + « r » : un seul « s ».
|nou[rr]ir|Il faut {nourrir} les petits.|🍼|Donner à manger.|Deux « r », car on se nourrit plusieurs fois. (On ne meurt qu'une fois : « mourir ».)
|care[ss]er|Le chien se laisse {caresser}.|🐶|Toucher avec douceur.|Un seul « r », tout doux, puis deux « s » : une main, puis l'autre.
|prot[é]ger|La poule veut {protéger} ses œufs.|🛡️|Mettre à l'abri du danger.|L'accent est un petit bouclier.
|s[au]ver|Le pompier vient {sauver} le chat.|🚒|Tirer d'un grand danger.|« au », comme « chaud » : sauvé, bien au chaud.
|ra[ss]urer|Une voix douce peut {rassurer} le poulain.|🤗|Calmer quelqu'un qui a peur.|Deux « s » : deux bras qui serrent.
|re[s]pirer|Le dauphin remonte pour {respirer}.|🐬|Faire entrer et sortir l'air du corps.|On entend tout : res-pi-rer, comme trois souffles.
|va[cc]iner|Il faut {vacciner} le chiot.|💉|Protéger d'une maladie par une piqûre.|Deux « c » : le premier fait « k », le second fait « s », comme « accident ».
`],
    ['parler', 'Le salon des bavards', '🦜', `
|r[é]p[on]dre|Le perroquet aime {répondre}.|💬|Dire quelque chose après une question.|« ré » + « pondre » : la poule répond en pondant !
|a[pp]e[l]er|Tu peux {appeler} ton chien.|📞|Crier un nom pour faire venir.|Deux « p », un seul « l » : deux pattes, une longue laisse.
|c[r]ier|Le singe se met à {crier}.|🐒|Pousser un cri très fort.|« cri » + « er » : le mot « cri » est entier.
|murmu[r]er|Elle vient {murmurer} un secret.|🤫|Parler tout bas.|« mur » + « murer » : on murmure pour que les murs n'entendent pas.
|e[x]pl[iqu]er|Le guide va {expliquer} la vie des abeilles.|🧑‍🏫|Faire comprendre.|« x » au début, « qu » au milieu.
|dem[an]der|N'hésite pas à {demander} de l'aide.|🙋|Dire ce que l'on veut obtenir ou savoir.|« an », comme « mandarine » : je demande une mandarine.
|prome[tt]re|Je peux te {promettre} de revenir.|🤞|Dire que l'on fera une chose, sans mentir.|« pro » + « mettre » : deux « t », comme deux doigts croisés.
|r[é]p[é]ter|Le perroquet sait {répéter} les mots.|🦜|Dire une nouvelle fois.|Deux « é » : l'accent se répète !
|bav[ar]der|Les pies aiment {bavarder}.|🗯️|Parler beaucoup, pour le plaisir.|« bavard » + « er » : le « d » de « bavard » se met à parler.
|pr[é]v[e]nir|Le cri du geai va {prévenir} les autres.|📣|Avertir d'un danger ou d'une nouvelle.|« pré » + « venir » : dire avant ce qui va venir.
|m[en]tir|Il ne faut pas {mentir}.|🤥|Dire une chose fausse en le sachant.|« en », comme « menteur ».
|rem[erc]ier|Je veux {remercier} la vétérinaire.|💐|Dire merci.|« re » + « merci » + « er » : le mot « merci » est au milieu.
`],
    ['penser', 'La salle des idées', '💡', `
|a[pp]r[en]dre|Le jeune chien doit {apprendre} à s'asseoir.|🎓|Retenir quelque chose de nouveau.|Deux « p » : pas à pas, on apprend.
|c[om]pr[en]dre|Je veux {comprendre} le chant des baleines.|🐋|Saisir le sens de quelque chose.|« com » + « prendre » : un « m » devant le « p ».
|r[é]fl[é]ch[ir]|Il faut {réfléchir} avant de répondre.|🧠|Penser longuement.|Deux « é », comme deux idées qui montent.
|s[av]oir|J'aimerais {savoir} où dort la chouette.|📚|Connaître une chose.|« oir » sans « e », comme « voir ».
|cr[oi]re|On peut {croire} aux légendes.|🌠|Penser qu'une chose est vraie.|« oire », comme « histoire » : crois-tu cette histoire ?
|oubl[ier]|Le chien ne peut pas {oublier} son maître.|💭|Ne plus se souvenir.|« oubli » + « er » : n'oublie pas le « i » !
se|souv[en]ir|L'éléphant sait se {souvenir}.|🐘|Garder en mémoire.|« sou » + « venir » : le passé revient vers nous.
|d[e]v[in]er|Peux-tu {deviner} quel animal fait ce bruit ?|🔮|Trouver sans qu'on nous le dise.|« devin » + « er » : le devin lit dans sa boule.
|ima[g]iner|Je peux {imaginer} un dragon.|🐉|Voir dans sa tête.|« image » sans son « e » : imaginer, c'est voir une image.
|ch[er]cher|Le chien va {chercher} le bâton.|🔎|Essayer de trouver.|« cher », deux fois presque : cher-cher.
|ch[ois]ir|Il est difficile de {choisir}.|🍦|Prendre une chose plutôt qu'une autre.|« choi » comme « choix », mais le « x » est devenu un « s ».
|e[ss]a[y]er|Il faut {essayer} encore.|🔁|Tenter de faire.|Deux « s » et un « y » : j'essaie deux fois, puis je lève les bras.
`],
    ['mains', "L'atelier des mains", '🧤', `
|pr[en]dre|Le raton veut {prendre} la pomme.|🍎|Saisir avec la main.|« en », comme « apprendre » et « comprendre ».
|me[tt]re|Tu peux {mettre} le chat dans son panier.|🧺|Poser à un endroit.|Les deux « t » sont deux mains qui posent.
|ouvr[ir]|Le singe arrive à {ouvrir} la boîte.|🔓|Faire que ce ne soit plus fermé.|« ouvr » + « ir » : pas de « e » à la fin.
|a[tt]ra[p]er|Le chat veut {attraper} la ficelle.|🧶|Saisir au passage.|Deux « t » pour les deux mains, un seul « p » pour la proie.
|j[e]ter|Va {jeter} ce papier.|🗑️|Lancer, ou mettre à la poubelle.|Un seul « t » : on jette une seule fois.
|cou[p]er|Il faut {couper} les griffes du lapin.|✂️|Séparer avec un objet tranchant.|Un seul « p » : une seule lame.
|c[ou]d[re]|Grand-mère va {coudre} un coussin.|🧵|Attacher du tissu avec du fil.|« coude » + « r » avant le « e » : on plie le coude pour coudre.
|p[ein]dre|Je vais {peindre} la niche en bleu.|🖌️|Couvrir de couleur.|« ein », comme « peinture ».
|constr[ui]re|Les castors aiment {construire}.|🏗️|Bâtir, fabriquer en assemblant.|« uire », comme « cuire » : on cuit les briques pour construire.
|ca[ss]er|Attention à ne pas {casser} l'œuf.|🥚|Mettre en morceaux.|Deux « s » : l'objet est maintenant en deux.
|ne[tt]o[y]er|Il faut {nettoyer} la cage.|🧽|Rendre propre.|Deux « t », comme deux brosses. Le « y » est le balai.
|[en]vo[y]er|Je vais {envoyer} une carte au refuge.|✉️|Faire partir vers quelqu'un.|« en » + « voyer » : la lettre part en voyage, avec son « y ».
`],
    ['journee', 'Une journée au refuge', '☀️', `
|b[oi]re|Le chat préfère {boire} de l'eau fraîche.|🥛|Avaler un liquide.|« oire », comme « poire » : je bois un jus de poire.
|dorm[ir]|Le koala peut {dormir} vingt heures.|🐨|Être plongé dans le sommeil.|« dor » + « mir » : pas de « e » à la fin, il dort.
s'|[h]abi[ll]er|Elle vient de s'{habiller}.|👗|Mettre ses vêtements.|« habit » commence par un « h » muet. Les deux « l » sont deux manches.
se|r[é]v[ei][ll]er|L'ours va bientôt se {réveiller}.|🐻|Sortir du sommeil.|« eill », comme « oreille » : le réveil sonne à l'oreille.
|a[ch]eter|Il faut {acheter} des croquettes.|🛒|Obtenir en payant.|Un seul « t », et pas d'accent sur les « e ».
|pa[y]er|Je vais {payer} la laisse.|💶|Donner de l'argent en échange.|Le « y », comme « pays » : dans chaque pays, on paye.
|v[en]dre|Le fermier va {vendre} ses fromages.|🧀|Donner contre de l'argent.|« en », comme « vendeur ».
|a[tt][en]dre|Le chien sait {attendre} son maître.|⏲️|Rester jusqu'à ce que quelqu'un arrive.|Deux « t » qui font la queue, l'un derrière l'autre.
|o[ff]rir|Je veux {offrir} un os à mon chien.|🎁|Donner en cadeau.|Les deux « f » sont les deux boucles du ruban.
|re[c]evoir|Il est content de {recevoir} un cadeau.|📬|Avoir ce que l'on nous donne.|Un « c » sans cédille, car il est devant un « e ».
|trav[ai][ll]er|L'âne aime {travailler} le matin.|🐴|Faire un effort pour produire quelque chose.|« aill », comme « paille » : l'âne travaille pour sa paille.
|fin[ir]|Il faut {finir} sa soupe.|🏁|Aller jusqu'au bout.|« fin » + « ir » : c'est la fin.
`],
    ['nature-verbes', 'La vie sauvage', '🌿', `
|pou[ss]er|Les graines vont {pousser}.|🌱|Grandir, ou appuyer pour faire avancer.|Deux « s », comme deux petites tiges.
|fl[eu]rir|Le cerisier va {fleurir}.|🌸|Se couvrir de fleurs.|« fleur » est entier au début.
|gran[d]ir|Le faon va vite {grandir}.|📈|Devenir plus grand.|« grand » + « ir » : le « d » se met à parler.
|[é]cl[o]re|L'œuf va {éclore}.|🐣|S'ouvrir, pour un œuf ou une fleur.|« clore » veut dire fermer. É-clore : la coquille s'ouvre.
|[h]iberner|La marmotte va {hiberner}.|❄️|Passer l'hiver à dormir.|Comme « hiver » : un « h » endormi au début.
|cha[ss]er|La chouette sort {chasser} la nuit.|🦉|Poursuivre un animal pour l'attraper.|Deux « s » : deux serres qui s'ouvrent.
|d[é]v[o]rer|Le lion va {dévorer} son repas.|🦁|Manger avec avidité.|Le « o » est la gueule grande ouverte.
|creu[s]er|Le blaireau aime {creuser}.|🕳️|Faire un trou.|Un seul « s », qui fait « z ». « creux », mais sans le « x ».
|bou[r]do[nn]er|On entend l'abeille {bourdonner}.|🐝|Faire un bruit sourd et continu.|« bourdon » + « ner » : deux « n », deux ailes.
|ru[g]ir|Le tigre se met à {rugir}.|🐯|Pousser un cri de fauve.|« gi » fait « ji » : le « g » ouvre sa gueule.
|abo[y]er|Le chien va {aboyer}.|🐕|Pousser un cri de chien.|Le « y » a deux oreilles dressées.
|[h]e[nn]ir|Le cheval aime {hennir}.|🐴|Pousser un cri de cheval.|Le « h » est le cheval, les deux « n » sont ses sabots.
`],
    ['formes', 'Les verbes caméléons', '🦎', `
vous|f[ai]te[s]|Que {faites}-vous dans la grange ?|🛠️|Le verbe faire, avec vous, au présent.|Jamais « faisez » ! Vous faites, vous dites, vous êtes : trois rebelles.
vous|dite[s]|Vous {dites} toujours la vérité.|🗣️|Le verbe dire, avec vous, au présent.|Le deuxième rebelle : « -tes », comme « faites » et « êtes ».
ils|v[ont]|Les canards {vont} à la mare.|🦆|Le verbe aller, avec ils ou elles, au présent.|« ont », comme « pont » : ils vont sur le pont.
ils|[ont]|Les chats {ont} des moustaches.|🐱|Le verbe avoir, avec ils ou elles, au présent.|On peut dire « avaient » à la place. (Sinon, c'est « on ».)
ils|s[ont]|Les loutres {sont} joueuses.|🦦|Le verbe être, avec ils ou elles, au présent.|On peut dire « étaient » à la place. (Sinon, c'est « son ».)
ils|f[ont]|Les fourmis {font} la queue.|🐜|Le verbe faire, avec ils ou elles, au présent.|Vont, ont, sont, font : les quatre frères en « ont ».
il|p[eu][t]|Le caméléon {peut} changer de couleur.|🦎|Le verbe pouvoir, avec il ou elle, au présent.|Un « t » avec il : il peut. (Je peux, avec un « x ».)
je|p[eux]|Je {peux} t'aider.|🙌|Le verbe pouvoir, avec je ou tu, au présent.|« eux », comme « deux » : je peux en porter deux.
elle|v[eu][t]|La chèvre {veut} du sel.|🐐|Le verbe vouloir, avec il ou elle, au présent.|Un « t » avec elle : elle veut. (Je veux, avec un « x ».)
tu|v[ien]s|Tu {viens} voir les agneaux ?|🐑|Le verbe venir, avec je ou tu, au présent.|Un « s » avec tu, presque toujours.
tu|pr[end]s|Tu {prends} la brosse du poney.|🐴|Le verbe prendre, avec je ou tu, au présent.|Le « d » de « prendre » ne part jamais : prends.
il|[é]t[ait]|Il {était} une fois un petit loup.|📖|Le verbe être, avec il ou elle, à l'imparfait.|Il était une fois : tous les contes finissent ce mot par « ait ».
`]
  ]
});
