---
id: i11-thermometre-lisible
title: Afficher un thermomètre très lisible
sidebar_label: "11. Thermomètre lisible"
sidebar_position: 11
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import EssayerExemple from '@site/src/components/EssayerExemple';

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2rem', marginBottom: '1.5rem'}}>
<div style={{flex: 1}}>
# Afficher un thermomètre très lisible

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--primary">Sciences</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--info">Écran</span>
  <span className="badge badge--info">Température</span>
  <span className="badge badge--warning">MicroPython</span>
  <span className="badge badge--secondary">Vittascience</span>
  <span className="badge badge--secondary">Arduino</span>
</div>

| Projet        | Durée  | Difficulté    | Âge       | Logiciel STeaMi testé |
| ------------- | ------ | ------------- | --------- | --------------------- |
| I-Novmicro #2 | 20 min | Intermédiaire | 11-99 ans | 0.70.0                |

## Matériel

- 1 carte STeaMi
- 1 câble USB de données (micro-USB pour une STeaMi V1a ou V1b, USB-C pour une V1c). Attention : un câble qui ne sert qu'à charger un téléphone ne fonctionnera pas.
- 1 ordinateur avec le navigateur Chrome, Edge ou un autre navigateur basé sur Chromium, pour le bouton « Essayer sur la carte »
- Un éditeur : Thonny (voir la fiche [Thonny : Prise en main de MicroPython](/ressources/inovmicro-exao/t03-decouverte-thonny)) ou tout autre éditeur MicroPython, Vittascience pour les blocs (voir la fiche [Prendre en main la STeaMi sur l'éditeur Vittascience](/ressources/inovmicro-exao/t05-vittascience)), ou l'Arduino IDE avec la [bibliothèque STeaMi](https://wiki.steami.cc/docs/software/arduino/installation)

</div>
<img src="/img/ressources/inovmicro-exao/i11-thermometre-lisible/icone.png" alt="Thermomètre très lisible sur la STeaMi" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />
</div>

---

## De quoi parle-t-on ?

Un thermomètre médical affiche 37,2 °C en quelques secondes, un réfrigérateur arrête son moteur dès que l'intérieur est assez froid, une station météo indique 25 °C dans le jardin, un four signale que le préchauffage est terminé : dans chacun de ces cas, un composant mesure le chaud ou le froid et le transforme en nombre. Ce composant est un **capteur de température**.

La [**température**](https://fr.wikipedia.org/wiki/Temp%C3%A9rature) rend compte de l'**agitation des molécules** d'un objet ou d'un milieu : plus elles s'agitent, plus la température est élevée. L'eau gèle à 0 °C et bout à 100 °C, le corps humain se maintient autour de 37 °C et une pièce d'habitation se situe généralement entre 18 et 25 °C.

La carte STeaMi intègre un capteur de température (un BME280 sur la révision V1c) ainsi qu'un écran (rond, de 240 × 240 pixels en couleur sur la V1c, ou 128 × 128 pixels en niveaux de gris sur les V1a et V1b). Dans cette activité, vous allez lire la température mesurée par la carte et l'afficher de façon lisible : la valeur en grand au centre, une jauge en arc de cercle autour et un message de confort en bas de l'écran.

:::info[Capteur intégré, aucun câblage]
Le capteur de température est soudé directement sur la carte STeaMi. Aucun montage n'est nécessaire : il suffit de l'interroger depuis le programme.
:::

---

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de :

- **Expliquer** ce que représente la température et citer des objets du quotidien équipés d'un capteur de température (thermomètre médical, réfrigérateur, four, station météo...).
- **Lire** la température fournie par le capteur intégré de la carte et la comparer à un thermomètre de référence.
- **Concevoir** un affichage lisible associant une valeur numérique, une jauge proportionnelle et un message de confort.
- **Corriger** un décalage de mesure dû à l'auto-échauffement de l'électronique.
- **Transposer** ce principe d'affichage à d'autres usages (station météo, surveillance d'aquarium, suivi de serre...).

---

## Étape 1 : Construire

Tout est déjà soudé sur la carte : cette étape consiste à comprendre le fonctionnement du capteur et les commandes d'affichage.

### Comment le capteur mesure la température

À l'intérieur du capteur de température de la carte, une propriété électrique de la puce change avec la température. Le microcontrôleur mesure cette variation et la convertit en degrés Celsius (°C). La carte intègre aussi de quoi mesurer la **pression atmosphérique** en hectopascals (hPa), généralement comprise entre 980 hPa (basse pression) et 1040 hPa (haute pression).

:::info[Température mesurée et température réelle]
Le capteur mesure la température au niveau de sa puce, soudée sur le circuit imprimé de la STeaMi. Comme l'électronique voisine chauffe en fonctionnant (c'est l'**auto-échauffement**), la température affichée dépasse celle de l'air ambiant (d'environ 4,7 °C sur la révision V1c). Dans l'étape 3, vous verrez comment corriger cet écart en comparant la carte à un thermomètre de référence.
:::

### Les éléments d'affichage de l'écran

Avec `Screen`, l'affichage se prépare en trois instructions avant d'être envoyé à l'écran par `ecran.show()` (rien n'apparaît avant cet appel) :

- `ecran.gauge(valeur, 0, 50)` : trace un arc de cercle qui se remplit selon la valeur entre un minimum et un maximum ;
- `ecran.value(21.5, unit='°C', label='Température')` : affiche la valeur en grand au centre, avec son unité et son libellé ;
- `ecran.subtitle('...')` : écrit un commentaire en bas de l'écran.

:::info[Première utilisation de l'écran ?]
Si vous n'avez encore jamais piloté l'écran de la STeaMi, la fiche [Afficher du texte sur l'écran](/ressources/inovmicro-exao/i10-texte-oled) présente son fonctionnement en détail.
:::

### Tester le capteur

Branchez la STeaMi à l'ordinateur avec le câble USB de données, puis exécutez ce court programme pour lire cinq mesures successives. Soufflez doucement sur la carte pendant l'exécution pour observer la température monter :

```python run
from time import sleep_ms
from steami import Temperature

capteur = Temperature()
capteur.begin()

for _ in range(5):
    print('{:.1f} °C'.format(capteur.read()))
    sleep_ms(500)
```

---

## Étape 2 : Programmer

Le programme lit la température toutes les 500 ms et met à jour l'écran. Il dessine d'abord une jauge en arc de cercle graduée de 0 à 50 °C, affiche la valeur arrondie au dixième au centre, puis écrit un message de confort en bas.

Dans l'onglet MicroPython, le bouton « Simuler » lance le programme sur une carte affichée dans la page, sans rien brancher. Le bouton « Essayer sur la carte » exécute le programme MicroPython dans la mémoire de la carte, sans l'enregistrer ; pour qu'il démarre à chaque allumage, enregistrez-le sur la carte sous le nom `main.py` depuis l'éditeur.

### Composants utilisés

| Composant                          | Nom dans le programme | Rôle                                             |
| ---------------------------------- | --------------------- | ------------------------------------------------ |
| Capteur de température de la carte | objet `capteur`       | Lecture de la température en °C                  |
| Écran                              | objet `ecran`         | Affichage de la jauge, de la valeur et du texte  |

### Programme

<Tabs groupId="langage" defaultValue="micropython">
<TabItem value="blocs" label="Blocs">

<Blocs sample="inovmicro/i11-thermometre" alt="Programme en blocs qui définit une fonction confort selon la température, puis répète toutes les 500 ms la lecture du capteur et l'affichage de la jauge de 0 à 50 °C, de la valeur arrondie et du message de confort." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/inovmicro/i11-thermometre/main.py simuler consigne="Faire glisser Température : la jauge et le message changent."
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/inovmicro/i11-thermometre/i11-thermometre.ino
```

<EssayerExemple id="inovmicro/i11-thermometre" source="sample" />

</TabItem>
</Tabs>

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '320px'}}>
  <video src="/img/ressources/inovmicro-exao/i11-thermometre-lisible/i11-thermometre.webm" autoPlay loop muted playsInline aria-label="Écran de la STeaMi V1c : la jauge et la température passent de 14 à 28 degrés, et le message de Trop froid à Un peu chaud" style={{width: '100%', height: 'auto'}} />
  <figcaption>Ce qu'affiche une STeaMi V1c quand la température monte.</figcaption>
</figure>

### Fonctionnement du programme

Le programme s'organise en trois parties :

- **Préparation** : on définit les bornes de la jauge (`TEMP_MIN` et `TEMP_MAX`), les seuils de confort (`SEUIL_FROID`, `SEUIL_FRAIS`, `SEUIL_CONFORT`, `SEUIL_CHAUD`) et la durée d'attente (`PAUSE_MS`). On initialise ensuite l'écran (`ecran = Screen()` puis `ecran.begin()`) et le capteur (`capteur = Temperature()` puis `capteur.begin()`).
- **Fonction `confort(temperature)`** : elle renvoie un message selon la température mesurée : « Trop froid ! » en dessous de 16 °C, « Un peu frais » en dessous de 20 °C, « Confortable » jusqu'à 26 °C, « Un peu chaud » jusqu'à 30 °C et « Trop chaud ! » au-delà.
- **Boucle principale (`while True`)** : deux fois par seconde (`sleep_ms(PAUSE_MS)`), le programme lit la température avec `capteur.read()`, efface l'écran (`ecran.clear()`), trace la jauge (`ecran.gauge()`), écrit la valeur arrondie (`ecran.value()`) et le commentaire (`ecran.subtitle()`), puis rafraîchit l'affichage (`ecran.show()`). Le bloc `try / finally` efface proprement l'écran lorsque vous arrêtez le programme avec `Ctrl-C`.

En Arduino, les objets `SteamiScreen` et `SteamiTemperature` sont initialisés dans `setup()`, la lecture et l'affichage se répètent dans `loop()` avec `delay(PAUSE_MS)`, et `ecran.value()` reçoit explicitement la position `SteamiAt::CENTER`.

:::info[La fonction `confort()` : traduire un nombre en message]
Cette fonction transforme une donnée brute (un nombre) en une information directement compréhensible. Sans elle, l'utilisateur doit se souvenir des seuils de confort ; avec elle, l'état de la pièce se lit d'un coup d'œil, comme sur une application météo ou un indicateur de batterie.
:::

:::info[Ordre d'affichage]
`ecran.gauge()` est appelé avant `ecran.value()` et `ecran.subtitle()` afin que l'arc reste à l'arrière-plan et ne recouvre pas le texte. L'appel à `ecran.show()` en fin de séquence envoie l'ensemble à l'écran.
:::

---

## Étape 3 : Améliorer

Trois pistes pour faire évoluer le thermomètre, à partir du programme MicroPython précédent.

### 1. Corriger le décalage du capteur

À cause de l'auto-échauffement, la carte affiche une température plus élevée que celle de l'air (d'environ 4,7 °C sur la V1c). Laissez la STeaMi allumée quelques minutes pour que sa température se stabilise, comparez son affichage à un **thermomètre de référence**, puis ajoutez la correction juste après `capteur.begin()` :

```python norun
# Exemple : la carte affiche 28,7 °C alors que le thermomètre de référence indique 24,0 °C
capteur.set_offset(24.0 - 28.7)
```

À partir de là, `capteur.read()` renvoie directement la température corrigée.

### 2. Afficher aussi la pression atmosphérique

Pour transformer la STeaMi en mini-station météo, alternez température et pression toutes les 2 secondes. Importez `Pressure` en haut du programme (`from steami import Pressure, Screen, Temperature`), initialisez le capteur après `capteur.begin()` (`barometre = Pressure()` puis `barometre.begin()`), et remplacez la boucle `while True:` par :

```python norun
while True:
    temperature = capteur.read()
    ecran.clear()
    ecran.gauge(temperature, TEMP_MIN, TEMP_MAX)
    ecran.value(round(temperature, 1), unit='°C', label='Température')
    ecran.subtitle(confort(temperature))
    ecran.show()
    sleep_ms(2000)

    pression = barometre.read()
    ecran.clear()
    ecran.gauge(pression, 980, 1040)
    ecran.value(round(pression), unit='hPa', label='Pression')
    ecran.show()
    sleep_ms(2000)
```

### 3. Tracer l'historique des mesures

Plutôt que d'afficher uniquement la valeur instantanée, conservez les 30 dernières mesures dans une liste et tracez leur évolution avec `ecran.graph()`. Remplacez la boucle `while True:` par :

```python norun
HISTORIQUE_MAX = 30
historique = []

while True:
    temperature = capteur.read()
    historique.append(temperature)
    if len(historique) > HISTORIQUE_MAX:
        historique.pop(0)

    ecran.clear()
    ecran.title('Température')
    ecran.graph(historique, TEMP_MIN, TEMP_MAX)
    ecran.show()
    sleep_ms(PAUSE_MS)
```

Sur l'écran couleur de la V1c, vous pouvez aussi changer la couleur de la jauge selon le confort en important `from steami_screen import BLUE, GREEN, RED, YELLOW` et en ajoutant l'argument `color=...` à `ecran.gauge()`.

---

## Aller plus loin

### Pour comprendre

- **[Capteur de température (Wikipédia)](https://fr.wikipedia.org/wiki/Capteur_de_temp%C3%A9rature)** : les différentes familles de capteurs thermiques (thermistance, thermocouple, capteur infrarouge...) et leurs principes physiques.
- **[Pression atmosphérique (Wikipédia)](https://fr.wikipedia.org/wiki/Pression_atmosph%C3%A9rique)** : pourquoi la pression varie généralement entre 980 et 1040 hPa, comment elle accompagne les changements de temps et à quoi sert un baromètre en météorologie.
- **[Effet Joule (Wikipédia)](https://fr.wikipedia.org/wiki/Effet_Joule)** : pourquoi un circuit parcouru par un courant chauffe, et donc pourquoi un capteur soudé sur une carte électronique mesure une température supérieure à celle de l'air ambiant.

### Pour s'inspirer

- **[Wiki STeaMi : Capteurs intégrés](https://wiki.steami.cc/docs/hardware/main-components/sensors)** : présentation des capteurs intégrés à la carte STeaMi et de leurs fiches techniques.
- **[Station météo connectée](https://learn.adafruit.com/wifi-weather-station-with-tft-display)** : un projet Adafruit qui combine température, pression, humidité et affichage graphique.

---

_Cette fiche fait partie du projet [I-Novmicro #2 : Action EXAO](/projets/inovmicro-exao). Adaptée du projet [Let's STEAM](/projets/lets-steam) (fiche [`r1as11-thermometre`](/ressources/lets-steam/r1as11-thermometre)) sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
