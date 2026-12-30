---
id: r1as04-capteur-lumiere
title: "Mesurer la lumière ambiante avec MakeCode"
sidebar_label: "Mesurer la lumière ambiante avec MakeCode"
sidebar_position: 4
---

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem', marginBottom: '1.5rem'}}>

<div style={{flex: 1}}>

# Mesurer la lumière ambiante avec MakeCode

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--primary">Sciences</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--info">Capteur de lumière</span>
  <span className="badge badge--info">Jacdac</span>
  <span className="badge badge--info">Graphique</span>
  <span className="badge badge--warning">MakeCode</span>
</div>

| Projet | Durée | Difficulté | Âge |
|---|---|---|---|
| Let's STEAM | 25 minutes | Intermédiaire | 11-15 ans |

## Matériel

- 1 carte programmable STeaMi
- 1 câble USB-C qui transporte les données
- 1 ordinateur avec Chrome ou Edge
- 1 module lumière Jacdac (« Light Sensor ») et son câble

## Prérequis

- [Faire clignoter une LED](/ressources/lets-steam/r1as01-led)
- [Utiliser des boutons-poussoirs](/ressources/lets-steam/r1as03-boutons)

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.5rem'}}>
<PdfLink href="https://makecode.steami.cc/docs/static/letssteam/LS_R1AS04_Light_FR_STeaMi.pdf">Télécharger en PDF</PdfLink>
<PdfLink href="https://www.canva.com/design/DAHfIvJ-yJg/fpSCkVBqBLHYh2zssls52g/view?mode=preview" color="#7d2ae8">Modifier dans Canva</PdfLink>
</div>

Le bouton Canva ouvre un modèle : chaque enseignant·e modifie sa propre copie, avec un compte Canva.

</div>

<img src="/img/ressources/lets-steam/r1as04-capteur-lumiere/icone.webp" alt="Le module capteur de lumière" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

:::info[Fiche mise à jour pour la carte STeaMi]

