---
id: i01-led
title: Faire clignoter une LED
sidebar_label: "1. Faire clignoter une LED"
sidebar_position: 8
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import EssayerExemple from '@site/src/components/EssayerExemple';

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2rem', marginBottom: '1.5rem'}}>
<div style={{flex: 1}}>
# Faire clignoter une LED

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--warning">MicroPython</span>
  <span className="badge badge--secondary">Vittascience</span>
  <span className="badge badge--secondary">Arduino</span>
  <span className="badge badge--info">LED</span>
</div>

| Projet        | Durée  | Difficulté | Âge       | Logiciel STeaMi testé |
| ------------- | ------ | ---------- | --------- | --------------------- |
| I-Novmicro #2 | 15 min | Débutant   | 11-99 ans | 0.70.0                |

## Matériel

- 1 carte STeaMi
- 1 câble USB de données (micro-USB pour une STeaMi V1a ou V1b, USB-C pour une V1c). Attention : un câble qui ne sert qu'à charger un téléphone ne fonctionnera pas.
- 1 ordinateur avec le navigateur Chrome, Edge ou un autre navigateur basé sur Chromium, pour le bouton « Essayer sur la carte »
- Un éditeur : Thonny (voir la fiche [Thonny : Prise en main de MicroPython](/ressources/inovmicro-exao/t03-decouverte-thonny)) ou tout autre éditeur MicroPython, Vittascience pour les blocs (voir la fiche [Prendre en main la STeaMi sur l'éditeur Vittascience](/ressources/inovmicro-exao/t05-vittascience)), ou l'Arduino IDE avec la [bibliothèque STeaMi](https://wiki.steami.cc/docs/software/arduino/installation)

<PdfLink href="/pdf/inovmicro-exao/STeaMi_LED.pdf">Télécharger en PDF</PdfLink>

</div>
<img src="/img/ressources/inovmicro-exao/i01-led/icone.png" alt="Faire clignoter une LED" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />
</div>

---

## De quoi parle-t-on ?

Le petit point rouge d'un téléviseur en veille, le voyant d'un chargeur qui passe du rouge au vert quand la batterie est pleine, le clignotant d'une trottinette : ces signaux lumineux sont le plus souvent produits par des **LED**.

Une LED (de l'anglais *light-emitting diode*, « diode électroluminescente ») est un composant électronique qui produit de la lumière quand un courant électrique la traverse. Elle sert à éclairer ou à signaler un état : appareil allumé, réservoir presque vide, batterie chargée.

La STeaMi possède une LED **RVB**, c'est-à-dire capable de briller en rouge, en vert et en bleu. Elle est déjà fixée sur la carte, et un programme peut allumer ou éteindre chaque couleur séparément.

Faire clignoter une LED est souvent le tout premier programme écrit sur une carte électronique. C'est l'équivalent du « Hello World », le programme qui affiche « Bonjour le monde » et par lequel on commence l'apprentissage d'un langage. Il contient déjà l'essentiel : commander un composant, attendre, puis recommencer.

---

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de :

- **Décrire** la structure d'un programme MicroPython simple : imports, initialisation, boucle sans fin.
- **Commander** la LED de la STeaMi depuis un programme.
- **Utiliser** `sleep_ms` pour faire attendre un programme pendant une durée choisie.
- **Modifier** la couleur et la vitesse du clignotement.
- **Expliquer** pourquoi la LED s'éteint quand on arrête le programme.
- **Transposer** le clignotement à un autre usage, comme un feu de circulation.

---

## Étape 1 : Construire

Ici, rien à câbler : la LED RVB est déjà soudée sur la carte.

### Repérer la LED sur la carte

La LED se trouve sur la face avant de la STeaMi.

<figure style={{textAlign: 'center', margin: '1rem auto'}}>
  <img
    src="/img/ressources/inovmicro-exao/i01-led/LED.png"
    alt="Emplacement de la LED RVB sur la carte STeaMi"
    style={{maxWidth: '450px', width: '100%', height: 'auto', borderRadius: '8px', border: '1px solid #eee', boxShadow: '0 2px 8px rgba(0,0,0,0.05)'}}
  />
  <figcaption style={{fontStyle: 'italic', marginTop: '0.5rem'}}>
    La LED RVB sur la face avant de la STeaMi.
  </figcaption>
</figure>

Dans un programme, chaque couleur porte un nom :

| Couleur | Nom dans le programme |
| ------- | --------------------- |
| Rouge   | `Led.RED`             |
| Verte   | `Led.GREEN`           |
| Bleue   | `Led.BLUE`            |

### Brancher la carte

Relier la STeaMi à l'ordinateur avec le câble USB. Pour installer et régler l'éditeur la première fois, suivre la fiche [Thonny : Prise en main de MicroPython](/ressources/inovmicro-exao/t03-decouverte-thonny).

### Premier essai

Ce court programme allume la LED rouge pendant une seconde, puis l'éteint :

```python run
from time import sleep_ms
from steami import Led

led = Led()
led.on(Led.RED)
sleep_ms(1000)
led.off(Led.RED)
```

Remplacer les deux `Led.RED` par `Led.GREEN`, puis relancer : c'est maintenant la couleur verte qui s'allume.

---

## Étape 2 : Programmer

Le programme allume la LED bleue pendant une demi-seconde, l'éteint pendant une demi-seconde, puis recommence sans fin. Les pauses laissent le temps à l'œil de voir chaque changement.

:::info[Essayer ou enregistrer le programme]
Dans l'onglet MicroPython, le bouton « Simuler » lance le programme sur une carte affichée dans la page, sans rien brancher. Le bouton « Essayer sur la carte » exécute le programme MicroPython dans la mémoire de la carte, sans l'enregistrer. Pour qu'il démarre à chaque allumage, l'enregistrer sur la carte sous le nom `main.py` depuis l'éditeur.
:::

<Tabs groupId="langage" defaultValue="micropython">
<TabItem value="blocs" label="Blocs">

<Blocs sample="inovmicro/i01-led" alt="La variable delai reçoit la valeur 500. Puis, dans une boucle sans fin, la LED bleue s'allume, le programme attend delai millisecondes, la LED s'éteint et le programme attend encore delai millisecondes." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/inovmicro/i01-led/main.py simuler consigne="Regarder la LED : elle s'allume en bleu, puis s'éteint, une demi-seconde à chaque fois."
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/inovmicro/i01-led/i01-led.ino
```

<EssayerExemple id="inovmicro/i01-led" source="sample" />

</TabItem>
</Tabs>

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '280px'}}>
  <img src="/img/ressources/inovmicro-exao/i01-led/led-bleue.jpg" alt="STeaMi V1c vue de face, LED de la carte allumée en bleu" style={{width: '100%', height: 'auto'}} />
  <figcaption>La LED d'une STeaMi V1c, au moment où elle est allumée.</figcaption>
</figure>

### Fonctionnement du programme

- **Les imports.** Un import va chercher un outil déjà écrit pour le rendre utilisable dans le programme. `from time import sleep_ms` importe la fonction `sleep_ms`, qui fait attendre le programme pendant un nombre de millisecondes donné. `from steami import Led` importe `Led` depuis la bibliothèque `steami`, qui regroupe les outils de commande des composants de la carte.
- **Le réglage.** `DELAI = 500` fixe la durée de chaque état, allumé ou éteint, à 500 millisecondes. Le nom est écrit en majuscules parce que cette valeur ne change pas pendant le programme. La modifier change la vitesse du clignotement.
- **L'initialisation.** `led = Led()` crée l'objet `led`, qui représente la LED de la carte dans le programme.
- **La boucle.** `while True:` répète sans fin les quatre lignes décalées vers la droite : `led.on(Led.BLUE)` allume la couleur bleue, `sleep_ms(DELAI)` attend, `led.off(Led.BLUE)` l'éteint, et `sleep_ms(DELAI)` attend de nouveau.
- **L'arrêt.** La boucle est placée dans un bloc `try:`. Quand on arrête le programme (Ctrl-C dans l'éditeur), la partie `finally:` s'exécute : `led.off()` éteint toutes les couleurs, pour que la LED ne reste pas allumée.

En Arduino, la fonction `loop()` est répétée automatiquement, sans `while True`. La pause s'écrit `delay(DELAI)` et la couleur `SteamiLed::BLUE`.

---

## Étape 3 : Améliorer

### 1. Faire clignoter les trois couleurs

Pour allumer les couleurs l'une après l'autre, remplacer la boucle `while True:` du programme par celle-ci, en gardant le même décalage sous `try:` :

```python norun
    while True:
        led.on(Led.RED)
        sleep_ms(DELAI)
        led.off(Led.RED)
        led.on(Led.GREEN)
        sleep_ms(DELAI)
        led.off(Led.GREEN)
        led.on(Led.BLUE)
        sleep_ms(DELAI)
        led.off(Led.BLUE)
```

Ce principe d'enchaînement suffit pour programmer un **feu de circulation** : rouge pendant plusieurs secondes, vert pendant plusieurs secondes, et orange pour la transition, en allumant le rouge et le vert en même temps.

### 2. Le projet « temps de réaction »

Pour aller plus loin, réaliser en MicroPython le projet [temps de réaction en une demi-seconde](/ressources/thedexterlab/programmation/programmation-distraction-temps-reaction) : la LED s'allume à un moment imprévisible, et le joueur doit appuyer sur un bouton le plus vite possible. L'objet `Buttons` de la bibliothèque `steami` permet de savoir si le bouton A est enfoncé avec `boutons.is_pressed('A')`.

---

## Aller plus loin

### Pour comprendre

- **[Diode électroluminescente (Wikipédia)](https://fr.wikipedia.org/wiki/Diode_%C3%A9lectroluminescente)** : l'histoire des LED, leur principe physique, leurs différents types et leurs couleurs.
- **[Courant et tension, bases de l'électricité](https://www.codrey.com/dc-circuits/current-and-voltage/)** : un tutoriel pour débutants qui explique ce que sont le courant et la tension et ce qui les distingue (en anglais).
- **[Shuji Nakamura, l'inventeur de la LED bleue](https://fr.wikipedia.org/wiki/Shuji_Nakamura)** : prix Nobel de physique 2014. Les ampoules à LED blanches n'existeraient pas sans la LED bleue : elles en contiennent une, recouverte d'une matière qui transforme une partie du bleu en jaune.

### Pour s'inspirer

- **[Fête des Lumières de Lyon](https://fr.wikipedia.org/wiki/F%C3%AAte_des_lumi%C3%A8res)** : chaque année en décembre, la ville accueille des installations lumineuses dont beaucoup sont commandées par des programmes.
- **[The Bay Lights de Leo Villareal](https://en.wikipedia.org/wiki/The_Bay_Lights)** : 25 000 LED installées sur le Bay Bridge de San Francisco et animées par un programme. Une œuvre d'art à l'échelle d'un pont.
- **[Faire un cube LED de A à Z](https://www.youtube.com/watch?v=ciaFar8nfHc)** (GreatScott!, en anglais) : un projet classique de l'électronique amateur. Des dizaines de LED soudées en trois dimensions sont commandées par quelques broches seulement, grâce au multiplexage : on les allume à tour de rôle, très vite.
- **[Word Clock, l'horloge à mots](https://www.instructables.com/The-Word-Clock-Arduino-version/)** : une grille de LED éclaire des lettres pour écrire l'heure en toutes lettres (« IL EST DIX HEURES VINGT »). Un petit projet qui mêle programmation et design.
- **[Adafruit NeoPixel Überguide](https://learn.adafruit.com/adafruit-neopixel-uberguide)** : les LED RVB adressables WS2812, que l'on relie en chaîne par centaines pour créer bandeaux décoratifs et effets arc-en-ciel. La suite logique quand une seule LED ne suffit plus.

---

_Cette fiche fait partie du projet [I-Novmicro #2 : Action EXAO](/projets/inovmicro-exao). Adaptée du projet [Let's STEAM](/projets/lets-steam) (fiche [`r1as01-led`](/ressources/lets-steam/r1as01-led)) sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
