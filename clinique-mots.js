/* Mots, aides-mémoire et histoires de « La clinique de la mémoire ».
 *
 * Une pièce = une histoire. Chaque mot est une phrase de l'histoire, dans l'ordre.
 *   [article, mot, phrase, image, aide, "paire"?]
 *   - mot    : les lettres pièges sont entre crochets, ex. "cho[ix]"
 *   - phrase : le mot à écrire est entre accolades
 *   - "paire": le mot partage l'emplacement du mot précédent (petit / petite)
 * Pour ajouter une dictée : une liste, ses pièces, et les définitions plus bas.
 * Le grand vocabulaire est dans clinique-corpus-1.js, -2.js et -3.js.
 */
const LISTES = [
  {
    id: 'portugal', titre: 'Le Portugal', pieces: [
      {
        id: 'accueil', nom: "L'accueil", patient: 'Galo le coq', animal: '🐓',
        mur: '#fdeccb', sol: '#d9b382',
        intro: "Galo a perdu les couleurs de ses plumes. Il a fait un long voyage pour te voir.",
        meubles: ['porte', 'tableau', 'horloge', 'fenetre', 'etagere', 'portemanteau', 'comptoir', 'chaise', 'plante', 'tapis', 'panier'],
        mots: [
          ['le', 'Portug[al]', "Galo le coq arrive du {Portugal}.", '⚓', "Au début, il y a « port ». À la fin, « gal », comme dans « régal ». Imagine un port où Galo se régale."],
          ['un', 'pa[ys]', "C'est un {pays} au bord de l'océan.", '🗺️', "Le « y » est un chemin qui se sépare en deux, le « s » est une rivière. Tous les deux traversent le pays."],
          ['les', 'g[en]s', "Là-bas, les {gens} connaissent bien les coqs.", '👥', "« en », comme dans « ensemble ». Et toujours un « s », car les gens sont toujours plusieurs."],
          ['le', 'tour[iste]', "Un {touriste} a trouvé Galo près de la gare.", '🧳', "Un touriste fait un « tour ». Ajoute « iste », comme dans « artiste »."],
          ['la', 'vi[s]ite', "Il l'amène pour une {visite} à la clinique.", '🐝', "Un « s » tout seul entre deux voyelles fait « zzz », comme l'abeille qui rend visite aux fleurs."],
          ['une', 'vi[ll]e', "La clinique se trouve au centre de la {ville}.", '🏙️', "Les deux « l » sont deux grandes tours, côte à côte dans la ville."],
          ['un', 'monum[ent]', "Elle est juste à côté d'un vieux {monument}.", '🗿', "À la fin, « ent », comme dans « vent ». Le vent souffle autour du monument."],
          ['', 'v[oi]r', "Galo tend le cou pour tout {voir}.", '👁️', "Le « o » est un œil grand ouvert, et le « i » est le doigt qui montre ce qu'il y a à voir."],
          ['', 'ave[c]', "Il est venu {avec} sa petite valise.", '🤝', "Le « c » final est une main ouverte, prête à attraper la main d'un ami."],
          ['la', 'coul[eur]', "Ses plumes ont perdu leur {couleur}.", '🎨', "La peinture « coule » du pinceau. Puis « eur », comme dans « fleur »."],
          ['', 'a[d]mir[er]', "Après les soins, tout le monde vient l'{admirer} !", '🤩', "Un seul « d » : il lève le cou bien haut pour admirer les autres lettres."]
        ],
        fin: "Les plumes de Galo brillent à nouveau. Il chante pour te dire merci."
      },
      {
        id: 'soins', nom: 'La salle de soins', patient: 'Nina la chauve-souris', animal: '🦇',
        mur: '#d8ecf3', sol: '#a9c4cf',
        intro: "Nina s'est fait mal à l'aile. Il faut l'examiner avec douceur.",
        meubles: ['fenetre', 'lampe', 'pharmacie', 'porte', 'horloge', 'miroir', 'evier', 'lit', 'balance', 'tabouret'],
        mots: [
          ['une', 'monta[gn]e', "Nina la chauve-souris vit dans la {montagne}.", '🐑', "« gn », comme dans « agneau ». Un agneau grimpe sur la montagne."],
          ['le', 'so[mm]e[t]', "Elle aime voler jusqu'au {sommet}.", '🏔️', "Les deux « m » sont deux montagnes côte à côte. Le « t » muet est la croix plantée tout en haut."],
          ['la', 'gro[tt]e', "Le jour, elle dort au fond d'une {grotte}.", '🦇', "Les deux « t » sont deux stalactites où s'accrochent les chauves-souris."],
          ['le', 'pa[ss]age', "Un {passage} étroit mène à sa cachette.", '🐍', "Les deux « s » sont deux serpents qui se faufilent dans le passage."],
          ['la', 'ré[gion]', "Personne d'autre ne connaît cette {région}.", '✈️', "La fin s'écrit « ion », comme dans « avion ». Un avion survole la région."],
          ['', 'depui[s]', "Nina a mal à l'aile {depuis} hier.", '⏳', "« de » + « puis » : et puis, et puis… Le temps passe, et le « s » reste silencieux."],
          ['', 'éto[nn]er', "Sa radiographie va {étonner} la docteure.", '⛈️', "Dans « étonner », il y a « tonner ». Le tonnerre étonne tout le monde, avec ses deux « n »."],
          ['', 'éclat[ant]', "L'os est d'un blanc {éclatant}.", '💎', "« ant », comme dans « diamant ». Un diamant éclatant !"],
          ['', 'éclatant[e]', "Dehors, la lune est {éclatante}.", '🌕', "« éclatant » + « e ». Le « e » est la petite lune qui réveille le « t ».", 'paire'],
          ['le', 'cho[ix]', "Rester ou s'envoler ? Nina a le {choix}.", '🔀', "Le « x » est un croisement : il faut choisir son chemin."],
          ['un', 'curi[eux]', "Un {curieux} l'attend déjà : c'est le hibou !", '🦉', "« curieux » finit comme « yeux ». Le curieux ouvre grand les yeux."]
        ],
        fin: "L'aile de Nina est guérie. Elle s'envole avec le hibou."
      },
      {
        id: 'repos', nom: 'La salle de repos', patient: 'Olga la tortue', animal: '🐢',
        mur: '#dff0d8', sol: '#b5cfa3',
        intro: "Olga est très fatiguée. Une histoire l'aidera à se reposer.",
        meubles: ['lampe', 'guirlande', 'etagere', 'tableau', 'fenetre', 'miroir', 'aquarium', 'plante', 'coffre', 'coussin'],
        mots: [
          ['un', 'co[n]te', "Olga la tortue écoute un {conte} avant de dormir.", '📖', "Le mot « conte » est caché dans « raconter ». On raconte un conte."],
          ['une', 'f[ée]', "Dans l'histoire, une {fée} vole au-dessus d'un étang.", '🧚', "Les deux « e » sont ses deux ailes. L'accent est sa baguette magique."],
          ['le', 'ch[â]t[eau]', "Elle habite un {château} entouré d'eau.", '🏰', "L'accent est le toit pointu de la tour. À la fin, il y a l'« eau » qui entoure le château."],
          ['un', 'pal[ais]', "Son cousin préfère un {palais} en marbre.", '🏛️', "« palais » finit comme « jamais ». Dans ton palais de mémoire, on n'oublie jamais."],
          ['', 'construi[t]', "C'est un géant qui l'a {construit}.", '🔨', "Le « t » est le marteau que le géant a posé sans bruit. On l'entend dans « construite »."],
          ['', 'construit[e]', "Une tour {construite} en coquillages brille à côté.", '🧱', "« construit » + « e ». Le « e » est la dernière brique, et le « t » se met à parler.", 'paire'],
          ['une', 'r[ui]ne', "Plus loin, il reste une vieille {ruine}.", '🏚️', "Le « u » et le « i » sont deux morceaux de murs encore debout."],
          ['un', 'jard[in]', "Derrière le mur se cache un {jardin}.", '🐇', "« in », comme dans « lapin ». Il y a un lapin dans le jardin."],
          ['', 'secre[t]', "Personne ne connaît ce lieu {secret}.", '🤫', "Le « t » est muet : il garde le secret !"],
          ['', 'secr[è]te', "On y entre par une porte {secrète}.", '🚪', "L'accent du « è » se penche pour écouter à la porte secrète.", 'paire'],
          ['', 'ma[gn]ifi[que]', "Au milieu pousse une fleur {magnifique}.", '🦢', "« gn », comme dans « cygne ». « que », comme dans « phoque ». Un cygne et un phoque magnifiques !"],
          ['', 'ra[pp]e[l]er', "Olga voudrait se {rappeler} toute l'histoire.", '📞', "Les deux « p » sont deux téléphones : on rappelle ! Et un seul « l »."],
          ['', 'rapp[elle]', "Cette histoire lui {rappelle} son étang.", '🔁', "Regarde la fin : « elle » est cachée dedans. Qui rappelle ? C'est elle !", 'paire']
        ],
        fin: "Olga s'est endormie, bien au chaud dans sa carapace."
      }
    ]
  },
  {
    id: 'akissi', titre: "Akissi, la Côte d'Ivoire", pieces: [
      {
        id: 'attente', nom: "La salle d'attente", patient: 'Boubou le singe', animal: '🐒',
        mur: '#fde2d3', sol: '#dba58a',
        intro: "Boubou a très mal au ventre. Que s'est-il passé ?",
        meubles: ['porte', 'fenetre', 'tableau', 'portemanteau', 'horloge', 'etagere', 'chaise', 'plante', 'aquarium', 'panier', 'coffre', 'tapis'],
        mots: [
          ['le', 's[in]ge', "Boubou est un {singe} très malin.", '🐒', "« in », comme dans « malin ». Un singe malin !"],
          ['la', "[C][ô]te d'[I]voire", "Il vient de la {Côte d'Ivoire}.", '🏖️', "L'accent du « ô » est un parasol sur la côte. Il faut deux majuscules, car c'est le nom d'un pays."],
          ['', 'peti[t]', "Il est encore {petit}.", '🐭', "Le « t » se fait tout petit : on ne l'entend pas. Il parle dans « petite »."],
          ['', 'petit[e]', "Sa sœur est encore plus {petite}.", '🐣', "« petit » + « e ». Le « e » est un petit œuf, et le « t » se met à chanter.", 'paire'],
          ['', '[h]abiter', "Ils aiment {habiter} dans les grands arbres.", '🏡', "Le « h » est une échelle silencieuse, pour monter dans la maison où l'on habite."],
          ['la', 'vi[e]', "Là-haut, la {vie} est belle.", '🌱', "Le « e » silencieux est une petite graine qui attend de pousser."],
          ['les', 'par[en]t[s]', "Ses {parents} cueillent des fruits.", '👪', "« en », comme au début de « enfant ». Un « s », car les parents sont deux."],
          ['le', 'fr[è]re', "Son {frère} garde le panier.", '👒', "Père, mère, frère : toute la famille porte le même accent, comme un chapeau penché."],
          ['le', 'bo[n]bo[n]', "Boubou y trouve un {bonbon} rose.", '🍬', "« bon » + « bon » : c'est deux fois bon ! C'est pour cela qu'on garde le « n » devant le « b »."],
          ['la', 'b[ê]ti[s]e', "Vite, il l'avale : quelle {bêtise} !", '🎩', "La « bête » met un chapeau pour faire des bêtises. Et un seul « s », qui fait « zzz »."],
          ['', 'tou[t]', "Il a mangé {tout} le papier aussi.", '🤗', "Un « t » au début, un « t » à la fin : ils serrent tout entre leurs bras."],
          ['se', '[dis]puter', "Frère et sœur commencent à se {disputer}.", '💢', "« Dis donc ! » C'est comme ça que commence la dispute : par « dis »."],
          ['', 'ad[or]er', "La docteure soigne Boubou, et il va l'{adorer}.", '💛', "Regarde au milieu : il y a « or ». On adore quelqu'un qui a un cœur en or."]
        ],
        fin: "Boubou n'a plus mal au ventre. Il promet d'enlever le papier des bonbons."
      },
      {
        id: 'nuit', nom: 'La garde de nuit', patient: 'Moka le vieux chien', animal: '🐕',
        mur: '#c9cdea', sol: '#8f93bd',
        intro: "Il fait nuit. Quelqu'un gratte à la porte de la clinique.",
        meubles: ['fenetre', 'porte', 'lampe', 'tableau', 'portemanteau', 'miroir', 'cheminee', 'coussin', 'lit', 'tabouret', 'chaise', 'tapis'],
        mots: [
          ['le', 's[oi]r', "Le {soir} tombe sur la clinique.", '🌟', "« oi », comme dans « étoile ». Le soir, on voit les étoiles."],
          ['', 'vi[eux]', "Un {vieux} chien gratte à la porte.", '🦯', "Le « x », ce sont les deux cannes croisées du vieux chien."],
          ['le', 'cou[s]in', "Son {cousin}, un petit chiot, le suit.", '🛋️', "Un seul « s ». Avec deux « s », ton cousin deviendrait un coussin !"],
          ['une', 'fi[ll]e', "Une {fille} les accompagne.", '👧', "Les deux « l » sont ses deux longues nattes."],
          ['la', 'fi[ll]e[tt]e', "C'est une {fillette} aux bottes rouges.", '👢', "« fille » + « ette ». Deux « l » pour ses nattes, deux « t » pour ses bottes."],
          ['la', 'p[eu]r', "Elle a {peur} pour son chien.", '👻', "« peur » finit comme « couleur ». De quelle couleur est ta peur ?"],
          ['', '[en]', "Ils sont venus {en} courant.", '🏃', "Avec un « e », comme dans « ensemble ». (Avec un « a », c'est un an, une année.)"],
          ['', 'r[ien]', "Rassure-toi, ce n'est {rien} de grave.", '🐶', "« rien » finit comme « chien ». Ouf, le chien n'a rien !"],
          ['le', 'f[eu]', "Tous s'installent près du {feu}.", '🔥', "« feu » finit comme « bleu ». Regarde la petite flamme bleue."],
          ['un', 'gran[d][-]p[è]re', "Le {grand-père} de la fillette arrive.", '👴', "Le trait d'union est la main que tu lui donnes. Et « père » porte le même accent que « frère »."],
          ['', 'é[cou]ter', "Tout le monde veut l'{écouter}.", '🦒', "Il y a « cou » au milieu. La girafe tend le cou pour écouter."],
          ['une', '[h]ist[oire]', "Il commence une longue {histoire}.", '🍐', "Le « h » muet est la chaise du conteur. À la fin, « oire », comme dans la « poire » qu'il croque."]
        ],
        fin: "Moka avait seulement froid. Il ronfle maintenant près du feu."
      },
      {
        id: 'bibliotheque', nom: 'La bibliothèque', patient: 'Croc le loup', animal: '🐺',
        mur: '#eadcf0', sol: '#b99cc4',
        intro: "Croc est de mauvaise humeur. Deux artistes viennent faire son portrait.",
        meubles: ['tableau', 'etagere', 'fenetre', 'horloge', 'guirlande', 'lampe', 'bureau', 'echelle', 'coffre', 'plante'],
        mots: [
          ['un', '[au]t[eur]', "Un {auteur} vient dessiner à la clinique.", '🖋️', "« au », comme dans « autruche ». Une autruche auteur écrit avec une de ses plumes."],
          ['une', '[au]tri[ce]', "Son amie est {autrice}.", '✒️', "« autrice » commence comme « autruche » et finit comme « actrice ».", 'paire'],
          ['la', 'b[an]de de[ss]in[ée]', "Ils préparent une {bande dessinée}.", '✏️', "Les deux « s » sont deux coups de crayon. À la fin, « ée », comme dans « fée »."],
          ['un', '[en]f[ant]', "Le héros est un {enfant} qui soigne les loups.", '🎂', "D'abord « en », comme dans « ensemble ». Puis « an », comme dans « anniversaire »."],
          ['l\'', 'enf[ance]', "L'auteur parle aussi de son {enfance}.", '🎈', "« enfance » finit comme « France » : « ance »."],
          ['', 'ra[con]ter', "Il aime {raconter} des souvenirs.", '🗣️', "Le mot « conte » est caché dedans : ra-conte-r."],
          ['le', 'caract[è]re', "Son loup a mauvais {caractère}.", '😤', "« caractère » finit comme « colère », avec le même accent."],
          ['', 'dr[ô]le', "Mais il est très {drôle}.", '🤡', "Le « ô » porte un petit chapeau de clown."],
          ['', 'pa[ss]io[nn]er', "Ce livre va {passionner} les lecteurs.", '🔭', "Quand on est passionné, on en veut deux fois plus : deux « s » et deux « n »."],
          ['le', 't[em]p[s]', "Dessiner prend du {temps}.", '🌪️', "« temp », comme dans « tempête ». Ajoute un « s » muet."],
          ['se', '[re]trouver', "Ils promettent de se {retrouver} bientôt.", '🔎', "« re » + « trouver » : c'est trouver encore une fois."]
        ],
        fin: "Croc s'est reconnu dans le livre. Il a souri, avec toutes ses dents."
      }
    ]
  },
  {
    id: 'islande', titre: "L'Islande", pieces: [
      {
        id: 'bassin', nom: 'Le bassin', patient: 'Lumi le phoque', animal: '🦭',
        mur: '#cfeeee', sol: '#86bfc6',
        intro: "Lumi tousse et ne veut plus manger. Quelque chose le gêne.",
        meubles: ['fenetre', 'tableau', 'horloge', 'miroir', 'guirlande', 'etagere', 'aquarium', 'panier', 'echelle', 'evier', 'tapis', 'porte'],
        mots: [
          ["l'", 'I[s]l[an]de', "Lumi le phoque vient d'{Islande}.", '🌋', "« an », comme dans « volcan ». L'Islande est pleine de volcans."],
          ["l'", '[Eu]rope', "C'est une île de l'{Europe}.", '💶', "« Eu », comme dans « euro ». L'euro est la monnaie de beaucoup de pays d'Europe."],
          ['le', 'nor[d]', "Là-bas, tout au {nord}, l'eau est glacée.", '🧊', "Le « d » est gelé : il a trop froid pour parler. On l'entend dans « nordique »."],
          ['', '[jeu]ne', "Lumi est un {jeune} phoque.", '🎲', "Le mot « jeu » est au début. Les jeunes aiment les jeux."],
          ["l'", '[â]ge', "À son {âge}, on joue beaucoup.", '🥳', "L'accent est un chapeau pointu d'anniversaire."],
          ['un', '[an]', "Il a tout juste un {an}.", '🕯️', "« an », comme dans « anniversaire ». Une bougie pour un an."],
          ['', 'seul[ement]', "Il mange {seulement} du poisson.", '🐟', "« seule » + « ment ». Une seule arête, et tout se bloque."],
          ['la', 'fam[ille]', "Sa {famille} nage près de la côte.", '👨‍👩‍👧', "« famille » finit comme « fille ». Dans la famille, il y a la fille."],
          ['', 'dan[s]', "Il a une arête coincée {dans} la gorge.", '🕳️', "Le « s » est un serpent silencieux qui entre dans son trou."],
          ['', 'ent[ier]', "Il a avalé un hareng {entier} !", '🧺', "« entier » finit comme « panier ». Un panier entier de poissons."],
          ['', 'enti[è]re', "Il faut une journée {entière} pour le soigner.", '🏞️', "« entière » finit comme « rivière », avec le même accent.", 'paire'],
          ['', 'plu[s]', "Maintenant, il n'a {plus} mal.", '🤐', "Le « s » se tait : on ne l'entend plus !"],
          ['', 'd[è]s', "Il pourra nager {dès} demain.", '🏊', "L'accent est un plongeoir : dès le signal, on plonge !"]
        ],
        fin: "L'arête est retirée. Lumi fait trois tours de bassin."
      },
      {
        id: 'musique', nom: 'Le salon de musique', patient: 'Plume le canari', animal: '🐤',
        mur: '#fff3b8', sol: '#e0c46c',
        intro: "Plume ne chante plus depuis une semaine. Comment l'aider ?",
        meubles: ['cage', 'fenetre', 'etagere', 'tableau', 'lampe', 'guirlande', 'piano', 'tabouret', 'coussin', 'tapis'],
        mots: [
          ['un', 'art[iste]', "Plume le canari est un {artiste}.", '🖼️', "« art » + « iste », comme dans « touriste »."],
          ['', 'ch[an]ter', "Mais il n'arrive plus à {chanter}.", '🐱', "Un « chat » avale un « n » et devient un « chant ». Écoute-le chanter !"],
          ['la', 'voi[x]', "Il a perdu sa {voix}.", '🎤', "« voix » finit comme « croix » : une croix sur le micro, plus de voix."],
          ['', 'alor[s]', "La docteure a {alors} une idée.", '❓', "Le « s » final ressemble à un point d'interrogation : et alors ?"],
          ['la', 'mu[s]i[que]', "Elle met de la {musique}.", '🎵', "« que », comme dans « phoque ». Un phoque fait de la musique avec son nez."],
          ['le', 'musi[cien]', "Un {musicien} entre avec sa guitare.", '🎩', "« musicien » finit comme « magicien » : « cien »."],
          ['la', 'musicie[nne]', "Une {musicienne} le suit avec sa flûte.", '🎶', "Deux « n », comme deux flûtes. Elle finit comme « chienne ».", 'paire'],
          ['', 'co[m]po[s]er', "Ils vont {composer} un air pour lui.", '🎼', "Devant un « p », on met un « m ». Puis on « pose » les notes : com-poser."],
          ['', '[joue]r', "Ils se mettent à {jouer} tout bas.", '🎺', "Le mot « joue » est dedans. On gonfle les joues pour jouer de la trompette."],
          ['', 'dou[x]', "C'est un air très {doux}.", '😺', "Le « x », ce sont les moustaches croisées d'un chat tout doux."],
          ['', 'dou[ce]', "La mélodie est si {douce}.", '👍', "« douce » finit comme « pouce ».", 'paire'],
          ['une', 'ch[an]s[on]', "Et Plume reprend sa {chanson} !", '🔔', "Regarde la fin : « son ». Une chanson est pleine de sons."]
        ],
        fin: "Plume chante à nouveau. Toute la clinique l'écoute."
      },
      {
        id: 'labo', nom: 'Le laboratoire', patient: 'Pico le macareux', animal: '🐧',
        mur: '#dde3f7', sol: '#a4b1dc',
        intro: "Pico est un oiseau de mer au bec orange. Il aide une chercheuse.",
        meubles: ['tableau', 'fenetre', 'pharmacie', 'lampe', 'horloge', 'etagere', 'bureau', 'balance', 'aquarium', 'tabouret', 'coffre'],
        mots: [
          ['la', '[sc]ientifi[que]', "Une {scientifique} étudie les macareux.", '🔬', "« sc », comme dans « scie ». « que », comme dans « phoque ». Une scie, un phoque : drôle de laboratoire !"],
          ['un', 'proje[t]', "Elle a un grand {projet}.", '🚀', "Le « t » muet est une fusée qui attend, en silence, que le projet décolle."],
          ['un', 'fi[lm]', "Elle veut tourner un {film} sur eux.", '🎬', "On entend chaque lettre, une par une, comme les images d'un film."],
          ['', '[en]regi[s]trer', "Il faut {enregistrer} leurs cris.", '🎙️', "Un « registre » est un grand cahier. Il est caché dedans : en-registre-r."],
          ['', '[part]i[c]iper', "Toute la clinique veut {participer}.", '🍰', "Participer, c'est prendre sa « part ». Le « c » est la bouche ouverte devant le gâteau."],
          ['', 'prem[ier]', "Le {premier} oiseau arrive à midi.", '🥇', "« premier » finit comme « panier » et « entier »."],
          ['', 'premi[è]re', "C'est sa {première} visite.", '🌅', "« première » finit comme « lumière ». La première lumière du matin.", 'paire'],
          ['', 'm[ê]me', "Un autre arrive, avec le {même} bec orange.", '👯', "Deux fois le même « m », et un chapeau au milieu."],
          ['', '[un]i[que]', "Pourtant, chaque oiseau est {unique}.", '☝️', "Il commence par « un » : il n'y en a qu'un !"],
          ['', '[plus]ieur[s]', "Bientôt, ils sont {plusieurs} devant la caméra.", '🐦', "Le mot « plus » est au début. À la fin, un « s », car il y en a plusieurs."],
          ['', '[à] la foi[s]', "Ils crient tous {à la fois}.", '3️⃣', "Trois mots séparés. « fois » finit comme « trois »."],
          ['', 'extr[ao]rdin[aire]', "Quel film {extraordinaire} !", '✨', "« extra » + « ordinaire » : deux mots collés. N'oublie pas le « a » suivi du « o »."]
        ],
        fin: "Le film est terminé. Pico est devenu la vedette de la clinique."
      }
    ]
  }
];

