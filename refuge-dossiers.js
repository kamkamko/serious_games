/* Les dossiers de la clinique : des problèmes qui mélangent les opérations.
 * `v` : trois jeux de nombres, pour pouvoir refaire un dossier. Chaque question reçoit ces nombres.
 * r : réponse (ou [quotient, reste]) ; u : unité ; a : aide ; s : solution. Les doses sont inventées pour le jeu. */
const N = Calculs.espace;
const DOSSIERS = [
  {
    id: 'marguerite', niveau: 1, animal: 'vache', nom: 'Marguerite', elle: true, titre: 'Le troupeau a soif', o: { cloche: true },
    v: [[24, 112], [32, 120], [18, 136]],
    fiche: ([v, e]) => [['Troupeau', `${v} vaches`], ['Eau', `${e} L par vache et par jour`]],
    q: [
      { t: ([v, e]) => `Le troupeau compte ${v} vaches. Chaque vache boit ${e} litres d'eau par jour. Combien de litres le troupeau boit-il en un jour ?`, r: ([v, e]) => v * e, u: 'L', a: ([v, e]) => `C'est ${v} fois ${e} litres.`, s: ([v, e]) => `${e} × ${v} = ${N(v * e)}` },
      { t: ([, e]) => `Marguerite est malade : elle ne boit plus que la moitié de ses ${e} litres. Combien boit-elle ?`, r: ([, e]) => e / 2, u: 'L', a: ([, e]) => `La moitié, c'est ${e} ÷ 2. Tu peux partager 100, puis ${e - 100}.`, s: ([, e]) => `${e} ÷ 2 = ${e / 2}` },
      { t: ([, e]) => `Guérie, elle boit de nouveau ${e} litres par jour. Combien boit-elle en une semaine ?`, r: ([, e]) => 7 * e, u: 'L', a: () => 'Une semaine, c\'est 7 jours.', s: ([, e]) => `${e} × 7 = ${N(7 * e)}` },
      { t: ([, e]) => `Le robinet verse 8 litres par minute. En combien de minutes verse-t-il les ${e} litres de Marguerite ?`, r: ([, e]) => e / 8, u: 'min', a: ([, e]) => `Cherche combien de fois 8 dans ${e}. Commence par 80.`, s: ([, e]) => `${e} ÷ 8 = ${e / 8}` }
    ], savais: 'L\'estomac de la vache a quatre compartiments. Elle avale l\'herbe, puis la remâche tranquillement : elle rumine.'
  },
  {
    id: 'caramel', niveau: 1, animal: 'lapin', nom: 'Caramel', titre: 'Les dents trop longues', o: {},
    v: [[2400, 2150, 50, 540, 12], [2100, 1860, 40, 480, 14], [2800, 2380, 60, 420, 15]],
    fiche: ([p, m]) => [['Poids habituel', `${N(p)} g`], ['Aujourd\'hui', `${N(m)} g`]],
    q: [
      { t: ([p, m]) => `Caramel n'arrivait plus à manger. Il pesait ${N(p)} g, il ne pèse plus que ${N(m)} g. Combien de grammes a-t-il perdus ?`, r: ([p, m]) => p - m, u: 'g', a: ([p, m]) => `Cherche l'écart entre ${N(m)} et ${N(p)}.`, s: ([p, m]) => `${N(p)} − ${N(m)} = ${p - m}` },
      { t: ([p, m, g]) => `Ses dents sont limées. Il reprend ${g} g par semaine. En combien de semaines retrouve-t-il ses ${p - m} g ?`, r: ([p, m, g]) => (p - m) / g, u: 'semaines', a: ([p, m, g]) => `Combien de fois ${g} dans ${p - m} ? Pense à ${(p - m) / 10} ÷ ${g / 10}.`, s: ([p, m, g]) => `${p - m} ÷ ${g} = ${(p - m) / g}` },
      { t: ([, , , f]) => `Il mange chaque jour un sixième d'une botte de foin de ${f} g. Combien de grammes de foin mange-t-il par jour ?`, r: ([, , , f]) => f / 6, u: 'g', a: ([, , , f]) => `Un sixième, c'est partager en 6 : ${f} ÷ 6.`, s: ([, , , f]) => `${f} ÷ 6 = ${f / 6}` },
      { t: ([, , , f, j]) => `Combien de grammes de foin faut-il prévoir pour ${j} jours, à ${f / 6} g par jour ?`, r: ([, , , f, j]) => f / 6 * j, u: 'g', a: ([, , , f, j]) => `C'est ${j} fois ${f / 6} g.`, s: ([, , , f, j]) => `${f / 6} × ${j} = ${N(f / 6 * j)}` }
    ], savais: 'Les dents du lapin poussent toute sa vie. C\'est en mâchant beaucoup de foin qu\'il les use.'
  },
  {
    id: 'moustache', niveau: 1, animal: 'chat', nom: 'Moustache', titre: 'Le sirop du chat', o: { collier: true },
    v: [[4, 2, 60, 14], [5, 2, 75, 13], [3, 3, 70, 15]],
    fiche: ([k, d, f]) => [['Poids', `${k} kg`], ['Sirop', `${d} mL par kg et par jour`], ['Flacon', `${f} mL`]],
    q: [
      { t: ([k, d]) => `Moustache pèse ${k} kg. Il lui faut ${d} mL de sirop par kilo, chaque jour. Combien de mL par jour ?`, r: ([k, d]) => k * d, u: 'mL', a: ([k, d]) => `${d} mL pour 1 kg. Et pour ${k} kg ?`, s: ([k, d]) => `${k} × ${d} = ${k * d}` },
      { t: ([k, d, f]) => `Le flacon contient ${f} mL. À ${k * d} mL par jour, combien de jours complets dure-t-il, et combien de mL reste-t-il ?`, r: ([k, d, f]) => [Math.floor(f / (k * d)), f % (k * d)], u: ['jours', 'mL'], a: ([k, d, f]) => `Combien de fois ${k * d} dans ${f} ?`, s: ([k, d, f]) => `${f} = ${k * d} × ${Math.floor(f / (k * d))} + ${f % (k * d)}` },
      { t: () => 'Le traitement dure 3 semaines. Combien de jours cela fait-il ?', r: () => 21, u: 'jours', a: () => 'Une semaine, c\'est 7 jours.', s: () => '3 × 7 = 21' },
      { t: ([, , , h]) => `Moustache dort ${h} heures par jour. Combien d'heures dort-il pendant ces 21 jours ?`, r: ([, , , h]) => 21 * h, u: 'h', a: ([, , , h]) => `Coupe 21 en 20 et 1 : 20 × ${h}, puis encore ${h}.`, s: ([, , , h]) => `${h} × 21 = ${21 * h}` }
    ], savais: 'Un chat dort souvent entre 12 et 16 heures par jour, en beaucoup de petites siestes.'
  },
  {
    id: 'plumette', niveau: 1, animal: 'poule', nom: 'Plumette', elle: true, titre: 'La couveuse', o: {},
    v: [[126, 23, 84, 6, 9], [132, 24, 96, 8, 9], [145, 22, 108, 9, 9]],
    fiche: ([p, o, c]) => [['Poulailler', `${p} poules`], ['Ponte', `${o} œufs par poule et par mois`], ['Couveuse', `${c} œufs`]],
    q: [
      { t: ([p, o]) => `Les ${p} poules pondent chacune ${o} œufs dans le mois. Combien d'œufs en tout ?`, r: ([p, o]) => p * o, u: 'œufs', a: ([p, o]) => `C'est ${o} fois ${p}. Tu peux couper ${o} en 20 et ${o - 20}.`, s: ([p, o]) => `${p} × ${o} = ${N(p * o)}` },
      { t: ([, , c, l]) => `On place ${c} œufs dans la couveuse, sur ${l} rangées égales. Combien d'œufs par rangée ?`, r: ([, , c, l]) => c / l, u: 'œufs', a: ([, , c, l]) => `On partage ${c} en ${l}. Commence par ${10 * l}.`, s: ([, , c, l]) => `${c} ÷ ${l} = ${c / l}` },
      { t: ([, , c]) => `Trois quarts des ${c} œufs éclosent. Combien de poussins naissent ?`, r: ([, , c]) => c * 3 / 4, u: 'poussins', a: ([, , c]) => `Un quart de ${c}, c'est ${c} ÷ 4. Puis prends 3 de ces parts.`, s: ([, , c]) => `${c} ÷ 4 = ${c / 4}, puis 3 × ${c / 4} = ${c * 3 / 4}` },
      { t: ([, , c, , b]) => `Les ${c * 3 / 4} poussins sont installés par groupes de ${b}, sous des lampes bien chaudes. Combien de lampes faut-il ?`, r: ([, , c, , b]) => c * 3 / 4 / b, u: 'lampes', a: ([, , c, , b]) => `${b} fois combien font ${c * 3 / 4} ?`, s: ([, , c, , b]) => `${c * 3 / 4} ÷ ${b} = ${c * 3 / 4 / b}` }
    ], savais: 'Un œuf de poule couvé éclot au bout de 21 jours environ. Le poussin perce la coquille tout seul, avec une petite pointe sur le bec.'
  },
  {
    id: 'tonnerre', niveau: 2, animal: 'cheval', nom: 'Tonnerre', titre: 'Un an de foin', o: { etoile: true },
    v: [[12, 4, 10, 8, 1350, 14], [10, 5, 12, 8, 1240, 25], [14, 5, 10, 7, 1475, 16]],
    fiche: ([k, r, , b]) => [['Foin', `${k} kg par jour`], ['Repas', `${r} par jour`], ['Une botte', `${b} kg`]],
    q: [
      { t: ([k]) => `Tonnerre mange ${k} kg de foin par jour. Combien de kilos en une année de 365 jours ?`, r: ([k]) => 365 * k, u: 'kg', a: ([k]) => k === 10 ? 'Multiplier par 10, c\'est donner à chaque chiffre un rang de plus.' : `Coupe ${k} en 10 et ${k - 10} : 365 × 10, puis 365 × ${k - 10}.`, s: ([k]) => `365 × ${k} = ${N(365 * k)}` },
      { t: ([k, r]) => `Ses ${k} kg de foin sont partagés en ${r} repas égaux. Combien de grammes par repas ?`, r: ([k, r]) => k * 1000 / r, u: 'g', a: ([k]) => `1 kg = 1 000 g, donc ${k} kg = ${N(k * 1000)} g.`, s: ([k, r]) => `${N(k * 1000)} ÷ ${r} = ${N(k * 1000 / r)}` },
      { t: ([k, , j, b]) => `Pour ${j} jours, il faut ${k * j} kg de foin. Une botte pèse ${b} kg. Combien de bottes ?`, r: ([k, , j, b]) => k * j / b, u: 'bottes', a: ([k, , j, b]) => `Combien de fois ${b} dans ${k * j} ? Commence par ${10 * b}.`, s: ([k, , j, b]) => `${k * j} ÷ ${b} = ${k * j / b}` },
      { t: ([, , , , m, s]) => `Pour retrouver sa forme, il marche ${N(m)} m à chaque sortie. Il fait ${s} sorties. Combien de mètres en tout ?`, r: ([, , , , m, s]) => m * s, u: 'm', a: ([, , , , , s]) => `Pose la multiplication sur ton cahier, ou coupe ${s} en deux morceaux.`, s: ([, , , , m, s]) => `${N(m)} × ${s} = ${N(m * s)}` }
    ], savais: 'Un cheval peut somnoler debout : ses jambes se bloquent pour qu\'il ne tombe pas. Pour rêver, il se couche.'
  },
  {
    id: 'pic', niveau: 2, animal: 'herisson', nom: 'Pic', titre: 'Avant l\'hiver', o: {},
    v: [[435, 600, 8, 35, 14], [420, 600, 7, 45, 12], [390, 600, 9, 40, 16]],
    fiche: ([p, o, g]) => [['Poids', `${p} g`], ['Poids à atteindre', `${o} g`], ['Progrès', `${g} g par jour`]],
    q: [
      { t: ([p, o]) => `Pic pèse ${p} g. Au refuge, on attend qu'il pèse ${o} g pour le laisser passer l'hiver dehors. Combien de grammes lui manque-t-il ?`, r: ([p, o]) => o - p, u: 'g', a: ([p, o]) => `De ${p} pour aller à ${o}. Passe par 500.`, s: ([p, o]) => `${o} − ${p} = ${o - p}` },
      { t: ([p, o, g]) => `Il grossit de ${g} g par jour. Au bout de combien de jours aura-t-il pris au moins ${o - p} g ?`, r: ([p, o, g]) => Math.ceil((o - p) / g), u: 'jours', a: ([p, o, g]) => `Cherche combien de fois ${g} dans ${o - p}. Et s'il reste quelques grammes à prendre ?`, s: ([p, o, g]) => `${o - p} = ${g} × ${Math.floor((o - p) / g)} + ${(o - p) % g}. Il faut un jour de plus : ${Math.ceil((o - p) / g)}` },
      { t: ([p, o, g, c]) => `Il mange ${c} g de croquettes par jour. Combien de grammes pendant ces ${Math.ceil((o - p) / g)} jours ?`, r: ([p, o, g, c]) => c * Math.ceil((o - p) / g), u: 'g', a: ([p, o, g, c]) => `C'est ${Math.ceil((o - p) / g)} fois ${c} g.`, s: ([p, o, g, c]) => `${c} × ${Math.ceil((o - p) / g)} = ${N(c * Math.ceil((o - p) / g))}` },
      { t: ([, , , c, n]) => `Le refuge soigne ${n} hérissons, et chacun mange ${c} g par jour. Combien de grammes de croquettes en 30 jours ?`, r: ([, , , c, n]) => c * n * 30, u: 'g', a: ([, , , c, n]) => `Deux étapes : un jour, c'est ${n} × ${c}. Puis 30 jours.`, s: ([, , , c, n]) => `${n} × ${c} = ${c * n}, puis ${c * n} × 30 = ${N(c * n * 30)}` }
    ], savais: 'Un hérisson adulte porte plusieurs milliers de piquants. Ce sont des poils devenus très durs.'
  },
  {
    id: 'shelly', niveau: 2, animal: 'tortue', nom: 'Shelly', elle: true, titre: 'La vieille dame', o: {},
    v: [[96, 4, 84, 6, 125, 18], [126, 3, 96, 8, 135, 24], [135, 5, 90, 6, 145, 16]],
    fiche: ([a, , m, t]) => [['Âge', `${a} ans`], ['Promenade', `${m} m en ${t} minutes`]],
    q: [
      { t: ([a, f]) => `Shelly a ${a} ans. Elle est ${f} fois plus âgée que Coco le perroquet. Quel est l'âge de Coco ?`, r: ([a, f]) => a / f, u: 'ans', a: ([, f]) => `Coco est ${f} fois plus jeune : on divise.`, s: ([a, f]) => `${a} ÷ ${f} = ${a / f}` },
      { t: ([, , m, t]) => `Elle parcourt ${m} m en ${t} minutes, toujours au même pas. Combien de mètres en une minute ?`, r: ([, , m, t]) => m / t, u: 'm', a: ([, , m, t]) => `Partage ${m} m entre ${t} minutes.`, s: ([, , m, t]) => `${m} ÷ ${t} = ${m / t}` },
      { t: ([, , m, t]) => `À ${m / t} m par minute, quelle distance parcourt-elle en une heure ?`, r: ([, , m, t]) => m / t * 60, u: 'm', a: () => 'Une heure, c\'est 60 minutes.', s: ([, , m, t]) => `${m / t} × 60 = ${m / t * 60}` },
      { t: ([, , , , g, n]) => `Une tortue mange ${g} g de verdure par jour. Le refuge en nourrit ${n}. Combien de grammes par jour ?`, r: ([, , , , g, n]) => g * n, u: 'g', a: ([, , , , g, n]) => `C'est ${n} fois ${g} g.`, s: ([, , , , g, n]) => `${g} × ${n} = ${N(g * n)}` }
    ], savais: 'La carapace fait partie du squelette de la tortue. Elle ne peut donc jamais en sortir.'
  },
  {
    id: 'hugo', niveau: 2, animal: 'hibou', nom: 'Hugo', titre: 'Les nuits du grand-duc', o: {},
    v: [[12, 125, 154, 6, 168, 2, 35], [14, 135, 173, 7, 174, 3, 20], [13, 145, 205, 8, 165, 2, 50]],
    fiche: ([, , , , e, h, m]) => [['Ailes ouvertes', `${e} cm`], ['Chasse', `${h} h ${m} min par nuit`]],
    q: [
      { t: ([s, n]) => `Une famille de hiboux attrape ${s} petites proies par nuit. Combien en ${n} nuits ?`, r: ([s, n]) => s * n, u: 'proies', a: ([s, n]) => `Coupe ${s} en 10 et ${s - 10} : ${n} × 10, puis ${n} × ${s - 10}.`, s: ([s, n]) => `${n} × ${s} = ${N(s * n)}` },
      { t: ([, , p, b]) => `Tu as ramassé ${p} pelotes à étudier. Tu les ranges par boîtes de ${b}. Combien de boîtes pleines, et combien de pelotes restent ?`, r: ([, , p, b]) => [Math.floor(p / b), p % b], u: ['boîtes', 'pelotes'], a: ([, , p, b]) => `Commence par 20 boîtes : 20 × ${b} = ${20 * b}. Et ensuite ?`, s: ([, , p, b]) => `${p} = ${b} × ${Math.floor(p / b)} + ${p % b}` },
      { t: ([, , , , e]) => `Ailes ouvertes, Hugo mesure ${e} cm d'un bout à l'autre. C'est 3 fois plus que la chouette chevêche. Combien mesure la chevêche, ailes ouvertes ?`, r: ([, , , , e]) => e / 3, u: 'cm', a: ([, , , , e]) => `3 fois combien font ${e} ? Commence par 150.`, s: ([, , , , e]) => `${e} ÷ 3 = ${e / 3}` },
      { t: ([, , , , , h, m]) => `Cette nuit, il a chassé pendant ${h} h ${m} min. Combien de minutes cela fait-il ?`, r: ([, , , , , h, m]) => h * 60 + m, u: 'min', a: () => 'Une heure, c\'est 60 minutes.', s: ([, , , , , h, m]) => `${h} × 60 + ${m} = ${h * 60 + m}` }
    ], savais: 'Un hibou ne peut pas bouger les yeux. Pour regarder autour de lui, il tourne la tête, jusqu\'aux trois quarts d\'un tour.'
  },
  {
    id: 'kali', niveau: 3, animal: 'elephant', nom: 'Kali', elle: true, titre: 'La plus lourde patiente', o: {},
    v: [[144, 150, 2, 5, 3240], [152, 160, 3, 8, 3600], [136, 140, 3, 4, 3420]],
    fiche: ([e, p, , , k]) => [['Poids', `${N(k)} kg`], ['Eau', `${e} L par jour`], ['Nourriture', `${p} kg par jour`]],
    q: [
      { t: ([e]) => `Kali boit ${e} litres d'eau par jour. Combien de litres en une année de 365 jours ?`, r: ([e]) => e * 365, u: 'L', a: () => 'Pose-la sur ton cahier : il y aura trois lignes.', s: ([e]) => `365 × ${e} = ${N(e * 365)}` },
      { t: ([e]) => `Sa trompe aspire 8 litres à la fois. Combien de fois doit-elle la remplir pour boire ${e} litres ?`, r: ([e]) => e / 8, u: 'fois', a: ([e]) => `Combien de fois 8 dans ${e} ? 10 fois 8, c'est 80.`, s: ([e]) => `${e} ÷ 8 = ${e / 8}` },
      { t: ([, p, k, n]) => `Elle mange ${p} kg de plantes par jour, dont ${k}/${n} de foin. Combien de kilos de foin ?`, r: ([, p, k, n]) => p / n * k, u: 'kg', a: ([, p, k, n]) => `Partage ${p} en ${n}, puis prends ${k} de ces parts.`, s: ([, p, k, n]) => `${p} ÷ ${n} = ${p / n}, puis ${k} × ${p / n} = ${p / n * k}` },
      { t: ([, , , , k]) => `Elle pèse ${N(k)} kg, 36 fois plus qu'à sa naissance. Combien pesait-elle bébé ?`, r: ([, , , , k]) => k / 36, u: 'kg', a: ([, , , , k]) => `Divise par 36. Tu peux diviser par 6, puis encore par 6 : ${N(k)} ÷ 6 = ${k / 6}.`, s: ([, , , , k]) => `${N(k)} ÷ 36 = ${k / 36}` }
    ], savais: 'Un éléphant adulte peut boire plus de 100 litres d\'eau par jour. Sa trompe contient des dizaines de milliers de petits muscles.'
  },
  {
    id: 'inky', niveau: 3, animal: 'pieuvre', nom: 'Inky', elle: true, titre: 'L\'eau du bassin', o: {},
    v: [[2475, 9, 240, 125], [2520, 8, 230, 135], [2555, 7, 220, 145]],
    fiche: ([l, d]) => [['Bassin', `${N(l)} L`], ['Pompe', `${d} L par minute`], ['Sel', '35 g par litre']],
    q: [
      { t: ([l, d]) => `La pompe remplit le bassin de ${N(l)} litres, à ${d} litres par minute. Combien de minutes faut-il ?`, r: ([l, d]) => l / d, u: 'min', a: ([l, d]) => `C'est ${N(l)} ÷ ${d}. Pose-la : on partage d'abord ${Math.floor(l / 100)}.`, s: ([l, d]) => `${N(l)} ÷ ${d} = ${l / d}` },
      { t: ([l]) => `L'eau de mer contient 35 g de sel par litre. Combien de grammes de sel pour ${N(l)} litres ?`, r: ([l]) => l * 35, u: 'g', a: () => 'Quatre chiffres par deux chiffres : pose-la sur ton cahier.', s: ([l]) => `${N(l)} × 35 = ${N(l * 35)}` },
      { t: ([, , v]) => `Inky a 8 bras, et ${v} ventouses sur chaque bras. Combien de ventouses en tout ?`, r: ([, , v]) => 8 * v, u: 'ventouses', a: ([, , v]) => `Double ${v}, trois fois de suite.`, s: ([, , v]) => `${v} × 8 = ${N(8 * v)}` },
      { t: ([, , , g]) => `Elle mange ${g} g de crabe par jour. Combien de grammes en 28 jours ?`, r: ([, , , g]) => 28 * g, u: 'g', a: ([, , , g]) => `28, c'est presque 30 : calcule 30 × ${g}, puis enlève 2 × ${g}.`, s: ([, , , g]) => `${g} × 28 = ${N(28 * g)}` }
    ], savais: 'Une pieuvre a trois cœurs, huit bras et le sang bleu. Elle sait ouvrir un bocal pour attraper un crabe.'
  },
  {
    id: 'perle', niveau: 3, animal: 'phoque', nom: 'Perle', elle: true, titre: 'Le bébé phoque', o: {},
    v: [[120, 5, 14, 1500, 17, 156, 12, 18], [130, 6, 12, 1450, 16, 168, 14, 13], [140, 5, 13, 1600, 15, 165, 11, 10]],
    fiche: ([m, r]) => [['Biberon', `${m} mL`], ['Repas', `${r} par jour`]],
    q: [
      { t: ([m, r, j]) => `Perle boit ${r} biberons de ${m} mL par jour. Combien de mL en ${j} jours ?`, r: ([m, r, j]) => m * r * j, u: 'mL', a: ([m, r, j]) => `Deux étapes : un jour, c'est ${r} × ${m}. Puis ${j} jours.`, s: ([m, r, j]) => `${r} × ${m} = ${m * r}, puis ${m * r} × ${j} = ${N(m * r * j)}` },
      { t: ([, , , g, d]) => `Elle grossit de ${N(g)} g par jour. Combien de grammes prend-elle en ${d} jours ?`, r: ([, , , g, d]) => g * d, u: 'g', a: ([, , , g, d]) => `Calcule ${g / 10} × ${d}, puis multiplie par 10.`, s: ([, , , g, d]) => `${N(g)} × ${d} = ${N(g * d)}` },
      { t: ([, , , , , p, n]) => `Plus tard, on partage ${p} poissons entre ${n} phoques. Combien chacun en reçoit-il ?`, r: ([, , , , , p, n]) => p / n, u: 'poissons', a: ([, , , , , p, n]) => `10 poissons chacun, cela fait ${10 * n}. Il en reste ${p - 10 * n} à partager.`, s: ([, , , , , p, n]) => `${p} ÷ ${n} = ${p / n}` },
      { t: ([, , , , , , , a]) => `Guérie, elle plonge ${a} minutes, puis respire 2 minutes, et recommence. Combien de plongées complètes en 2 heures ?`, r: ([, , , , , , , a]) => 120 / (a + 2), u: 'plongées', a: ([, , , , , , , a]) => `Plonger et respirer prend ${a + 2} minutes. Et 2 heures, c'est 120 minutes.`, s: ([, , , , , , , a]) => `120 ÷ ${a + 2} = ${120 / (a + 2)}` }
    ], savais: 'Certains phoques peuvent rester plus d\'une heure sous l\'eau sans respirer.'
  },
  {
    id: 'oslo', niveau: 3, animal: 'chien', nom: 'Oslo', titre: 'La tournée de la vétérinaire', o: { collier: true },
    v: [[38, 214, 336, 6, 25, 48, 135], [46, 208, 378, 7, 32, 52, 128], [57, 196, 392, 8, 27, 45, 164]],
    fiche: ([k, , , , m, e]) => [['Route', `${k} km par jour`], ['Une visite', `${m} min`], ['Un vaccin', `${e} €`]],
    q: [
      { t: ([k, j]) => `Oslo accompagne la vétérinaire en voiture : ${k} km par jour, ${j} jours par an. Combien de kilomètres par an ?`, r: ([k, j]) => k * j, u: 'km', a: ([k, j]) => `C'est ${j} × ${k}. Estime d'abord : 200 × ${Math.round(k / 10) * 10}.`, s: ([k, j]) => `${j} × ${k} = ${N(k * j)}` },
      { t: ([, , t, j]) => `Pendant une grande tournée, ils font ${t} km en ${j} jours, autant chaque jour. Combien par jour ?`, r: ([, , t, j]) => t / j, u: 'km', a: ([, , t, j]) => `Partage ${t} en ${j}.`, s: ([, , t, j]) => `${t} ÷ ${j} = ${t / j}` },
      { t: ([, , , , m]) => `Une journée de travail dure 7 heures, et une visite ${m} minutes. Combien de visites complètes, et combien de minutes restent ?`, r: ([, , , , m]) => [Math.floor(420 / m), 420 % m], u: ['visites', 'min'], a: ([, , , , m]) => `7 heures, c'est 7 × 60 = 420 minutes. 10 visites prennent ${10 * m} minutes.`, s: ([, , , , m]) => `420 = ${m} × ${Math.floor(420 / m)} + ${420 % m}` },
      { t: ([, , , , , e, n]) => `Cette année, ${n} chiens ont reçu un vaccin à ${e} €. Combien d'euros cela fait-il ?`, r: ([, , , , , e, n]) => e * n, u: '€', a: ([, , , , , e, n]) => `C'est ${n} fois ${e} €. Pose-la sur ton cahier si tu veux.`, s: ([, , , , , e, n]) => `${n} × ${e} = ${N(e * n)}` }
    ], savais: 'Le nez du chien compte des dizaines de fois plus de capteurs d\'odeurs que le nôtre.'
  }
];
const NIVEAUX_DOSSIERS = ['', 'Premiers dossiers', 'Dossiers difficiles', 'Dossiers de grande vétérinaire'];
