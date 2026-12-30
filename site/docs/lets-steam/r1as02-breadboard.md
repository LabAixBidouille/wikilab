---
id: r1as02-breadboard
title: "Construire un premier circuit sur breadboard"
sidebar_label: "Construire un premier circuit sur breadboard"
sidebar_position: 2
---

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem', marginBottom: '1.5rem'}}>

<div style={{flex: 1}}>

# Construire un premier circuit sur breadboard

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--info">Breadboard</span>
  <span className="badge badge--info">Circuit électrique</span>
  <span className="badge badge--info">LED</span>
  <span className="badge badge--warning">MakeCode</span>
</div>

| Projet | Durée | Difficulté | Âge |
|---|---|---|---|
| Let's STEAM | 40 minutes | Débutant | 11-15 ans |

## Matériel

- 1 carte programmable STeaMi
- 1 câble USB-C qui transporte les données
- 1 ordinateur avec Chrome ou Edge
- 1 plaque d'essai (breadboard)
- 3 LED : une rouge, une orange et une verte
- 3 résistances de 330 ohms
- 4 fils à pinces crocodile et 4 fils de liaison

## Prérequis

- [Faire clignoter une LED](/ressources/lets-steam/r1as01-led)

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.5rem'}}>
<PdfLink href="https://makecode.steami.cc/docs/static/letssteam/LS_R1AS02_Breadboard_FR_STeaMi.pdf">Télécharger en PDF</PdfLink>
<PdfLink href="https://www.canva.com/design/DAHfJiWu5Dc/sVxWwK9pMmWMSd9QOpAlOQ/view?mode=preview" color="#7d2ae8">Modifier dans Canva</PdfLink>
</div>

Le bouton Canva ouvre un modèle : chaque enseignant·e modifie sa propre copie, avec un compte Canva.

</div>

<img src="/img/ressources/lets-steam/r1as02-breadboard/icone.webp" alt="Trois LED sur une plaque d'essai" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

:::info[Fiche mise à jour pour la carte STeaMi]