/* Emplacements des meubles, pour ranger les images dans la pièce. */
const LIEUX = {
  porte: 'devant la porte', fenetre: 'à la fenêtre', tableau: 'dans le cadre', horloge: "près de l'horloge",
  etagere: "sur l'étagère", lampe: 'sous la lampe', miroir: 'dans le miroir', cage: 'dans la cage',
  portemanteau: 'sous le portemanteau', guirlande: 'sous la guirlande', pharmacie: "sur l'armoire à pharmacie",
  comptoir: 'sur le comptoir', chaise: 'sur la chaise', tapis: 'sur le tapis', plante: 'sur la plante',
  panier: 'dans le panier', lit: 'sur le lit', aquarium: "dans l'aquarium", coffre: 'sur le coffre',
  tabouret: 'sur le tabouret', balance: 'sur la balance', coussin: 'sur le coussin', evier: "dans l'évier",
  bureau: 'sur le bureau', cheminee: 'devant la cheminée', echelle: "en haut de l'échelle", piano: 'sur le piano'
};

/* Définitions des mots de dictée. */
const DEFINITIONS = Object.fromEntries(`
Portugal|Pays du sud-ouest de l'Europe, au bord de l'océan.
pays|Territoire avec ses habitants et ses frontières.
gens|Des personnes.
touriste|Personne qui voyage pour découvrir un lieu.
visite|Le fait d'aller voir quelqu'un ou un endroit.
ville|Endroit avec beaucoup de maisons, de rues et d'habitants.
monument|Bâtiment ou statue important, souvent ancien.
voir|Se servir de ses yeux.
avec|En compagnie de, ou à l'aide de.
couleur|Le rouge, le bleu et le jaune en sont.
admirer|Regarder en trouvant très beau ou très fort.
montagne|Très grande hauteur de terre et de roche.
sommet|Le point le plus haut.
grotte|Grand trou naturel dans la roche.
passage|Endroit par où l'on passe.
région|Grande partie d'un pays.
depuis|À partir d'un moment du passé.
étonner|Surprendre.
éclatant|Qui brille très fort.
éclatante|Qui brille très fort, au féminin.
choix|Le fait de prendre une chose plutôt qu'une autre.
curieux|Personne qui veut tout voir et tout savoir.
conte|Histoire imaginaire, souvent avec des fées ou des ogres.
fée|Personnage magique avec une baguette.
château|Grande demeure de roi ou de seigneur.
palais|Très grande et belle demeure.
construit|Bâti, fabriqué.
construite|Bâtie, fabriquée.
ruine|Ce qui reste d'un bâtiment détruit.
jardin|Terrain où poussent des fleurs et des légumes.
secret|Que presque personne ne connaît.
secrète|Que presque personne ne connaît, au féminin.
magnifique|Très beau.
rappeler|Appeler encore ; se rappeler : se souvenir.
rappelle|Le verbe rappeler, avec il ou elle, au présent.
singe|Animal agile qui grimpe et se sert de ses mains.
Côte d'Ivoire|Pays d'Afrique de l'Ouest.
petit|Qui n'est pas grand.
petite|Qui n'est pas grande.
habiter|Vivre dans un endroit.
vie|Le temps entre la naissance et la mort.
parents|Le père et la mère.
frère|Garçon qui a les mêmes parents.
bonbon|Petite friandise sucrée.
bêtise|Action que l'on n'aurait pas dû faire.
tout|En entier, sans rien laisser.
disputer|Se disputer : se fâcher avec des mots.
adorer|Aimer énormément.
soir|Fin de la journée, avant la nuit.
vieux|Qui a vécu longtemps.
cousin|Le fils de l'oncle ou de la tante.
fille|Enfant de sexe féminin.
fillette|Petite fille.
peur|Ce que l'on ressent devant un danger.
en|Petit mot : en courant, en hiver, en France.
rien|Aucune chose.
feu|Flammes qui chauffent et qui éclairent.
grand-père|Le père du père ou de la mère.
écouter|Faire attention à ce que l'on entend.
histoire|Récit ; ou étude du passé.
auteur|Celui qui écrit un livre.
autrice|Celle qui écrit un livre.
bande dessinée|Histoire racontée avec des dessins et des bulles.
enfant|Garçon ou fille qui n'est pas encore adulte.
enfance|Le temps où l'on est enfant.
raconter|Dire une histoire.
caractère|Façon d'être d'une personne.
drôle|Qui fait rire.
passionner|Intéresser énormément.
temps|Ce que mesurent les horloges ; ou la météo.
retrouver|Trouver de nouveau.
Islande|Île du nord de l'Europe, avec des volcans et des glaciers.
Europe|Continent où se trouve la France.
nord|Direction indiquée par la boussole.
jeune|Qui n'a pas encore vécu longtemps.
âge|Nombre d'années depuis la naissance.
an|Une année.
seulement|Rien de plus que cela.
famille|Les parents, les enfants et leurs proches.
dans|À l'intérieur de.
entier|Dont il ne manque aucun morceau.
entière|Dont il ne manque aucun morceau, au féminin.
plus|Avec « ne » : c'est terminé. Sinon : davantage.
dès|Tout de suite, à partir de ce moment.
artiste|Personne qui crée : peintre, chanteur, danseuse…
chanter|Faire de la musique avec sa voix.
voix|Les sons qui sortent de la bouche.
alors|À ce moment-là, ou dans ce cas.
musique|Art de combiner les sons.
musicien|Homme qui joue de la musique.
musicienne|Femme qui joue de la musique.
composer|Créer une musique, ou assembler des morceaux.
jouer|S'amuser, ou se servir d'un instrument.
doux|Agréable à toucher ou à entendre.
douce|Agréable à toucher ou à entendre, au féminin.
chanson|Texte que l'on chante.
scientifique|Personne dont le métier est la science.
projet|Ce que l'on a l'intention de faire.
film|Histoire en images, au cinéma ou à la télévision.
enregistrer|Garder un son ou une image pour plus tard.
participer|Prendre part à une activité.
premier|Qui vient avant tous les autres.
première|Qui vient avant toutes les autres.
même|Pareil, identique.
unique|Seul de son espèce.
plusieurs|Plus de deux.
à la fois|En même temps.
extraordinaire|Vraiment hors du commun.
`.trim().split('\n').map(l => l.split('|')));

