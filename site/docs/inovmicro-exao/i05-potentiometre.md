---
id: i05-potentiometre
title: Contrôler avec un potentiomètre
sidebar_label: "5. Utiliser un potentiomètre"
sidebar_position: 5
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import EssayerExemple from '@site/src/components/EssayerExemple';

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2rem', marginBottom: '1.5rem'}}>
<div style={{flex: 1}}>

# Contrôler avec un potentiomètre

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--primary">Sciences</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--warning">MicroPython</span>
  <span className="badge badge--secondary">Vittascience</span>
  <span className="badge badge--secondary">Arduino</span>
  <span className="badge badge--info">Potentiomètre</span>
  <span className="badge badge--info">LED</span>
</div>

| Projet        | Durée  | Difficulté    | Âge       | Logiciel STeaMi testé |
| ------------- | ------ | ------------- | --------- | --------------------- |
| I-Novmicro #2 | 30 min | Intermédiaire | 11-99 ans | 0.70.0                |

## Matériel et montage

- 1 carte STeaMi
- 1 câble USB de données (micro-USB pour une STeaMi V1a ou V1b, USB-C pour une V1c). Attention : un câble qui ne sert qu'à charger un téléphone ne fonctionnera pas.
- 1 ordinateur avec le navigateur Chrome, Edge ou un autre navigateur basé sur Chromium, pour le bouton « Essayer sur la carte »
- Un éditeur : Thonny (voir la fiche [Thonny : Prise en main de MicroPython](/ressources/inovmicro-exao/t03-decouverte-thonny)) ou tout autre éditeur MicroPython, Vittascience pour les blocs (voir la fiche [Prendre en main la STeaMi sur l'éditeur Vittascience](/ressources/inovmicro-exao/t05-vittascience)), ou l'Arduino IDE avec la [bibliothèque STeaMi](https://wiki.steami.cc/docs/software/arduino/installation)
- **1 plaque d'essai** (breadboard)
- **1 adaptateur** pour le connecteur Edge de la carte
- **1 potentiomètre rotatif** à trois broches (10 kΩ en général)
- **1 LED** de la couleur de votre choix
- **1 résistance de 330 Ω**
- **Des fils de connexion** (fils Dupont ou pinces crocodile)

:::info[Prérequis : la plaque d'essai]
Si vous n'avez jamais utilisé la plaque d'essai ni le connecteur Edge de la STeaMi, commencez par la fiche [Construire un premier circuit sur breadboard](/ressources/inovmicro-exao/i02-premier-circuit-breadboard) : elle explique les bases du câblage.
:::

</div>

<img src="/img/ressources/inovmicro-exao/i05-potentiometre/icone.png" alt="Potentiomètre rotatif" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

## De quoi parle-t-on ?

On tourne le bouton de volume d'une enceinte, on règle une lampe avec un variateur, on pousse une glissière sur une table de mixage, on incline le mini-stick d'une manette de console. Dans chacun de ces gestes, la position d'un bouton commande un appareil électronique. Bien souvent, c'est le même composant qui fait le lien : le **potentiomètre**. Il transforme une position (un angle ou un déplacement) en une tension électrique que le circuit peut mesurer.

Dans cette activité, vous allez brancher un potentiomètre rotatif sur la STeaMi, lire sa position dans un programme et vous en servir pour régler la luminosité d'une LED. Deux notions qui reviennent dans beaucoup de projets électroniques y sont présentées. Le **convertisseur analogique-numérique** (ADC en anglais) transforme une tension en nombre. La **modulation de largeur d'impulsion** (PWM en anglais) fait varier la luminosité d'une LED avec une sortie qui n'a que deux états, allumée ou éteinte.

:::info[Matériel à ajouter]
Le potentiomètre ne fait pas partie de la carte : il se branche sur le connecteur Edge, comme la LED externe.
:::

---

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de :

- **Expliquer** ce qu'est un potentiomètre et pourquoi il forme un **diviseur de tension** réglable.
- **Câbler** un potentiomètre sur une entrée analogique de la STeaMi, puis une LED et sa résistance de protection sur une sortie PWM.
- **Utiliser** `machine.ADC` et `read_u16()` pour lire une tension, puis `machine.PWM` et `duty_u16()` pour régler la luminosité d'une LED.
- **Relier** la position du bouton, la valeur donnée par le convertisseur et le rapport cyclique du signal PWM.
- **Transposer** le montage à une autre commande : hauteur d'un son, consigne d'un thermostat, manette de jeu, ou capteur à la place du potentiomètre.

---

## Étape 1 : Construire

### Comprendre le potentiomètre

Un **potentiomètre** est une résistance à trois broches. On fait varier sa valeur en tournant un bouton (modèle rotatif) ou en déplaçant une glissière (modèle linéaire). À l'intérieur :

- les deux broches des extrémités sont reliées aux deux bouts d'une piste résistive ;
- la broche du milieu est reliée à un **curseur**, un contact qui glisse le long de la piste quand on tourne le bouton.

On relie une extrémité à GND (0 V) et l'autre à 3V3 (3,3 V). Quand on tourne le bouton d'une butée à l'autre, la tension sur la broche du milieu passe alors progressivement de 0 V à 3,3 V. Le curseur partage la piste en deux résistances en série, dont il fait varier le rapport : c'est un **diviseur de tension**. La STeaMi mesure la tension du curseur.

:::info[Pourquoi trois broches ?]
Avec deux broches seulement (le curseur et une extrémité), le potentiomètre se comporte comme une simple résistance variable, appelée **rhéostat**, qui sert à limiter un courant. Avec les trois broches, la tension du curseur indique directement la position du bouton : c'est le montage dont on a besoin ici.
:::

:::info[Attention à la tension]
Ne jamais dépasser 3,3 V sur une broche de la carte. Comme le potentiomètre est alimenté par la broche 3V3, la tension du curseur reste entre 0 et 3,3 V.
:::

### Câbler le potentiomètre

Placer le potentiomètre sur la plaque d'essai en mettant chaque broche dans une rangée différente : si deux broches sont dans la même rangée, elles sont reliées entre elles. Ensuite :

1. Relier la **broche de gauche** à la broche **GND** de la carte.
2. Relier la **broche de droite** à la broche **3V3** de la carte.
3. Relier la **broche du milieu** (le curseur) à la broche **P3** de la carte.

Si on inverse les deux extrémités, le montage fonctionne aussi, mais le sens de rotation est inversé.

### Câbler la LED

1. Planter la **LED** dans deux rangées différentes. La patte la plus longue est l'anode (+), la plus courte est la cathode (-).
2. Placer la **résistance de 330 Ω** entre la rangée de la cathode et **GND**. Elle limite le courant qui traverse la LED.
3. Relier l'**anode** à la broche **P10** de la carte.

La fiche [Construire un premier circuit sur breadboard](/ressources/inovmicro-exao/i02-premier-circuit-breadboard) explique ce montage en détail.

La correspondance entre les broches du connecteur Edge et les signaux du microcontrôleur se trouve sur [wiki.steami.cc, page Pin Mapping, Signaux](https://wiki.steami.cc/docs/hardware/pin-mapping/signals).

### Brancher la carte

Relier la STeaMi à l'ordinateur avec le câble USB.

---

## Étape 2 : Programmer

Le programme lit la position du potentiomètre toutes les 20 ms et règle aussitôt la luminosité de la LED. D'une butée à l'autre, la LED passe d'éteinte à pleine luminosité. Toutes les 200 ms, la valeur lue s'écrit aussi sur la console.

Le bouton « Essayer sur la carte » exécute le programme MicroPython dans la mémoire de la carte, sans l'enregistrer. Pour qu'il démarre à chaque allumage, l'enregistrer sur la carte sous le nom `main.py` depuis l'éditeur.

| Composant     | Broche | Variable Python | Rôle                                                                  |
| ------------- | ------ | --------------- | --------------------------------------------------------------------- |
| Potentiomètre | `P3`   | `potentiometre` | Entrée analogique : de 0 (butée côté GND) à 65535 (butée côté 3V3)     |
| LED           | `P10`  | `led`           | Sortie PWM : de 0 (éteinte) à 65535 (pleine luminosité)                |

<Tabs groupId="langage" defaultValue="micropython">
<TabItem value="blocs" label="Blocs">

<Blocs sample="inovmicro/i05-potentiometre" alt="Au démarrage, les blocs règlent la sortie PWM de la broche P10 à 1 kHz. Dans une boucle sans fin, ils lisent la broche P3, en déduisent la luminosité de la LED en pourcentage, écrivent la valeur sur la console un tour sur dix et attendent 20 ms." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/inovmicro/i05-potentiometre/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/inovmicro/i05-potentiometre/i05-potentiometre.ino
```

<EssayerExemple id="inovmicro/i05-potentiometre" source="sample" />

</TabItem>
</Tabs>

### Fonctionnement du programme

1. **Imports** : `sleep_ms` vient du module `time`. `ADC`, `PWM` et `Pin` viennent du module `machine`, qui donne accès aux broches de la carte.
2. **Réglages** : `PAUSE = 20` est l'attente entre deux lectures, en millisecondes. Avec `TOURS_PAR_AFFICHAGE = 10`, une valeur s'écrit sur la console un tour de boucle sur dix, donc toutes les 200 ms.
3. **Préparation des broches** : `potentiometre = ADC(Pin('P3'))` fait de P3 une entrée analogique. `led = PWM(Pin('P10'), freq=1000, duty_u16=0)` fait de P10 une sortie PWM de 1 000 Hz, avec la LED éteinte au départ. La LED s'allume et s'éteint alors 1 000 fois par seconde : c'est trop rapide pour que l'œil voie le clignotement.
4. **Lecture** : dans la boucle `while True`, `valeur = potentiometre.read_u16()` mesure la tension sur P3 et la convertit en un nombre entier entre 0 (pour 0 V) et 65535 (pour 3,3 V).
5. **Commande de la LED** : `led.duty_u16(valeur)` règle le **rapport cyclique**, c'est-à-dire la part du temps pendant laquelle la broche est à 3,3 V. La LED est toujours éteinte à 0 et toujours allumée à 65535. Entre les deux, plus la broche reste longtemps à 3,3 V, plus la LED paraît lumineuse. Les deux échelles sont les mêmes, donc la valeur lue est transmise sans calcul.
6. **Affichage** : le compteur `tour` augmente de 1 à chaque passage (`tour += 1`). La condition `tour % TOURS_PAR_AFFICHAGE == 0` est vraie quand le reste de la division de `tour` par 10 vaut 0, donc un tour sur dix. Dans ce cas, `print(valeur)` écrit la valeur sur la console. Ensuite, `sleep_ms(PAUSE)` attend 20 ms.
7. **Arrêt** : quand on arrête le programme (Ctrl-C dans l'éditeur), la partie `finally` exécute `led.duty_u16(0)`, ce qui éteint la LED.

En **Blocs**, les réglages 20 ms et 10 tours s'écrivent directement dans les blocs, sans `PAUSE` ni `TOURS_PAR_AFFICHAGE`. La lecture va de 0 à 4095 et la commande de la LED attend un pourcentage : le programme calcule donc la part de la course du potentiomètre, puis la multiplie par 100.

Sans le montage, le programme tourne quand même. Mais une broche P3 qui n'est reliée à rien donne une valeur qui varie au hasard.

En Arduino, `analogReadResolution(16)` et `analogWriteResolution(16)` mettent la lecture et l'écriture sur la même échelle de 0 à 65535, et `analogWriteFrequency(1000)` fixe la fréquence à 1 kHz. Ensuite, `analogRead(P3)` et `analogWrite(P10, valeur)` remplacent `read_u16()` et `duty_u16()`. La console fonctionne à 115200 bauds.

:::info[Pourquoi une échelle de 0 à 65535 ?]
Par convention, `read_u16()` et `duty_u16()` utilisent toujours des nombres sur 16 bits, de 0 à 65535, quelle que soit la précision réelle du convertisseur. Le même programme peut donc fonctionner sur d'autres cartes MicroPython. La version en blocs lit la broche sur 12 bits (de 0 à 4095) et ramène la valeur sur cette échelle avant de l'écrire sur la console.
:::

---

## Étape 3 : Améliorer

Chaque défi part du programme de l'étape 2. Seules les lignes à ajouter ou à modifier sont données.

### Défi 1 : Barre de niveau dans la console

Remplacer le bloc `if` de la boucle par celui-ci. À côté de la valeur, il trace une barre qui gagne un caractère tous les 5 % de la course, jusqu'à 20 caractères :

```python norun
        if tour % TOURS_PAR_AFFICHAGE == 0:
            barre = '#' * (valeur * 20 // 65535)
            print('{:5d} {}'.format(valeur, barre))
```

Tourner lentement le bouton jusqu'aux deux butées et noter les valeurs extrêmes. La valeur reste toujours entre 0 et 65535, mais n'atteint pas forcément ces deux limites. Le potentiomètre n'est pas parfait, et la mesure varie un peu d'une lecture à l'autre : on appelle ces petites variations le **bruit**.

### Défi 2 : Voyant de réserve

Le potentiomètre joue maintenant le rôle de la jauge d'essence d'une voiture. La LED de la carte s'allume en rouge quand le niveau passe sous 10 % (6554 sur 65535), et en vert dans le cas contraire. Ajouter sous les imports :

```python norun
from steami import Led

voyant = Led()
```

Dans la boucle, juste après `led.duty_u16(valeur)`, ajouter :

```python norun
        if valeur < 6554:
            voyant.off(Led.GREEN)
            voyant.on(Led.RED)
        else:
            voyant.off(Led.RED)
            voyant.on(Led.GREEN)
```

Pour que tout s'éteigne à l'arrêt, ajouter `voyant.off()` dans la partie `finally`, sous `led.duty_u16(0)`.

Indice pour inverser le sens du réglage sans toucher au câblage : `65535 - valeur` donne la valeur symétrique. Remplacer `led.duty_u16(valeur)` par `led.duty_u16(65535 - valeur)`.

### Défi 3 : Régler la hauteur d'un son

Faire jouer une note à la carte : le potentiomètre règle sa hauteur, d'environ 200 Hz (grave) à environ 1 840 Hz (aigu). Ajouter sous les imports :

```python norun
from steami import tone, no_tone
```

Dans la boucle, juste après `led.duty_u16(valeur)`, ajouter :

```python norun
        tone(200 + valeur // 40, PAUSE)
```

Chaque note dure 20 ms, soit à peu près un tour de boucle. Les notes s'enchaînent et le son suit le mouvement du bouton. Ajouter `no_tone()` dans la partie `finally` pour couper le son à l'arrêt.

### Défi 4 : Détourner

Imaginer un autre usage qu'un variateur de lumière. Quelques pistes :

- Une **consigne de thermostat** : la position du bouton fixe la température souhaitée, et le programme la compare à celle que mesure un capteur.
- Une **manette** pour un mini-jeu : la position du bouton déplace un personnage de gauche à droite.
- La commande d'un **servomoteur** : la position du bouton fixe l'angle de son bras.
- Un **minuteur réglable** : tourner le bouton pour choisir une durée entre 1 et 10 minutes, puis faire sonner la carte à la fin (voir la fiche [Fabriquer un minuteur électronique](/ressources/inovmicro-exao/i14-minuteur-electronique)).
- Un **capteur** à la place du potentiomètre : une photorésistance placée en diviseur de tension avec une résistance fixe donne elle aussi une tension entre 0 et 3,3 V. La LED suit alors la lumière ambiante, sans changer le programme.

---

## Aller plus loin

### Pour comprendre

- **[Potentiomètre (Wikipédia)](https://fr.wikipedia.org/wiki/Potentiom%C3%A8tre)** : on en trouve dans les tables de mixage, les amplificateurs et les manettes de jeu. Le modèle rotatif utilisé ici est le plus courant. Il existe aussi des modèles à glissière, comme sur les tables de mixage, et des potentiomètres d'ajustement : de petites molettes qu'on règle au tournevis directement sur le circuit.
- **[Diviseur de tension (Wikipédia)](https://fr.wikipedia.org/wiki/Pont_diviseur_de_tension)** : le principe physique du potentiomètre. Deux résistances en série se partagent une tension selon le rapport de leurs valeurs. Ce montage sert aussi à ramener le signal d'un capteur dans la plage qu'un microcontrôleur peut mesurer.
- **[Convertisseur analogique-numérique (Wikipédia)](https://fr.wikipedia.org/wiki/Convertisseur_analogique-num%C3%A9rique)** : comment un microcontrôleur transforme une tension en nombre. La résolution, la fréquence d'échantillonnage, le bruit et le théorème de Nyquist ouvrent la porte au traitement du signal.
- **[Modulation de largeur d'impulsion (Wikipédia)](https://fr.wikipedia.org/wiki/Modulation_de_largeur_d%27impulsions)** : pourquoi un signal qui bascule très vite entre 0 V et 3,3 V produit le même effet qu'une tension intermédiaire. Cette technique règle la vitesse des moteurs, la luminosité des LED, la position des servomoteurs ou la puissance des chauffages.

### Pour s'inspirer

- **[Robert Moog et ses synthétiseurs](https://fr.wikipedia.org/wiki/Robert_Moog)** : dans les années 1960, les synthétiseurs modulaires de Robert Moog se réglaient avec des rangées de boutons rotatifs, c'est-à-dire de potentiomètres.
- **[Les consoles de mixage](https://fr.wikipedia.org/wiki/Console_de_mixage)** : en concert, l'ingénieur du son règle des dizaines de glissières et de boutons. Beaucoup d'entre eux sont des potentiomètres.
- **[Le joystick analogique (Wikipédia)](https://fr.wikipedia.org/wiki/Joystick)** : sur beaucoup de manettes de console, chaque mini-stick comporte deux potentiomètres, l'un pour l'axe gauche-droite, l'autre pour l'axe avant-arrière.
- **[Le radio-réveil](https://fr.wikipedia.org/wiki/Radio)** : le bouton de volume d'un vieux radio-réveil est un potentiomètre. En le tournant, on règle la part du signal envoyée au haut-parleur.

---

_Cette fiche fait partie du projet [I-Novmicro #2 : Action EXAO](/projets/inovmicro-exao). Adaptée du projet [Let's STEAM](/projets/lets-steam) (fiche [`r1as05-potentiometre`](/ressources/lets-steam/r1as05-potentiometre)) sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
