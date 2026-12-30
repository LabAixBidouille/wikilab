---
id: r1as03-boutons
title: "Utiliser des boutons-poussoirs"
sidebar_label: "Utiliser des boutons-poussoirs"
sidebar_position: 3
---

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem', marginBottom: '1.5rem'}}>

<div style={{flex: 1}}>

# Utiliser des boutons-poussoirs

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--info">Boutons</span>
  <span className="badge badge--info">Variable</span>
  <span className="badge badge--info">Événement</span>
  <span className="badge badge--warning">MakeCode</span>
</div>

| Projet | Durée | Difficulté | Âge |
|---|---|---|---|
| Let's STEAM | 25 minutes | Intermédiaire | 11-15 ans |

## Matériel

- 1 carte programmable STeaMi
- 1 câble USB-C qui transporte les données
- 1 ordinateur avec Chrome ou Edge
- Aucun montage : les boutons et la LED sont sur la carte
- En option, pour l'étape 3 : 2 boutons Jacdac et leurs câbles

## Prérequis

- [Faire clignoter une LED](/ressources/lets-steam/r1as01-led)

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.5rem'}}>
<PdfLink href="https://makecode.steami.cc/docs/static/letssteam/LS_R1AS03_Buttons_FR_STeaMi.pdf">Télécharger en PDF</PdfLink>
<PdfLink href="https://www.canva.com/design/DAHfIvomd0g/lvDOiBijuJ9lwTZid9G3Zw/view?mode=preview" color="#7d2ae8">Modifier dans Canva</PdfLink>
</div>

Le bouton Canva ouvre un modèle : chaque enseignant·e modifie sa propre copie, avec un compte Canva.

</div>

<img src="/img/ressources/lets-steam/r1as03-boutons/icone.png" alt="Un bouton-poussoir" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

:::info[Fiche mise à jour pour la carte STeaMi]

