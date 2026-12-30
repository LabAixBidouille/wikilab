---
id: r1as10-ecran-oled
title: "Afficher du texte à l'écran"
sidebar_label: "Afficher du texte à l'écran"
sidebar_position: 10
---

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem', marginBottom: '1.5rem'}}>

<div style={{flex: 1}}>

# Afficher du texte à l'écran

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--info">Écran</span>
  <span className="badge badge--info">Boutons</span>
  <span className="badge badge--info">Variable</span>
  <span className="badge badge--warning">MakeCode</span>
</div>

| Projet | Durée | Difficulté | Âge |
|---|---|---|---|
| Let's STEAM | 30 minutes | Intermédiaire | 11-15 ans |

## Matériel

- 1 carte programmable STeaMi
- 1 câble USB-C qui transporte les données
- 1 ordinateur avec Chrome ou Edge
- Aucun montage : l'écran est sur la carte

## Prérequis

- [Utiliser des boutons-poussoirs](/ressources/lets-steam/r1as03-boutons)

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.5rem'}}>
<PdfLink href="https://makecode.steami.cc/docs/static/letssteam/LS_R1AS10_Text_FR_STeaMi.pdf">Télécharger en PDF</PdfLink>
<PdfLink href="https://www.canva.com/design/DAHfJWsW8jI/GCwma5oM6ICwRwDrF9HbMA/view?mode=preview" color="#7d2ae8">Modifier dans Canva</PdfLink>
</div>

Le bouton Canva ouvre un modèle : chaque enseignant·e modifie sa propre copie, avec un compte Canva.

</div>

<img src="/img/ressources/lets-steam/r1as10-ecran-oled/icone.webp" alt="L'écran rond affiche Bonjour et un cœur" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

:::info[Fiche mise à jour pour la carte STeaMi]

