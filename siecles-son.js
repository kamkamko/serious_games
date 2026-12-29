/* « La soigneuse des siècles » : l'ambiance sonore, fabriquée par le navigateur (aucun fichier).
 * Discrète, coupée d'un geste, et silencieuse tant que l'enfant n'a rien touché (règle des navigateurs). */
const Son = (() => {
  let ctx = null, sortie = null, fond = [], actif = true, voulu = null, crepite = 0, anime = 0;
  const pret = () => {
    if (!actif) return false;
    try {
      if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); sortie = ctx.createGain(); sortie.gain.value = .5; sortie.connect(ctx.destination); }
      if (ctx.state === 'suspended') ctx.resume();
      return true;
    } catch (e) { return false; }
  };
  const bruit = () => { const b = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate), d = b.getChannelData(0); let l = 0; for (let i = 0; i < d.length; i++) { l = .97 * l + .03 * (Math.random() * 2 - 1); d[i] = l * 6; } const s = ctx.createBufferSource(); s.buffer = b; s.loop = true; return s; };
  /* Un souffle filtré, qui enfle et retombe lentement. */
  const souffle = (freq, q, vol, lent, ampleur) => {
    const s = bruit(), f = ctx.createBiquadFilter(), g = ctx.createGain(), o = ctx.createOscillator(), og = ctx.createGain();
    f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q; g.gain.value = 0; g.gain.linearRampToValueAtTime(vol, ctx.currentTime + 1.5);
    o.frequency.value = lent; og.gain.value = vol * ampleur; o.connect(og); og.connect(g.gain); s.connect(f); f.connect(g); g.connect(sortie); s.start(); o.start();
    fond.push(() => { g.gain.cancelScheduledValues(ctx.currentTime); g.gain.setTargetAtTime(0, ctx.currentTime, .3); setTimeout(() => { try { s.stop(); o.stop(); } catch (e) { /* déjà arrêté */ } }, 1500); });
  };
  const AMBIANCES = {
    vent: () => souffle(420, .8, .10, .11, .6), tempete: () => { souffle(520, .9, .2, .17, .6); souffle(900, 2, .06, .29, .8); },
    eau: () => { souffle(900, .7, .05, .23, .3); souffle(420, .8, .05, .11, .5); }, mer: () => souffle(600, .5, .16, .12, .85), grotte: () => souffle(170, 1.2, .08, .07, .4), village: () => souffle(700, .6, .04, .13, .5),
    /* Un souffle léger, et de loin en loin deux ou trois notes d'oiseau, ou le frottement des grillons. */
    oiseaux: () => { souffle(560, .7, .04, .12, .5); parfois(6500, () => { const f = 1900 + Math.random() * 900; [0, .16, .3].forEach((d, i) => note(f + i % 2 * 260, d, .13, .018)); }); },
    grillons: () => { souffle(480, .7, .04, .1, .5); parfois(2600, () => fois(5, i => { note(4300, i * .07, .05, .008, 'triangle'); return ''; })); }
  };
  const parfois = (duree, f) => { clearInterval(anime); anime = setInterval(() => { if (!document.hidden) f(); }, duree); };
  const arreter = () => { fond.forEach(f => f()); fond = []; clearInterval(crepite); clearInterval(anime); };
  const note = (freq, quand = 0, duree = .5, vol = .12, type = 'sine') => { if (!pret()) return; const t = ctx.currentTime + quand, o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.value = freq; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .02); g.gain.exponentialRampToValueAtTime(.0008, t + duree); o.connect(g); g.connect(sortie); o.start(t); o.stop(t + duree + .05); };
  return {
    regler(v) { actif = v; if (!v) { arreter(); if (synth) synth.cancel(); } else if (voulu) this.ambiance(voulu); },
    ambiance(n) { voulu = n; arreter(); if (n && AMBIANCES[n] && ctx && pret()) AMBIANCES[n](); },
    /* Au premier geste, l'ambiance demandée peut commencer. */
    reveiller() { if (actif && !ctx && voulu && pret()) AMBIANCES[voulu] && AMBIANCES[voulu](); },
    trouve() { note(587, 0, .5); note(880, .11, .7); }, ramasse() { note(523, 0, .25, .1); }, reussi() { note(523, 0, .5); note(659, .12, .5); note(784, .24, .9); },
    coeur() { note(62, 0, .16, .5); note(52, .15, .18, .36); }, pas() { note(95 + Math.random() * 30, 0, .06, .05, 'triangle'); }, tic() { note(700, 0, .08, .05); }
  };
})();
