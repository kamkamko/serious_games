/* Le refuge des grands nombres : les calculs, sans affichage.
 * Un « plan » déroule une opération posée, étape par étape : il sert aux leçons et aux corrections.
 * Une « feuille » est la même opération à faire seule : une grille vide, que l'on corrige à la fin. */
const Calculs = (() => {
  const chiffres = n => [...String(n)].map(Number);
  const espace = n => String(n).replace(/\B(?=(\d{3})+$)/g, '\u202f'); // 8000 → 8 000
  const RANGS = ['unités', 'dizaines', 'centaines', 'milliers', 'dizaines de milliers', 'centaines de milliers', 'millions'];
  const zeros = ['', 'un zéro', 'deux zéros', 'trois zéros'];

  /* ---------- Multiplication posée ---------- */
  function planMultiplication(a, b) {
    const total = a * b, cols = String(total).length + 1, etapes = [], fixes = [], traits = [];
    const A = chiffres(a).reverse(), B = chiffres(b).reverse(), col = rang => cols - 1 - rang;
    const poser = (r, n) => chiffres(n).reverse().forEach((c, i) => fixes.push([r, col(i), String(c)]));
    poser(1, a); poser(2, b); fixes.push([2, 0, '×']); traits.push(2);
    const lignes = B.map((c, j) => [c, j]).filter(([c]) => c > 0);
    const seule = lignes.length === 1;
    lignes.forEach(([m, j], n) => {
      const r = 3 + n, ici = B.map((_, k) => col(k)).filter((_, k) => k === j).map(c => [2, c]);
      if (j > 0) {
        etapes.push({
          attendu: '0'.repeat(j), cases: Array.from({ length: j }, (_, k) => [r, col(k)]), vises: ici,
          invite: `${m} est au rang des ${RANGS[j]}. Écris d'abord ${zeros[j]} :`,
          aide: `On multiplie par ${m} ${m > 1 ? RANGS[j] : RANGS[j].slice(0, -1)}, donc par ${espace(m * 10 ** j)}. Le résultat finit par ${zeros[j]}.`
        });
      }
      let ret = 0;
      A.forEach((c, i) => {
        const t = c * m + ret, fin = i === A.length - 1, calcul = `${m} × ${c}${ret ? ` + ${ret}` : ''}`;
        const cs = fin ? chiffres(t).reverse().map((_, k) => [r, col(i + j + k)]) : [[r, col(i + j)]];
        etapes.push({
          attendu: String(t), cases: cs, ecrit: fin ? String(t) : String(t % 10),
          vises: [[1, col(i)], ...ici],
          retenue: fin ? null : [Math.floor(t / 10), i + 1],
          invite: `${calcul} =`,
          aide: `${m} × ${c} = ${m * c}${ret ? `, et ${m * c} + ${ret} de retenue = ${t}` : ''}.`,
          apres: !fin && t > 9 ? `Je pose ${t % 10} et je retiens ${Math.floor(t / 10)}.` : ''
        });
        ret = Math.floor(t / 10);
      });
    });
    let rangs = 3 + lignes.length;
    if (!seule) {
      const partiels = lignes.map(([m, j]) => chiffres(a * m * 10 ** j).reverse()), r = rangs++, n = String(total).length;
      traits.push(r - 1);
      let ret = 0;
      for (let i = 0; i < n; i++) {
        const v = partiels.filter(p => i < p.length).map(p => p[i]), t = v.reduce((x, y) => x + y, 0) + ret, fin = i === n - 1;
        const somme = [...v, ...(ret ? [ret] : [])].join(' + ');
        etapes.push({
          attendu: String(t % 10), cases: [[r, col(i)]], ecrit: String(t % 10),
          vises: partiels.map((p, k) => i < p.length ? [3 + k, col(i)] : null).filter(Boolean),
          retenue: fin ? null : [Math.floor(t / 10), i + 1],
          invite: i === 0 ? `On additionne les lignes. ${somme} : tu poses ?` : `${somme} : tu poses ?`,
          aide: `${somme} = ${t}. On pose ${t % 10}${t > 9 ? ` et on retient ${Math.floor(t / 10)}` : ''}.`,
          apres: t > 9 ? `${t} : je pose ${t % 10} et je retiens ${Math.floor(t / 10)}.` : ''
        });
        ret = Math.floor(t / 10);
      }
    }
    return { sorte: 'mult', rangs, cols, fixes, traits, etapes, resultat: total, bilan: `${espace(a)} × ${b} = ${espace(total)}` };
  }

  /* ---------- Division ---------- */
  /* Les tours de la division posée : à chaque tour, `cur` est ce que l'on partage. */
  function toursDivision(a, b, decimales = 0) {
    const d = chiffres(a);
    let k = 1;
    while (k < d.length && Number(d.slice(0, k).join('')) < b) k++;
    let cur = Number(d.slice(0, k).join('')), c = k - 1;
    const tours = [];
    for (;;) {
      const q = Math.floor(cur / b), reste = cur - q * b;
      tours.push({ cur, q, produit: q * b, reste, col: c, decimal: c >= d.length });
      if (c + 1 < d.length) { c++; cur = reste * 10 + d[c]; }
      else if (reste && c + 1 - d.length < decimales) { c++; cur = reste * 10; }
      else return tours;
    }
  }
  function planDivision(a, b, decimales = 0) {
    const tours = toursDivision(a, b, decimales), d = chiffres(a), n = Math.max(d.length, tours[tours.length - 1].col + 1);
    const etapes = [], fixes = [], traitsCourts = [];
    // Colonne 0 : les signes « − » ; puis le dividende ; puis le diviseur et le quotient à droite de la barre.
    const barre = n + 1, entiers = tours.filter(t => !t.decimal).length;
    const cols = barre + Math.max(tours.length, String(b).length, 2);
    d.forEach((c, i) => fixes.push([0, 1 + i, String(c)]));
    chiffres(b).forEach((c, i) => fixes.push([0, barre + i, String(c)]));
    const nombre = (r, fin, v) => [...String(v)].map((_, i, t) => [r, 1 + fin - (t.length - 1 - i)]);
    if (d.length > 1) {
      const pris = nombre(0, tours[0].col, tours[0].cur);
      etapes.push({
        attendu: String(entiers), cases: [], vises: pris, compte: true,
        invite: `On partage d'abord ${tours[0].cur}. Combien de chiffres aura le quotient ?`,
        aide: `Un chiffre pour ${tours[0].cur}${entiers > 1 ? `, puis un pour chaque chiffre que l'on abaissera (${entiers - 1})` : ', et plus rien à abaisser'}. Cela fait ${entiers}.`
      });
    }
    let r = 0;
    tours.forEach((t, i) => {
      const enCours = nombre(r, t.col, r === 0 ? t.cur : Math.max(t.cur, 0)).filter(([, c]) => c > 0);
      const suivant = tours[i + 1], virgule = !!suivant && suivant.decimal && !t.decimal;
      const abaisser = [];
      const ligne = t.q ? r + 2 : r;
      if (suivant) abaisser.push([ligne, 1 + suivant.col, suivant.decimal ? '0' : String(d[suivant.col])]);
      const messageBas = !suivant ? '' : virgule ? `Il reste ${t.reste}. On met la virgule, et ${t.reste} devient ${t.reste * 10} dixièmes.`
        : suivant.decimal ? `Il reste ${t.reste}. On abaisse encore un 0 : ${suivant.cur}.` : `On abaisse le ${d[suivant.col]} : on partage ${suivant.cur}.`;
      etapes.push({
        attendu: String(t.q), cases: [[1, barre + i]], ecrit: String(t.q), vises: enCours,
        invite: `En ${t.cur}, combien de fois ${b} ?`,
        aide: t.q ? `${t.q} × ${b} = ${t.produit}, et ${t.q + 1} × ${b} = ${t.produit + b} dépasse ${t.cur}. C'est ${t.q}.` : `${t.cur} est plus petit que ${b} : zéro fois. On écrit 0 au quotient.`,
        apres: t.q ? '' : messageBas, bas: t.q ? [] : abaisser, virgule: t.q ? false : virgule
      });
      if (!t.q) return;
      etapes.push({
        attendu: String(t.produit), cases: nombre(r + 1, t.col, t.produit), ecrit: String(t.produit), signe: [r + 1, 1 + t.col - String(t.produit).length],
        vises: [[1, barre + i], ...chiffres(b).map((_, k) => [0, barre + k])], invite: `${t.q} × ${b} =`, aide: `${t.q} × ${b} = ${t.produit}.`
      });
      traitsCourts.push([r + 1, 1 + t.col - Math.max(String(t.produit).length, String(t.cur).length) + 1, 1 + t.col, etapes.length - 1]);
      etapes.push({
        attendu: String(t.reste), cases: nombre(r + 2, t.col, t.reste), ecrit: String(t.reste), vises: [...enCours, ...nombre(r + 1, t.col, t.produit)],
        invite: `${t.cur} − ${t.produit} =`, aide: `De ${t.produit} pour aller à ${t.cur}, il y a ${t.reste}.`,
        apres: messageBas, bas: abaisser, virgule
      });
      r += 2;
    });
    const fin = tours[tours.length - 1], q = tours.map(t => t.q).join(''), quotient = decimales && tours.length > entiers ? `${q.slice(0, entiers)},${q.slice(entiers)}` : espace(Number(q));
    const bilan = tours.length > entiers ? `${espace(a)} ÷ ${b} = ${quotient}`
      : fin.reste ? `${espace(a)} = ${b} × ${quotient} + ${fin.reste}` : `${espace(a)} ÷ ${b} = ${quotient}`;
    const phrase = tours.length > entiers || !fin.reste ? '' : `Le quotient est ${quotient} et le reste est ${fin.reste}.`;
    return { sorte: 'div', rangs: Math.max(2, r + 1), cols, barre, entiers, fixes, traits: [], traitsCourts, etapes, bilan, phrase, quotient, reste: fin.reste };
  }

  /* ---------- Feuilles : l'élève écrit tout ---------- */
  /* zones : les lignes où l'on écrit, avec leur sens (-1 : de droite à gauche). `ecrit` : { 'rang,colonne': chiffre }. */
  function feuilleMultiplication(a, b) {
    const A = String(a), B = String(b), cols = A.length + B.length + 1, fixes = [];
    [...A].forEach((c, i) => fixes.push([1, cols - A.length + i, c]));
    [...B].forEach((c, i) => fixes.push([2, cols - B.length + i, c]));
    fixes.push([2, 0, '×']);
    const ligne = (nom, r) => ({ nom, r, c0: 1, c1: cols - 1, sens: -1 });
    const zones = [...[...B].map((_, i) => ligne('partiel', 3 + i)), ligne('resultat', 3 + B.length)];
    return { sorte: 'mult', rangs: 4 + B.length, cols, fixes, traits: [2, 2 + B.length], retenues: { nom: 'retenue', r: 0, c0: 1, c1: cols - 1, sens: -1 }, zones };
  }
  function feuilleDivision(a, b, decimales = 0) {
    const n = String(a).length + decimales, tours = toursDivision(a, b, decimales).length, barre = n + 1, l = Math.max(String(a).length + decimales, 2);
    const fixes = [...[...String(a)].map((c, i) => [0, 1 + i, c]), ...[...String(b)].map((c, i) => [0, barre + i, c])];
    const travail = Array.from({ length: Math.max(4, 2 * tours) }, (_, i) => ({ nom: 'travail', r: 1 + i, c0: 1, c1: n, sens: 1 }));
    travail.forEach((z, i) => { if (i % 2 === 0) fixes.push([z.r, 0, '−']); });
    const reste = decimales ? [] : [{ nom: 'reste', r: 4, c0: barre, c1: barre + String(b).length - 1, sens: 1 }];
    return { sorte: 'div', rangs: 1 + travail.length, cols: barre + l, barre, fixes, traits: [], zones: [{ nom: 'quotient', r: 1, c0: barre, c1: barre + l - 1, sens: 1 }, ...reste, ...travail] };
  }
  const lireZone = (z, ecrit) => Array.from({ length: z.c1 - z.c0 + 1 }, (_, i) => ecrit[`${z.r},${z.c0 + i}`] || ' ').join('');
  /* Corrige toute la multiplication d'un coup. Le zéro du décalage est exigé : une case vide à droite est une erreur.
   * Seule la ligne d'un 0 du multiplicateur peut rester vide. `lignes` et `cases` disent où sont les erreurs. */
  function corrigerMultiplication(a, b, ecrit) {
    const f = feuilleMultiplication(a, b), B = chiffres(b).reverse(), lignes = [], cases = [];
    const seule = B.filter(Boolean).length === 1;
    // Les lignes dans un autre ordre, c'est juste aussi : on compare les résultats écrits, sans tenir compte de la place.
    const attendus = B.map((c, j) => a * c * 10 ** j).filter(Boolean).sort().join(), ecrites = f.zones.slice(0, -1).map(z => lireZone(z, ecrit).replace(/^[ 0]+/, '')).filter(Boolean).sort().join();
    const permutees = attendus === ecrites;
    f.zones.forEach((z, i) => {
      if (permutees && z.nom === 'partiel') return;
      const lu = lireZone(z, ecrit), res = z.nom === 'resultat', v = res ? a * b : a * B[i] * 10 ** i;
      const vide = !lu.trim();
      if (vide && !res && !B[i]) return;
      if (vide && res && seule) return; // une seule ligne : elle est déjà le résultat
      const juste = v ? String(v).padStart(lu.length, ' ') : '';
      if (v ? lu.replace(/^[ 0]+/, x => ' '.repeat(x.length)) === juste : /^ *0+$/.test(lu)) return;
      lignes.push(i);
      for (let k = 0; k < lu.length; k++) if (lu[k] !== (juste[k] || ' ') && !(lu[k] === '0' && juste[k] === ' ')) cases.push(`${z.r},${z.c0 + k}`);
    });
    // Sa somme est-elle juste, compte tenu de ses propres lignes ?
    const n = z => { const t = lireZone(z, ecrit); return /^ *\d* *$/.test(t) ? Number(t.replace(/ /g, '0')) : NaN; };
    const somme = f.zones.slice(0, -1).reduce((x, z) => x + n(z), 0);
    const oubli = lignes.some(i => i > 0 && i < B.length && B[i] && Number(lireZone(f.zones[i], ecrit).trim()) === a * B[i]);
    return { ok: !lignes.length, lignes, cases, additionJuste: somme === n(f.zones[f.zones.length - 1]), oubli, chiffre: i => B[i] };
  }
  /* Division : le quotient et le reste doivent être justes. Le travail écrit sert à trouver où l'erreur a commencé. */
  function corrigerDivision(a, b, ecrit, virgule, decimales = 0) {
    const f = feuilleDivision(a, b, decimales), [zq, ...suite] = f.zones, tours = toursDivision(a, b, decimales), entiers = tours.filter(t => !t.decimal).length;
    const q = lireZone(zq, ecrit).trimEnd(), juste = tours.map(t => t.q).join(''), zr = suite.find(z => z.nom === 'reste');
    const lu = q.replace(/^0+(?=\d)/, ''), saute = q.length - lu.length, avecVirgule = tours.length > entiers;
    const net = avecVirgule && virgule > 0 ? lu.replace(/0+$/, x => lu.length - x.length >= juste.length ? '' : x) : lu;
    const quotientOk = net === juste && (avecVirgule ? virgule - saute === entiers : !virgule);
    const r = zr ? lireZone(zr, ecrit).trim() : null, resteOk = !zr || (r !== '' && Number(r) === tours[tours.length - 1].reste);
    const cases = [];
    if (!quotientOk) for (let k = 0; k < Math.max(lu.length, juste.length); k++) if (lu[k] !== juste[k]) cases.push(`1,${zq.c0 + saute + k}`);
    if (!resteOk) for (let c = zr.c0; c <= zr.c1; c++) cases.push(`${zr.r},${c}`);
    return { ok: quotientOk && resteOk, quotientOk, resteOk, vide: !q.trim() || (zr && r === ''), grandReste: zr && r !== '' && Number(r) >= b, chiffres: lu.length === juste.length, virguleSeule: net === juste && !quotientOk, premier: cases.length ? cases[0] : null, cases, rang: [...juste].findIndex((c, k) => lu[k] !== c) + 1 };
  }

  /* ---------- Astuces de mémoire pour les divisions des tables ---------- */
  function astuce(a, b) {
    const q = a / b;
    if (b === 10) return `Diviser par 10, c'est chercher combien de dizaines il y a dans ${a}.`;
    if (b === 2) return `Diviser par 2, c'est prendre la moitié de ${a}.`;
    if (b === 5) return `Pour diviser par 5 : double ${a}, cela fait ${2 * a}, puis enlève le zéro.`;
    if (a === 56) return 'Récite 5, 6, 7, 8 : 56 = 7 × 8.';
    if (b === 9 && q < 10) return `Dans la table de 9, regarde le chiffre des dizaines de ${a} et ajoute 1.`;
    if (b === 4) return `Diviser par 4, c'est prendre la moitié, puis encore la moitié : ${a}, ${a / 2}, …`;
    if (b === 8) return `Diviser par 8, c'est prendre la moitié trois fois : ${a}, ${a / 2}, ${a / 4}, …`;
    if (q === b) return `${a} est un carré : le même nombre multiplié par lui-même.`;
    if (b === 3 && a <= 30) return `Compte de 3 en 3 jusqu'à ${a} : 3, 6, 9…`;
    if (b === 6) return `Cherche d'abord la moitié de ${a}, c'est ${a / 2}. Puis partage ${a / 2} en 3.`;
    return q > 5 ? `Pars de 5 × ${b} = ${5 * b}. Pour aller à ${a}, il manque ${a - 5 * b}.` : `Compte de ${b} en ${b} : ${b}, ${2 * b}, …`;
  }
  /* Comment couper un grand nombre en deux morceaux faciles à partager : 96 ÷ 4 → 80 et 16. */
  const couperDividende = (a, b) => Math.floor(a / (10 * b)) * 10 * b;
  return { chiffres, espace, planMultiplication, planDivision, toursDivision, feuilleMultiplication, feuilleDivision, corrigerMultiplication, corrigerDivision, astuce, couperDividende };
})();
if (typeof module !== 'undefined') module.exports = Calculs;
