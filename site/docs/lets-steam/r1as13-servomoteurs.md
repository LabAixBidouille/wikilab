---
id: r1as13-servomoteurs
title: "Animer avec un servomoteur"
sidebar_label: "Animer avec un servomoteur"
sidebar_position: 13
---

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem', marginBottom: '1.5rem'}}>

<div style={{flex: 1}}>

# Animer avec un servomoteur

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--primary">Ingénierie</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--info">Servomoteur</span>
  <span className="badge badge--info">Jacdac</span>
  <span className="badge badge--warning">MakeCode</span>
</div>

| Projet | Durée | Difficulté | Âge |
|---|---|---|---|
| Let's STEAM | 45 minutes | Intermédiaire | 11-15 ans |

## Matériel

- 1 carte programmable STeaMi
- 1 câble USB-C qui transporte les données
- 1 ordinateur avec Chrome ou Edge
- 1 module Jacdac « Servo » et 1 servomoteur SG-90
- 1 module Jacdac « Power », son chargeur et 2 câbles Jacdac

## Prérequis

- [Utiliser des boutons-poussoirs](/ressources/lets-steam/r1as03-boutons)

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.5rem'}}>
<PdfLink href="https://makecode.steami.cc/docs/static/letssteam/LS_R1AS13_Servos_FR_STeaMi.pdf">Télécharger en PDF</PdfLink>
<PdfLink href="https://www.canva.com/design/DAHfJnSqO50/gmVsZY1kdQORL1Ae3hEA4Q/view?mode=preview" color="#7d2ae8">Modifier dans Canva</PdfLink>
</div>

Le bouton Canva ouvre un modèle : chaque enseignant·e modifie sa propre copie, avec un compte Canva.

</div>

<img src="/img/ressources/lets-steam/r1as13-servomoteurs/icone.png" alt="Un servomoteur" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

:::info[Fiche mise à jour pour la carte STeaMi]

