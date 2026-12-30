# La soigneuse des siècles : guide pour reprendre le projet

Jeu éducatif pour une élève de CE2 qui aime les animaux et les maths, et a besoin d'aide en orthographe. Le programme va du CE2 au CM2.
En ligne : https://kamkamko.github.io/serious_games/ (GitHub Pages publie `main` à chaque fusion, en une minute environ).
Ce dépôt est public : n'y écrire aucun détail personnel.

## Où en est le projet (30 décembre 2026)
- **En ligne :** un seul jeu, `index.html`. Cinq époques et 32 chapitres (Préhistoire 8, Gaule romaine 6, royaume de France 6, Moyen Âge 6, temps des rois 6), le refuge et ses activités, la vue d'ensemble « Tout voir » (PR 16 et 17).
- **Pas commencé :** Grandes explorations et 1789 (CM1). Leur place est déjà dans `EPOQUES`. Voir `docs/nouvelle-epoque.md`.
- **Proposé, pas encore validé par Maxime :** une direction artistique par époque. Préhistoire en ocres et charbon, Gaule en fresques et mosaïques, royaume en vitraux, Moyen Âge en enluminures, refuge dans le style actuel. Le décor se transformerait au passage d'une époque à l'autre, l'héroïne et les animaux resteraient reconnaissables. Première étape prévue : une même scène dans chaque style, avant de toucher au jeu.
- **Jamais essayé :** un vrai téléphone, les voix et les sons à l'oreille.

## Règles voulues par Maxime
- Lui écrire en français. Ne rien mettre en ligne sans son accord.
- **Un seul jeu.** Toute nouveauté devient un lieu, un personnage ou un moment de l'histoire, jamais une tuile à part.
- **Exigeant :** ne pas mâcher le travail. Opérations vraiment posées, l'élève écrit elle-même le zéro du décalage et ses retenues. Réponses écrites plutôt que proposées.
- **Engageant, ni addictif ni excitant :** ni chrono imposé, ni série de jours, ni pénalité d'absence. Leçons courtes.
- On reprend toujours là où l'on s'est arrêté. Une seule sauvegarde par joueur, pour tout le jeu.
- Héroïne à la peau blanche et aux cheveux bruns. Pas d'esclavage ni d'ours de spectacle pour le moment ; signaler tout autre sujet délicat avant la mise en ligne.
- Rien à imprimer. Écran visé : Pixel 11 Pro (410 × 785) et tablette. Regarder des captures avant de livrer.
- Les faits d'histoire et de science doivent être vrais et vérifiés.

## Comment le jeu tient ensemble
Site statique en JavaScript et SVG, sans compilation ni dépendance.

**Piège principal :** les scripts d'une page partagent un seul espace global. Un `const` déjà pris ailleurs empêche tout le fichier de se charger. Chercher le nom avec `grep` avant de le créer, et respecter l'ordre des `<script>` d'`index.html`.

### L'aventure (`index.html`)
| Fichier | Rôle |
| --- | --- |
| `siecles-jeu.js` | sauvegarde (`vide`, `nettoyer`), écran d'ouverture, carte des voyages, veillées, niveaux, page des parents |
| `siecles-monde.js` | le moteur où l'on marche : quêtes, dialogues, gestes, zoom, plan (`ouvrirPlan`) |
| `siecles-refuge.js` | le refuge, ses habitants, la lumière de la perle (`Refuge`), les activités en plein écran (`Cadre`) |
| `siecles-epreuves.js`, `siecles-soins.js` | types d'épreuves ; patients (`PATIENTS`), trésors, couture, pistage |
| `siecles-chapitres.js`, `siecles-lieux.js` | Préhistoire : textes, `SAVOIRS`, `EPOQUES` ; lieux et quêtes (`MONDES`), outils de décor |
| `siecles-<époque>-{dessins,chapitres,epreuves,lieux}.js` | les autres époques |
| `siecles-dessins.js`, `memoire-dessins.js` | dessins communs : `personne`, `placer`, `DESSINS`, `CADRE` |
| `curseur.js` | le curseur de toutes les réponses écrites, dans l'aventure et les activités |
| `siecles-frises.js`, `siecles-son.js` | lien avec les frises ; ambiances |

