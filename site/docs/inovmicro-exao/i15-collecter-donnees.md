---
id: i15-collecter-donnees
title: Collecter des données avec la STeaMi
sidebar_label: "Collecter des données avec la STeaMi"
sidebar_position: 15
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import EssayerExemple from '@site/src/components/EssayerExemple';

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2rem', marginBottom: '1.5rem'}}>
<div style={{flex: 1}}>
# Collecter des données avec la STeaMi

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--primary">Sciences</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--warning">MicroPython</span>
  <span className="badge badge--secondary">Vittascience</span>
  <span className="badge badge--secondary">Arduino</span>
  <span className="badge badge--info">Capteurs</span>
  <span className="badge badge--info">Écran</span>
</div>

| Projet        | Durée  | Difficulté | Âge       | Logiciel STeaMi testé |
| ------------- | ------ | ---------- | --------- | --------------------- |
| I-Novmicro #2 | 50 min | Avancé     | 11-99 ans | 0.71.0                |

## Matériel et Montage

- 1 carte STeaMi
- 1 câble USB de données (micro-USB pour une STeaMi V1a ou V1b, USB-C pour une V1c). Attention : un câble qui ne sert qu'à charger un téléphone ne fonctionnera pas.
- 1 ordinateur avec le navigateur Chrome, Edge ou un autre navigateur basé sur Chromium, pour le bouton « Essayer sur la carte »
- Un éditeur : Thonny (voir la fiche [Thonny : Prise en main de MicroPython](/ressources/inovmicro-exao/t03-decouverte-thonny)) ou tout autre éditeur MicroPython, Vittascience pour les blocs (voir la fiche [Prendre en main la STeaMi sur l'éditeur Vittascience](/ressources/inovmicro-exao/t05-vittascience)), ou l'Arduino IDE avec la [bibliothèque STeaMi](https://wiki.steami.cc/docs/software/arduino/installation)
- Un tableur (LibreOffice Calc, Google Sheets, Microsoft Excel...)

</div>
<img src="/img/ressources/inovmicro-exao/i15-collecter-donnees/icone.png" alt="Collecte de données sur la STeaMi" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />
</div>

---

## De quoi parle-t-on ?

Comment évolue la température d'un réfrigérateur entre deux ouvertures de porte ? La salle de classe est-elle plus chaude le matin ou l'après-midi ? L'humidité monte-t-elle dans une pièce fermée pendant une heure de cours ? Une fenêtre mal isolée laisse-t-elle entrer le froid durant la nuit ? Pour répondre à ces questions, il faut mesurer.

Une mesure isolée ne suffit pas. Un relevé automatique toutes les minutes ou toutes les heures, sur une journée entière, fait apparaître les courbes, les pics et les creux, et permet de décrire par des chiffres ce qui s'est passé. C'est le principe de l'**enregistreur de données** (souvent appelé *datalogger* en anglais) : un appareil qui relève et stocke automatiquement des mesures à intervalles réguliers, sans intervention humaine. Météorologues, climatologues, biologistes ou ingénieurs qualité l'utilisent au quotidien.

La STeaMi possède tout ce qu'il faut pour jouer ce rôle. Elle mesure trois grandeurs (sur la révision V1c, un seul capteur, le BME280, s'en charge) :

- la **température ambiante**, en degrés Celsius (°C) ;
- la **pression atmosphérique**, en hectopascals (hPa) ;
- l'**humidité relative** de l'air, en pourcent (%).

Dans cette activité, vous allez programmer la STeaMi pour écrire ces trois mesures dans un fichier `MESURES.CSV` stocké sur son disque USB intégré, copier ce fichier sur un ordinateur, puis tracer des courbes dans un tableur. Vous suivez ainsi toute la démarche d'une expérience scientifique : poser une question, enregistrer des données, les visualiser et les interpréter.

:::info[Capteurs intégrés, rien à câbler]
Le capteur environnemental, l'écran, les boutons et le disque USB sont déjà soudés sur la STeaMi. Aucun câblage n'est nécessaire.
:::

---

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de :

- **Mener** une expérience scientifique complète : formuler une question, enregistrer des mesures pendant une durée choisie, puis tirer une conclusion à partir d'une courbe.
- **Relever** simultanément trois grandeurs physiques (température, pression atmosphérique et humidité relative) à l'aide de la bibliothèque `steami`.
- **Enregistrer** des mesures au format CSV sur le disque USB de la carte et les copier sur un ordinateur sans logiciel supplémentaire.
- **Importer** un fichier CSV dans un tableur et **construire** un graphique lisible pour repérer des évolutions ou des anomalies.
- **Transposer** cet enregistreur de données à d'autres situations du quotidien, comme le suivi du confort thermique d'une classe ou la comparaison de deux pièces d'un logement.

---

## Étape 1 : Construire

Tous les composants étant intégrés à la carte, cette étape consiste à découvrir les trois briques logicielles utilisées par l'enregistreur : les capteurs, le fichier sur le disque USB et la mesure du temps.

### Lire les capteurs environnementaux

La bibliothèque `steami` fournit une classe par grandeur physique : `Temperature`, `Pressure` et `Humidity`. Après un appel à `begin()`, la méthode `read()` renvoie la valeur mesurée. Vous pouvez tester ces lectures directement sur la carte :

```python run
from steami import Humidity, Pressure, Temperature

thermometre = Temperature()
thermometre.begin()
barometre = Pressure()
barometre.begin()
hygrometre = Humidity()
hygrometre.begin()

print('Température :', round(thermometre.read(), 1), '°C')
print('Pression :', round(barometre.read(), 1), 'hPa')
print('Humidité :', round(hygrometre.read(), 1), '%')
```

### Écrire dans le fichier du disque USB

Lorsque la STeaMi est branchée à un ordinateur, elle présente un lecteur USB nommé **STEAMI** qui contient un unique fichier, ici `MESURES.CSV`. Ce fichier est stocké dans une mémoire flash externe de 8 Mo gérée par le second processeur de la carte (celui du port USB). Comme une ligne de mesure compte environ 20 caractères, la capacité disponible permet d'enregistrer des milliers de relevés sans souci de place. L'écriture prend environ 6 ms par caractère.

Le format [CSV](https://fr.wikipedia.org/wiki/Comma-separated_values) (*Comma-Separated Values*, valeurs séparées par des virgules) est un simple fichier texte reconnu par tous les tableurs : chaque ligne représente une mesure. Malgré son nom, le séparateur n'est pas toujours la virgule : les tableurs réglés en français attendent plutôt le point-virgule, que cette fiche utilise.

En MicroPython, la classe `UsbFile` gère ce fichier :

```python norun
from steami import UsbFile

fichier = UsbFile()
if fichier.set_name('MESURES', 'CSV'):
    if fichier.is_empty():
        fichier.write_line('temps_s;temperature_C;pression_hPa;humidite_pct')
    fichier.write_line('0;23.4;1013.2;48.7')
```

- `fichier.set_name('MESURES', 'CSV')` définit le nom du fichier (8 caractères au plus pour le nom) et renvoie `False` si le disque USB ne répond pas.
- `fichier.is_empty()` indique si le fichier est vide, ce qui permet d'écrire la ligne d'en-tête une seule fois.
- `fichier.write_line(texte)` ajoute une ligne à la fin du fichier, sans effacer les mesures précédentes.
- `fichier.clear()` vide le fichier (moins d'une seconde pour un petit fichier, jusqu'à 20 secondes pour un fichier très volumineux).

:::info[Et la mémoire interne de la carte ?]
En MicroPython, l'instruction `with open('mesures.csv', 'a') as f: f.write('...\n')` écrit dans la mémoire interne de la carte (240 Ko). Il faut alors un logiciel comme Thonny pour récupérer le fichier, et celui-ci est effacé quand on installe un nouveau logiciel sur la carte. Le fichier du disque USB, lui, se lit sans logiciel dédié et reste en place quand on installe un nouveau logiciel. Copiez tout de même vos mesures sur l'ordinateur à la fin de chaque expérience : un appui sur **B** au démarrage suffit à les effacer.
:::

### Mesurer le temps écoulé

Pour dater chaque relevé par rapport au début de l'expérience, on mémorise l'instant du départ avec `ticks_ms()` puis on calcule le temps écoulé en secondes grâce à `ticks_diff()` :

```python norun
from time import ticks_diff, ticks_ms

debut = ticks_ms()
# Plus tard, au moment d'une mesure :
temps_s = ticks_diff(ticks_ms(), debut) // 1000
```

Ce compteur `temps_s` mesure les secondes depuis le premier appui sur le bouton **A** (pauses comprises) pour une expérience de moins de 6 jours.

---

## Étape 2 : Programmer

:::info[Découpage pour une séance de 50 minutes]
La séance couvre les étapes 1 à 3 : découvrir les capteurs et le disque USB, lancer le programme, faire un enregistrement court (quelques minutes en classe), copier le fichier sur l'ordinateur et tracer une première courbe dans un tableur.

L'étape 4 (« Améliorer ») est prévue en prolongement, à réaliser chez soi ou sur plusieurs heures de cours, avec un enregistrement long, la prise en compte de l'échauffement de la carte et l'analyse des courbes.
:::

:::info[Mettre en pause avant de débrancher]
Appuyez toujours sur le bouton **A** pour mettre l'enregistrement en pause (l'écran affiche **A / pour reprendre**) avant de débrancher la carte. Une coupure au milieu d'une écriture laisserait une ligne incomplète dans `MESURES.CSV`.
:::

### Composants utilisés

| Composant               | Nom dans le programme                         | Rôle                                                                            |
| ----------------------- | --------------------------------------------- | ------------------------------------------------------------------------------- |
| Capteur d'environnement | `thermometre`, `barometre`, `hygrometre`      | Température (°C), pression atmosphérique (hPa) et humidité relative (%)         |
| Disque USB (`STEAMI`)   | `fichier`                                     | Écriture des mesures dans `MESURES.CSV`                                         |
| Boutons A et B          | `boutons`                                     | **A** : démarrer, mettre en pause, reprendre ; **B** au démarrage : tout effacer |
| Écran                   | `ecran`                                       | Affichage des valeurs en direct et de l'état de l'enregistrement                |

### Programme

Le programme enregistre la température, la pression et l'humidité toutes les 10 secondes dans le fichier `MESURES.CSV` du disque USB. Le bouton **A** démarre l'enregistrement, le met en pause et le reprend. Pour commencer une nouvelle expérience avec un fichier vierge, maintenez le bouton **B** enfoncé pendant le démarrage de la carte jusqu'à voir **Effacement** à l'écran ; sans appui sur **B**, les nouvelles mesures s'ajoutent à la suite et `temps_s` repart de 0 (copiez donc vos mesures avant d'effacer).

Le bouton « Essayer sur la carte » exécute le programme MicroPython dans la mémoire de la carte, sans l'enregistrer ; pour qu'il démarre à chaque allumage (notamment sur batterie ou sur chargeur secteur), enregistrez-le sur la carte sous le nom `main.py` depuis votre éditeur.

<Tabs groupId="langage" defaultValue="micropython">
<TabItem value="blocs" label="Blocs">

<Blocs sample="inovmicro/i15-collecte-donnees" alt="Blocs Vittascience : au démarrage, prépare le fichier MESURES.CSV sur le disque USB, le vide si le bouton B est maintenu et écrit l'en-tête s'il est vide ; dans la boucle, le bouton A lance ou met en pause l'enregistrement toutes les 10 secondes de la température, de la pression et de l'humidité dans le fichier et sur l'écran." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/inovmicro/i15-collecte-donnees/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/inovmicro/i15-collecte-donnees/i15-collecte-donnees.ino
```

<EssayerExemple id="inovmicro/i15-collecte-donnees" source="sample" />

</TabItem>
</Tabs>

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '280px'}}>
  <img src="/img/ressources/inovmicro-exao/i15-collecter-donnees/i15-mesure.png" alt="Écran rond de la STeaMi V1c : le titre Mesure 1, 25.6 °C au centre, puis 1002.8 hPa et 23.4 % en bas" style={{width: '100%', height: 'auto'}} />
  <figcaption>Ce qu'affiche une STeaMi V1c après la première mesure.</figcaption>
</figure>

### Fonctionnement du programme

- **Préparation du fichier et effacement volontaire** : `fichier.set_name('MESURES', 'CSV')` vérifie que le disque USB répond et stocke le résultat dans `disque_pret`. Si le bouton **B** est maintenu au démarrage (`boutons.is_pressed('B')`), `fichier.clear()` vide le fichier. Si le fichier est vide (`fichier.is_empty()`), la ligne d'en-tête `temps_s;temperature_C;pression_hPa;humidite_pct` est écrite une première fois.
- **Démarrage et pause sans blocage** : la boucle `while disque_pret:` interroge `boutons.was_pressed('A')` toutes les 20 ms (`PAUSE_MS`). L'anti-rebond étant géré par `Buttons`, chaque appui n'est compté qu'une fois et inverse la variable `enregistrement`. À la reprise, `mesure_immediate` passe à `True` pour déclencher un relevé aussitôt. Entre deux mesures, le programme compare `ticks_diff(ticks_ms(), derniere_mesure)` à `INTERVALLE_MS` (10 000 ms), ce qui laisse le bouton **A** réactif à tout moment.
- **Mesure, écriture et affichage** : à chaque échéance, le programme incrémente `numero`, lit `thermometre.read()`, `barometre.read()` et `hygrometre.read()`, formate la ligne avec une décimale par grandeur (`f'{temps_s};{temperature:.1f};{pression:.1f};{humidite:.1f}'`), l'ajoute au fichier par `fichier.write_line(ligne)` et l'affiche dans la console. Les fonctions `afficher_message()` et `afficher_mesure()` préparent l'affichage (`ecran.clear()`, `ecran.title()`, `ecran.value()`, `ecran.subtitle()`) puis le rendent visible avec `ecran.show()`.
- **En Arduino** : le croquis suit exactement la même logique, en utilisant `millis()` à la place de `ticks_ms()`, `dtostrf()` et `snprintf()` pour mettre en forme les nombres décimaux, et `Serial` à 115 200 bauds pour la console série.

:::info[Pourquoi le format CSV ?]
Comme un fichier CSV n'est que du texte, `MESURES.CSV` s'ouvre dans LibreOffice Calc, Microsoft Excel, Google Sheets, Python (`import csv`) ou tout logiciel d'analyse scientifique. De nombreuses stations météorologiques et plateformes de données ouvertes publient leurs relevés dans ce format.
:::

---

## Étape 3 : Récupérer et visualiser les données

Aucun logiciel spécifique n'est nécessaire pour récupérer le fichier.

### 1. Copier le fichier sur l'ordinateur

1. Appuyez sur le bouton **A** pour mettre l'enregistrement en pause.
2. Débranchez le câble USB, et aussi la batterie si elle est branchée (appuyer sur le bouton Reset ne suffit pas).
3. Rebranchez la carte à l'ordinateur.
4. Ouvrez le lecteur USB nommé **STEAMI** dans l'explorateur de fichiers.
5. **Copiez** `MESURES.CSV` sur votre ordinateur avant de l'ouvrir.

Le lecteur **STEAMI** affiche en effet le fichier tel qu'il existait au démarrage du second processeur de la carte. Couper complètement l'alimentation puis rebrancher force ce processeur à redémarrer et à présenter les mesures les plus récentes.

### 2. Ouvrir le fichier dans un tableur

Ouvrez la copie de `MESURES.CSV` dans LibreOffice Calc, Google Sheets ou Microsoft Excel. Dans un tableur configuré en français, importez le fichier en choisissant le **point-virgule** (`;`) comme séparateur de colonnes et le **point** (`.`) comme séparateur décimal : dans LibreOffice Calc, sélectionnez par exemple la langue « Anglais (États-Unis) » dans la fenêtre d'import. Sans ce réglage, un nombre comme `23.4` risque d'être interprété comme du texte ou une date.

Le tableau obtenu comporte quatre colonnes, avec une décimale pour chaque grandeur mesurée :

| temps_s | temperature_C | pression_hPa | humidite_pct |
| ------- | ------------- | ------------ | ------------ |
| 0       | 23.4          | 1013.2       | 48.7         |
| 10      | 23.5          | 1013.1       | 48.9         |
| ...     | ...           | ...          | ...          |

### 3. Tracer un graphique

Sélectionnez les colonnes `temps_s` et `temperature_C`, puis insérez un graphique en courbes. Répétez l'opération pour `pression_hPa` et `humidite_pct` afin d'observer l'évolution de l'environnement sur toute la durée de l'expérience.

---

## Étape 4 : Améliorer

Quatre pistes pour adapter l'enregistreur de données : régler la cadence de mesure, horodater avec l'horloge interne, afficher la courbe en direct et mener une expérience longue.

### 1. Adapter la fréquence aux phénomènes mesurés

Un relevé toutes les 10 secondes convient bien pour vérifier le programme en classe, mais génère trop de lignes pour une expérience longue. Modifiez la constante `INTERVALLE_MS` en haut du programme selon la durée visée :

```python norun
INTERVALLE_MS = 60000    # une mesure par minute (pour une journée de cours)
INTERVALLE_MS = 300000   # une mesure toutes les 5 minutes (pour un week-end)
```

Sur une journée de 8 heures, une mesure par minute représente 480 lignes : une taille confortable pour un tableur, et assez de points pour suivre les variations.

### 2. Horodater avec l'horloge interne

Compter les secondes depuis le départ facilite le calcul d'une durée, mais une date et une heure exactes sont plus lisibles sur un graphique. La STeaMi dispose d'une **horloge temps réel** (`RTC`, pour *Real-Time Clock*) à régler au démarrage du programme :

```python norun
from machine import RTC

rtc = RTC()
# (année, mois, jour, jour de la semaine de 1=lundi à 7=dimanche, heures, minutes, secondes, sous-secondes)
rtc.datetime((2026, 1, 15, 4, 9, 30, 0, 0))
```

Changez ensuite la ligne d'en-tête pour remplacer `temps_s` par `date` :

```python norun
if fichier.is_empty():
    fichier.write_line('date;temperature_C;pression_hPa;humidite_pct')
```

Dans la boucle de mesure, remplacez le calcul de `temps_s` et de `ligne` par :

```python norun
dt = rtc.datetime()
date = f'{dt[0]:04d}-{dt[1]:02d}-{dt[2]:02d} {dt[4]:02d}:{dt[5]:02d}:{dt[6]:02d}'
ligne = f'{date};{temperature:.1f};{pression:.1f};{humidite:.1f}'
```

:::info[Deux précautions avec l'horloge interne]
L'heure réglée dans `RTC` est perdue dès que la carte n'est plus alimentée (par exemple si vous la débranchez pour la déplacer). Pensez aussi à vider `MESURES.CSV` en maintenant **B** au démarrage après avoir changé l'en-tête en `date`, afin de ne pas mélanger deux formats de colonnes dans le même fichier.
:::

### 3. Afficher la courbe en direct sur l'écran

Pour suivre l'évolution de la température sans attendre le transfert sur l'ordinateur, créez une liste `historique = []` avant la boucle `while disque_pret:`, puis remplacez l'appel à `afficher_mesure(...)` dans le bloc de mesure par :

```python norun
historique.append(temperature)
if len(historique) > 20:
    historique.pop(0)

ecran.clear()
ecran.title(f'Mesure {numero}')
ecran.graph(historique, 0, 50)
ecran.show()
```

L'écran trace alors en continu la courbe des 20 dernières températures mesurées, entre 0 et 50 °C.

### 4. Mener une expérience à la maison ou en classe

Choisissez une question précise et lancez un enregistrement sur plusieurs heures (après avoir enregistré le programme sous le nom `main.py` sur la carte) :

- **« Une chambre se rafraîchit-elle vraiment la nuit ? »** : posez la carte sur une table de chevet du soir au matin, avec une mesure toutes les 5 minutes.
- **« Un réfrigérateur garde-t-il une température stable ? »** : placez la STeaMi dans un réfrigérateur pendant une nuit (en la protégeant de la condensation, voir ci-dessous), avec une mesure par minute, et observez les cycles de refroidissement ainsi que les ouvertures de porte.
- **« Comment évolue le confort thermique de la classe au fil de la journée ? »** : installez la carte sur une étagère, mesurez toutes les 5 minutes pendant plusieurs heures, et observez l'augmentation de la température et de l'humidité lorsque la salle est occupée.
- **« Quelle pièce du logement est la plus humide ? »** : enregistrez une heure dans une salle de bain puis une heure dans une cuisine, et comparez les résultats.

:::info[Alimentation et précautions pour une mesure longue]
Une nuit d'enregistrement représente 8 à 10 heures de fonctionnement continu. Trois solutions existent :

- **USB sur ordinateur** : simple à mettre en place, mais mobilise l'ordinateur pendant toute la mesure.
- **USB sur chargeur secteur 5 V** : solution recommandée pour une mesure longue, à condition que le programme soit enregistré sous le nom `main.py` sur la carte.
- **Batterie** : si la carte a une batterie, vérifiez son autonomie sur une mesure courte avant de lancer 8 heures d'enregistrement (l'écran allumé et les capteurs consomment davantage qu'en veille).

Pour une expérience dans un réfrigérateur, glissez la carte dans un sachet plastique ou une boîte fermée : cela la protège de la condensation qui se forme quand l'air chaud et humide de la pièce rencontre la carte froide.
:::

:::info[Mesure et réalité : attention à l'échauffement de la carte]
Les capteurs mesurent l'air juste au-dessus de la carte, pas au centre de la pièce ou de l'appareil étudié. Deux biais sont à prendre en compte :

- **Auto-échauffement** : l'électronique en fonctionnement dégage de la chaleur. Sur la STeaMi V1c, la carte chauffe et indique environ **4,7 °C de plus** que l'air ambiant ; par conséquent, l'humidité relative lue est plus basse que celle de la pièce.
- **Emplacement** : une même pièce peut afficher des températures différentes près d'une fenêtre ou près d'un radiateur ; dans un réfrigérateur, l'air près de la porte se réchauffe davantage qu'au fond.

Pour travailler avec rigueur, comparez la STeaMi à un thermomètre de référence pendant quelques minutes au début de l'expérience, notez l'écart constant et appliquez-le. La fiche [Afficher un thermomètre très lisible](/ressources/inovmicro-exao/i11-thermometre-lisible) explique comment régler ce décalage avec `set_offset()`. Attention : `set_offset()` corrige la température, mais pas l'humidité.

Enfin, un capteur embarqué sert à observer des variations, pas à vérifier la conformité d'un réfrigérateur aux normes de sécurité alimentaire.
:::

:::info[Et la « qualité de l'air » ?]
Température, pression et humidité renseignent sur le confort thermique et donnent des indices indirects d'aération (l'humidité augmente quand des personnes respirent dans une pièce fermée). En revanche, la STeaMi ne mesure ni le CO2, ni les particules fines (PM2,5, PM10), ni les composés organiques volatils (COV). Pour ces grandeurs, il faut des capteurs spécialisés, comme ceux des kits citoyens [sensor.community](https://sensor.community/). Ne concluez donc pas que l'air est sain à partir de ces seules mesures.

Les fiches SteamCity [Mesurer la qualité de l'air en classe](/ressources/steamcity/indoor-air-quality) et [Mesurer la qualité de l'air extérieur](/ressources/steamcity/outdoor-air-quality) complètent cette approche avec des capteurs dédiés.
:::

Une fois les données tracées dans le tableur, décrivez ce que montre la courbe : à quels moments la température monte-t-elle ou descend-elle ? Quelles sont les valeurs minimale et maximale ? Repérez-vous un pic inattendu ?

---

## Aller plus loin

### Pour comprendre

- **[L'enregistreur de données (Wikipédia)](https://fr.wikipedia.org/wiki/Enregistreur_de_donn%C3%A9es)** : histoire et principe des appareils qui relèvent des grandeurs physiques en continu, des carnets de bord maritimes aux capteurs électroniques actuels.
- **[Le format CSV (Wikipédia)](https://fr.wikipedia.org/wiki/Comma-separated_values)** : pourquoi un format texte aussi simple est devenu le standard d'échange de tableaux entre tableurs, langages et logiciels scientifiques depuis les années 1970.
- **[Météo-France (Wikipédia)](https://fr.wikipedia.org/wiki/M%C3%A9t%C3%A9o-France)** : comment un réseau national de stations météorologiques collecte en continu la température, la pression et l'humidité à l'échelle d'un territoire.
- **[Données et contexte (SteamCity)](/ressources/steamcity/donnees-contexte)** : une fiche méthodologique sur l'interprétation des mesures (biais, marge d'erreur, représentativité), utile avant de conclure à partir des courbes de votre enregistreur.

### Pour s'inspirer

- **[Mesurer la qualité de l'air en classe](/ressources/steamcity/indoor-air-quality)** : compléter le suivi du confort thermique avec des capteurs dédiés à la qualité de l'air intérieur (CO2, particules fines, COV).
- **[Mesurer la qualité de l'air extérieur](/ressources/steamcity/outdoor-air-quality)** : étendre la démarche expérimentale aux relevés environnementaux hors de la classe.
- **[Étudier l'isolation des murs et les îlots de fraîcheur](/ressources/steamcity/insulation)** : utiliser l'enregistrement thermique pour comparer l'isolation de bâtiments et les variations de température en ville.
- **[Sensor.community, le réseau citoyen mondial](https://sensor.community/fr/)** : un réseau où des milliers de bénévoles mesurent leur environnement local et partagent leurs relevés en données ouvertes.

---

_Cette fiche fait partie du projet [I-Novmicro #2 : Action EXAO](/projets/inovmicro-exao). Adaptée du projet [Let's STEAM](/projets/lets-steam) (fiche [`r1as15-collecte-donnees`](/ressources/lets-steam/r1as15-collecte-donnees)) sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
