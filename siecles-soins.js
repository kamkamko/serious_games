/* « La soigneuse des siècles » : les patients, et les jeux de geste (coudre, pister).
 * Un patient se soigne en quatre temps, comme chez le vétérinaire : examiner, compter le cœur, trouver la cause, soigner. */
const OUTILS = { oeil: ['Regarder', '👁'], main: ['Toucher', '✋'], oreille: ['Écouter', '👂'] };

/* signes : [outil, x, y, rayon, titre, ce qu'on découvre, le signe en court]. (x, y) dans le repère du dessin, `cadre` = [x, y, l, h].
 * causes : [nom, [signes attendus]], la bonne en premier. gestes : [geste, bon ou non, pourquoi].
 * coeur : { bpm, norme, pire } ; bpm est un multiple de 4 : on compte 15 secondes, puis on multiplie. */
const PATIENTS = {
  chouette: {
    nom: 'La chouette harfang', image: 'harfangBlesse', gueri: { soignee: 1 }, cadre: [-92, -66, 184, 136], dessin: f => DESSINS.harfangBlesse({ soignee: f }),
    signes: [['oeil', 60, 40, 26, 'L\'aile droite', 'Elle traîne par terre. L\'autre aile est bien pliée.', 'une aile qui pend'], ['oeil', 0, -14, 30, 'Les yeux', 'Grands ouverts et brillants. Elle te suit du regard.', 'un regard vif'], ['main', 40, 6, 22, 'L\'épaule', 'Tu la frôles : elle est chaude et gonflée. Il n\'y a pas de sang.', 'une épaule gonflée, sans plaie'], ['oreille', 0, 22, 26, 'Le bec', 'Clac, clac ! Elle claque du bec. Elle a peur, et elle a encore de la force.', 'elle claque du bec']],
    causes: [['Un choc à l\'aile', ['une aile qui pend', 'une épaule gonflée', 'un regard vif']], ['Une grande faim', ['les deux ailes pliées', 'un oiseau très maigre', 'un regard éteint']], ['Une morsure de renard', ['une plaie', 'du sang sur les plumes']]],
    gestes: [['L\'envelopper doucement dans une peau', 1], ['La poser au calme, dans le noir', 1], ['La toucher le moins possible', 1], ['Lui ouvrir le bec pour la nourrir', 0], ['Tirer sur l\'aile pour la remettre', 0], ['La montrer à tous les enfants du clan', 0]],
    indice: 'Un oiseau sauvage a surtout peur. Le noir et le calme l\'apaisent.', sait: 'Aujourd\'hui, si tu trouves un oiseau blessé, un adulte le pose dans un carton percé, au calme, et appelle un centre de soins. On ne lui donne ni à boire ni à manger.'
  },
  chiot: {
    nom: '{chien}', image: 'chiotCouche', gueri: { eveil: 1 }, cadre: [-100, -46, 190, 110], dessin: f => DESSINS.chiotCouche({ c: ROBES[etat.chien.robe], eveil: f, couvert: f }),
    signes: [['oeil', -80, 14, 17, 'Le nez', 'Il coule, et il est tout collé.', 'le nez qui coule'], ['oeil', -52, 3, 15, 'Les yeux', 'Ils sont à moitié fermés. La lumière le gêne.', 'des yeux mi-clos'], ['main', -20, -6, 20, 'La peau du cou', 'Tu la pinces doucement. Elle reste plissée, au lieu de revenir : il manque d\'eau.', 'la peau qui reste plissée'], ['main', 34, 30, 26, 'Le ventre', 'Il est brûlant, et il tremble.', 'de la fièvre']],
    coeur: { bpm: 132, norme: 'Chez un chiot de cet âge et de cette taille, on compte souvent entre 80 et 120 battements par minute.', juste: 2 },
    causes: [['Une forte fièvre, et il manque d\'eau', ['le nez qui coule', 'de la fièvre', 'la peau qui reste plissée', 'un cœur rapide']], ['Un os coincé dans la gorge', ['il bave', 'il tousse', 'le nez sec et propre']], ['Une patte cassée', ['une patte gonflée', 'il pleure quand on la touche', 'pas de fièvre']]],
    gestes: [['Lui donner à boire, souvent, par petites gorgées', 1], ['Le garder au chaud et au sec', 1], ['Nettoyer son nez et ses yeux', 1], ['Le laisser dormir au calme', 1], ['Le plonger dans la rivière glacée', 0], ['Lui donner un gros os', 0], ['Le faire courir', 0]],
    indice: 'Reprends les signes un par un : que faut-il pour chacun ?', sait: 'À Bonn-Oberkassel, en Allemagne, on a trouvé un jeune chien vieux de 14 000 ans. Ses dents montrent qu\'il avait été très malade. Sans des humains pour s\'occuper de lui, il n\'aurait sans doute pas survécu.'
  },
  epine: {
    nom: '{chien}, qui boite', image: 'chienDebout', gueri: {}, cadre: [-98, -66, 190, 142], dessin: f => DESSINS.chienDebout({ c: ROBES[etat.chien.robe], leve: !f }),
    signes: [['oeil', -28, 34, 22, 'La patte avant', 'Il la garde en l\'air. Les trois autres se posent bien.', 'une patte qu\'il ne pose pas'], ['oreille', -66, -22, 24, 'La gueule', 'Il gémit un peu quand tu approches la main de sa patte.', 'il gémit'], ['main', -28, 48, 13, 'Le coussinet', 'Quelque chose pique. Une épine est plantée dans le coussinet.', 'quelque chose qui pique'], ['main', 16, 2, 28, 'Le corps', 'Ni bosse, ni chaleur. Il remue la queue.', 'pas de fièvre']],
    coeur: { bpm: 100, norme: 'Chez un jeune chien au repos, on compte souvent entre 70 et 120 battements par minute.', juste: 1 },
    causes: [['Une épine dans le coussinet', ['une patte qu\'il ne pose pas', 'quelque chose qui pique', 'pas de fièvre']], ['La patte cassée', ['la patte tordue', 'il crie dès qu\'on la touche']], ['La même fièvre qu\'avant', ['un corps brûlant', 'un cœur très rapide', 'le nez qui coule']]],
    gestes: [['Le rassurer et le tenir sans serrer', 1], ['Retirer l\'épine tout droit, d\'un geste lent', 1], ['Rincer la patte à l\'eau claire', 1], ['Casser l\'épine et laisser la pointe', 0], ['Le faire courir pour qu\'il oublie', 0], ['Frotter la plaie avec de la terre', 0]],
    indice: 'Il faut enlever ce qui fait mal, puis garder la plaie propre.', sait: 'Quand un chien boite, la vétérinaire regarde d\'abord sous la patte, entre les coussinets.'
  },
  phoque: {
    nom: 'Le phoque sur la plage', image: 'phoque', gueri: {}, cadre: [-104, -56, 206, 118], dessin: () => DESSINS.phoque({}),
    signes: [['oeil', 10, 0, 34, 'Le corps', 'Rond et dodu. Aucune plaie.', 'un corps bien rond'], ['oeil', -56, -30, 22, 'La tête', 'Il la relève et te regarde. Ses yeux sont brillants.', 'une tête qui se redresse'], ['oreille', -66, -8, 18, 'Le museau', 'Il souffle, fort et régulier. Puis il gronde : « Reste là-bas ! »', 'il gronde quand on approche'], ['oeil', 76, 22, 22, 'La queue', 'Il s\'étire, puis se gratte. Le sable autour de lui est sec.', 'il s\'étire au soleil']],
    causes: [['Rien : il se repose', ['un corps bien rond', 'une tête qui se redresse', 'il s\'étire au soleil']], ['Il est blessé', ['une plaie', 'il ne bouge plus la tête']], ['Il est affaibli', ['on voit ses os', 'des yeux ternes', 'il ne réagit pas']]],
    gestes: [['Rester loin, et le regarder en silence', 1], ['Retenir {chien} près de toi', 1], ['Le laisser repartir quand il voudra', 1], ['Le pousser vers la mer', 0], ['Le caresser pour le rassurer', 0], ['Lui donner du poisson', 0]],
    indice: 'Un animal en bonne santé a-t-il besoin d\'une soigneuse ?', sait: 'Un phoque dort souvent sur la plage : c\'est normal. Bien soigner, c\'est parfois ne rien faire. Aujourd\'hui, on reste loin, on tient son chien en laisse, et on prévient un centre s\'il est blessé.', main: 'Non ! Il mord, et tu lui ferais peur. Reste à distance.'
  },
  coupure: {
    nom: 'La main de Tao', image: 'paume', gueri: { soignee: 1 }, cadre: [-96, -104, 192, 218], dessin: f => DESSINS.paume(f ? { soignee: 1 } : { goutte: 1 }),
    signes: [['oeil', 2, 18, 26, 'La coupure', 'Elle est nette et peu profonde. Un peu de sang coule, sans jaillir.', 'une coupure qui saigne peu'], ['oeil', 0, -60, 34, 'Les doigts', 'Tao les plie et les déplie tous. Rien n\'est cassé.', 'les doigts bougent bien'], ['main', -56, -6, 24, 'Le bout du pouce', 'Tu appuies : il sent bien ton doigt.', 'il sent quand on touche'], ['oeil', 34, 50, 22, 'Le bord de la main', 'De la poussière de silex colle à la peau.', 'de la poussière autour']],
    causes: [['Une coupure simple, à nettoyer', ['une coupure qui saigne peu', 'les doigts bougent bien', 'de la poussière autour']], ['Un doigt cassé', ['un doigt tordu', 'il ne peut pas le plier']], ['Une brûlure', ['la peau rouge ou cloquée', 'pas de sang']]],
    gestes: [['Te laver les mains avant de le toucher', 1], ['Rincer la coupure à l\'eau claire', 1], ['Appuyer avec un linge propre', 1], ['Couvrir la coupure', 1], ['Frotter avec de la cendre', 0], ['Souffler dessus pour la sécher', 0]],
    indice: 'La poussière et la saleté sont les ennemies d\'une plaie. Même le souffle en apporte.', sait: 'Se laver les mains, rincer, appuyer, couvrir : ce sont les vrais gestes de premiers secours. Si le sang ne s\'arrête pas, on appelle un adulte, et le 15 ou le 112.'
  },
  chauve: {
    nom: 'La chauve-souris', image: 'chauveSouris', gueri: { gouttes: 1 }, cadre: [-84, -110, 168, 190], dessin: () => DESSINS.chauveSouris({ gouttes: 1 }),
    signes: [['oeil', 0, 42, 24, 'La tête', 'Les yeux sont fermés. Elle ne bouge pas du tout.', 'elle ne bouge pas'], ['oeil', 0, -30, 34, 'La fourrure', 'Des gouttes d\'eau brillent sur ses poils. Elle est là depuis longtemps.', 'des gouttes sur la fourrure'], ['oreille', 0, 14, 20, 'Le souffle', 'Rien… rien… puis une toute petite respiration.', 'un souffle très rare'], ['oeil', 0, -86, 22, 'Les pattes', 'Ses griffes tiennent la roche toutes seules, même endormie.', 'bien accrochée']],
    coeur: { bpm: 16, norme: 'Quand elle vole, le cœur d\'une chauve-souris bat plusieurs centaines de fois par minute.', juste: 0 },
    causes: [['Rien : elle hiberne', ['elle ne bouge pas', 'un souffle très rare', 'un cœur très lent', 'bien accrochée']], ['Elle est morte', ['aucun battement', 'elle est tombée au sol']], ['Elle a de la fièvre', ['un corps brûlant', 'un cœur très rapide']]],
    gestes: [['T\'éloigner sans bruit', 1], ['Écarter ta lampe', 1], ['Dire à Tao de parler tout bas', 1], ['La réchauffer dans tes mains', 0], ['La réveiller pour la nourrir', 0], ['La rapporter au camp', 0]],
    indice: 'Si elle se réveille, elle brûle la graisse qui devait lui durer tout l\'hiver.', sait: 'En hibernation, son cœur ne bat plus que 10 à 20 fois par minute. Chaque réveil lui coûte beaucoup d\'énergie. Dans une grotte, on passe sans la toucher ni l\'éclairer.', main: 'Attends ! Ta main est brûlante pour elle : tu la réveillerais.'
  },
  froid: {
    nom: 'Tao, dans la neige', image: 'tao', gueri: {}, cadre: [-84, -112, 168, 222], dessin: f => personne({ peau: PEAUX[3], cheveux: '#2f2320', coiffe: 3, habit: '#c29a66', triste: !f, dort: !f, couvert: f }),
    signes: [['oeil', 0, -30, 30, 'Le visage', 'Il claque des dents, et il a sommeil.', 'il tremble et il a sommeil'], ['main', 41, 50, 20, 'Les mains', 'Elles sont glacées, et ses moufles sont trempées.', 'des mains glacées'], ['oeil', -14, 88, 22, 'La cheville', 'Elle est gonflée. Il ne peut pas poser le pied.', 'une cheville gonflée'], ['oreille', 0, 24, 24, 'La voix', 'Il répond à son nom, mais il parle lentement.', 'il répond, lentement']],
    causes: [['Il a très froid, et sa cheville est tordue', ['il tremble', 'des mains glacées', 'une cheville gonflée']], ['Il a mangé trop vite', ['mal au ventre', 'les mains chaudes']], ['Il a une forte fièvre', ['le front brûlant', 'les joues rouges']]],
    gestes: [['Le mettre à l\'abri du vent', 1], ['Enlever ses moufles mouillées et l\'envelopper', 1], ['Lui parler pour qu\'il reste éveillé', 1], ['Le faire marcher sur sa cheville', 0], ['Le coller tout contre les flammes', 0], ['Frotter ses mains avec de la neige', 0]],
    indice: 'Il faut le réchauffer doucement, et laisser sa cheville tranquille.', sait: 'Quelqu\'un qui a très froid se réchauffe peu à peu : à l\'abri, au sec, enveloppé. Aujourd\'hui, on appelle aussi les secours, au 15 ou au 112.'
  },
  vache: {
    nom: 'La vache de Maya', image: 'vacheNeo', gueri: {}, cadre: [-112, -96, 232, 182], dessin: f => DESSINS.vacheNeo({ gonfle: !f }),
    signes: [['main', 50, -26, 34, 'Le flanc gauche', 'Il est rond et tendu comme un tambour. La panse est là.', 'le flanc gauche très gonflé'], ['oreille', 30, 16, 26, 'La panse', 'D\'habitude, ça gargouille. Là, presque aucun bruit.', 'la panse presque muette'], ['oeil', -47, -2, 24, 'La bouche', 'Elle ne mâche pas. Une vache tranquille rumine des heures entières.', 'elle ne rumine plus'], ['oeil', -47, -34, 16, 'Les yeux', 'Ils sont à moitié fermés. Elle souffle vite.', 'elle souffle vite']],
    coeur: { bpm: 96, norme: 'Chez une vache adulte au repos, on compte souvent entre 50 et 80 battements par minute.', juste: 2 },
    causes: [['Trop de gaz dans la panse', ['le flanc gauche très gonflé', 'elle ne rumine plus', 'elle souffle vite']], ['Elle attend un veau', ['un ventre rond des deux côtés', 'elle rumine', 'elle est calme']], ['Une blessure au pied', ['elle boite', 'un pied chaud', 'un flanc normal']]],
    gestes: [['La sortir du trèfle mouillé', 1], ['La garder debout', 1], ['Surveiller si l\'autre flanc gonfle aussi', 1], ['Lui redonner du trèfle', 0], ['La coucher sur le côté', 0], ['Attendre demain pour voir', 0]],
    indice: 'Le gaz doit pouvoir remonter et sortir par la bouche.', sait: 'C\'est la météorisation. Le trèfle jeune et humide fermente dans la panse, et le gaz n\'arrive plus à sortir. Aujourd\'hui, on appelle tout de suite le vétérinaire. Il glisse un long tuyau jusqu\'à la panse, et le gaz s\'échappe : pschitt !'
  }
};
const imagePatient = (id, classe = 'vignette') => { const p = PATIENTS[id], [x, y, l, ht] = p.cadre, c = Math.max(l, ht); return dessin(`<svg viewBox="${x + (l - c) / 2} ${y + (ht - c) / 2} ${c} ${c}" class="${classe}" aria-hidden="true" stroke="${ENCRE}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${p.dessin(true)}</svg>`); };
/* Les pages « patients » du carnet. */
function pagesPatients() {
  const l = Object.keys(PATIENTS).filter(id => etat.soins[id]);
  return [h('h2', {}, 'Tes patients'), l.length ? h('div', { class: 'patients' }, l.map(id => h('details', { class: 'fiche-patient' }, h('summary', {}, imagePatient(id), h('b', {}, noms(PATIENTS[id].nom))), h('p', {}, noms(PATIENTS[id].causes[0][0]) + '.'), h('p', { class: 'sait' }, noms(PATIENTS[id].sait))))) : h('p', { class: 'note' }, 'Tes patients seront notés ici.')];
}