Déroulé : chapitre (quêtes dans un lieu) → veillée (savoirs, épreuves ratées) → halte → refuge → chapitre suivant.

### La perle
Chaque réponse juste donne de la lumière, « mots » ou « savoirs ». Un nouveau chapitre demande les deux : 4, puis 6 à partir de 3 chapitres finis, puis 8 à partir de 8 (`besoin()`). Le français ne peut donc pas être évité. Un chapitre commencé ou fini reste libre, et la page des parents peut tout ouvrir. C'est un choix de Claude, que Maxime n'a pas encore commenté.

### Les activités du refuge
Chacune est une page ouverte dans un iframe, qui parle à l'aventure par `mission.js`.

| Habitant | Page | Contenu | Fichiers |
| --- | --- | --- | --- |
| Colombe | `orthographe.html` | dictées, 1 145 mots | `clinique-*.js` |
| Zélie | `expedition.html`, `conjugaison.html` | conjugaison | `expedition-*.js`, `francais-outils.js` |
| Samir | `gazette.html` | accords | `gazette-*.js`, `francais-outils.js` |
| Nour | `refuge.html` | opérations posées, fractions | `refuge-*.js` |
| Malo | `multiplication.html` | tables | tout dans la page |
| Rosalie | `memoire.html` | 7 erreurs de mémoire | `memoire-*.js` |
| Inès | `frises.html` | frises France et monde | `frises-*.js` ; cartes fabriquées par `outils/frises-cartes.py` |

**Ajouter une activité :**
1. Dans sa page, charger `parties.js` puis `mission.js`. Appeler `Mission.eclat(v)` à chaque réponse juste, `Mission.rentrer()` en tête de l'accueil, `Mission.lancer({ suite, parents, accueil })` au démarrage.
2. Dans `siecles-refuge.js`, une entrée dans `HABITANTS`, `GENS` et `NOMS_REFUGE`, et une place dans `MONDES.refuge.acteurs`.
3. Dans `parties.js`, sa clé dans `JEUX`, sinon elle ne sera ni effacée ni transférée avec la partie.
4. Dans `siecles-jeu.js`, son bouton de suivi dans `parents()`.

Une page d'activité ouverte seule renvoie au jeu, sauf avec `?seul`.

### Règles communes de correction
- 1re erreur : on dit seulement qu'il y en a une. 2e : un indice. 3e : la solution, et la question revient plus tard.
- **On corrige sans tout effacer.** Après une erreur, la réponse reste écrite, sauf à l'orthographe : Colombe montre le modèle, puis le mot se réécrit de mémoire. Valider de nouveau sans rien changer ne coûte pas un essai.
- Toute saisie passe par `curseur.js` : `Curseur.creer({ lire, ecrire, maj, max, cle })`, donné au clavier de la page, et `ed.peindre(zone)` pour l'afficher. On touche une lettre ou on utilise ← et → pour y placer le curseur.
- Révisions espacées avec FSRS-6, l'algorithme d'Anki (`clinique-rythme.js`).

### Sauvegardes
Tout est dans `localStorage`, avec une clé par activité prise par `Parties.cle('…')`. Ne jamais renommer une clé, un identifiant de chapitre, de quête ou de savoir. Tout nouveau champ se déclare dans `vide()` **et** dans `nettoyer()`, sinon il est effacé à la lecture.

## Tester et livrer
Voir `outils/essais/LISEZMOI.md`. Au minimum : `node --check` sur les fichiers touchés, les robots sur les chapitres touchés, `visible.js` dès que `siecles.css` change, et des captures à regarder.
Ensuite : une branche, une PR, l'accord de Maxime, la fusion. Il n'y a pas de tests automatiques sur GitHub, seulement la publication.

Le format des textes est expliqué en tête de chaque fichier de contenu (`clinique-mots.js`, `gazette-numeros.js`, `frises-france.js`, `memoire-scenes.js`…). Mettre ce guide à jour dans la même PR que le code.
