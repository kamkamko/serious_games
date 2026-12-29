# Ajouter une époque

Modèle à suivre : le royaume de France (`siecles-royaume-*.js`). Comptez 6 chapitres.

1. **`siecles-<époque>-dessins.js`** : `Object.assign` sur `DESSINS`, `CADRE` (marges de chaque dessin), `GENS` (visages) et `SCENES` (décors des récits), et une constante `NOMS_<ÉPOQUE>`.
2. **`siecles-<époque>-chapitres.js`** : `Object.assign(SAVOIRS, …)`, un tableau de chapitres ajouté par `CHAPITRES.push(...)`, puis `Object.assign(EPOQUES[n], …)` avec `chapitres`, `places`, `fond`, `memoire`, `fin`, `apres`. Changer aussi `apres` de l'époque précédente.
3. **`siecles-<époque>-epreuves.js`** : les `PATIENTS`, un par chapitre, et les nouveaux types d'épreuves (`EPREUVES.nom`).
4. **`siecles-<époque>-lieux.js`** : `Object.assign(MONDES, …)`, un lieu par chapitre, avec le même identifiant.
5. **Brancher** : les quatre fichiers dans `index.html`, à côté de ceux des autres époques ; `...NOMS_<ÉPOQUE>` dans `NOMS` de `siecles-monde.js` ; l'époque dans `TEMPS` de `siecles-frises.js` et `SOUVENIRS` de `frises-jeu.js` ; les sources et les sujets délicats dans `parents()` de `siecles-jeu.js`.

## Un chapitre
`{ id, titre, date, lieu, image, savoirs, etapes, sait: [sûr, prudent], dehors }`. Chaque étape a un nom `n`, un type `t` et une matière `m`. Il faut une étape `debut` et une étape `fin`, de type `recit`.

Types d'épreuves : `recit`, `probleme`, `mot`, `copie`, `trous`, `trier`, `toucher`, `relier`, `ordre`, `carte`, `symetrie`, `parcours`, `melodie`, `peindre`, `explorer`, `lampe`, `patient`, `coudre`, `pister`, `romain`, `canal`, `balance`, `vitrail`, `chemin`, `enigme`, `jardin`, `abaque`.

Un savoir : `id: [question, [réponses acceptées], explication, dessin]`. La première réponse s'écrit en lettres, car le clavier n'a pas de chiffres.

## Un lieu
- `l` (longueur), `xmax`, `depart`, `feu`, `ciel`, `son`, puis les couches `loin`, `mi`, `sol`, `devant`.
- On marche entre y = 430 et 548. **Le sol doit être peint jusqu'à y = 900**, sinon un vide apparaît sur téléphone.
- `acteurs` : utiliser `qqn`, `chose`, `endroit`, `aPrendre`, `tresor` (un par lieu, caché), `laPerle`.
- `quetes` : `{ id, qui, but, si, ep, voir, prendre, avant, apres }`. `si` : les quêtes à finir avant. `ep: 1` ouvre l'étape du même nom ; `voir` et `prendre` listent des acteurs.

## Repères déjà choisis
- Temps des rois (CM1) : de François Ier à la ménagerie de Versailles. Grandes explorations : à bord d'une caravelle. 1789 : une élève de la première école vétérinaire.
- Programmes d'histoire-géographie de mai 2026 : [cycle 2](https://www.education.gouv.fr/sites/default/files/document/annexe-3-programme-d-histoire-geographie-cycle-2-516776.pdf), [cycle 3](https://www.education.gouv.fr/sites/default/files/document/annexe-4-programme-d-histoire-geographie-cycle-3-524652.pdf).
- Laissés de côté jusqu'ici : esclavage, combats d'amphithéâtre, servage, croisades. Les explorations toucheront à l'esclavage et à la mort des peuples d'Amérique : en parler à Maxime avant d'écrire.