Cette fiche est la mise à jour, pour la carte **STeaMi**, de la fiche historique du projet Let's STEAM. La première version utilisait la carte STM32 IoT Node, dont l'éditeur MakeCode va être arrêté. Les programmes se créent maintenant sur [makecode.steami.cc](https://makecode.steami.cc/).

:::

:::info[Version STeaMi / MicroPython]

Cette activité existe aussi en **MicroPython**, pour la même carte, dans le projet I-Novmicro : [Construire un premier circuit sur breadboard](/ressources/inovmicro-exao/i02-premier-circuit-breadboard).

:::

## De quoi parle-t-on ?

Avant de fabriquer un appareil, les ingénieurs l'essaient sur une plaque d'essai, ou « breadboard ». Ce nom anglais veut dire « planche à pain » : les premiers bricoleurs de radio vissaient leurs composants sur une vraie planche de cuisine ! Ici, rien à visser ni à souder : on enfonce, on essaie, on recommence.

Avec cette plaque, trois LED et la carte STeaMi, vous allez fabriquer un feu de circulation.

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de...

- **Câbler** un circuit sur une plaque d'essai
- **Reconnaître** le sens d'une LED et la valeur d'une résistance
- **Commander** trois LED avec un programme
- **Chercher** une panne avec méthode
- **Imaginer** d'autres montages à partir du même circuit

---

## Étape 1 - Construire

### 1. Débrancher la carte

Débrancher le câble USB et la batterie. On ne touche jamais à un montage sous tension : c'est la règle des électroniciens.

### 2. Comprendre la plaque

Sous le plastique, des lames de métal relient les trous. Les cinq trous d'une rangée sont reliés entre eux. Sur le bord, la bande bleue est reliée sur toute sa longueur.

<img src="/img/ressources/lets-steam/r1as02-breadboard/reperes.webp" alt="Cinq trous d'une rangée sont reliés ; la patte longue de la LED est le côté plus ; une résistance de 330 ohms porte les anneaux orange, orange, marron" style={{width: '640px', maxWidth: '100%', height: 'auto'}} />

### 3. Placer les LED

Mettre les deux pattes de chaque LED dans deux rangées différentes. La patte longue est le côté +, en haut sur le schéma.

### 4. Ajouter les résistances

Relier chaque patte courte à la bande bleue par une résistance. Elle limite le courant, pour protéger la LED et la carte.

### 5. Relier la carte

Enfoncer un fil de liaison dans la plaque et serrer l'autre bout dans une pince crocodile. Placer les pinces sur **0** (LED verte), **1** (LED orange), **2** (LED rouge) et **GND** (bande bleue). Vérifier, puis rebrancher.

<img src="/img/ressources/lets-steam/r1as02-breadboard/montage.webp" alt="Le montage complet : chaque LED a son fil et sa résistance" style={{width: '420px', maxWidth: '100%', height: 'auto'}} />

---

## Étape 2 - Programmer

### Allumer les LED l'une après l'autre

Ouvrir [makecode.steami.cc](https://makecode.steami.cc/), créer un projet « Feu » et assembler ce programme. Les blocs « écrire ... sur la broche » sont dans la catégorie **Broches**, la « pause » dans **Boucles**.

<img src="/img/ressources/lets-steam/r1as02-breadboard/01-chenille.webp" alt="Le programme allume puis éteint les broches P0, P1 et P2, une seconde chacune" style={{width: '300px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>Le même programme en JavaScript</summary>

```javascript
forever(function () {
    edge.write(EdgePin.P0, 1)
    pause(1000)
    edge.write(EdgePin.P0, 0)
    edge.write(EdgePin.P1, 1)
    pause(1000)
    edge.write(EdgePin.P1, 0)
    edge.write(EdgePin.P2, 1)
    pause(1000)
    edge.write(EdgePin.P2, 0)
})
```

</details>

<img src="/img/ressources/lets-steam/r1as02-breadboard/suite-chenille.webp" alt="Une seconde pour chaque LED : verte sur la broche 0, orange sur la broche 1, rouge sur la broche 2" style={{width: '560px', maxWidth: '100%', height: 'auto'}} />

Le bloc « écrire 1 sur la broche P0 » envoie 3,3 volts sur la pince 0. Le courant traverse la LED, puis la résistance, et revient à la carte par GND. Il faut un chemin complet : c'est un **circuit fermé**. 1 allume la LED, 0 l'éteint. Entre les deux, la pause laisse le temps de la voir.

Cliquer sur **Télécharger**. La LED verte s'allume une seconde, puis l'orange, puis la rouge, et tout recommence.

:::info[Faire une expérience]

Débrancher la carte, retourner une LED, puis rebrancher. Elle ne s'allume plus, mais elle n'est pas abîmée : le courant ne traverse une LED que dans un sens. Débrancher de nouveau et la remettre à l'endroit.

:::

Remplacer ensuite 1000 par 200 dans les trois pauses. À partir de quelle durée ne voit-on plus les LED s'éteindre ?

### Du jeu de lumières au feu de circulation

Un vrai feu ne donne pas le même temps à chaque couleur. Le programme reste le même ; seules la première et la dernière pause changent : le vert et le rouge durent 3 secondes.

<img src="/img/ressources/lets-steam/r1as02-breadboard/02-feu.webp" alt="Le même programme avec 3000 ms pour le vert et le rouge, 1000 ms pour l'orange" style={{width: '300px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>Le même programme en JavaScript</summary>

```javascript
forever(function () {
    edge.write(EdgePin.P0, 1)
    pause(3000)
    edge.write(EdgePin.P0, 0)
    edge.write(EdgePin.P1, 1)
    pause(1000)
    edge.write(EdgePin.P1, 0)
    edge.write(EdgePin.P2, 1)
    pause(3000)
    edge.write(EdgePin.P2, 0)
})
```

</details>

<img src="/img/ressources/lets-steam/r1as02-breadboard/suite-feu.webp" alt="Vert 3 secondes, orange 1 seconde, rouge 3 secondes" style={{width: '560px', maxWidth: '100%', height: 'auto'}} />

Avant d'allumer une couleur, le programme éteint la précédente. Retirer un bloc « écrire 0 » : que se passe-t-il ? Au carrefour, ce serait dangereux.

### Une LED reste éteinte ?

Débrancher, puis vérifier dans l'ordre :

1. le sens de la LED ;
2. la rangée de chaque patte ;
3. la résistance, bien enfoncée dans la bande bleue ;
4. les pinces.

Pour mener l'enquête, échanger deux LED. Si la panne suit la LED, la LED est en cause. Si elle reste à la même place, chercher du côté des fils. Et si aucune LED ne s'allume, regarder d'abord le fil GND : il est commun aux trois.

---

## Étape 3 - Améliorer

1. **Faire un aller-retour** : vert, orange, rouge, puis orange et vert. Avec des pauses courtes, la lumière se promène.
2. **Ajouter un bouton piéton** : le feu reste vert. Quand on appuie sur A, il passe à l'orange, puis au rouge pendant 5 secondes.
3. **Compter en binaire** : trois LED allumées ou éteintes donnent huit dessins différents. De quoi compter de 0 à 7 !

---

:::info[Notes pour l'enseignant·e]

**Une séance possible de 40 minutes**

- 5 min : découvrir la plaque. Quels trous sont reliés ?
- 15 min : câbler à deux, l'un lit le schéma, l'autre place les composants.
- 10 min : programmer les trois LED, observer, retourner une LED.
- 10 min : régler les durées du feu, puis chercher une amélioration.

**Préparer le matériel**

Écarter doucement les pattes des LED avant la séance. Trier les résistances : 330 ohms se lit orange, orange, marron. Une valeur de 220 à 1 000 ohms convient aussi, la LED brille seulement un peu plus ou un peu moins.

:::

<details>
<summary>Réponses et corrigés</summary>

- **Accélérer** : en dessous de 20 ms environ, l'œil ne sépare plus les éclairs. Les trois LED semblent allumées ensemble.
- **Sans un « écrire 0 »** : la LED reste allumée en même temps que la suivante.
- **Bouton piéton** : mettre l'orange et le rouge dans « quand le bouton A est appuyé », puis revenir au vert. Au démarrage, allumer le vert.

**Compter en binaire.** Chaque LED vaut un nombre : 1 pour la verte, 2 pour l'orange, 4 pour la rouge. On additionne les LED allumées : rouge et verte font 5.

<img src="/img/ressources/lets-steam/r1as02-breadboard/binaire.webp" alt="Les nombres de 0 à 7 avec trois LED" style={{width: '640px', maxWidth: '100%', height: 'auto'}} />

Créer la variable `nombre`. Chaque appui sur A ajoute 1. « reste de ... / 8 » fait revenir à 0 après 7. « tronquer » enlève la partie après la virgule : 5 / 2 donne 2.

<img src="/img/ressources/lets-steam/r1as02-breadboard/binaire-blocs.webp" alt="Le compteur binaire en blocs" style={{width: '640px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>Le même programme en JavaScript</summary>

```javascript
let nombre = 0
buttons.onEvent(BoardButton.A, ButtonEvent.Pressed, function () {
    nombre = (nombre + 1) % 8
    edge.write(EdgePin.P0, nombre % 2)
    edge.write(EdgePin.P1, Math.trunc(nombre / 2) % 2)
    edge.write(EdgePin.P2, Math.trunc(nombre / 4))
    screen.clear()
    screen.value(nombre, "")
})
```

</details>

</details>

---

## Aller plus loin

### Pour comprendre

- **Platine d'expérimentation** : de la planche à pain à l'électronique d'aujourd'hui. https://fr.wikipedia.org/wiki/Platine_d'expérimentation
- **Diode électroluminescente** : comment un cristal minuscule produit de la lumière. https://fr.wikipedia.org/wiki/Diode_électroluminescente

### Pour s'inspirer

- **Feu de circulation** : son histoire commence à Londres, en 1868. https://fr.wikipedia.org/wiki/Feu_de_circulation
- **Premier circuit** : d'autres montages, sur le [wiki STeaMi](https://wiki.steami.cc/docs/software/blocs/apprendre/montages/premier-circuit/).
- **La suite du parcours** : [Utiliser des boutons-poussoirs](/ressources/lets-steam/r1as03-boutons), puis [Animer avec un servomoteur](/ressources/lets-steam/r1as13-servomoteurs) pour faire bouger les choses.

---

*Cette fiche fait partie du projet [Let's STEAM](/projets/lets-steam), financé par le programme Erasmus+. Elle a été adaptée en 2026 à la carte STeaMi. Contenu sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr).*