Cette fiche est la mise à jour, pour la carte **STeaMi**, de la fiche historique du projet Let's STEAM. La première version utilisait la carte STM32 IoT Node, dont l'éditeur MakeCode va être arrêté. Les programmes se créent maintenant sur [makecode.steami.cc](https://makecode.steami.cc/).

:::

:::info[Version STeaMi / MicroPython]

Cette activité existe aussi en **MicroPython**, pour la même carte, dans le projet I-Novmicro : [Texte sur l'écran](/ressources/inovmicro-exao/i10-texte-oled).

:::

## De quoi parle-t-on ?

Une montre, un four, un ascenseur : un petit écran suffit pour savoir ce que fait la machine. Sans lui, un microcontrôleur est une boîte noire : impossible de voir ce qui se passe à l'intérieur.

L'écran de la carte STeaMi ouvre une fenêtre. Il peut saluer, donner une mesure ou montrer où en est le programme. Dans cette fiche, vous écrirez d'abord un message à l'endroit de votre choix. Vous afficherez ensuite un nombre que la carte garde en mémoire.

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de...

- **Afficher** un texte, choisir sa place, sa taille et sa couleur
- **Expliquer** pourquoi il faut effacer l'écran
- **Montrer** à l'écran la valeur d'une variable
- **Repérer** un point avec deux coordonnées
- **Imaginer** un affichage lisible pour plusieurs mesures

---

## Étape 1 - Construire

### 1. Repérer l'écran et les boutons

Pas de montage : tout est déjà sur la carte STeaMi. L'écran rond (1) affiche des textes, des nombres et des dessins. Les boutons A et B (2) serviront à changer un nombre à l'écran.

<img src="/img/ressources/lets-steam/r1as10-ecran-oled/carte.webp" alt="1 écran rond, 2 boutons A et B" style={{width: '300px', maxWidth: '100%', height: 'auto'}} />

### 2. Connecter la carte à l'ordinateur

Brancher la carte à l'ordinateur avec le câble USB-C (le connecteur est en haut de la carte). Un nouveau lecteur, **STEAMI**, apparaît sur l'ordinateur.

:::info[Attention : sauvegarder ses fichiers]

MakeCode remplace le programme présent sur la carte et efface ses fichiers. Les copier avant s'ils doivent servir.

:::

### 3. Ouvrir MakeCode

Avec Chrome ou Edge, aller sur [makecode.steami.cc](https://makecode.steami.cc/). Sur la page d'accueil, cliquer sur **Nouveau projet** et lui donner un nom parlant, par exemple « Bonjour ».

### 4. Programmer la carte

Assembler les blocs de l'étape 2, « Programmer », et les essayer sur la carte simulée, à gauche de l'écran. La première fois, ouvrir le menu `...` à droite de **Télécharger**, choisir **Connecter l'appareil** et suivre les étapes. Cliquer ensuite sur **Télécharger** : le programme est prêt !

Avec un autre navigateur, choisir **Télécharger en tant que fichier**, puis glisser le fichier sur le lecteur STEAMI.

### 5. Exécuter, modifier, jouer

Le programme démarre dès qu'il est arrivé sur la carte, puis à chaque mise sous tension. Pour le relancer, appuyer sur le bouton **RESET**, au dos de la carte.

L'écran affiche « Bonjour », un cœur et une ligne. Changer le texte ou la couleur, puis télécharger de nouveau.

---

## Étape 2 - Programmer

### Écrire un message

Tous ces blocs sont dans **Écran**. Les glisser dans « au démarrage » : le programme dessine une seule fois. Le bouton **+** au bout du bloc « afficher le texte » fait apparaître la place et la taille, puis la couleur.

<img src="/img/ressources/lets-steam/r1as10-ecran-oled/01-bonjour.webp" alt="Effacer l'écran, puis afficher Bonjour en haut, un cœur rouge au centre et une ligne en bas" style={{width: '597px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>Le même programme en JavaScript</summary>

```javascript
screen.clear()
screen.text("Bonjour", ScreenPlace.Top, 2)
screen.text("<3", ScreenPlace.Center, 3, 0xff0000)
screen.text("------------", ScreenPlace.Bottom)
```

</details>

<img src="/img/ressources/lets-steam/r1as10-ecran-oled/resultat-bonjour.webp" alt="Le résultat sur la carte simulée" style={{width: '260px', maxWidth: '100%', height: 'auto'}} />

Le bloc « afficher le texte » reçoit quatre réglages : le texte, la place, la taille (de 1 à 4) et la couleur. Sans réglage, le texte est blanc, petit et au centre. Le cœur s'écrit avec deux caractères : `<` et `3`. Pencher la tête à droite pour le voir !

**Choisir la place.** L'écran est rond : un texte écrit dans un coin serait coupé. Le menu du bloc propose neuf places faciles à lire, sans calcul.

<img src="/img/ressources/lets-steam/r1as10-ecran-oled/places.webp" alt="Les neuf places du menu, d'en haut à gauche à en bas à droite" style={{width: '760px', maxWidth: '100%', height: 'auto'}} />

**Pourquoi effacer l'écran ?** L'écran garde tout ce que le programme y dessine. Si un nouveau texte arrive à la même place, il se mélange à l'ancien et devient illisible. Le bloc « effacer l'écran » repart d'une image noire.

:::info[Le saviez-vous ?]

Une image d'écran est une grille de points, les **pixels**. Celle de la carte en compte 240 en largeur et 240 en hauteur, sans les coins. Chaque pixel mélange du rouge, du vert et du bleu. Une loupe posée sur un écran d'ordinateur permet de voir ces trois couleurs.

:::

### Voir ce que le programme garde en mémoire

Créer un nouveau projet, nommé par exemple « Compteur ». Dans **Variables**, créer la variable `compteur`. Le bloc « quand le bouton ... est appuyé » est dans **Boutons**. « Afficher le titre » et « afficher la valeur » sont dans **Écran**.

<img src="/img/ressources/lets-steam/r1as10-ecran-oled/02-compteur.webp" alt="A ajoute 1, B remet à zéro, la boucle affiche le compteur" style={{width: '725px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>Le même programme en JavaScript</summary>

```javascript
let compteur = 0
buttons.onEvent(BoardButton.A, ButtonEvent.Pressed, function () {
    compteur += 1
})
buttons.onEvent(BoardButton.B, ButtonEvent.Pressed, function () {
    compteur = 0
})
forever(function () {
    screen.clear()
    screen.title("Appuis")
    screen.value(compteur)
    pause(100)
})
```

</details>

<img src="/img/ressources/lets-steam/r1as10-ecran-oled/resultat-compteur.webp" alt="Le compteur sur la carte simulée" style={{width: '260px', maxWidth: '100%', height: 'auto'}} />

Un appui sur A ajoute 1, un appui sur B remet à zéro. Environ dix fois par seconde, la boucle efface l'écran et réécrit le nombre. Les boutons changent la variable, la boucle la montre. Quand un programme se trompe, afficher ses variables aide à trouver l'erreur.

### Placer un texte au point près

Un autre bloc place le texte avec deux nombres, sur une grille de 128 : x compte de gauche à droite, y de haut en bas. Le point x 0, y 0 est le coin en haut à gauche, hors de l'écran rond ! Le centre est à x 64, y 64.

<img src="/img/ressources/lets-steam/r1as10-ecran-oled/grille.webp" alt="Les axes x et y de l'écran, avec le centre à x 64, y 64" style={{width: '420px', maxWidth: '100%', height: 'auto'}} />

<img src="/img/ressources/lets-steam/r1as10-ecran-oled/03-position.webp" alt="Afficher un cœur à la position x 64, y 64" style={{width: '760px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>Le même programme en JavaScript</summary>

```javascript
screen.clear()
screen.textAt("<3", 64, 64, 2, 0xff0000)
```

</details>

Avec x 64 et y 64, le cœur n'est pas au centre : ces nombres placent le coin en haut à gauche du texte. Chercher les bonnes valeurs.

---

## Étape 3 - Améliorer

1. **Faire avancer un personnage** : le dessiner avec les caractères `___|___`, dans l'esprit de *La Linea*. Dans une boucle, effacer l'écran, l'écrire un peu plus à droite, puis ajouter une pause de 200 ms.
2. **Montrer l'état d'un bouton** : afficher « appuyé » ou « relâché » selon le bouton A, dans une boucle avec une pause de 100 ms. Essayer ensuite 2 000 ms : que devient l'affichage ? Pourquoi ?
3. **Afficher plusieurs capteurs** : température en haut, humidité à gauche, distance à droite. Dans le bloc « afficher la valeur », le bouton **+** ajoute l'unité et la place. Que faut-il montrer pour rester lisible ?

---

:::info[Notes pour l'enseignant·e]

**Une séance possible de 30 minutes**

- 5 min : chercher des écrans autour de soi, comme une montre, un four, un ascenseur. Que montrent-ils, et que laissent-ils de côté ?
- 10 min : écrire « Bonjour », puis changer le texte, la place et la couleur.
- 15 min : créer le compteur, le télécharger et compter quelque chose dans la classe.

Les améliorations demandent une vingtaine de minutes de plus.

**Si cela ne marche pas**

- **Le texte est coupé** : il est trop long ou trop grand. Baisser la taille, ou choisir la place « au centre ».
- **Les textes se mélangent** : il manque « effacer l'écran » au début de la boucle.
- **Le compteur reste à 1** : prendre « modifier compteur de 1 », et non « définir compteur à 1 ».
- **L'écran clignote** : c'est l'effacement. Allonger un peu la pause de la boucle.

:::

<details>
<summary>Réponses et corrigés</summary>

- **Où est le centre pour le cœur ?** Environ à x 56 et y 56 : le texte commence à gauche et au-dessus du centre.
- Avec une pause de 2 000 ms, l'affichage change en retard. Un appui court entre deux tours de boucle n'est jamais vu.
- **Que faut-il montrer pour rester lisible ?** Peu de valeurs, assez grandes, chacune avec son unité : °C, % ou mm.
- **Pourquoi effacer à chaque tour ?** Sinon le 10 s'écrit par-dessus le 9 et le nombre devient illisible.

Le personnage qui avance :

<img src="/img/ressources/lets-steam/r1as10-ecran-oled/04-linea.webp" alt="Le personnage avance de 5 points à chaque tour de boucle" style={{width: '760px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>Le personnage en JavaScript</summary>

```javascript
forever(function () {
    for (let index = 0; index <= 10; index++) {
        screen.clear()
        screen.textAt("___|___", index * 5, 60)
        pause(200)
    }
})
```

</details>

L'état du bouton :

<img src="/img/ressources/lets-steam/r1as10-ecran-oled/05-etat.webp" alt="Afficher appuyé ou relâché selon le bouton A" style={{width: '600px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>L'état du bouton en JavaScript</summary>

```javascript
forever(function () {
    screen.clear()
    if (buttons.check(BoardButton.A, ButtonState.IsPressed)) {
        screen.text("appuyé", ScreenPlace.Center, 2, 0x00ff00)
    } else {
        screen.text("relâché", ScreenPlace.Center, 2)
    }
    pause(100)
})
```

</details>

Plusieurs capteurs :

<img src="/img/ressources/lets-steam/r1as10-ecran-oled/06-capteurs.webp" alt="La température en haut, l'humidité à gauche, la distance à droite" style={{width: '720px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>Les capteurs en JavaScript</summary>

```javascript
forever(function () {
    screen.clear()
    screen.value(sensors.temperature(), "°C", "", ScreenPlace.Top)
    screen.value(sensors.humidity(), "%", "", ScreenPlace.Left)
    screen.value(sensors.distance(DistanceUnit.Millimeters), "mm", "", ScreenPlace.Right)
    pause(500)
})
```

</details>

</details>

---

## Aller plus loin

### Pour comprendre

- **Pixel** : le point qui compose toutes les images d'écran. https://fr.wikipedia.org/wiki/Pixel
- **Émoticône** : dessiner une émotion avec des caractères, comme `<3` ou `:-)`. https://fr.wikipedia.org/wiki/Émoticône

### Pour s'inspirer

- **La Linea** : le dessin animé d'un personnage fait d'une seule ligne. https://fr.wikipedia.org/wiki/La_Linea
- **Écrire à l'écran** : la même activité et d'autres idées, sur le [wiki STeaMi](https://wiki.steami.cc/docs/software/blocs/apprendre/premiers-programmes/texte/).
- **La suite du parcours** : [Afficher un thermomètre très lisible](/ressources/lets-steam/r1as11-thermometre).

---

*Cette fiche fait partie du projet [Let's STEAM](/projets/lets-steam), financé par le programme Erasmus+. Elle a été adaptée en 2026 à la carte STeaMi. Contenu sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr).*