/* Les pièces du grand vocabulaire (clinique-corpus-*.js) prennent la même forme que celles des dictées. */
const MURAUX = ['fenetre', 'tableau', 'horloge', 'etagere', 'lampe', 'miroir', 'cage', 'portemanteau', 'guirlande', 'pharmacie', 'porte'];
const AU_SOL = ['comptoir', 'chaise', 'tapis', 'plante', 'panier', 'lit', 'aquarium', 'coffre', 'tabouret', 'balance', 'coussin', 'evier', 'bureau', 'cheminee', 'echelle', 'piano'];
let numero = 0;
const AILES = CORPUS.map(aile => ({
  id: aile.id, titre: aile.titre, niveau: aile.niveau || 'CE2', pieces: aile.pieces.map(([id, nom, animal, lignes]) => {
    const k = numero++;
    const mots = lignes.trim().split('\n').map(l => {
      const paire = l[0] === '+';
      const [article, marque, phrase, image, definition, aide] = l.slice(paire ? 1 : 0).split('|');
      return [article, marque, phrase, image, aide, paire && 'paire', definition];
    });
    const places = mots.filter(m => !m[5]).length, haut = 3 * Math.ceil(Math.ceil(places / 3) / 2);
    const meubles = [...Array(places).keys()].map(i => i < haut ? MURAUX[(k * 4 + i) % MURAUX.length] : AU_SOL[(k * 5 + i - haut) % AU_SOL.length]);
    return { id, nom, animal, mur: aile.mur, sol: aile.sol, meubles, mots, libre: true };
  })
}));

/* Mise à plat : un objet par mot, avec un identifiant stable (pièce + orthographe). */
const insecables = t => t.replace(/« /g, '«\u00a0').replace(/ ([»!?:;])/g, '\u00a0$1');
const PIECES = [...LISTES, ...AILES].flatMap(l => l.pieces.map(p => Object.assign(p, { liste: l.titre })));
const MOTS = {};
PIECES.forEach(p => {
  let place = -1;
  p.mots = p.mots.map(([article, marque, phrase, image, aide, paire, definition]) => {
    if (!paire) place++;
    const mot = marque.replace(/[\[\]]/g, '');
    const m = { id: p.id + ':' + mot, piece: p.id, article, marque, mot, phrase: insecables(phrase), image, aide: insecables(aide), definition: insecables(definition || DEFINITIONS[mot]), place, lieu: p.meubles[place] };
    MOTS[m.id] = m;
    return m;
  });
});
