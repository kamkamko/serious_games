/* Les défis des frises : fabriquer les questions et vérifier les réponses. Aucun affichage ici.
 * Même règle que dans les autres jeux : 1re erreur, on dit seulement qu'il y en a une ; 2e, une aide ; 3e, la solution. */
const JOUR = 86400000;
const melanger = t => { const r = [...t]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
const ROMAINS = [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
const romain = n => { let t = ''; ROMAINS.forEach(([v, s]) => { while (n >= v) { t += s; n -= v; } }); return t; };
const siecleDe = an => Math.floor((Math.abs(an) - 1) / 100) + 1;
const nomSiecle = an => `${romain(siecleDe(an))}${siecleDe(an) === 1 ? 'er' : 'e'} siècle${an < 0 ? ' av. J.-C.' : ''}`;
const PERIODES = [
  { nom: 'Préhistoire', de: -9999, a: -3000, c: '#cfc3ae' }, { nom: 'Antiquité', de: -3000, a: 476, c: '#ecc67f' }, { nom: 'Moyen Âge', de: 476, a: 1492, c: '#a9c795' },
  { nom: 'Temps modernes', de: 1492, a: 1789, c: '#eaa997' }, { nom: 'Époque contemporaine', de: 1789, a: 9999, c: '#a7c4de' }
];
const periodeDe = an => PERIODES.find(p => an >= p.de && an < p.a);
const ecrireAn = an => an < 0 ? `${-an} av. J.-C.` : String(an);
const dateDe = e => e.date || ecrireAn(e.an);
/* L'écart accepté quand on place une date : plus c'est ancien, plus il est large. */
const marge = an => an < -1000 ? 200 : an < 0 ? 60 : an < 1000 ? 40 : an < 1700 ? 25 : 12;

/* Compare deux mots : majuscules, espaces et apostrophes ne comptent pas ; les accents, si. */
const propre = t => t.toLowerCase().replace(/[’']/g, '\'').replace(/[-\s]+/g, ' ').trim();
const nu = t => propre(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[ ']/g, '');
function verifierMot(saisie, bons) {
  if (bons.some(b => propre(b) === propre(saisie))) return 'juste';
  if (bons.some(b => nu(b) === nu(saisie))) return 'accent';
  const d = (a, b) => { let l = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const n = [i]; for (let j = 1; j <= b.length; j++) n[j] = Math.min(l[j] + 1, n[j - 1] + 1, l[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); l = n; } return l[b.length]; };
  return bons.some(b => nu(b).length > 3 && d(nu(b), nu(saisie)) <= 2) ? 'presque' : 'faux';
}

/* Dix questions sur les étapes déjà lues : d'abord celles qu'il est temps de revoir, puis les nouvelles. */
function composer(etapes, vues, su, maintenant = Date.now()) {
  const lues = etapes.filter(e => vues.includes(e.an));
  const urgence = e => { const s = su[e.an]; if (!s) return 1 + Math.random() * .5; const attendu = Rythme.intervalle(s.s), passe = (maintenant - s.t) / JOUR; return passe >= attendu ? 2 + passe / attendu : passe / attendu; };
  const rang = lues.map(e => ({ e, u: urgence(e) })).sort((a, b) => b.u - a.u).map(x => x.e);
  const l = [], prendre = n => Array.from({ length: n }, (_, i) => rang[i % rang.length]);
  /* Chaque question du texte sert avant de revenir : on tourne selon le nombre de fois où l'étape a été vue en défi. */
  prendre(5).forEach((e, i) => { const tour = (su[e.an] ? su[e.an].n || 0 : 0) + Math.floor(i / rang.length); l.push({ an: e.an, t: e.q[tour % e.q.length][0], i: tour % e.q.length }); });
  const autres = melanger(rang.slice(0, 9)), placables = autres.filter(e => e.an < 2000);
  placables.slice(0, 3).forEach(e => l.push({ an: e.an, t: 'situer' }));
  const s = autres.find(e => e.an > 0 && e.an < 2000 && !e.date) || null; if (s) l.push({ an: s.an, t: 'siecle' });
  if (lues.length >= 5) { const c = melanger(rang.slice(0, 12)).slice(0, 5); l.push({ an: c[0].an, t: 'ordre', ans: c.map(e => e.an) }); }
  return melanger(l);
}
