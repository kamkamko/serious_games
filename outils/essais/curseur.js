/* Corriger au milieu : dans chaque sorte de saisie, écrit une réponse avec une faute, la corrige au doigt ou avec ← et →, sans effacer le reste.
 * Captures dans /tmp/essai/c-*.png. Argument : largeur, hauteur. */
const { chromium } = require('playwright');
const L = Number(process.argv[2]) || 410, H = Number(process.argv[3]) || 785, U = 'http://localhost:8123/';
(async () => {
  const b = await chromium.launch(), bilan = [];
  const page = async url => { const p = await (await b.newContext({ viewport: { width: L, height: H }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 })).newPage(); p.on('pageerror', e => bilan.push('ERREUR ' + e.message)); p.setDefaultTimeout(5000); p.on('dialog', d => d.accept()); await p.goto(U + url); return p; };
  const bouton = (p, t) => p.locator('button:visible', { hasText: t }).first().tap();
  /* Touche le bord gauche de la lettre n : le curseur doit se placer juste avant elle. */
  const toucher = async (p, zone, n) => { const r = await p.locator(`${zone} [data-l="${n}"]`).first().boundingBox(); await p.touchscreen.tap(r.x + 1, r.y + r.height / 2); };
  const lire = (p, zone) => p.locator(zone).first().evaluate(e => e.textContent.replace(/[\u202f\u00a0]/g, ' '));
  const vu = async (p, nom, zone, attendu) => { const t = await lire(p, zone); await p.screenshot({ path: `/tmp/essai/c-${nom}-${L}.png` }); const large = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1); bilan.push(`${t === attendu ? 'ok' : 'NON'} ${nom} : « ${t} »${large ? ' DÉBORDE' : ''}`); };
  const taper = async (p, mot) => { for (const c of mot) await (/[a-z0-9 ]/i.test(c) ? p.keyboard.press(c === ' ' ? 'Space' : c) : p.evaluate(c => document.dispatchEvent(new KeyboardEvent('keydown', { key: c, bubbles: true })), c)); };
  const epreuve1 = async (type, garde = 0) => {
    const p = await page('');
    await p.evaluate(([type, garde]) => {
      etat.moi = { nom: 'Iris', peau: 0, cheveux: 1, coiffe: 1 }; etat.ouvert = true; sauver();
      const l = CHAPITRES.flatMap(c => c.etapes.filter(e => e.t === type).map(e => [c, e])), [c, e] = l[garde];
      window.Q = e; epreuve({ c, x: { n: e.n }, memo: {}, quitter: () => {}, suite: () => {} });
    }, [type, garde]);
    return p;
  };
  const essais = {
    async mot() { const p = await epreuve1('mot'); await taper(p, 'chaxeau'); await toucher(p, '.saisie', 4); await p.locator('[aria-label=Effacer]').tap(); await bouton(p, /^t$/); await vu(p, 'mot', '.saisie', 'chateau'); },
    async copie() { const p = await epreuve1('copie'); await bouton(p, 'Je la sais'); await taper(p, 'Le petit cheval mange dans le pré avec son amie la tortue'); await toucher(p, '.saisie', 9); await taper(p, 's '); await vu(p, 'copie', '.saisie', 'Le petit s cheval mange dans le pré avec son amie la tortue'); },
    async trous() { const p = await epreuve1('trous'); await taper(p, 'mangait'); for (let k = 0; k < 3; k++) await p.locator('.curseur-touche').first().tap(); await bouton(p, /^e$/); await vu(p, 'trous', '.trou.actif', 'mangeait'); },
    async probleme() {
      const p = await epreuve1('probleme'); await taper(p, '12745'); await toucher(p, '.case.actif', 2); await p.locator('[aria-label=Effacer]').tap(); await taper(p, '3'); await vu(p, 'probleme', '.case.actif', '13 745');
      const n = await p.locator('.champ .case').count(); for (let i = 1; i < n; i++) { await p.locator('.champ .case').nth(i).tap(); await taper(p, '99999'); }
      await p.keyboard.press('Enter'); const un = await lire(p, '.champ .case'), m1 = await lire(p, '.message'); await p.keyboard.press('Enter');
      bilan.push(`${un === '13 745' && /rien changé/.test(await lire(p, '.message')) ? 'ok' : 'NON'} problème : réponse gardée, « ${m1} »`);
    },
    async pose() { const p = await epreuve1('probleme'); await bouton(p, 'Poser une'); await taper(p, '345'); await p.locator('.signes button').nth(2).tap(); await taper(p, '27'); await toucher(p, '.case.actif', 0); await vu(p, 'operation', '.case.actif', '27'); await p.keyboard.press('Enter'); await taper(p, '5142'); await p.screenshot({ path: `/tmp/essai/c-pose-${L}.png` }); },
    async romain() { const p = await epreuve1('romain'); await taper(p, '15'); await toucher(p, '.saisie', 1); await taper(p, '2'); await vu(p, 'romain', '.saisie', '125'); },
    async graver() { const p = await epreuve1('romain'); await p.evaluate(() => { const l = Q.v[0]; for (const c of String(l[0])) [...document.querySelectorAll('.clavier button')].find(x => x.textContent === c).click(); [...document.querySelectorAll('.ok')][0].click(); }); await taper(p, 'xi'); await p.keyboard.press('ArrowLeft'); await taper(p, 'v'); await vu(p, 'graver', '.saisie', 'XVI'); },
    async canal() { const p = await epreuve1('canal'); await taper(p, '145'); await toucher(p, '.case.actif', 1); await p.keyboard.press('Delete'); await taper(p, '2'); await vu(p, 'canal', '.case.actif', '125'); },
    async chemin() { const p = await epreuve1('chemin'); await taper(p, '145'); await toucher(p, '.total .case', 1); await p.locator('[aria-label=Effacer]').tap(); await vu(p, 'chemin', '.total .case', '45'); },
    async coquilles() { const p = await epreuve1('coquilles'); await p.evaluate(() => { const i = motsImprimes(Q.v[0]).findIndex(x => x.mot === 'bin'); document.querySelector(`[data-m="${i}"]`).click(); }); await p.waitForTimeout(50); await toucher(p, '.mot-imprime.actif', 1); await bouton(p, /^a$/); await vu(p, 'coquilles', '.mot-imprime.actif', 'bain'); },
    async parcours() { const p = await epreuve1('parcours'); const c = p.locator('.commandes button'); for (const i of [0, 0, 1, 0]) await c.nth(i).tap(); await p.locator('.programme button').nth(0).tap(); await c.nth(2).tap(); await vu(p, 'parcours', '.programme', '↑↱↑↰↑'); await p.locator('.commandes [aria-label=Effacer]').tap(); bilan.push((await lire(p, '.programme')) === '↑↑↰↑' ? 'ok parcours : une instruction enlevée au milieu' : 'NON parcours effacer'); },
    async colombe() { const p = await page('orthographe.html?seul'); await p.evaluate(() => commencer('piece', PIECES[0].mots.map(m => m.id), PIECES[0].id)); await taper(p, 'chvre'); await toucher(p, '.saisie', 2); await bouton(p, /^è$/); await vu(p, 'colombe', '.saisie', 'chèvre'); },
    async outils() { // les trois saisies de Zélie et de Samir, montées directement
      const p = await page('gazette.html?seul');
      const monter = f => p.evaluate(f => { const ctx = { memo: {}, sauver() {}, fini() { window.FINI = 1; } }; const v = eval(f)(ctx); window.V = v; const a = document.getElementById('app'); a.className = ''; a.replaceChildren(...v.haut.flat().filter(Boolean), v.bas); window.CTX = ctx; }, f);
      await monter(`ctx => Fr.remplir(ctx, { champs: [{ accept: ['chevaux'] }, { accept: ['noirs'] }], rendu: c => { const d = document.createElement('p'); d.append('Les ', c[0], ' ', c[1]); return d; } })`);
      for (const c of 'chevux') await p.evaluate(c => V.touche(c), c); await toucher(p, '.trou.actif', 4); await bouton(p, /^a$/); await vu(p, 'samir-trous', '.trou.actif', 'chevaux');
      await monter(`ctx => Fr.corriger(ctx, { lignes: ['Les [chevals|chevaux|pluriel] noirs galopent.'], solution: () => 'x' })`);
      await p.locator('.mot').nth(1).tap(); await toucher(p, '.mot.actif', 5); await p.locator('[aria-label=Effacer]').tap(); await bouton(p, /^i$/); await vu(p, 'samir-corriger', '.mot.actif', 'chevils');
      await monter(`ctx => Fr.dictee(ctx, { phrase: 'Les petites chèvres mangent.', solution: () => 'x' })`);
      for (const c of 'Les petite chèvres mange') await p.evaluate(c => V.touche(c), c);
      await bouton(p, 'Valider'); await p.evaluate(() => V.touche('x')); await p.evaluate(() => V.touche('Backspace')); await bouton(p, 'Valider');
      const r1 = await p.locator('.saisie .faux').count(); await toucher(p, '.saisie', 10); await bouton(p, /^s$/); const r2 = await p.locator('.saisie .faux').count();
      await vu(p, 'samir-dictee', '.saisie', 'Les petites chèvres mange'); bilan.push(`${r1 === 11 && r2 === 5 ? 'ok' : 'NON'} dictée : rouges ${r1} puis ${r2}`);
    },
    async nour() {
      const p = await page('refuge.html?seul');
      for (let k = 0; k < 60 && !await p.locator('.champ .case').count(); k++) await p.evaluate(k => { const e = ETAPES[k % ETAPES.length]; preparerEtape(e); etat.series[e.id].lecon = false; jouer(e.id); }, k);
      await taper(p, '1340'); await toucher(p, '.case.actif', 2); await vu(p, 'nour', '.case.actif', '1 340'); const n = await p.locator('.champ .case').count(); for (let i = 1; i < n; i++) { await p.locator('.champ .case').nth(i).tap(); await taper(p, '9999'); } await p.keyboard.press('Enter'); await vu(p, 'nour-erreur', '.champ .case', '1 340'); bilan.push(`${/pas juste/.test(await lire(p, '.message')) ? 'ok' : 'NON'} nour : l'erreur est dite`);
    },
    async ines() {
      const p = await page('frises.html?seul');
      const aller = async t => { await p.evaluate(t => { const f = ETAPES_FRANCE, e = f.find(e => t === 'siecle' ? e.an > 900 : (e.q || []).some(x => x[0] === t)), k = Parties.cle('frises-temps-v1'), s = { v: 1, la: {}, su: {} }; s.defis = { france: { l: [t === 'siecle' ? { t, an: e.an } : { t, an: e.an, i: e.q.findIndex(x => x[0] === t) }], i: 0, notes: {}, bien: 0, essais: 0 } }; s.vues = { france: f.map(e => e.an) }; localStorage.setItem(k, JSON.stringify(s)); }, t); await p.reload(); await p.evaluate(() => [...document.querySelectorAll('button')].find(b => /défi/i.test(b.textContent)).click()); };
      await aller('calcul'); await taper(p, '999'); await toucher(p, '.saisie', 1); await taper(p, '1'); await vu(p, 'ines-calcul', '.saisie .ecrit', '9199'); await p.keyboard.press('Enter'); await vu(p, 'ines-erreur', '.saisie .ecrit', '9199');
      await aller('siecle'); await taper(p, 'xi'); await p.locator('.curseur-touche').first().tap(); await bouton(p, /^V$/); await vu(p, 'ines-siecle', '.saisie .ecrit', 'XVI');
      await aller('ecrire'); await taper(p, 'abde'); await toucher(p, '.saisie', 2); await taper(p, 'c'); await vu(p, 'ines-mot', '.saisie .ecrit', 'abcde');
    },
    async malo() {
      const p = await page('index.html'); await p.evaluate(() => { etat.moi = { nom: 'Iris', peau: 0, cheveux: 1, coiffe: 1 }; etat.finis = { abri: 1 }; etat.refuge.dit = ['intro']; sauver(); accueil(); Refuge.ouvrir('malo', 'suite'); });
      await p.waitForTimeout(700); const f = p.frames()[1]; await f.evaluate(() => { const q = session.questionActuelle; Object.assign(q, { a: 7, b: 8, resultat: 56 }); });
      for (let k = 0; k < 6 && !await f.locator('#answer-input').count(); k++) await f.evaluate(() => poserQuestion());
      if (!await f.locator('#answer-input').count()) { bilan.push('malo : pas de question écrite tirée'); return; }
      await f.fill('#answer-input', '999'); await f.locator('#answer-submit').tap(); await p.waitForTimeout(700); await f.locator('#answer-submit').tap();
      bilan.push(`${await f.inputValue('#answer-input') === '999' && await f.evaluate(() => session.tentatives) === 1 ? 'ok' : 'NON'} malo : réponse gardée, un seul essai compté`); await p.screenshot({ path: `/tmp/essai/c-malo-${L}.png` });
    }
  };
  await Promise.all(Object.entries(essais).map(([n, f]) => f().catch(e => bilan.push(`NON ${n} ${e.message.slice(0, 260)}`))));
  console.log(bilan.sort().join('\n')); await b.close();
})();
