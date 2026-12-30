---
id: i04-capteur-lumiere
title: Mesurer la lumière ambiante
sidebar_label: "4. Mesurer la lumière"
sidebar_position: 11
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import EssayerExemple from '@site/src/components/EssayerExemple';

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2rem', marginBottom: '1.5rem'}}>
<div style={{flex: 1}}>
# Mesurer la lumière ambiante

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--primary">Sciences</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--info">Photorésistance</span>
  <span className="badge badge--info">LED</span>
  <span className="badge badge--warning">MicroPython</span>
  <span className="badge badge--secondary">Vittascience</span>
  <span className="badge badge--secondary">Arduino</span>
</div>

| Projet        | Durée  | Difficulté | Âge       | Logiciel STeaMi testé |
| ------------- | ------ | ---------- | --------- | --------------------- |
| I-Novmicro #2 | 35 min | Débutant   | 11-99 ans | 0.70.0                |

## Matériel

- 1 carte STeaMi
- 1 câble USB de données (micro-USB pour une STeaMi V1a ou V1b, USB-C pour une V1c). Attention : un câble qui ne sert qu'à charger un téléphone ne fonctionnera pas.
- 1 ordinateur avec le navigateur Chrome, Edge ou un autre navigateur basé sur Chromium, pour le bouton « Essayer sur la carte »
- Un éditeur : Thonny (voir la fiche [Thonny : Prise en main de MicroPython](/ressources/inovmicro-exao/t03-decouverte-thonny)) ou tout autre éditeur MicroPython, Vittascience pour les blocs (voir la fiche [Prendre en main la STeaMi sur l'éditeur Vittascience](/ressources/inovmicro-exao/t05-vittascience)), ou l'Arduino IDE avec la [bibliothèque STeaMi](https://wiki.steami.cc/docs/software/arduino/installation)
- 1 plaque d'essai (breadboard)
- 1 adaptateur pour le connecteur Edge
- 1 photorésistance (LDR)
- 1 résistance de 10 kΩ (anneaux marron, noir, orange, or)
- Des fils de connexion

</div>
<img src="/img/ressources/inovmicro-exao/i04-capteur-lumiere/icone.png" alt="Mesurer la lumière ambiante avec la STeaMi" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />
</div>

---

## De quoi parle-t-on ?

Lorsque vous passez d'une pièce sombre au plein soleil, l'écran de votre téléphone augmente automatiquement sa luminosité. Le soir, les lampadaires d'une rue s'allument d'eux-mêmes quand le jour baisse, et les phares d'une voiture s'enclenchent dès l'entrée dans un tunnel.

Dans tous ces objets, un composant électronique transforme la lumière reçue en un signal électrique que la carte peut mesurer. Dans cette activité, vous utilisez une **photorésistance** (souvent abrégée **LDR**, pour _Light-Dependent Resistor_) : sa résistance électrique diminue quand la lumière augmente. En la reliant à la carte STeaMi avec une résistance fixe, vous mesurez la luminosité ambiante, vous suivez ses variations dans le temps et vous commandez la LED couleur de la carte selon un seuil.

---

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de :

- **Monter** un diviseur de tension composé d'une photorésistance et d'une résistance de 10 kΩ sur une plaque d'essai.
- **Expliquer** la différence entre un capteur analogique et un capteur numérique.
- **Lire** une entrée analogique sur la carte STeaMi et observer l'évolution d'une grandeur physique dans le temps.
- **Piloter** la LED RVB de la carte comme indicateur visuel d'un seuil de luminosité.
- **Transposer** le principe d'une détection par seuil à un autre usage, comme une veilleuse automatique ou un éclairage déclenché à la tombée de la nuit.

---

## Étape 1 : Construire

### 1. Monter le circuit sur la plaque d'essai

Une photorésistance n'a pas de sens de branchement, pas plus que la résistance fixe de 10 kΩ. Si vous utilisez une plaque d'essai pour la première fois, consultez la fiche [Construire un premier circuit sur breadboard](/ressources/inovmicro-exao/i02-premier-circuit-breadboard).

Réalisez le montage carte débranchée :

1. Insérer la STeaMi dans l'adaptateur du connecteur Edge.
2. Placer la photorésistance sur la plaque d'essai : relier une de ses pattes à la broche **3V3** de l'adaptateur et l'autre à la broche **P3**.
3. Placer la résistance de **10 kΩ** (anneaux marron, noir, orange, or) entre la broche **P3** et la broche **GND**.
4. Vérifier les connexions avant de brancher le câble USB à l'ordinateur. Ne jamais appliquer une tension supérieure à **3,3 V** sur la broche **P3**.

Ce montage forme un **diviseur de tension** (détaillé dans la fiche [Contrôler avec un potentiomètre](/ressources/inovmicro-exao/i05-potentiometre)). Quand la lumière augmente, la résistance de la photorésistance diminue et la tension sur **P3** monte ; dans l'obscurité, la tension sur **P3** baisse.

| Broche | Rôle dans le montage | Plage de mesure |
| ------ | -------------------- | --------------- |
| 3V3    | Alimentation 3,3 V (une patte de la photorésistance) | 3,3 V |
| P3     | Entrée analogique (point commun entre les deux composants) | 0 à 65535 |
| GND    | Masse 0 V (autre patte de la résistance de 10 kΩ) | 0 V |

:::info[Capteur analogique et capteur numérique]

Une photorésistance est un **capteur analogique** : le circuit produit une tension continue entre 0 V et 3,3 V sur la broche **P3**. Un convertisseur analogique-numérique intégré à la STeaMi mesure cette tension et la transforme en un nombre entier compris entre **0** et **65535**.

À l'inverse, un **capteur numérique** effectue lui-même la mesure et la conversion, puis transmet directement un nombre à la carte.

:::

### 2. Vérifier que le montage répond

Une fois la STeaMi reliée à l'ordinateur, vous pouvez tester le circuit en exécutant ce court script dans votre éditeur MicroPython : il affiche dix mesures successives, espacées de 300 ms. Passez la main au-dessus de la photorésistance pendant l'exécution pour vérifier que les nombres diminuent.

```python norun
from time import sleep_ms

from machine import ADC, Pin

capteur = ADC(Pin('P3'))
for _ in range(10):
    print(capteur.read_u16())
    sleep_ms(300)
```

### 3. Observer les variations

Après avoir lancé le programme complet de l'[Étape 2 : Programmer](#étape-2--programmer), testez plusieurs conditions :

- Couvrir la photorésistance avec la main : la valeur affichée chute et la LED devient rouge.
- Approcher le montage d'une fenêtre ou d'une lampe : la valeur augmente et la LED passe au vert.
- Diriger la lampe d'un téléphone vers la photorésistance : la valeur grimpe nettement au-dessus du seuil.

:::info[Tracer un graphique dans Thonny]

Si vous utilisez Thonny, ouvrez **le traceur de variables de Thonny** via le menu **Affichage > Grapheur**. Une courbe apparaît à côté de la console et trace en temps réel les nombres affichés par `print()`. Vous observez ainsi comment la lumière varie lorsque vous approchez ou éloignez un objet de la photorésistance.

:::

---

## Étape 2 : Programmer

Ce programme lit la luminosité mesurée sur la broche **P3** toutes les 500 millisecondes et affiche le résultat dans la console. Si la valeur dépasse `SEUIL_CLAIR`, la LED RVB de la carte s'allume en vert ; sinon, elle s'allume en rouge. À l'arrêt du programme, la LED s'éteint automatiquement.

Le bouton « Essayer sur la carte » exécute le programme MicroPython dans la mémoire de la carte, sans l'enregistrer ; pour qu'il démarre à chaque allumage, enregistrez-le sur la carte sous le nom `main.py` depuis l'éditeur.

<Tabs groupId="langage" defaultValue="micropython">
<TabItem value="blocs" label="Blocs">

<Blocs sample="inovmicro/i04-capteur-lumiere" alt="Programme en blocs Vittascience qui fixe SEUIL_CLAIR à 30000, lit la valeur analogique sur la broche P3 convertie entre 0 et 65535 et l'affiche dans la console toutes les 500 ms. La LED de la STeaMi s'allume en vert au-dessus du seuil et en rouge en dessous, puis s'éteint à l'arrêt." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/inovmicro/i04-capteur-lumiere/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/inovmicro/i04-capteur-lumiere/i04-capteur-lumiere.ino
```

<EssayerExemple id="inovmicro/i04-capteur-lumiere" source="sample" />

</TabItem>
</Tabs>

### Fonctionnement du programme

- `capteur = ADC(Pin('P3'))` prépare la broche `P3` en entrée analogique, et `leds = Led()` donne accès à la LED RVB de la carte.
- `SEUIL_CLAIR = 30000` et `PAUSE_MS = 500` regroupent en début de fichier les deux réglages principaux : le seuil de basculement et le temps entre deux mesures.
- Dans la boucle `while True`, `lumiere = capteur.read_u16()` lit la tension présente sur `P3` sous la forme d'un entier entre 0 et 65535, puis `print(lumiere)` l'écrit dans la console.
- La condition `if lumiere > SEUIL_CLAIR:` commence par éteindre la LED avec `leds.off()`, puis allume le vert (`Led.GREEN`) s'il fait clair ou le rouge (`Led.RED`) s'il fait sombre. `sleep_ms(PAUSE_MS)` marque une pause d'une demi-seconde avant la mesure suivante.
- La structure `try: ... finally:` garantit que `leds.off()` s'exécute quand vous interrompez le programme (Ctrl-C dans l'éditeur).

En **Blocs**, la durée de 500 ms s'écrit directement dans le bloc d'attente, sans `PAUSE_MS`. Le bloc de lecture donne une valeur entre 0 et 4095 ; le programme la ramène à l'échelle de 0 à 65535, pour garder le même seuil `SEUIL_CLAIR`.

En Arduino, `analogReadResolution(16)` règle également la lecture de `analogRead(BROCHE_CAPTEUR)` entre 0 et 65535, et la mesure s'affiche dans le moniteur série à 115200 bauds avec `Serial.println(lumiere)`.

:::info[Plage de valeurs]

`read_u16()` renvoie un nombre entier sur 16 bits, de **0** (0 V, obscurité) à **65535** (3,3 V, lumière très forte). En pratique, les valeurs dépendent de l'éclairage de la pièce et de votre photorésistance : il faut souvent ajuster `SEUIL_CLAIR` d'après vos propres mesures. Sans montage relié à P3, la valeur varie au hasard sans provoquer d'erreur.

:::

---

## Étape 3 : Améliorer

Trois pistes pour faire évoluer le programme.

### 1. Régler le seuil par deux mesures

La valeur `SEUIL_CLAIR = 30000` ne convient pas à toutes les salles. Pour choisir un seuil adapté à votre environnement :

1. Lancez le programme et placez la photorésistance dans la situation « sombre » voulue (par exemple recouverte de la main), puis notez la valeur affichée.
2. Revenez à la situation « claire » (éclairage normal de la pièce) et notez la nouvelle valeur.
3. Calculez la moyenne des deux nombres et reportez-la dans `SEUIL_CLAIR`. Par exemple, entre 12000 et 42000, choisissez `SEUIL_CLAIR = 27000`.

### 2. Convertir la mesure en pourcentage

Un nombre entre 0 et 65535 parle peu au premier coup d'œil. En relevant un minimum dans le noir (`VAL_MIN`) et un maximum sous une lampe (`VAL_MAX`), vous pouvez convertir la lecture en pourcentage, borné entre 0 % et 100 %.

Ajoutez vos deux bornes juste sous `PAUSE_MS = 500` :

```python norun
VAL_MIN = 8000
VAL_MAX = 55000
```

Remplacez ensuite la ligne `print(lumiere)` dans la boucle `while True` par ces trois lignes (en conservant l'indentation) :

```python norun
pourcentage = int((lumiere - VAL_MIN) * 100 / (VAL_MAX - VAL_MIN))
pourcentage = max(0, min(100, pourcentage))
print(pourcentage, '%')
```

### 3. Créer une veilleuse ou un indicateur à trois niveaux

Pour transformer le montage en **veilleuse automatique** qui ne s'allume que dans le noir, retirez simplement `leds.on(Led.GREEN)` dans le bloc `if lumiere > SEUIL_CLAIR:` : la LED reste éteinte tant qu'il fait clair et s'allume dès que la lumière baisse.

Vous pouvez aussi distinguer trois niveaux d'éclairement à l'aide de deux seuils. Définissez `SEUIL_SOMBRE = 15000` et `SEUIL_CLAIR = 40000` en haut du fichier, puis remplacez le bloc `if ... else:` dans la boucle `while True` par (en conservant l'indentation) :

```python norun
leds.off()
if lumiere < SEUIL_SOMBRE:
    leds.on(Led.RED)
elif lumiere < SEUIL_CLAIR:
    leds.on(Led.BLUE)
else:
    leds.on(Led.GREEN)
```

---

## Aller plus loin

### Pour comprendre

- **[Photorésistance (Wikipédia)](https://fr.wikipedia.org/wiki/Photor%C3%A9sistance)** : le composant utilisé dans cette fiche et la manière dont sa résistance électrique varie avec l'éclairement.
- **[Effet photoélectrique (Wikipédia)](https://fr.wikipedia.org/wiki/Effet_photo%C3%A9lectrique)** : comment la lumière agit sur les électrons d'un matériau (une photorésistance fonctionne grâce à l'effet photoélectrique interne, appelé photoconductivité). C'est l'explication publiée par Albert Einstein en 1905 qui lui a valu le prix Nobel de physique en 1921, et non la relativité comme on le croit souvent.
- **[L'œil humain (Wikipédia)](https://fr.wikipedia.org/wiki/%C5%92il_humain)** : notre œil est un capteur de lumière biologique doté de deux types de cellules sensibles à la lumière : les cônes pour les couleurs et les bâtonnets pour la vision en faible luminosité.

### Pour s'inspirer

- **[Spectromètre (Wikipédia)](https://fr.wikipedia.org/wiki/Spectrom%C3%A8tre)** : un instrument qui sépare la lumière en couleurs et mesure l'intensité de chacune, pour analyser la pollution de l'eau, identifier des matériaux ou étudier la chlorophylle des plantes.
- **[Éclairage public (Wikipédia)](https://fr.wikipedia.org/wiki/%C3%89clairage_public)** : réduire ou éteindre les lampadaires quand la rue est vide, pour économiser l'énergie et limiter la pollution lumineuse.
- **[Photographier la Voie Lactée](https://www.lemonde.fr/blog/autourduciel/2020/05/22/photographier-la-voie-lactee-en-pause-longue/)** : avec des poses de plusieurs secondes ou minutes, un capteur photo accumule une lumière très faible et révèle des galaxies invisibles à l'œil nu.
- **[Sextant (Wikipédia)](https://fr.wikipedia.org/wiki/Sextant)** : avant le GPS, les marins se repéraient en mesurant l'angle entre un astre et l'horizon.

_Cette fiche fait partie du projet [I-Novmicro #2 : Action EXAO](/projets/inovmicro-exao). Adaptée du projet [Let's STEAM](/projets/lets-steam) (fiche [`r1as04-capteur-lumiere`](/ressources/lets-steam/r1as04-capteur-lumiere)) sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