/* Les trésors trouvés en se promenant ; les autres restent un mystère. */
function pagesTresors() {
  const l = TRESORS.filter(a => etat.tresors[a.id]);
  return [h('h2', {}, 'Tes trésors'), h('p', { class: 'note' }, l.length === TRESORS.length ? 'Tu les as tous trouvés !' : `${l.length} sur ${TRESORS.length}. Il y en a un, bien caché, dans chaque chapitre, et un autre au refuge.`), l.length > 0 && h('div', { class: 'patients' }, l.map(a => h('details', { class: 'fiche-patient' }, h('summary', {}, dessin(vignette(a.im, a.o || {})), h('b', {}, a.nom)), h('p', {}, a.info[1]))))];
}

EPREUVES.patient = (q, ctx) => {
  const p = PATIENTS[q.p], m = ctx.memo, message = zoneMessage(), haut = h('div', {}), basZone = h('div', {}), sortie = { haut, bas: basZone }, n = p.signes.length;
  m.vus = Array.isArray(m.vus) ? m.vus : []; m.temps = m.temps || 0; m.rate = m.rate || 0; m.vide = m.vide || 0;
  let outil = 'oeil';
  const chips = () => h('div', { class: 'signes-vus' }, m.vus.map(i => h('span', {}, p.signes[i][6])), m.bat ? h('span', {}, `${m.bat} battements par minute`) : null);
  const image = (zones, gueri) => dessin(`<svg viewBox="${p.cadre.join(' ')}" class="patient" role="img" aria-label="${n} signes à trouver" stroke="${ENCRE}" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round">${p.dessin(!!gueri)}${zones || ''}</svg>`);
  const titre = (t, sous) => [h('p', { class: 'temps' }, ['Examiner', 'Compter', 'Comprendre', 'Soigner'].filter((x, i) => i !== 1 || p.coeur).map(x => h('span', { class: x === t ? 'la' : '' }, x))), h('p', { class: 'consigne' }, noms(sous))];
  const passer = t => { m.temps = t; m.e = 0; ctx.sauver(); message.textContent = ''; message.classList.remove('attention'); montrer(); };

  /* 1. Examiner : choisir comment regarder, puis où. Rien n'est entouré d'avance. */
  const examiner = () => {
    const zones = () => p.signes.map(([o, x, y, r], i) => m.vus.includes(i) ? `<circle cx="${x}" cy="${y}" r="7" fill="#1f5f6e" stroke="#fff" stroke-width="2.5"/>` : m.vide >= 5 ? `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#d99a2b" stroke-width="2.5" stroke-dasharray="5 6"/>` : '').join('');
    const cadre = h('div', { class: 'table-soin' }), fiche = h('div', { class: 'decouverte', 'aria-live': 'polite' }, h('p', { class: 'note' }, `Il y a ${n} signes à trouver. Choisis un geste, puis touche l'endroit.`));
    const maj = () => { cadre.replaceChildren(image(zones())); boutons.forEach((b, i) => { const k = Object.keys(OUTILS)[i]; b.classList.toggle('pris', k === outil); b.setAttribute('aria-pressed', String(k === outil)); }); suite.hidden = m.vus.length < n; compte.textContent = `${m.vus.length} sur ${n}`; };
    const boutons = Object.keys(OUTILS).map(k => h('button', { type: 'button', clic: () => { outil = k; maj(); } }, h('span', { 'aria-hidden': 'true' }, OUTILS[k][1]), OUTILS[k][0]));
    const compte = h('span', { class: 'compte' }), suite = h('button', { type: 'button', class: 'principal', clic: () => passer(p.coeur ? 1 : 2) }, p.coeur ? 'Écouter son cœur' : 'J\'ai tout examiné');
    cadre.addEventListener('click', ev => {
      const r = cadre.firstChild.getBoundingClientRect(), e = Math.min(r.width / p.cadre[2], r.height / p.cadre[3]), x = (ev.clientX - r.left - (r.width - p.cadre[2] * e) / 2) / e + p.cadre[0], y = (ev.clientY - r.top - (r.height - p.cadre[3] * e) / 2) / e + p.cadre[1];
      if (outil === 'main' && p.main) { fiche.replaceChildren(h('p', {}, h('b', {}, p.main))); if (!m.touche) { m.touche = 1; m.rate++; ctx.sauver(); } return; }
      const ici = p.signes.map((z, i) => [i, Math.hypot(x - z[1], y - z[2]) - z[3]]).filter(z => z[1] < 5).sort((a, b) => a[1] - b[1]), bon = ici.find(([i]) => p.signes[i][0] === outil);
      if (bon) { const i = bon[0], z = p.signes[i]; if (!m.vus.includes(i)) { m.vus.push(i); m.vide = 0; Son.trouve(); } fiche.replaceChildren(h('b', {}, z[4]), h('p', {}, noms(z[5]))); }
      else if (ici.length && !m.vus.includes(ici[0][0])) { fiche.replaceChildren(h('b', {}, p.signes[ici[0][0]][4]), h('p', {}, 'Il y a quelque chose ici, mais pas avec ce geste.')); }
      else { m.vide++; fiche.replaceChildren(h('p', {}, m.vide === 5 ? 'Regarde les endroits en pointillé.' : 'Rien de spécial ici.')); }
      ctx.sauver(); maj();
    });
    haut.replaceChildren(...titre('Examiner', q.c || 'Examine ton patient.'), cadre, fiche); basZone.replaceChildren(h('div', { class: 'outils' }, boutons, compte), suite); maj(); sortie.touche = null;
  };

  /* 2. Le cœur : 15 secondes de sablier, elle compte, puis elle multiplie par 4. */
  const compter = () => {
    const B = p.coeur.bpm, attendu = B / 4; let bat = null, fin = null, compteurs = m.compte ? 2 : 0, txt = '', refus = '';
    const coeur = h('div', { class: 'coeur' }, dessin(`<svg viewBox="-50 -46 100 92" aria-hidden="true" stroke="${ENCRE}" stroke-width="4" stroke-linejoin="round"><path d="M0 38Q-46 4-38-22Q-30-44-8-32Q0-26 0-18Q0-26 8-32Q30-44 38-22Q46 4 0 38Z" fill="#c4553f"/></svg>`)), sable = h('div', { class: 'sable' }, h('i', {})), champ = h('div', { class: 'saisie' });
    const maj = () => ed.peindre(champ), ed = Curseur.creer({ lire: () => txt, ecrire: t => { txt = t; }, maj, max: 3, propre: Curseur.nombre });
    ed.brancher(champ);
    const question = () => { haut.replaceChildren(...titre('Compter', compteurs === 2 ? `Tu as compté ${attendu} battements en 15 secondes. Combien cela fait-il en une minute ?` : 'Combien de battements as-tu comptés en 15 secondes ?'), champ, message, compteurs === 2 ? '' : h('button', { type: 'button', class: 'discret', clic: () => { compteurs = 0; txt = refus = ''; ecoute(); } }, 'Écouter encore')); basZone.replaceChildren(pav); sortie.touche = pav.touche; maj(); };
    const valider = () => {
      if (!txt) { annoncer(message, 'Écris ton nombre.'); return; }
      if (txt === refus) { annoncer(message, 'Tu n\'as encore rien changé. Corrige, puis touche Valider.'); return; }
      const v = Number(txt); refus = txt;
      if (compteurs !== 2) {
        if (Math.abs(v - attendu) <= (attendu > 12 ? 1 : 0)) { m.compte = 1; compteurs = 2; txt = refus = ''; ctx.sauver(); annoncer(message, v === attendu ? 'C\'est bien ça.' : `Tu y es presque : il y en avait ${attendu}.`); question(); return; }
        m.e = (m.e || 0) + 1; m.rate++; ctx.sauver();
        if (m.e >= 3) { m.compte = 1; compteurs = 2; txt = refus = ''; annoncer(message, `Il y en avait ${attendu}. C'est difficile de compter si vite !`); question(); return; }
        annoncer(message, 'Ce n\'est pas ce que j\'entends. Écoute encore, et compte dans ta tête, par petits groupes.', true); maj(); return;
      }
      if (v === B) { m.bat = B; m.calcul = 1; ctx.sauver(); conclure(); return; }
      m.e2 = (m.e2 || 0) + 1; m.rate++; ctx.sauver();
      annoncer(message, m.e2 === 1 ? 'Ce n\'est pas ça. Combien de fois 15 secondes dans une minute ?' : `Une minute, c'est 60 secondes : 4 fois 15. Calcule ${attendu} × 4.`, true); maj();
    };
    const pav = clavierNombres(ed, valider);
    const ecoute = () => {
      const b = h('button', { type: 'button', class: 'principal', clic: () => {
        b.hidden = true; let k = 0; const depart = performance.now(), pas = 60000 / B;
        sable.classList.add('coule');
        const un = () => { if (!coeur.isConnected) return; if (k >= attendu) return; k++; Son.coeur(); coeur.classList.remove('bat'); void coeur.offsetWidth; coeur.classList.add('bat'); bat = setTimeout(un, depart + 400 + k * pas - performance.now()); };
        bat = setTimeout(un, 400); fin = setTimeout(() => { if (coeur.isConnected) { message.textContent = ''; question(); } }, 15600);
      } }, 'Retourner le sablier');
      message.textContent = ''; message.classList.remove('attention');
      haut.replaceChildren(...titre('Compter', 'Pose ta main sur sa poitrine. Compte les battements, dans ta tête, jusqu\'à la fin du sablier.'), coeur, sable, message); basZone.replaceChildren(b); sortie.touche = null;
    };
    const conclure = () => {
      const avis = ['Le cœur est très lent', 'Le cœur est normal', 'Le cœur est trop rapide'];
      haut.replaceChildren(...titre('Compter', `${B} battements par minute.`), h('div', { class: 'decouverte' }, h('p', {}, p.coeur.norme)), h('p', { class: 'consigne' }, 'Qu\'en penses-tu ?'), message);
      basZone.replaceChildren(h('div', { class: 'reponses' }, avis.map((t, i) => h('button', { type: 'button', class: 'reponse', clic: () => { if (i === p.coeur.juste) passer(2); else { m.rate++; ctx.sauver(); annoncer(message, `Compare ${B} avec les nombres au-dessus.`, true); } } }, t)))); sortie.touche = null;
    };
    if (m.calcul) conclure(); else if (m.compte) question(); else ecoute();
  };

  /* 3. Comprendre : une seule cause explique tous les signes trouvés. */
  const comprendre = () => {
    const ordre = ordreGarde(ctx, 'c', p.causes.length);
    haut.replaceChildren(...titre('Comprendre', 'Quelle cause explique tous les signes que tu as trouvés ?'), chips(), message);
    basZone.replaceChildren(h('div', { class: 'reponses' }, ordre.map(i => h('button', { type: 'button', class: 'reponse cause', clic: ev => {
      if (i === 0) { passer(3); return; }
      m.rate++; m.e = (m.e || 0) + 1; ctx.sauver(); ev.currentTarget.classList.add('ecarte');
      annoncer(message, m.e === 1 ? 'Compare avec tes signes, un par un. Lequel ne va pas ?' : `Avec cette cause, on verrait : ${p.causes[i][1][0]}. L'as-tu trouvé ?`, true);
    } }, h('b', {}, p.causes[i][0]), h('small', {}, `On verrait : ${p.causes[i][1].join(', ')}.`)))));
    sortie.touche = null;
  };

  /* 4. Soigner : choisir tous les bons gestes, et seulement ceux-là. */
  const soigner = () => {
    const ordre = ordreGarde(ctx, 'g', p.gestes.length), bons = p.gestes.map((g, i) => g[1] ? i : -1).filter(i => i >= 0); m.pris = Array.isArray(m.pris) ? m.pris : [];
    const bs = ordre.map(i => ({ i, b: h('button', { type: 'button', class: 'reponse', clic: () => { m.pris = m.pris.includes(i) ? m.pris.filter(x => x !== i) : [...m.pris, i]; ctx.sauver(); maj(); } }, noms(p.gestes[i][0])) }));
    const maj = () => bs.forEach(({ i, b }) => { b.classList.toggle('pris', m.pris.includes(i)); b.setAttribute('aria-pressed', String(m.pris.includes(i))); });
    const valider = () => {
      if (!m.pris.length) { annoncer(message, 'Choisis au moins un geste.'); return; }
      const trop = m.pris.filter(i => !bons.includes(i)).length, manque = bons.filter(i => !m.pris.includes(i)).length;
      if (trop + manque) { m.e = (m.e || 0) + 1; m.rate++; ctx.sauver(); if (m.e < 3) { annoncer(message, m.e === 1 ? 'Pas encore. Pour chaque geste, demande-toi : est-ce que cela l\'aide ?' : `${trop ? `${trop} geste${trop > 1 ? 's' : ''} à éviter. ` : ''}${manque ? `Il en manque ${manque}. ` : ''}${p.indice}`, true); return; } }
      const note = m.e >= 3 || m.rate > 5 ? 1 : m.rate ? 2 : 3;
      etat.soins[q.p] = 1; ctx.sauver(); Son.reussi();
      haut.replaceChildren(h('div', { class: 'table-soin' }, image('', true)), h('p', { class: 'note' }, 'Les bons gestes : ', bons.map(i => noms(p.gestes[i][0]).toLowerCase()).join(', ') + '.'));
      ctx.fini(note, h('p', {}, noms(p.sait)));
    };
    haut.replaceChildren(...titre('Soigner', 'Quels gestes vont l\'aider ? Touche-les tous.'), h('div', { class: 'reponses' }, bs.map(x => x.b)), message);
    basZone.replaceChildren(h('button', { type: 'button', class: 'principal', clic: valider }, 'Soigner')); sortie.touche = null; maj();
  };
  const montrer = () => [examiner, compter, comprendre, soigner][m.temps](); montrer();
  return sortie;
};

