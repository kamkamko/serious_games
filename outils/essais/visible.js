/* Ouvre chaque épreuve de chaque chapitre et vérifie que rien ne la recouvre : boutons, consigne et textes doivent se toucher vraiment. */
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(), soucis = []; let vues = 0;
  await Promise.all([0, 1, 2, 3].map(async lot => {
    const p = await (await b.newContext({ viewport: { width: 410, height: 785 }, hasTouch: true, isMobile: true })).newPage();
    p.on('pageerror', e => soucis.push(e.message));
    await p.goto('http://localhost:8123/');
    const liste = await p.evaluate(() => { etat.moi = { nom: 'Iris', peau: 0, cheveux: 1, coiffe: 1 }; etat.ouvert = true; sauver(); return CHAPITRES.flatMap(c => c.etapes.map(e => [c.id, e.n])); });
    for (const [c, n] of liste.filter((_, i) => i % 4 === lot)) {
      const r = await p.evaluate(async ([c, n]) => {
        epreuve({ c: chapitre(c), x: { n }, memo: {}, quitter: () => {}, suite: () => {} });
        await new Promise(f => setTimeout(f, 60));
        return [...document.querySelectorAll('#app .principal, #app .invite, #app header button, #app .retour')].filter(e => e.offsetParent && e.getBoundingClientRect().height > 4).filter(e => {
          e.scrollIntoView({ block: 'center' });
          const k = e.getBoundingClientRect(), v = document.elementFromPoint(k.x + k.width / 2, k.y + k.height / 2);
          return !v || !(e.contains(v) || v.contains(e));
        }).map(e => e.className + ' « ' + e.textContent.slice(0, 30) + ' »');
      }, [c, n]);
      vues++; if (r.length) soucis.push(`${c}/${n} : ${r.join(', ')}`);
    }
  }));
  console.log(vues, 'épreuves vues, soucis :', soucis); await b.close();
})();
