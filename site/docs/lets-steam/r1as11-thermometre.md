---
id: r1as11-thermometre
title: "Afficher un thermomètre très lisible"
sidebar_label: "Afficher un thermomètre très lisible"
sidebar_position: 11
---

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem', marginBottom: '1.5rem'}}>

<div style={{flex: 1}}>

# Afficher un thermomètre très lisible

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--primary">Sciences</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--info">Capteur de température</span>
  <span className="badge badge--info">Écran</span>
  <span className="badge badge--warning">MakeCode</span>
</div>

| Projet | Durée | Difficulté | Âge |
|---|---|---|---|
| Let's STEAM | 30 minutes | Intermédiaire | 11-15 ans |

## Matériel

- 1 carte programmable STeaMi
- 1 câble USB-C qui transporte les données
- 1 ordinateur avec Chrome ou Edge
- 1 thermomètre, pour comparer
- Aucun montage : le capteur est sur la carte

## Prérequis

- [Afficher du texte à l'écran](/ressources/lets-steam/r1as10-ecran-oled)

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.5rem'}}>
<PdfLink href="https://makecode.steami.cc/docs/static/letssteam/LS_R1AS11_Thermometer_FR_STeaMi.pdf">Télécharger en PDF</PdfLink>
<PdfLink href="https://www.canva.com/design/DAHfJfK_ceg/dOA7p1PrmnzDzuqsS3LTFg/view?mode=preview" color="#7d2ae8">Modifier dans Canva</PdfLink>
</div>

Le bouton Canva ouvre un modèle : chaque enseignant·e modifie sa propre copie, avec un compte Canva.

</div>

<img src="/img/ressources/lets-steam/r1as11-thermometre/icone.png" alt="Un thermomètre" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

:::info[Fiche mise à jour pour la carte STeaMi]

Cette fiche est la mise à jour, pour la carte **STeaMi**, de la fiche historique du projet Let's STEAM. La première version utilisait la carte STM32 IoT Node, dont l'éditeur MakeCode va être arrêté. Les programmes se créent maintenant sur [makecode.steami.cc](https://makecode.steami.cc/).

:::

:::info[Version STeaMi / MicroPython]

Cette activité existe aussi en **MicroPython**, pour la même carte, dans le projet I-Novmicro : [Afficher un thermomètre très lisible](/ressources/inovmicro-exao/i11-thermometre-lisible).

:::

## De quoi parle-t-on ?

Un réfrigérateur, un four, une station météo : un capteur de température se cache dans chacun d'eux. Il transforme le chaud et le froid en un nombre que la carte sait lire.

Un nombre seul parle peu. Faut-il mettre un pull à 17 °C ? Dans cette fiche, vous fabriquerez un thermomètre qui se lit d'un coup d'œil, avec une jauge, un nombre et une couleur. Vous verrez aussi pourquoi une mesure se vérifie toujours.

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de...

- **Lire** le capteur de température de la carte
- **Rendre** une mesure facile à comprendre, avec une jauge et des couleurs
- **Comparer** une mesure à un thermomètre de référence et la corriger
- **Choisir** des seuils adaptés à un usage
- **Adapter** le thermomètre à un autre lieu : serre, réfrigérateur

---

## Étape 1 - Construire

### 1. Repérer le capteur et l'écran

Pas de montage : tout est déjà sur la carte STeaMi. Le capteur de température (1) est le petit carré de métal, en haut à droite de l'écran. L'écran rond (2) affichera la mesure.

<img src="/img/ressources/lets-steam/r1as11-thermometre/carte.webp" alt="1 capteur de température, 2 écran rond" style={{width: '300px', maxWidth: '100%', height: 'auto'}} />

### 2. Connecter la carte à l'ordinateur

Brancher la carte à l'ordinateur avec le câble USB-C (le connecteur est en haut de la carte). Un nouveau lecteur, **STEAMI**, apparaît sur l'ordinateur.

:::info[Attention : sauvegarder ses fichiers]

MakeCode remplace le programme présent sur la carte et efface ses fichiers. Les copier avant s'ils doivent servir.

:::

### 3. Ouvrir MakeCode

Avec Chrome ou Edge, aller sur [makecode.steami.cc](https://makecode.steami.cc/). Sur la page d'accueil, cliquer sur **Nouveau projet** et lui donner un nom parlant, par exemple « Thermomètre ».

### 4. Programmer la carte

Assembler les blocs de l'étape 2, « Programmer », et les essayer sur la carte simulée, à gauche de l'écran. La première fois, ouvrir le menu `...` à droite de **Télécharger**, choisir **Connecter l'appareil** et suivre les étapes. Cliquer ensuite sur **Télécharger** : le programme est prêt !

Avec un autre navigateur, choisir **Télécharger en tant que fichier**, puis glisser le fichier sur le lecteur STEAMI.

### 5. Exécuter, modifier, jouer

Le programme démarre dès qu'il est arrivé sur la carte, puis à chaque mise sous tension. Pour le relancer, appuyer sur le bouton **RESET**, au dos de la carte.

Poser un doigt sur le capteur, attendre un peu, puis le retirer. Comment la jauge réagit-elle ?

---

## Étape 2 - Programmer

### Afficher la mesure

Dans **Variables**, créer la variable `température`. Le bloc « température (°C) » se trouve dans **Capteurs**, la jauge et la valeur dans **Écran**. Sur le bloc de la valeur, le signe **+** fait apparaître l'unité et le nom.

<img src="/img/ressources/lets-steam/r1as11-thermometre/01-thermometre.webp" alt="Lire la température, effacer l'écran, afficher la jauge de 0 à 50 et la valeur, attendre 500 ms" style={{width: '700px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>Le même programme en JavaScript</summary>

```javascript
let température = 0
forever(function () {
    température = sensors.temperature()
    screen.clear()
    screen.gauge(température, 0, 50)
    screen.value(température, "°C", "Température")
    pause(500)
})
```

</details>

À chaque tour de la boucle « répéter indéfiniment », la carte lit le capteur et range la mesure dans la variable `température`. Elle efface ensuite l'écran, puis dessine la jauge et écrit le nombre. La jauge va de 0 à 50 : à 25 °C, elle est à moitié pleine. La pause de 500 ms laisse le temps de lire : l'écran change environ deux fois par seconde.

<img src="/img/ressources/lets-steam/r1as11-thermometre/quatre-temperatures.webp" alt="La jauge à 5 °C dans un réfrigérateur, 15 °C dans une cave, 25 °C par une belle journée, 35 °C pendant une canicule" style={{width: '760px', maxWidth: '100%', height: 'auto'}} />

**Sur la carte simulée**, déplacer le curseur du thermomètre, de -10 à 50 °C. La jauge suit la mesure. Que montre-t-elle à 0 °C ? Et en dessous ?

**Sur la vraie carte**, noter la température affichée. Poser un doigt sur le capteur pendant une minute, puis le retirer. Souffler ensuite doucement dessus. La mesure monte-t-elle plus vite qu'elle ne redescend ? Pourquoi ?

:::info[Le saviez-vous ?]

Tout ce qui nous entoure est fait de particules minuscules, qui bougent sans arrêt. Plus elles s'agitent, plus la température est élevée. Un thermomètre mesure donc une agitation que l'on ne voit pas !

:::

### Corriger la mesure et lui donner un sens

La carte affiche-t-elle plus que le thermomètre de la classe ? C'est normal : elle chauffe un peu son propre capteur, d'environ 5 °C. La laisser allumée une dizaine de minutes, comparer les deux mesures, puis remplacer 5 par l'écart trouvé. La soustraction est dans **Maths**, le bloc « si ... sinon » dans **Logique**.

<img src="/img/ressources/lets-steam/r1as11-thermometre/02-confort.webp" alt="La température corrigée choisit la couleur de la jauge : bleue sous 18, rouge au-dessus de 26, verte entre les deux" style={{width: '670px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>Le même programme en JavaScript</summary>

```javascript
let température = 0
forever(function () {
    température = sensors.temperature() - 5
    screen.clear()
    if (température < 18) {
        screen.gauge(température, 0, 50, 0x00a0ff)
        screen.subtitle("Trop froid")
    } else if (température > 26) {
        screen.gauge(température, 0, 50, 0xff0000)
        screen.subtitle("Trop chaud")
    } else {
        screen.gauge(température, 0, 50, 0x00ff00)
        screen.subtitle("Confortable")
    }
    screen.value(température, "°C")
    pause(500)
})
```

</details>

La carte compare la température à deux seuils, 18 et 26. À chaque tour, une seule des trois branches du bloc « si ... sinon » s'exécute. De loin, la couleur se comprend avant même de lire le nombre.

<img src="/img/ressources/lets-steam/r1as11-thermometre/trois-couleurs.webp" alt="Moins de 18 °C : jauge bleue. De 18 à 26 °C : jauge verte. Plus de 26 °C : jauge rouge" style={{width: '330px', maxWidth: '100%', height: 'auto'}} />

**Régler les seuils.** Une température « confortable » dépend du lieu et de l'usage. Choisir les seuils avec la classe, puis les changer. Quels nombres prendre pour une serre ? Et pour un réfrigérateur ?

:::info[Mesure et réalité : ne pas conclure trop vite]

La correction est la même pour toutes les températures : elle donne une bonne idée, pas une valeur certifiée. Notre mesure est utile pour explorer, pas pour certifier.

:::

:::info[Une échelle à l'envers]

En 1742, le savant suédois Anders Celsius propose une échelle de température de cent degrés. Mais il la range à l'envers : 0 pour l'eau qui bout et 100 pour la glace qui fond ! L'échelle est retournée quelques années plus tard.

:::

---

## Étape 3 - Améliorer

1. **Tracer la courbe de la température** : dans **Écran**, le bloc « ajouter ... au graphique de 10 à 40 » dessine les mesures l'une après l'autre. Avec une pause de 1 000 ms, il montre la dernière minute. Observer ce qui se passe quand une porte s'ouvre.
2. **Donner l'alerte quand il fait trop chaud** : dans **Capteurs**, le bloc « quand la température (°C) dépasse 30 » peut afficher un message et jouer une note. Attention : il utilise la mesure brute. Ajouter au seuil l'écart trouvé à l'étape 2.
3. **Comparer plusieurs lieux** : relever la température près d'une fenêtre, au sol, dans le couloir, toujours à la même heure. Échanger les mesures avec une autre école, en France ou à l'étranger, et chercher d'où viennent les différences.

---

:::info[Notes pour l'enseignant·e]

**Une séance possible de 30 minutes**

- 5 min : chacun écrit la température de la salle, sans regarder. Comparer les réponses, puis lire le thermomètre.
- 12 min : assembler la jauge, l'essayer avec le curseur simulé, puis télécharger.
- 13 min : corriger la mesure, choisir les deux seuils et essayer les couleurs.

Brancher les cartes au début du cours : elles seront à leur température normale pour la correction.

**Si cela ne marche pas**

- **La mesure est trop haute** : la carte chauffe son capteur. Vérifier la soustraction de l'étape 2.
- **Une couleur n'apparaît jamais** : les deux seuils sont inversés, ou `<` a été pris pour `>`.
- **L'alerte ne part pas** : l'événement se produit au passage du seuil. Laisser d'abord la mesure redescendre.

:::

<details>
<summary>Réponses et corrigés</summary>

- À 0 °C et en dessous, la jauge est vide. Seul le nombre donne encore la mesure.
- **Le doigt sur le capteur** : la mesure monte assez vite, car la peau touche le métal et le chauffe directement. Elle redescend plus lentement, car l'air emporte moins bien la chaleur.
- **Quels seuils ?** Pour une serre, par exemple 10 et 30. Pour un réfrigérateur, environ 2 et 5.
- **Pourquoi d'autres écoles trouvent-elles autre chose ?** Comparer l'heure, l'altitude, l'orientation de la salle et le chauffage.

La courbe (5 est l'écart trouvé à l'étape 2, chaque groupe met le sien) :

<img src="/img/ressources/lets-steam/r1as11-thermometre/03-courbe.webp" alt="Ajouter la température corrigée au graphique de 10 à 40, toutes les secondes" style={{width: '640px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>La courbe en JavaScript</summary>

```javascript
forever(function () {
    screen.clear()
    screen.addToGraph(sensors.temperature() - 5, 10, 40)
    pause(1000)
})
```

</details>

L'alerte (30 °C dans la salle correspondent à environ 35 °C mesurés : écrire 35 à la place de 30) :

<img src="/img/ressources/lets-steam/r1as11-thermometre/04-alerte.webp" alt="Quand la température dépasse 30, afficher Trop chaud ! et jouer une note" style={{width: '640px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>L'alerte en JavaScript</summary>

```javascript
sensors.onCrossing(Measure.Temperature, Crossing.Above, 30, function () {
    screen.clear()
    screen.text("Trop chaud !", ScreenPlace.Center, 1, 0xff0000)
    music.playTone(880, 500)
})
```

</details>

</details>

---

## Aller plus loin

### Pour comprendre

- **Température** : ce que mesure vraiment un thermomètre, et les autres échelles. https://fr.wikipedia.org/wiki/Température
- **Effet Joule** : pourquoi un circuit électrique chauffe quand il est allumé. https://fr.wikipedia.org/wiki/Effet_Joule
- **Anders Celsius** : le savant suédois qui a donné son nom au degré Celsius. https://fr.wikipedia.org/wiki/Anders_Celsius

### Pour s'inspirer

- **Un thermomètre très lisible** : la même activité et d'autres idées, sur le [wiki STeaMi](https://wiki.steami.cc/docs/software/blocs/apprendre/mesurer/thermometre/).
- **Îlot de chaleur urbain** : pourquoi il fait plus chaud en ville que dans les champs. https://fr.wikipedia.org/wiki/Îlot_de_chaleur_urbain
- **La suite du parcours** : [Collecter des données avec MakeCode](/ressources/lets-steam/r1as15-collecte-donnees), pour garder toutes les mesures.

---

*Cette fiche fait partie du projet [Let's STEAM](/projets/lets-steam), financé par le programme Erasmus+. Elle a été adaptée en 2026 à la carte STeaMi. Contenu sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr).*