/* ---------- Coudre : le fil passe par les trous d'une table, dans l'ordre ---------- */
const PATRONS = { // les points du contour, puis des trous qui n'en font pas partie
  moufle: { pts: [[92, 262], [84, 190], [40, 168], [22, 126], [48, 108], [82, 134], [80, 70], [116, 30], [164, 34], [190, 76], [190, 168], [184, 262]], faux: [[136, 90], [136, 160], [56, 222], [222, 120], [130, 224], [228, 214], [40, 56]], nom: 'une moufle' }
};
EPREUVES.coudre = (q, ctx) => {
  const pat = PATRONS[q.patron], k = q.v[ctx.v % q.v.length], m = ctx.memo, message = zoneMessage(), N1 = pat.pts.length, cadre = h('div', { class: 'cousu' });
  m.i = m.i || 0; m.rate = m.rate || 0;
  const leurres = pat.faux.map((_, i) => k * (i + 3) + (i % 2 ? 1 : -1) * (1 + i % 3)).map(v => v % k ? v : v + 1);
  const trou = ([x, y], v, i) => { const b = h('button', { type: 'button', class: 'oeillet', style: `left:${x / 2.5}%;top:${y / 2.9}%`, clic: () => {
    if (m.i >= N1) return;
    if (i === m.i) { m.i++; m.e3 = 0; Son.tic(); ctx.sauver(); maj(); if (m.i === N1) { Son.reussi(); ctx.fini(m.rate === 0 ? 3 : m.rate <= 4 ? 2 : 1, `${Array.from({ length: N1 }, (_, j) => k * (j + 1)).join(', ')} : c'est la table de ${k}, jusqu'à ${N1} fois ${k}.`); } return; }
    m.rate++; m.e3 = (m.e3 || 0) + 1; ctx.sauver(); b.classList.add('faux'); setTimeout(() => b.classList.remove('faux'), 600);
    annoncer(message, m.e3 < 3 ? (v % k ? `${v} n'est pas dans la table de ${k}.` : `${v} est bien dans la table, mais ce n'est pas le trou suivant.`) : `Le fil est à ${k * m.i}. Ajoute ${k}.`, true);
  } }, String(v)); return b; };
  const boutons = [...pat.pts.map((p, i) => trou(p, k * (i + 1), i)), ...pat.faux.map((p, i) => trou(p, leurres[i], -1))];
  const maj = () => {
    const fil = pat.pts.slice(0, m.i), fini = m.i === N1;
    cadre.replaceChildren(dessin(`<svg viewBox="0 0 250 290" aria-hidden="true"><rect x="3" y="3" width="244" height="284" rx="26" fill="#c79a68" stroke="${ENCRE}" stroke-width="4"/>${fini ? `<path d="M${pat.pts.map(p => p.join(' ')).join('L')}Z" fill="#8a5a3a" stroke="#fff3da" stroke-width="5" stroke-dasharray="11 7" stroke-linejoin="round"/>` : fil.length ? `<path d="M${fil.map(p => p.join(' ')).join('L')}" fill="none" stroke="#fff3da" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>` : ''}</svg>`), ...(fini ? [] : boutons));
    boutons.forEach((b, i) => b.classList.toggle('passe', i < m.i));
  };
  maj();
  return { haut: [h('p', { class: 'consigne' }, `Couds ${pat.nom}. Passe le fil dans les trous de la table de ${k}, dans l'ordre, en commençant par ${k}.`), cadre, message] };
};