Cette fiche est la mise à jour, pour la carte **STeaMi**, de la fiche historique du projet Let's STEAM. La première version utilisait la carte STM32 IoT Node, dont l'éditeur MakeCode va être arrêté. Les programmes se créent maintenant sur [makecode.steami.cc](https://makecode.steami.cc/).

:::

:::info[Version STeaMi / MicroPython]

Cette activité existe aussi en **MicroPython**, pour la même carte, dans le projet I-Novmicro : [Utiliser des boutons-poussoirs](/ressources/inovmicro-exao/i03-boutons).

:::

## De quoi parle-t-on ?

Une sonnette, une manette de jeu, un ascenseur : tous attendent le même geste, appuyer. Un bouton-poussoir est le moyen le plus simple de parler à une machine.

Pour apprendre à s'en servir, jouons à un jeu de questions-réponses : un animateur, deux joueurs, un bouton et une couleur pour chaque joueur. L'animateur pose une question, chacun essaie d'appuyer le premier. La LED de la carte prend la couleur du plus rapide : lui seul a le droit de répondre. L'animateur appuie ensuite sur MENU pour passer à la question suivante.

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de...

- **Faire réagir** un programme à l'appui sur un bouton
- **Expliquer** ce qu'est un événement
- **Utiliser** une variable pour retenir l'état du jeu
- **Écrire** une condition qui ignore un appui trop tardif
- **Adapter** le jeu à d'autres joueurs ou à d'autres règles

---

## Étape 1 - Construire

### 1. Repérer les boutons et la LED

Pas de montage : tout est déjà sur la carte STeaMi.

<img src="/img/ressources/lets-steam/r1as03-boutons/carte.webp" alt="Les trois boutons et la LED : 1 bouton A, 2 bouton B, 3 LED, 4 bouton MENU" style={{width: '380px', maxWidth: '100%', height: 'auto'}} />

1. **Bouton A** : joueur 1, rouge
2. **Bouton B** : joueur 2, bleu
3. **LED** : couleur du gagnant
4. **Bouton MENU** : animateur

:::info[Trois lumières en une]

Cette LED réunit trois petites lumières : une rouge, une verte et une bleue. En les mélangeant, elle peut aussi donner du jaune, du cyan, du magenta ou du blanc.

:::

### 2. Connecter la carte à l'ordinateur

Brancher la carte à l'ordinateur avec le câble USB-C (le connecteur est en haut de la carte). Un nouveau lecteur, **STEAMI**, apparaît sur l'ordinateur.

:::info[Attention : sauvegarder ses fichiers]

MakeCode remplace le programme présent sur la carte et efface ses fichiers. Les copier avant s'ils doivent servir.

:::

### 3. Ouvrir MakeCode

Avec Chrome ou Edge, aller sur [makecode.steami.cc](https://makecode.steami.cc/). Sur la page d'accueil, cliquer sur **Nouveau projet** et lui donner un nom parlant, par exemple « Questions-réponses ».

### 4. Programmer la carte

Assembler les blocs de l'étape 2, « Programmer », et les essayer sur la carte simulée, à gauche de l'écran. La première fois, ouvrir le menu `...` à droite de **Télécharger**, choisir **Connecter l'appareil** et suivre les étapes. Cliquer ensuite sur **Télécharger** : le jeu est prêt !

Avec un autre navigateur, choisir **Télécharger en tant que fichier**, puis glisser le fichier sur le lecteur STEAMI.

### 5. Exécuter, modifier, jouer

Le programme démarre dès qu'il est arrivé sur la carte, puis à chaque mise sous tension. Pour le relancer, appuyer sur le bouton **RESET**, au dos de la carte.

Poser la carte à plat sur la table. Chaque joueur garde un doigt près de son bouton pendant que l'animateur lit la question. Après la réponse, l'animateur appuie sur MENU et pose la question suivante. Changer ensuite les couleurs, puis recommencer.

---

## Étape 2 - Programmer

La couleur d'un bloc est celle de sa catégorie : bleu foncé pour **Variables**, jaune pour **Logique**, rose pour **Boutons**, bleu pour **LED**. Commencer par créer la variable `boutonsActifs`.

### Initialisation

<img src="/img/ressources/lets-steam/r1as03-boutons/demarrage.webp" alt="Au démarrage, définir boutonsActifs à vrai" style={{width: '393px', maxWidth: '100%', height: 'auto'}} />

La variable `boutonsActifs` n'a que deux valeurs possibles, vrai ou faux : c'est une variable **booléenne**. Au démarrage elle vaut vrai, les boutons attendent donc un appui. Dès qu'un joueur appuie, elle passe à faux et l'autre joueur arrive trop tard.

:::info[Qu'est-ce qu'une variable ?]

Une variable est une boîte qui porte un nom et garde une valeur, pour la relire ou la changer plus loin dans le programme : une mesure, un score ou, comme ici, un simple vrai ou faux.

:::

### Interactions

<img src="/img/ressources/lets-steam/r1as03-boutons/joueurs.webp" alt="Un événement par bouton : A allume la LED en rouge, B en bleu, MENU l'éteint et rend les boutons actifs" style={{width: '800px', maxWidth: '100%', height: 'auto'}} />

Le bloc « quand le bouton ... est appuyé » réagit à un événement. Il y en a un par joueur, où seuls le bouton et la couleur changent, et un pour l'animateur.

:::info[Qu'est-ce qu'un événement ?]

Un événement arrive à un moment que l'on ne connaît pas d'avance, comme un appui. Les blocs placés à l'intérieur s'exécutent à ce moment-là, sans que le programme ait à surveiller le bouton.

:::

La condition « si boutonsActifs alors » vérifie que personne n'a encore appuyé. Si c'est le cas :

1. `boutonsActifs` passe à faux : les appuis suivants, même répétés, n'ont plus d'effet ;
2. la LED prend la couleur du gagnant et la garde.

Quand l'animateur appuie sur MENU, la LED s'éteint et `boutonsActifs` repasse à vrai pour la question suivante.

<details>
<summary>Le même programme en JavaScript</summary>

```javascript
let boutonsActifs = true
buttons.onEvent(BoardButton.A, ButtonEvent.Pressed, function () {
    if (boutonsActifs) {
        boutonsActifs = false
        leds.setLedRGB(AllColors.Red)
    }
})
buttons.onEvent(BoardButton.B, ButtonEvent.Pressed, function () {
    if (boutonsActifs) {
        boutonsActifs = false
        leds.setLedRGB(AllColors.Blue)
    }
})
buttons.onEvent(BoardButton.Menu, ButtonEvent.Pressed, function () {
    leds.setLedRGBOff()
    boutonsActifs = true
})
```

</details>

---

## Étape 3 - Améliorer

1. **Ajouter des joueurs** : le haut et le bas de la croix directionnelle servent à deux joueurs de plus. Dupliquer les blocs d'un joueur, puis changer le bouton et la couleur.
2. **Faire clignoter la LED du gagnant** : après « allumer la LED », ajouter « répéter 5 fois » avec éteindre, pause de 150 ms, allumer, pause de 150 ms. La fiche [Faire clignoter une LED](/ressources/lets-steam/r1as01-led) explique le clignotement.
3. **Donner un bouton à chacun** : brancher deux boutons Jacdac sur la carte et ajouter l'extension `jacdac-button`. Dans la catégorie **Modules**, « quand le bouton 1 est appuyé » remplace « quand le bouton A est appuyé ». Le second est le bouton 2.

---

:::info[Notes pour l'enseignant·e]

**Une séance possible de 25 minutes**

- 5 min : jouer une fois sans la carte, en levant la main. Qui a été le premier ? Le doute montre à quoi sert la machine.
- 12 min : créer la variable, assembler les trois événements et les essayer sur la carte simulée.
- 8 min : télécharger, puis jouer par groupes de trois. L'animateur prépare ses questions à l'avance.

Les améliorations demandent une quinzaine de minutes de plus.

**Questions à poser**

- Pourquoi une variable vrai ou faux ?
- Que se passe-t-il si un joueur appuie avant la question ?
- Et si deux joueurs appuient ensemble ?

**Si cela ne marche pas**

- **Aucun bouton ne répond** : `boutonsActifs` doit passer à vrai dans « au démarrage ».
- **Le second joueur prend la main** : il manque « définir boutonsActifs à faux », ou le bloc « si ».
- **Un seul tour est possible** : MENU doit remettre `boutonsActifs` à vrai.
- **Le bouton Jacdac est introuvable dans les blocs** : ajouter l'extension `jacdac-button`.

:::

<details>
<summary>Réponses et corrigés</summary>

- **La variable** : sans elle, le second joueur changerait la couleur de la LED, et on ne saurait plus qui a gagné.
- **Un appui avant la question** : la couleur s'allume tout de suite. L'animateur appuie sur MENU et recommence. À la classe de décider d'une pénalité !
- **Deux appuis ensemble** : la carte traite un événement après l'autre, il y a toujours un seul gagnant.

La LED du gagnant clignote :

<img src="/img/ressources/lets-steam/r1as03-boutons/03-clignoter.webp" alt="La LED du gagnant clignote cinq fois" style={{width: '800px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>Le clignotement en JavaScript</summary>

```javascript
let boutonsActifs = true
buttons.onEvent(BoardButton.A, ButtonEvent.Pressed, function () {
    if (boutonsActifs) {
        boutonsActifs = false
        leds.setLedRGB(AllColors.Red)
        for (let index = 0; index < 5; index++) {
            leds.setLedRGBOff()
            pause(150)
            leds.setLedRGB(AllColors.Red)
            pause(150)
        }
    }
})
buttons.onEvent(BoardButton.B, ButtonEvent.Pressed, function () {
    if (boutonsActifs) {
        boutonsActifs = false
        leds.setLedRGB(AllColors.Blue)
        for (let index = 0; index < 5; index++) {
            leds.setLedRGBOff()
            pause(150)
            leds.setLedRGB(AllColors.Blue)
            pause(150)
        }
    }
})
buttons.onEvent(BoardButton.Menu, ButtonEvent.Pressed, function () {
    leds.setLedRGBOff()
    boutonsActifs = true
})
```

</details>

Avec deux boutons Jacdac :

<img src="/img/ressources/lets-steam/r1as03-boutons/04-jacdac.webp" alt="Les événements des deux boutons Jacdac" style={{width: '800px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>Les boutons Jacdac en JavaScript</summary>

```javascript
let boutonsActifs = true
modules.button1.onEvent(jacdac.ButtonEvent.Down, function () {
    if (boutonsActifs) {
        boutonsActifs = false
        leds.setLedRGB(AllColors.Red)
    }
})
modules.button2.onEvent(jacdac.ButtonEvent.Down, function () {
    if (boutonsActifs) {
        boutonsActifs = false
        leds.setLedRGB(AllColors.Blue)
    }
})
buttons.onEvent(BoardButton.Menu, ButtonEvent.Pressed, function () {
    leds.setLedRGBOff()
    boutonsActifs = true
})
```

</details>

</details>

---

## Aller plus loin

### Pour comprendre

- **Bouton-poussoir** : comment il fonctionne et où on le rencontre. https://fr.wikipedia.org/wiki/Bouton-poussoir
- **Variable** : ce qu'est une variable en informatique et à quoi elle sert. https://fr.wikipedia.org/wiki/Variable_(informatique)

### Pour s'inspirer

- **Les boutons en blocs** : toutes les façons de lire les boutons de la carte, sur le [wiki STeaMi](https://wiki.steami.cc/docs/software/blocs/).
- **Le temps de réaction** : combien de temps faut-il pour réagir à un signal ? https://fr.wikipedia.org/wiki/Temps_de_réaction
- **La suite du parcours** : [Mesurer la lumière ambiante avec MakeCode](/ressources/lets-steam/r1as04-capteur-lumiere).

---

*Cette fiche fait partie du projet [Let's STEAM](/projets/lets-steam), financé par le programme Erasmus+. Elle a été adaptée en 2026 à la carte STeaMi. Contenu sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr).*
