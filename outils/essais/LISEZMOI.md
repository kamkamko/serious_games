# Essais du jeu
Il faut Node et Playwright avec Chromium. Depuis la racine du dépôt :

    mkdir -p /tmp/essai && python3 -m http.server 8123 &

Les captures et les résultats vont dans `/tmp/essai/`.

| Commande | Ce qu'elle vérifie |
| --- | --- |
| `bash outils/essais/robots.sh "20 21" 4` | joue en entier les chapitres 20 et 21, avec de bonnes puis de mauvaises réponses, 4 à la fois. Bon résultat : `cachés []` et `erreurs []`. Les 32 chapitres prennent environ 5 minutes |
| `node outils/essais/verif.js` | dessins manquants, savoirs en double, résultats des problèmes, énigmes à solution unique |
| `node outils/essais/visible.js` | ouvre toutes les épreuves et vérifie que les boutons ne sont pas recouverts. Les robots cliquent sans regarder : eux ne le voient pas |
| `node outils/essais/curseur.js 410 785` | corrige une lettre ou un chiffre au milieu, au doigt et avec ← →, dans chaque sorte de saisie. Aucune ligne ne doit commencer par `NON` |
| `node outils/essais/fumee.js` | chaque page s'ouvre sans erreur |
| `node outils/essais/partie.js` | première partie, lumière de la perle, reprise, transfert par fichier |
| `node outils/essais/activites.js 410 785 suite` | chaque activité s'ouvre et se referme (`suite`, `choix` ou `parents`) |
| `node outils/essais/jouer.js malo` | joue un peu une activité, affiche [mots, savoirs, reste, points] |
| `node outils/essais/plan.js` | vue d'ensemble, doigt appuyé, zoom à deux doigts |
| `node outils/essais/vieux.js` | anciennes sauvegardes, sauvegardes abîmées, anciens liens |
| `node outils/essais/ecrans.js`, `chapitres.js` | captures tablette, paysage, téléphone ; les 32 lieux et leurs plans |

Numéros des chapitres : 0 à 7 Préhistoire, 8 à 13 Gaule, 14 à 19 royaume, 20 à 25 Moyen Âge, 26 à 31 temps des rois.
Un nouveau type d'épreuve s'apprend au robot dans `robot.js`, avant `throw Error('type '`.