Cette fiche est la mise à jour, pour la carte **STeaMi**, de la fiche historique du projet Let's STEAM. La première version utilisait la carte STM32 IoT Node, dont l'éditeur MakeCode va être arrêté. Les programmes se créent maintenant sur [makecode.steami.cc](https://makecode.steami.cc/).

:::

:::info[Version STeaMi / MicroPython]

Cette activité existe aussi en **MicroPython**, pour la même carte, dans le projet I-Novmicro : [Animer avec un servomoteur](/ressources/inovmicro-exao/i13-servomoteur).

:::

## De quoi parle-t-on ?

Une barrière qui se lève, un gouvernail qui s'oriente, un bras de robot qui pose une pièce : chaque fois, il faut atteindre un angle précis et y rester. C'est le travail du **servomoteur**.

Un moteur ordinaire tourne tant qu'il est alimenté. Le servomoteur, lui, mesure sa position, la corrige, et s'arrête à l'angle demandé, entre 0 et 180 degrés.

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de...

- **Placer** un axe à un angle précis
- **Expliquer** pourquoi un moteur a sa propre alimentation
- **Commander** un mouvement avec deux boutons
- **Borner** une valeur pour ne pas forcer le moteur
- **Imaginer** un objet animé par un servomoteur

---

## Étape 1 - Construire

### 1. Brancher le servomoteur

Brancher le servomoteur sur la sortie **S1** du module Servo (1). Suivre les couleurs écrites sur le module : *Brown* pour le fil marron, *Red* pour le rouge, *Orange* pour l'orange. N'accrocher rien à l'axe pour le moment.

### 2. Relier les modules à la carte

Un câble Jacdac va de la carte au module Power, un autre du module Power au module Servo (2). Brancher enfin le chargeur sur le port USB-C du module Power (3) : un servomoteur demande plus de courant que la carte n'en donne. Poser les modules sur du bois ou du papier, sans qu'ils se touchent.

<img src="/img/ressources/lets-steam/r1as13-servomoteurs/montage.webp" alt="Le montage, sans breadboard : 1 sortie S1, 2 câbles Jacdac, 3 alimentation du servomoteur" style={{width: '420px', maxWidth: '100%', height: 'auto'}} />

### 3. Connecter la carte à l'ordinateur

Brancher la carte à l'ordinateur avec le câble USB-C (le connecteur est en haut de la carte). Un nouveau lecteur, **STEAMI**, apparaît sur l'ordinateur.

:::info[Attention : sauvegarder ses fichiers]

MakeCode remplace le programme présent sur la carte et efface ses fichiers. Les copier avant s'ils doivent servir.

:::

### 4. Ouvrir MakeCode et ajouter l'extension

Avec Chrome ou Edge, aller sur [makecode.steami.cc](https://makecode.steami.cc/). Sur la page d'accueil, cliquer sur **Nouveau projet** et lui donner un nom parlant, par exemple « Servo ».

Dans la liste des catégories, cliquer sur **Extensions**, puis sur **jacdac-servo** : la catégorie **Modules** apparaît, avec les blocs du servomoteur.

### 5. Programmer la carte

Assembler les blocs de l'étape 2, « Programmer », et les essayer sur la carte simulée, à gauche de l'écran. La première fois, ouvrir le menu `...` à droite de **Télécharger**, choisir **Connecter l'appareil** et suivre les étapes. Cliquer ensuite sur **Télécharger** : l'axe se met à bouger.

Avec un autre navigateur, choisir **Télécharger en tant que fichier**, puis glisser le fichier sur le lecteur STEAMI.

Le programme démarre dès qu'il est arrivé sur la carte, puis à chaque mise sous tension. Pour le relancer, appuyer sur le bouton **RESET**, au dos de la carte.

---

## Étape 2 - Programmer

### Faire un demi-tour, puis revenir

Dans **Modules**, prendre deux fois « tourner le servo 1 à ... ° » : écrire 0 dans le premier et 180 dans le second. Ajouter une « pause » de **Boucles** après chacun. Placer le tout dans « répéter indéfiniment ».

<img src="/img/ressources/lets-steam/r1as13-servomoteurs/01-balayage.webp" alt="Tourner le servo à 0 degré, attendre une seconde, le tourner à 180 degrés, attendre une seconde" style={{width: '320px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>Le même programme en JavaScript</summary>

```javascript
forever(function () {
    modules.servo1.setAngle(0)
    pause(1000)
    modules.servo1.setAngle(180)
    pause(1000)
})
```

</details>

<img src="/img/ressources/lets-steam/r1as13-servomoteurs/demi-tour.webp" alt="L'axe va de 0 à 180 degrés, puis revient, avec une seconde d'attente" style={{width: '760px', maxWidth: '100%', height: 'auto'}} />

« Tourner le servo » donne un ordre, mais n'attend pas que le bras soit arrivé : le programme continue tout de suite. La pause laisse au bras le temps de finir son demi-tour. Sans elle, l'ordre suivant arriverait en plein mouvement.

**Sur la carte simulée**, cliquer sur **ADD SIMULATORS** : un servomoteur simulé apparaît, avec son angle. Remplacer ensuite 1000 par 200 dans les deux pauses : le bras a-t-il encore le temps d'aller au bout ?

<img src="/img/ressources/lets-steam/r1as13-servomoteurs/simulateur.webp" alt="La carte simulée et le servomoteur simulé" style={{width: '255px', maxWidth: '100%', height: 'auto'}} />

**Sur la vraie carte**, télécharger le programme : l'axe fait un demi-tour, attend, puis revient. Fixer alors un bras léger sur l'axe. Ne le tourner jamais à la main : cela peut abîmer les engrenages. Le côté du 0 dépend du servomoteur.

:::info[Le saviez-vous ?]

Un servomoteur reçoit son ordre sous forme d'impulsions, 50 fois par seconde. Leur durée donne l'angle : environ 0,5 milliseconde pour 0°, 1,5 pour 90° et 2,5 pour 180°.

:::

### Commander le bras avec deux boutons

Le bras va maintenant obéir : le bouton A le tourne de 15 degrés d'un côté, le bouton B de 15 degrés de l'autre. Créer la variable `angle` : elle retient où se trouve le bras. L'écran l'affiche ; « effacer l'écran » retire l'ancien nombre avant d'écrire le nouveau.

<img src="/img/ressources/lets-steam/r1as13-servomoteurs/02-telecommande.webp" alt="A retire 15 degrés, B ajoute 15 degrés, l'écran affiche l'angle" style={{width: '860px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>Le même programme en JavaScript</summary>

```javascript
let angle = 90
modules.servo1.setAngle(angle)
screen.value(angle, "°")
buttons.onEvent(BoardButton.A, ButtonEvent.Pressed, function () {
    angle = Math.max(angle - 15, 0)
    modules.servo1.setAngle(angle)
    screen.clear()
    screen.value(angle, "°")
})
buttons.onEvent(BoardButton.B, ButtonEvent.Pressed, function () {
    angle = Math.min(angle + 15, 180)
    modules.servo1.setAngle(angle)
    screen.clear()
    screen.value(angle, "°")
})
```

</details>

<img src="/img/ressources/lets-steam/r1as13-servomoteurs/pas-de-15.webp" alt="Le bras part de 90 degrés et avance par pas de 15" style={{width: '300px', maxWidth: '100%', height: 'auto'}} />

**Des bornes pour ne pas forcer.** À 180°, le bras est au bout de sa course. « min de angle + 15 et 180 » garde le plus petit des deux nombres : l'angle ne dépasse jamais 180. De même, « max de angle - 15 et 0 » l'empêche de descendre sous 0.

**Essayer, puis modifier.** Combien d'appuis sur B faut-il pour aller de 90 à 180 degrés ? Remplacer ensuite 15 par 5 : le geste devient plus précis, mais il faut trois fois plus d'appuis.

**Prévoir avant d'essayer.** Le bras est à 150 degrés et l'on appuie trois fois sur B. Quel angle l'écran affiche-t-il ? Et si l'on retirait « min » du programme ? Noter sa réponse sur une feuille, puis la vérifier sur la carte simulée.

:::info[Comme un modèle réduit]

Le gouvernail d'un modèle réduit obéit de la même façon : le pilote pousse une manette, la radio envoie un angle, et un servomoteur oriente le gouvernail.

:::

---

## Étape 3 - Améliorer

1. **Régler un essuie-glace** : dans le premier programme, faire aller le bras de 30 à 150 degrés. Changer les pauses : pluie fine, puis averse. Quelle est la pause la plus courte qui le laisse finir son mouvement ?
2. **Faire saluer une marionnette** : coller une main en papier sur le bras. Avec le capteur de distance de la carte, elle s'agite dès que quelqu'un s'approche à moins de 20 cm.
3. **Fabriquer une aiguille des secondes** : une boucle « pour index variant de 0 à 60 » avance le bras de 3 degrés chaque seconde. Il traverse le cadran en une minute. C'est l'idée de la fiche suivante !

---

:::info[Notes pour l'enseignant·e]

**Une séance possible de 45 minutes**

- 5 min : chercher ensemble des objets dont une pièce tourne puis s'arrête à un endroit précis.
- 10 min : brancher les modules et le servomoteur, sans fixer de bras.
- 10 min : écrire le premier programme, l'essayer sur la carte simulée, puis sur la vraie.
- 15 min : ajouter les boutons ; les équipes rapides choisissent une amélioration.
- 5 min : comparer les réponses et ranger, en débranchant d'abord le chargeur.

**Si cela ne marche pas**

- **Rien ne bouge** : le chargeur du module Power est-il branché ? Sans lui, les modules restent éteints.
- **Les voyants sont allumés, mais le bras est immobile** : vérifier le sens de la prise du servomoteur.
- **Le bras vibre ou grogne** : il force au bout de sa course. Rester entre 10 et 170 degrés.
- **Le bras tourne à l'envers** : c'est normal, le côté du 0 change d'un modèle à l'autre.

:::

<details>
<summary>Réponses et corrigés</summary>

- Avec des pauses de 200 ms, le bras fait demi-tour trop tôt : il lui faut environ un tiers de seconde pour parcourir 180 degrés.
- De 90 à 180 degrés, il faut 6 appuis.
- À partir de 150 degrés, trois appuis mènent à 180 et non à 195, grâce à « min ».

La marionnette salue quand on s'approche, puis revient au centre :

<img src="/img/ressources/lets-steam/r1as13-servomoteurs/03-salut.webp" alt="Si un objet est à moins de 200 mm, tourner le servo à 60 puis à 120 degrés, sinon à 90" style={{width: '393px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>La marionnette en JavaScript</summary>

```javascript
forever(function () {
    if (sensors.isNear(200)) {
        modules.servo1.setAngle(60)
        pause(300)
        modules.servo1.setAngle(120)
        pause(300)
    } else {
        modules.servo1.setAngle(90)
    }
    pause(50)
})
```

</details>

L'aiguille des secondes : 60 pas de 3 degrés font 180 degrés.

<img src="/img/ressources/lets-steam/r1as13-servomoteurs/04-minuterie.webp" alt="Pour index variant de 0 à 60, tourner le servo à index fois 3 degrés" style={{width: '528px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>L'aiguille en JavaScript</summary>

```javascript
for (let index = 0; index <= 60; index++) {
    modules.servo1.setAngle(index * 3)
    pause(1000)
}
```

</details>

</details>

---

## Aller plus loin

### Pour comprendre

- **Servomoteur** : ce que cache le petit boîtier, un moteur, des engrenages et un capteur d'angle. https://fr.wikipedia.org/wiki/Servomoteur
- **Modulation de largeur d'impulsion** : comment une simple durée peut transporter un ordre. https://fr.wikipedia.org/wiki/Modulation_de_largeur_d'impulsion

### Pour s'inspirer

- **Robot industriel** : des bras articulés qui soudent, peignent ou emballent dans les usines. https://fr.wikipedia.org/wiki/Robot_industriel
- **Le servomoteur en blocs** : d'autres programmes, sur le [wiki STeaMi](https://wiki.steami.cc/docs/software/blocs/apprendre/montages/servomoteur/).
- **La suite du parcours** : [Fabriquer un minuteur à œufs électronique](/ressources/lets-steam/r1as14-minuteur).

---

*Cette fiche fait partie du projet [Let's STEAM](/projets/lets-steam), financé par le programme Erasmus+. Elle a été adaptée en 2026 à la carte STeaMi. Contenu sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr).*
