/* Le rythme des révisions : FSRS-6, l'algorithme de répétition espacée d'Anki,
 * avec ses réglages par défaut (viser 90 % de réussite à chaque révision).
 * Référence : https://github.com/open-spaced-repetition/ts-fsrs
 *
 * Chaque mot a une stabilité `s` (en jours) et une difficulté `d` (de 1 à 10).
 * Notes : 1 = raté, 2 = hésitant, 3 = su, 4 = trop facile. */
const Rythme = (() => {
  const W = [0.212, 1.2931, 2.3065, 8.2956, 6.4133, 0.8334, 3.0194, 0.001, 1.8722, 0.1666, 0.796, 1.4835,
    0.0614, 0.2629, 1.6483, 0.6014, 1.8729, 0.5425, 0.0912, 0.0658, 0.1542];
  const DECLIN = -W[20], FACTEUR = Math.pow(0.9, 1 / DECLIN) - 1;
  const borner = (v, a, b) => Math.min(b, Math.max(a, v));
  const d0 = note => W[4] - Math.exp(W[5] * (note - 1)) + 1;
  /* Probabilité de s'en souvenir après `jours` jours. */
  const souvenir = (s, jours) => Math.pow(1 + FACTEUR * jours / s, DECLIN);
  function suivant(mot, jours, note) {
    if (!mot) return { s: W[note - 1], d: borner(d0(note), 1, 10) };
    const { s, d } = mot, r = souvenir(s, jours);
    const glisse = d - W[6] * (note - 3) * (10 - d) / 9;
    const nd = borner(W[7] * d0(4) + (1 - W[7]) * glisse, 1, 10);
    const ns = note === 1
      ? Math.min(W[11] * Math.pow(d, -W[12]) * (Math.pow(s + 1, W[13]) - 1) * Math.exp(W[14] * (1 - r)), s / Math.exp(W[17] * W[18]))
      : s * (1 + Math.exp(W[8]) * (11 - d) * Math.pow(s, -W[9]) * (Math.exp(W[10] * (1 - r)) - 1) * (note === 2 ? W[15] : note === 4 ? W[16] : 1));
    return { s: borner(ns, 0.001, 36500), d: nd };
  }
  const intervalle = s => Math.max(1, Math.round(s));
  return { souvenir, suivant, intervalle };
})();