Cette fiche est la mise à jour, pour la carte **STeaMi**, de la fiche historique du projet Let's STEAM. La première version utilisait la carte STM32 IoT Node, dont l'éditeur MakeCode va être arrêté. Les programmes se créent maintenant sur [makecode.steami.cc](https://makecode.steami.cc/).

:::

:::info[Version STeaMi / MicroPython]

Cette activité existe aussi en **MicroPython**, pour la même carte, dans le projet I-Novmicro : [Capteur de lumière](/ressources/inovmicro-exao/i04-capteur-lumiere).

:::

## De quoi parle-t-on ?

Un téléphone éclaircit son écran au soleil. Un lampadaire s'allume à la tombée du jour. Tous deux savent combien de lumière ils reçoivent, grâce à un capteur.

Mesurer une grandeur du monde réel, puis suivre sa variation sur un graphique : c'est le cœur de l'informatique physique (en anglais *physical computing*). Ici, un petit module branché sur la carte dit combien de lumière il reçoit, de 0 % dans l'obscurité à 100 % en pleine lumière.

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de...

- **Brancher** un capteur de lumière sur la carte et lire ses mesures
- **Écrire** un programme qui mesure une grandeur physique
- **Interpréter** un graphique qui montre comment une mesure varie dans le temps
- **Choisir** un seuil qui sépare « clair » et « sombre »
- **Imaginer** un objet qui réagit à la lumière

---

## Étape 1 - Construire

### 1. Découvrir le module lumière

Pas de montage sur breadboard : le capteur est déjà soudé sur un petit module. Au centre, un composant sensible à la lumière (1) laisse passer plus de courant quand il est plus éclairé. Le module mesure ce courant et envoie le résultat à la carte.

<img src="/img/ressources/lets-steam/r1as04-capteur-lumiere/module.webp" alt="Le module lumière : 1 le capteur, 2 les connecteurs Jacdac" style={{width: '460px', maxWidth: '100%', height: 'auto'}} />

:::info[Qu'est-ce que Jacdac ?]

Jacdac est une famille de modules qui se branchent tous avec le même câble. Chaque module annonce à la carte ce qu'il est : il n'y a aucune broche à choisir.

:::

### 2. Brancher le module à la carte

Enfoncer une extrémité du câble Jacdac dans le connecteur Jacdac de la carte STeaMi, et l'autre dans l'un des deux connecteurs du module (2). Ces deux connecteurs sont identiques : celui qui reste libre peut recevoir un autre module.

### 3. Connecter la carte à l'ordinateur

Brancher la carte à l'ordinateur avec le câble USB-C (le connecteur est en haut de la carte). Un nouveau lecteur, **STEAMI**, apparaît sur l'ordinateur.

:::info[Attention : sauvegarder ses fichiers]

MakeCode remplace le programme présent sur la carte et efface ses fichiers. Les copier avant s'ils doivent servir.

:::

### 4. Ouvrir MakeCode et ajouter l'extension

Avec Chrome ou Edge, aller sur [makecode.steami.cc](https://makecode.steami.cc/). Sur la page d'accueil, cliquer sur **Nouveau projet** et lui donner un nom parlant, par exemple « Lumière ».

Dans la liste des catégories, cliquer sur **Extensions**. Chercher `light` et choisir **jacdac-light-level**. Une nouvelle catégorie, **Modules**, contient maintenant les blocs du capteur.

<img src="/img/ressources/lets-steam/r1as04-capteur-lumiere/extension.webp" alt="La recherche light dans les extensions, et l'extension jacdac-light-level" style={{width: '600px', maxWidth: '100%', height: 'auto'}} />

:::info[Une extension par projet]

Une extension ajoute des blocs à MakeCode. Elle ne sert qu'au projet ouvert : il faut l'ajouter de nouveau dans un autre projet.

:::

### 5. Assembler les blocs

Placer ces blocs dans « répéter indéfiniment », dans l'ordre de l'image :

- **Variables** : créer la variable `lumiere` et prendre « définir lumiere à » ;
- **Modules** : glisser « lumière du capteur de lumière 1 (%) » à la place du 0 ;
- **Données** : prendre « envoyer au graphique », taper le nom `lumiere` et glisser la variable `lumiere` après le signe = ;
- **Boucles** : prendre « pause » et la régler sur 500 ms.

<img src="/img/ressources/lets-steam/r1as04-capteur-lumiere/blocs.webp" alt="Mesurer la lumière, l'envoyer au graphique, attendre 500 ms" style={{width: '606px', maxWidth: '100%', height: 'auto'}} />

Essayer d'abord sans la carte : sous la carte simulée, cliquer sur **ADD SIMULATORS**. Un capteur simulé apparaît, avec un curseur qui fait varier la lumière.

### 6. Programmer la carte

La première fois, ouvrir le menu `...` à droite de **Télécharger**, choisir **Connecter l'appareil** et suivre les étapes. Cliquer ensuite sur **Télécharger** : le programme est prêt !

Avec un autre navigateur, choisir **Télécharger en tant que fichier**, puis glisser le fichier sur le lecteur STEAMI.

### 7. Voir le graphique

Sous la carte simulée, cliquer sur **Afficher données**. Quand la carte est connectée, un second bouton porte son nom : c'est lui qui montre les vraies mesures. La courbe avance tant que le programme tourne.

<img src="/img/ressources/lets-steam/r1as04-capteur-lumiere/graphique.webp" alt="Le graphique : la lumière baisse, puis remonte" style={{width: '565px', maxWidth: '100%', height: 'auto'}} />

En haut du graphique, la flèche vers le bas enregistre les mesures dans un fichier `.csv`, à ouvrir avec un tableur. **Revenir en arrière** ramène aux blocs.

### 8. Exécuter, modifier, jouer

Couvrir le capteur avec la main : la courbe descend. Approcher une lampe : elle remonte.

<img src="/img/ressources/lets-steam/r1as04-capteur-lumiere/exemples.webp" alt="Plus il y a de lumière, plus la valeur est grande : 5 % sous la main, 40 % dans la pièce, 95 % sous une lampe (valeurs données en exemple)" style={{width: '640px', maxWidth: '100%', height: 'auto'}} />

Changer ensuite la durée de la pause. Que devient la courbe avec 100 ms ? avec 2 000 ms ? À chaque essai, cliquer de nouveau sur **Télécharger**.

Le programme démarre dès qu'il est arrivé sur la carte, puis à chaque mise sous tension. Pour le relancer, appuyer sur le bouton **RESET**, au dos de la carte.

---

## Étape 2 - Programmer

Voici le même programme écrit en JavaScript. Pour le voir dans MakeCode, cliquer sur **JavaScript**, en haut de l'écran.

```javascript
let lumiere = 0
forever(function () {
    lumiere = modules.lightLevel1.lightLevel()
    console.logValue("lumiere", lumiere)
    pause(500)
})
```

### Comment cela fonctionne-t-il ?

La première ligne crée la variable `lumiere`. Ensuite, `forever` correspond à « répéter indéfiniment » : la carte exécute sans fin les trois instructions entre accolades.

- `lightLevel` demande au module combien de lumière il reçoit. Le résultat est rangé dans la variable `lumiere`.
- `console.logValue` envoie cette valeur à l'ordinateur, avec son nom. Chaque nom a sa propre courbe sur le graphique.
- `pause` attend 500 millisecondes, soit une demi-seconde : le programme fait donc environ deux mesures par seconde.

:::info[Mesure et réalité : ne pas conclure trop vite]

0 % correspond à l'obscurité et 100 % à la plus forte lumière que le capteur sait mesurer. Ce pourcentage n'est pas une unité de mesure : pour comparer deux lieux, garder le même module, orienté de la même façon.

:::

### De la lumière au nombre

Quand le jour baisse, la lumière diminue peu à peu, sans saut : c'est une grandeur **analogique**. Un programme, lui, ne travaille qu'avec des nombres. Il faut donc une conversion : le module mesure le courant qui traverse son capteur, le transforme en nombre, puis envoie ce nombre à la carte par le câble Jacdac.

:::info[Qu'est-ce que la console ?]

C'est l'endroit où l'ordinateur affiche ce que la carte lui envoie par le câble USB. Elle sert à suivre une mesure, mais aussi à comprendre ce que fait un programme quand il ne se comporte pas comme prévu.

:::

---

## Étape 3 - Améliorer

1. **Relever la lumière dans plusieurs lieux** : près d'une fenêtre, sous une table, dans un placard. Noter chaque valeur, puis choisir un **seuil**, c'est-à-dire la valeur qui sépare « clair » et « sombre ».
2. **Fabriquer une veilleuse** : si `lumiere` est inférieure à 20, la LED de la carte s'allume en blanc, sinon elle s'éteint. Utiliser « si ... alors ... sinon », dans la catégorie **Logique**, et remplacer 20 par le seuil trouvé.
3. **Afficher la mesure sur l'écran de la carte** : dans la catégorie **Écran**, prendre « effacer l'écran », « afficher le titre », « afficher la valeur » et « afficher la jauge » de 0 à 100.

---

:::info[Notes pour l'enseignant·e]

**Une séance possible de 25 minutes**

- 5 min : classer à l'œil trois endroits de la salle, du plus sombre au plus clair. Tout le monde est-il d'accord ?
- 10 min : brancher le module, ajouter l'extension, assembler les blocs et les essayer avec le curseur simulé.
- 10 min : télécharger, afficher le graphique, puis vérifier le classement avec les mesures.

Les améliorations demandent une vingtaine de minutes de plus.

**Si cela ne marche pas**

- **La catégorie Modules n'apparaît pas** : ajouter l'extension `jacdac-light-level` dans ce projet.
- **La valeur reste à 0** : enfoncer le câble Jacdac jusqu'au bout, des deux côtés.
- **Le graphique ne bouge pas quand on couvre le capteur** : il montre les données de la carte simulée. Cliquer sur le second bouton, celui qui porte le nom de la carte.

:::

<details>
<summary>Réponses et corrigés</summary>

- **La durée de la pause** : avec 100 ms, la courbe suit chaque geste, car la carte fait près de dix mesures par seconde. Avec 2 000 ms, elle avance par à-coups : un geste rapide entre deux mesures n'apparaît pas.
- **Pourquoi la main ne donne-t-elle pas toujours 0 % ?** Un peu de lumière passe entre les doigts et sur les côtés.
- **Pourquoi deux groupes trouvent-ils des valeurs différentes ?** Le module n'est pas orienté de la même façon, ou une ombre passe dessus. Fixer une règle commune, puis recommencer.
- **Le seuil** se choisit entre la valeur du lieu le plus sombre et celle du lieu le plus clair. Il change d'une salle à l'autre : c'est normal.

La veilleuse :

```javascript
let lumiere = 0
forever(function () {
    lumiere = modules.lightLevel1.lightLevel()
    if (lumiere < 20) {
        leds.setLedRGB(AllColors.White)
    } else {
        leds.setLedRGBOff()
    }
    pause(500)
})
```

La mesure à l'écran :

```javascript
let lumiere = 0
forever(function () {
    lumiere = modules.lightLevel1.lightLevel()
    screen.clear()
    screen.title("LUMIERE")
    screen.value(lumiere, "%")
    screen.gauge(lumiere, 0, 100)
    pause(500)
})
```

</details>

---

## Aller plus loin

### Pour comprendre

- **Photorésistance** : un composant qui laisse mieux passer le courant quand il fait clair. https://fr.wikipedia.org/wiki/Photorésistance
- **Lux** : l'unité qui sert à mesurer l'éclairement d'un bureau, d'une salle de classe ou d'une rue. https://fr.wikipedia.org/wiki/Lux_(unité)

### Pour s'inspirer

- **Sans module Jacdac** : la même mesure avec une photorésistance et une résistance de 10 kΩ sur une breadboard, sur le [wiki STeaMi](https://wiki.steami.cc/docs/software/blocs/apprendre/montages/capteur-lumiere/).
- **Pollution lumineuse** : trop de lumière la nuit gêne les animaux, les plantes et les astronomes. https://fr.wikipedia.org/wiki/Pollution_lumineuse
- **La suite du parcours** : [Afficher un thermomètre très lisible](/ressources/lets-steam/r1as11-thermometre), puis [Collecter des données avec MakeCode](/ressources/lets-steam/r1as15-collecte-donnees).

---

*Cette fiche fait partie du projet [Let's STEAM](/projets/lets-steam), financé par le programme Erasmus+. Elle a été adaptée en 2026 à la carte STeaMi. Contenu sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr).*