/* ---------- Pister : lire le sol, et choisir la bonne piste ---------- */
/* Une piste : [animal, sens (1 : vers le haut, -1 : vers nous), petits à côté, neige tombée dedans, grand écart]. */
const PISTES = [
  { c: 'Trois pistes partent d\'ici. Laquelle est celle des rennes ?', p: [['renne', 1], ['loup', 1], ['cheval', 1]], bonne: 0, i: 'Le renne laisse deux gros doigts en croissant.' },
  { c: 'Trois rennes sont passés. Lequel s\'éloigne de vous, vers le haut ?', p: [['renne', -1], ['renne', 1], ['renne', -1, 0, 1]], bonne: 1, i: 'Les deux petits doigts du renne sont derrière. Le devant de l\'empreinte montre où il va.' },
  { c: 'Il a neigé cette nuit. Quelle piste est de ce matin ?', p: [['renne', 1, 0, 1], ['renne', 1, 0, 1], ['renne', 1]], bonne: 2, i: 'La neige de la nuit a rempli les vieilles traces.' },
  { c: 'Sira veut laisser tranquilles les mères avec leurs faons. Quelle piste faut-il éviter ?', p: [['renne', 1], ['renne', 1, 1], ['cheval', 1]], bonne: 1, i: 'Cherche de toutes petites empreintes, à côté des grandes.' },
  { c: 'Un loup courait, un autre marchait. Lequel courait ?', p: [['loup', 1], ['loup', 1, 0, 0, 1], ['ours', 1]], bonne: 1, i: 'Quand on court, on laisse plus d\'espace entre deux empreintes.' }
];
EPREUVES.pister = (q, ctx) => {
  const m = ctx.memo, message = zoneMessage(), consigne = h('p', { class: 'consigne' }), zone = h('div', { class: 'pistes' }), etapes = h('p', { class: 'note' });
  m.i = m.i || 0; m.rate = m.rate || 0;
  const piste = ([an, sens, petits, neige, loin]) => {
    let s = ''; const pas = loin ? 86 : 50;
    for (let y = 300, i = 0; y > 10; y -= pas, i++) { const x = 60 + (i % 2 ? 15 : -15); s += `<g transform="translate(${x} ${y}) rotate(${sens < 0 ? 180 : 0}) scale(.36)" opacity="${neige ? .38 : 1}">${TRACES[an]}</g>`; if (neige) s += `<circle cx="${x}" cy="${y}" r="8" fill="#fff"/>`; if (petits) s += `<g transform="translate(${x + 40} ${y + 14}) scale(.18)">${TRACES[an]}</g>`; }
    return dessin(`<svg viewBox="0 0 130 320" aria-hidden="true" stroke-linecap="round">${s}</svg>`);
  };
  const maj = () => {
    const t = PISTES[m.i]; consigne.textContent = t.c; etapes.textContent = `Croisement ${m.i + 1} sur ${PISTES.length}`;
    zone.replaceChildren(...t.p.map((x, k) => h('button', { type: 'button', 'aria-label': `Piste ${k + 1}`, clic: ev => {
      if (k === t.bonne) { m.i++; m.e4 = 0; Son.trouve(); ctx.sauver(); if (m.i === PISTES.length) { m.i = PISTES.length - 1; ctx.fini(m.rate === 0 ? 3 : m.rate <= 3 ? 2 : 1); return; } annoncer(message, 'Oui. Vous avancez jusqu\'au croisement suivant.'); maj(); return; }
      m.rate++; m.e4 = (m.e4 || 0) + 1; ctx.sauver(); ev.currentTarget.classList.add('faux'); annoncer(message, m.e4 === 1 ? 'Accroupis-toi, et regarde mieux chaque empreinte.' : t.i, true);
    } }, piste(x))));
  };
  maj();
  return { haut: [etapes, consigne, zone, message] };
};
