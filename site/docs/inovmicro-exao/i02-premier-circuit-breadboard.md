---
id: i02-premier-circuit-breadboard
title: Construire un premier circuit sur breadboard
sidebar_label: "Construire un premier circuit sur breadboard"
sidebar_position: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import EssayerExemple from '@site/src/components/EssayerExemple';

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2rem', marginBottom: '1.5rem'}}>
<div style={{flex: 1}}>

# Construire un premier circuit sur breadboard

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--primary">Sciences</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--warning">MicroPython</span>
  <span className="badge badge--secondary">Vittascience</span>
  <span className="badge badge--secondary">Arduino</span>
  <span className="badge badge--info">LED</span>
  <span className="badge badge--info">Plaque d'essai</span>
</div>

| Projet        | Durée  | Difficulté | Âge       | Logiciel STeaMi testé |
| ------------- | ------ | ---------- | --------- | --------------------- |
| I-Novmicro #2 | 30 min | Débutant   | 11-99 ans | 0.70.0                |

## Matériel et montage

- 1 carte STeaMi
- 1 câble USB de données (micro-USB pour une STeaMi V1a ou V1b, USB-C pour une V1c). Attention : un câble qui ne sert qu'à charger un téléphone ne fonctionnera pas.
- 1 ordinateur avec le navigateur Chrome, Edge ou un autre navigateur basé sur Chromium, pour le bouton « Essayer sur la carte »
- Un éditeur : Thonny (voir la fiche [Thonny : Prise en main de MicroPython](/ressources/inovmicro-exao/t03-decouverte-thonny)) ou tout autre éditeur MicroPython, Vittascience pour les blocs (voir la fiche [Prendre en main la STeaMi sur l'éditeur Vittascience](/ressources/inovmicro-exao/t05-vittascience)), ou l'Arduino IDE avec la [bibliothèque STeaMi](https://wiki.steami.cc/docs/software/arduino/installation)
- **1 plaque d'essai** (breadboard), pour assembler les composants sans soudure
- **1 adaptateur « edge breakout »** pour le connecteur de bord de la carte
- **3 LED** : une rouge, une orange et une verte
- **3 résistances de 330 Ω**, une par LED, pour limiter le courant
- **Des fils de connexion** (fils « dupont »), mâle-mâle et mâle-femelle selon l'adaptateur

:::info[Comment relier la STeaMi à la plaque d'essai ?]
Les LED se branchent sur le **connecteur de bord** de la STeaMi, la rangée de contacts située sur le bord de la carte. L'adaptateur « edge breakout » s'enfiche sur ce connecteur et donne accès à chaque broche par un picot, sur lequel on branche un fil de connexion. Cette fiche utilise les broches `P6`, `P7`, `P8` et `GND`.
:::

</div>

<img src="/img/ressources/inovmicro-exao/i02-premier-circuit-breadboard/icone.png" alt="Plaque d'essai avec trois LED et leurs résistances" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

## De quoi parle-t-on ?

Vous appuyez sur un interrupteur et la lumière s'allume. Vous mettez en marche une console de jeu. Le voyant d'un chargeur passe au vert. À chaque fois, un courant parcourt un **circuit électrique**, c'est-à-dire un chemin fermé qui relie une source d'énergie (pile, prise, batterie) à des composants (ampoule, écran, voyant) par des fils conducteurs. Si le chemin est coupé, plus rien ne fonctionne.

Jusqu'ici, les fiches I-Novmicro utilisaient les composants déjà soudés sur la STeaMi, comme ses LED ou ses boutons. Ici, vous allez monter vous-même un circuit sur une **plaque d'essai** (en anglais _breadboard_), une plaque percée de trous qui relie les composants sans soudure, puis le commander depuis la carte en MicroPython. Ce savoir-faire sert dès qu'on veut piloter un élément que la carte ne possède pas : un relais, un ruban de LED, un petit moteur.

:::info[Pourquoi brancher des composants externes ?]
Le connecteur de bord de la STeaMi permet d'ajouter des composants et d'aller au-delà de ce que la carte sait faire seule. Cette fiche en pose les bases ; les fiches sur le potentiomètre et le servomoteur s'en serviront.
:::

---

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de :

- **Décrire** l'organisation d'une plaque d'essai : bandes d'alimentation sur les bords, groupes de trous reliés au centre.
- **Reconnaître** le sens d'une LED (patte longue : anode, patte courte : cathode) et **expliquer** pourquoi on place une résistance en série.
- **Câbler** trois LED sur les broches de la STeaMi, chacune avec sa résistance.
- **Relier** chaque broche de la carte (`P6`, `P7`, `P8`) à l'objet Python qui la commande.
- **Modifier** le programme pour créer d'autres animations : chenille, feu tricolore, compteur binaire.
- **Transposer** ce montage à d'autres composants externes, comme le potentiomètre ou le servomoteur des fiches suivantes.

---

## Étape 1 : Construire

### Comprendre la plaque d'essai

La plaque d'essai est une plaque de plastique percée de petits trous. Sous chaque trou, une lame métallique pince la patte du composant qu'on y enfonce et établit le contact électrique. On peut ainsi monter un circuit, l'essayer, le démonter et le refaire autrement.

Les trous ne sont pas tous indépendants : ils sont **reliés par groupes**.

- Les **bandes d'alimentation**, deux longues rangées sur chaque bord, souvent marquées `+` (ligne rouge) et `-` (ligne bleue ou noire), distribuent l'alimentation sur toute la longueur. Tous les trous d'une même bande sont reliés entre eux.
- Au centre, les trous sont **groupés par cinq**, perpendiculairement au sillon central. Les cinq trous d'un groupe sont reliés entre eux, mais pas au groupe voisin ni aux trous situés de l'autre côté du sillon. Ce sillon permet de placer à cheval les composants qui ont des pattes des deux côtés, comme les circuits intégrés.

```text
+ + + + + + + + + + + + + + + + + +    bande +
- - - - - - - - - - - - - - - - - -    bande -

o o o o o o o o o o o o o o o o o o
o o o o o o o o o o o o o o o o o o    les 5 trous d'une même colonne
o o o o o o o o o o o o o o o o o o    sont reliés entre eux ;
o o o o o o o o o o o o o o o o o o    chaque colonne est indépendante
o o o o o o o o o o o o o o o o o o    de ses voisines
----------- sillon central ----------
o o o o o o o o o o o o o o o o o o
o o o o o o o o o o o o o o o o o o
o o o o o o o o o o o o o o o o o o
o o o o o o o o o o o o o o o o o o
o o o o o o o o o o o o o o o o o o

+ + + + + + + + + + + + + + + + + +    bande +
- - - - - - - - - - - - - - - - - -    bande -
```

### Relier la masse

Brancher un fil entre une broche **GND** de l'adaptateur et la **bande -** de la plaque d'essai. Tous les trous de cette bande sont alors reliés à la masse (0 V) de la carte. La bande + n'est pas utilisée ici : chaque LED est alimentée par sa propre broche.

### Câbler la première LED

Une **LED** (de l'anglais _Light Emitting Diode_, diode électroluminescente) ne laisse passer le courant, et donc ne s'allume, que dans un sens :

- l'**anode** (patte longue, côté `+`) reçoit le courant ;
- la **cathode** (patte courte, côté `-`) le renvoie vers la masse.

Branchée à l'envers, la LED reste éteinte. Une **résistance** placée en série limite le courant qui la traverse. Une broche de la carte fournit 3,3 V ; une LED rouge en consomme environ 2 V. La résistance reçoit le reste, soit 1,3 V, et le courant vaut (3,3 V - 2 V) / 330 Ω, soit environ 4 mA.

1. Enfoncer la **LED rouge** dans deux colonnes différentes de la plaque. Dans une même colonne, ses deux pattes seraient reliées et le courant ne la traverserait pas.
2. Placer une **résistance de 330 Ω** entre la colonne de la cathode et la **bande -**.
3. Relier la colonne de l'**anode** à la broche **P6** de l'adaptateur avec un fil de connexion.

Quand le programme met la broche P6 à 3,3 V, le courant part de la broche, traverse la LED puis la résistance et rejoint la masse : la LED s'allume.

Pour vérifier ce premier câblage, lancer ce court programme depuis l'éditeur : la LED rouge doit s'allumer deux secondes.

```python norun
from machine import Pin
from time import sleep_ms

rouge = Pin('P6', Pin.OUT)
rouge.on()
sleep_ms(2000)
rouge.off()
```

### Câbler les deux autres LED

Sur le même principe, câbler la **LED orange** sur **P7** et la **LED verte** sur **P8**, chacune avec sa résistance reliée à la bande -. Les trois LED sont maintenant commandées par trois broches différentes.

:::info[Sans adaptateur : les pinces crocodile]
Les grands contacts percés `0`, `1`, `2` et `GND`, en bas de la carte, acceptent des pinces crocodile. Relier alors la LED rouge au contact `0`, l'orange au `1`, la verte au `2`, la bande - au `GND`, et remplacer dans le programme `'P6'`, `'P7'`, `'P8'` par `'P0'`, `'P1'`, `'P2'`.
:::

### Connecter la STeaMi à l'ordinateur

Brancher la STeaMi à l'ordinateur avec le câble USB.

---

## Étape 2 : Programmer

### Broches utilisées

| Composant  | Broche | Élément de la liste `leds` | Commande                        |
| ---------- | ------ | -------------------------- | ------------------------------- |
| LED rouge  | `P6`   | `leds[0]`                  | `on()` allume, `off()` éteint   |
| LED orange | `P7`   | `leds[1]`                  | `on()` allume, `off()` éteint   |
| LED verte  | `P8`   | `leds[2]`                  | `on()` allume, `off()` éteint   |

### Programme

Le programme allume chaque LED pendant une seconde, dans l'ordre rouge, orange, verte, puis recommence sans fin. À l'arrêt, il éteint les trois LED. Sans le montage, il fonctionne sans erreur mais rien ne s'allume.

Le bouton « Essayer sur la carte » exécute le programme MicroPython dans la mémoire de la carte, sans l'enregistrer. Pour qu'il démarre à chaque allumage, l'enregistrer sur la carte sous le nom `main.py` depuis l'éditeur.

<Tabs groupId="langage" defaultValue="micropython">
<TabItem value="blocs" label="Blocs">

<Blocs sample="inovmicro/i02-premier-circuit-breadboard" alt="Dans une boucle répétée sans fin, les blocs mettent tour à tour les broches P6, P7 et P8 à l'état haut pendant 1000 ms, puis à l'état bas. À l'arrêt, les trois broches repassent à l'état bas." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/inovmicro/i02-premier-circuit-breadboard/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/inovmicro/i02-premier-circuit-breadboard/i02-premier-circuit-breadboard.ino
```

<EssayerExemple id="inovmicro/i02-premier-circuit-breadboard" source="sample" />

</TabItem>
</Tabs>

### Fonctionnement du programme

1. **Imports** : `sleep_ms` (module `time`) sert aux pauses, `Pin` (module `machine`) commande les broches d'entrée-sortie, appelées **GPIO**.
2. **Constante** : `DELAI = 1000` fixe la durée, en millisecondes, pendant laquelle chaque LED reste allumée.
3. **Initialisation** : `leds = [Pin('P6', Pin.OUT), Pin('P7', Pin.OUT), Pin('P8', Pin.OUT)]` range les trois broches dans une liste, configurées en sortie (`Pin.OUT`). Ensuite, `led.on()` met la broche à 3,3 V et `led.off()` la remet à 0 V.
4. **Boucle principale** : dans `while True:`, la boucle `for led in leds:` prend les LED une par une ; pour chacune, `led.on()`, puis `sleep_ms(DELAI)`, puis `led.off()`.
5. **Arrêt** : la boucle est placée dans un bloc `try`. À l'arrêt du programme (Ctrl-C dans l'éditeur), la partie `finally` éteint les trois LED.

En Arduino, le tableau `BROCHES` remplace la liste : `setup()` configure chaque broche avec `pinMode(broche, OUTPUT)`, puis `loop()`, répétée sans fin, allume et éteint chaque LED avec `digitalWrite` (`HIGH` ou `LOW`) et `delay(DELAI)`.

Si une LED ne s'allume pas, faire ces quatre vérifications :

- **LED à l'envers** : retirer la LED et la remettre dans l'autre sens, patte longue côté broche.
- **Résistance absente ou de mauvaise valeur** : sans résistance, le courant n'est plus limité et la LED risque d'être abîmée ; avec une résistance trop forte, elle éclaire très faiblement. Une résistance de 330 Ω porte les anneaux orange, orange, marron, or.
- **Mauvaise broche** : le fil est-il sur la broche voisine (P5 au lieu de P6, par exemple) ? Recompter en s'aidant de la [correspondance des broches](https://wiki.steami.cc/docs/hardware/pin-mapping/signals).
- **Masse non reliée** : la résistance doit rejoindre la bande -, elle-même reliée au GND de la carte.

---

## Étape 3 : Améliorer

Les défis partent du programme MicroPython de l'étape 2. Seul le contenu de la boucle `while True:` change ; la liste `leds` et le bloc `try` / `finally` restent en place.

### Défi 1 : Animation en chenille

Allumer les LED l'une après l'autre, comme une vague, puis les éteindre toutes ensemble. Remplacer la boucle `for` et ses trois lignes par :

```python norun
        for led in leds:
            led.on()
            sleep_ms(150)
        sleep_ms(500)
        for led in leds:
            led.off()
        sleep_ms(500)
```

### Défi 2 : Feu tricolore

Simuler un feu de circulation : vert pendant quelques secondes, puis orange un court instant, puis rouge longtemps, et recommencer. Chaque couleur a sa propre durée : remplacer la boucle `for` par trois séquences `on()`, `sleep_ms(...)`, `off()`, pour `leds[2]` (verte), `leds[1]` (orange) puis `leds[0]` (rouge). Vérifier que l'orange dure moins longtemps que le vert et le rouge.

### Défi 3 : Compteur binaire de 0 à 7

Trois LED forment trois **bits** (chiffres binaires, 0 ou 1) : de quoi écrire les huit nombres de 0 à 7 en base 2. Afficher le nombre courant, ajouter 1 chaque seconde et revenir à 0 après 7.

| Nombre décimal | Bits (verte, orange, rouge) | Verte (P8) | Orange (P7) | Rouge (P6) |
| -------------- | --------------------------- | ---------- | ----------- | ---------- |
| 0              | 000                         | ⚫         | ⚫          | ⚫         |
| 1              | 001                         | ⚫         | ⚫          | 🔴         |
| 2              | 010                         | ⚫         | 🟠          | ⚫         |
| 3              | 011                         | ⚫         | 🟠          | 🔴         |
| 4              | 100                         | 🟢         | ⚫          | ⚫         |
| 5              | 101                         | 🟢         | ⚫          | 🔴         |
| 6              | 110                         | 🟢         | 🟠          | ⚫         |
| 7              | 111                         | 🟢         | 🟠          | 🔴         |

Indice : le bit de rang `i` du nombre `n` vaut `(n >> i) & 1`, et `leds[i].value(1)` allume la LED de rang `i`, `leds[i].value(0)` l'éteint.

### Défi 4 : Détourner

Imaginer un autre usage des trois LED. Quelques pistes :

- Un **indicateur d'humeur** qui change de couleur à chaque appui sur les boutons A ou B de la STeaMi (rouge : pas le moral, orange : ça va, vert : en pleine forme). La couche `steami` fournit `Buttons` et `boutons.was_pressed('A')`.
- Un **chronomètre visuel** où chaque LED représente un tiers du temps écoulé.
- Un **dé électronique** qui allume brièvement une LED choisie au hasard à chaque appui sur le bouton A.

---

## Aller plus loin

### Pour comprendre

- **[Platine d'essai (Wikipédia)](https://fr.wikipedia.org/wiki/Platine_d%27essais)** : histoire et fonctionnement de la plaque d'essai. Le nom anglais _breadboard_ (planche à pain) rappelle les prototypes du début du XXᵉ siècle, dont les composants étaient vissés sur de vraies planches en bois.
- **[Diode électroluminescente (Wikipédia)](https://fr.wikipedia.org/wiki/Diode_%C3%A9lectroluminescente)** : comment un semi-conducteur transforme un courant en lumière. Inventée en 1962, la LED s'est répandue dans les téléphones et l'éclairage à partir des années 2000.
- **[Loi d'Ohm (Wikipédia)](https://fr.wikipedia.org/wiki/Loi_d%27Ohm)** : la relation `U = R × I`, qui permet de choisir la résistance placée en série avec une LED. Pour 1,3 V et 4 mA : `1,3 / 0,004 = 325 Ω`, d'où la valeur courante de 330 Ω.
- **[Système binaire (Wikipédia)](https://fr.wikipedia.org/wiki/Syst%C3%A8me_binaire)** : pour le défi 3, comprendre pourquoi les ordinateurs représentent les nombres en base 2.

### Pour s'inspirer

- **[Adafruit Industries](https://www.adafruit.com/)** : entreprise américaine fondée par Limor Fried, connue pour ses kits d'électronique pour débutants et leurs tutoriels détaillés, riches en idées de projets.
- **[Leo Villareal](https://villareal.net/)** : en 2013, cet artiste a installé plus de 25 000 LED sur les câbles du Bay Bridge de San Francisco pour créer une œuvre lumineuse animée, _The Bay Lights_.
- **[Concours Halloween d'Instructables](https://www.instructables.com/contest/halloween2024/)** : chaque année, le site Instructables organise un concours de bricolages d'Halloween. On y trouve des décorations animées par des LED et un microcontrôleur, qui réagissent au mouvement, à la voix ou au toucher.
- **[Project Blinkenlights (Wikipédia, en anglais)](https://en.wikipedia.org/wiki/Project_Blinkenlights)** : en 2001, le Chaos Computer Club a transformé la façade de la Haus des Lehrers, à Berlin, en écran géant de 18 × 8 pixels : chacune des 144 fenêtres s'allumait ou s'éteignait sur commande d'un ordinateur. Le public pouvait y jouer à Pong par téléphone.

---

_Cette fiche fait partie du projet [I-Novmicro #2 : Action EXAO](/projets/inovmicro-exao). Adaptée du projet [Let's STEAM](/projets/lets-steam) (fiche [`r1as02-breadboard`](/ressources/lets-steam/r1as02-breadboard)) sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
