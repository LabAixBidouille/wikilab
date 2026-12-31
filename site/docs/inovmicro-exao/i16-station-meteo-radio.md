---
id: i16-station-meteo-radio
title: Créer une station météo à plusieurs cartes
sidebar_label: "16. Créer une station météo à plusieurs cartes"
sidebar_position: 16
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import EssayerExemple from '@site/src/components/EssayerExemple';

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem', marginBottom: '1.5rem'}}>
<div style={{flex: 1}}>
# Créer une station météo à plusieurs cartes

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--primary">Sciences</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--secondary">Vittascience</span>
  <span className="badge badge--warning">MicroPython</span>
  <span className="badge badge--secondary">Arduino</span>
  <span className="badge badge--info">Radio</span>
  <span className="badge badge--info">Capteurs</span>
  <span className="badge badge--info">Écran</span>
</div>

| Projet        | Durée  | Difficulté | Âge       | Logiciel STeaMi        |
| ------------- | ------ | ---------- | --------- | ---------------------- |
| I-Novmicro #2 | 50 min | Avancé     | 11-99 ans | 0.96.1                |

## Matériel et Montage

- 4 cartes STeaMi, une par équipe (2 suffisent pour commencer)
- 1 câble USB de données par carte (micro-USB pour une STeaMi V1a ou V1b, USB-C pour une V1c). Attention : un câble qui ne sert qu'à charger un téléphone ne fonctionnera pas.
- 1 ordinateur par équipe, avec Chrome, Edge ou un autre navigateur basé sur Chromium
- L'éditeur Vittascience pour les blocs (voir la fiche [Prendre en main la STeaMi sur l'éditeur Vittascience](/ressources/inovmicro-exao/t05-vittascience)), ou un éditeur MicroPython ou Arduino
- Des batteries, pour éloigner les cartes de l'ordinateur (facultatif)

</div>
<img src="/img/ressources/inovmicro-exao/i16-station-meteo-radio/icone.png" alt="Des ondes radio" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />
</div>

---

## De quoi parle-t-on ?

Une station météo ne travaille jamais seule : des milliers de stations envoient leurs mesures, et c'est en les réunissant qu'on prévoit le temps.

Dans cette activité, chaque équipe programme une carte. Trois cartes **émettrices** mesurent la température, l'humidité et la pression. Une quatrième carte, la **collectrice**, reçoit les mesures par radio et les affiche ensemble. Aucune équipe ne peut réussir sans les autres !

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '640px'}}>
  <img src="/img/ressources/inovmicro-exao/i16-station-meteo-radio/station.webp" alt="Trois cartes émettrices en haut : la première envoie temp = 21, la deuxième hum = 45, la troisième pres = 1013. En bas, la carte collectrice affiche Station, 21 °C, 1013 hPa et 45 %." style={{width: '100%', height: 'auto'}} />
  <figcaption>Trois cartes mesurent, une seule rassemble.</figcaption>
</figure>

:::info[Une radio née du projet Magnetics]
Le support radio de la STeaMi est issu du projet [Magnetics](/projets/magnetics), financé par le ministère de l'Éducation nationale dans le cadre du dispositif Edu-up.
:::

---

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de :

- **Envoyer** et **recevoir** des mesures par radio.
- **Expliquer** ce que contient un message : un groupe, un nom et une valeur.
- **Répartir** un travail entre plusieurs cartes et se mettre d'accord sur des noms communs.
- **Justifier** une pause au hasard entre deux envois.
- **Chercher** la portée de la radio et la cause d'une panne.

---

## Étape 1 : Construire

Il n'y a rien à câbler : le capteur, l'écran et la radio sont déjà sur la carte. La préparation se fait entre équipes.

### 1. Se répartir les rôles

Formez des groupes de quatre équipes : température, humidité, pression et collectrice. Avec deux cartes seulement, prenez une émettrice et une collectrice.

### 2. Choisir un groupe radio

Choisissez un nombre de 0 à 255, le même pour toutes les cartes de votre station. Les cartes d'un même groupe s'entendent, les autres s'ignorent. Deux stations de la même salle doivent donc prendre deux numéros différents.

### 3. Se mettre d'accord sur les noms

Les mesures s'appellent `temp`, `hum` et `pres`. Écrivez ces noms au tableau : si une équipe envoie `Temp`, avec une majuscule, la collectrice ne la reconnaîtra pas.

---

## Étape 2 : Programmer les émettrices

Une carte émettrice répète trois actions : elle mesure, elle envoie, elle attend. Dans l'éditeur Vittascience, les blocs de radio sont dans la catégorie **Communication**, sous-catégorie **Radio**.

Voici le programme de l'équipe température. Remplacez 1 par le numéro de votre groupe radio.

<Tabs groupId="langage" defaultValue="blocs">
<TabItem value="blocs" label="Blocs">

<Blocs sample="inovmicro/i16-station-emettrice" alt="Programme en blocs de la carte émettrice. Au démarrage : les variables GROUPE, NOM, PAUSE_MIN_MS et PAUSE_MAX_MS reçoivent 1, temp, 4000 et 6000, puis la radio est configurée sur ce groupe et son activité s'affiche à l'écran. En boucle : la température arrondie est rangée dans la variable mesure, affichée à l'écran avec NOM et le nom radio de la carte, puis envoyée par radio sous ce nom. La carte attend ensuite un temps au hasard entre les deux pauses." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/inovmicro/i16-station-emettrice/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/inovmicro/i16-station-emettrice/i16-station-emettrice.ino
```

<EssayerExemple id="inovmicro/i16-station-emettrice" source="sample" />

</TabItem>
</Tabs>

Les trois langages se comprennent : une émettrice programmée en blocs peut parler à une collectrice programmée en Arduino.

### Adapter le programme à son équipe

Les deux autres équipes changent le bloc de mesure et le nom, à l'écran comme dans l'envoi :

| Équipe      | Mesure                | Nom à envoyer | Classe en MicroPython | Classe en Arduino   |
| ----------- | --------------------- | ------------- | --------------------- | ------------------- |
| Température | température (°C)      | `temp`        | `Temperature`         | `SteamiTemperature` |
| Humidité    | humidité relative (%) | `hum`         | `Humidity`            | `SteamiHumidity`    |
| Pression    | pression (hPa)        | `pres`        | `Pressure`            | `SteamiPressure`    |

### Fonctionnement du programme

- **Un message contient trois choses** : un groupe, un nom et une valeur. Le nom dit de quoi on parle : 45, est-ce une température ou une humidité ?

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '640px'}}>
  <img src="/img/ressources/inovmicro-exao/i16-station-meteo-radio/messages.webp" alt="Trois messages : groupe 1, nom temp, valeur 21 ; groupe 1, nom hum, valeur 45 ; groupe 1, nom pres, valeur 1013" style={{width: '100%', height: 'auto'}} />
  <figcaption>Les trois messages de la station.</figcaption>
</figure>

- **L'arrondi** enlève les chiffres après la virgule : le message est plus court et l'affichage plus lisible.
- **La pause au hasard** évite les embouteillages. Un envoi dure moins d'une seconde. Si deux cartes parlent en même temps, un message peut se perdre. Avec des pauses toutes identiques, elles se gêneraient à chaque fois : le hasard les décale.

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '640px'}}>
  <img src="/img/ressources/inovmicro-exao/i16-station-meteo-radio/pauses.webp" alt="Sur une ligne du temps, les envois de température, d'humidité et de pression tombent à des moments différents" style={{width: '100%', height: 'auto'}} />
  <figcaption>Avec des pauses au hasard, les envois se croisent rarement.</figcaption>
</figure>

---

## Étape 3 : Programmer la collectrice

La collectrice ne mesure rien : elle écoute. Elle range chaque valeur reçue dans la bonne variable, puis redessine l'écran.

<Tabs groupId="langage" defaultValue="blocs">
<TabItem value="blocs" label="Blocs">

<Blocs sample="inovmicro/i16-station-collectrice" alt="Programme en blocs de la carte collectrice. Une fonction afficher efface l'écran, puis écrit le titre Station, la température en degrés, la pression en hectopascals et l'humidité en pourcent. Au démarrage : les variables temperature, humidite et pression valent deux tirets, la radio est configurée sur le groupe 1 et la fonction afficher est appelée. En boucle : quand un nom et une valeur arrivent, la valeur est rangée dans temperature si le nom est temp, dans humidite si c'est hum, dans pression si c'est pres, puis l'écran est redessiné." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/inovmicro/i16-station-collectrice/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/inovmicro/i16-station-collectrice/i16-station-collectrice.ino
```

<EssayerExemple id="inovmicro/i16-station-collectrice" source="sample" />

</TabItem>
</Tabs>

### Fonctionnement du programme

- **Trois variables**, `temperature`, `humidite` et `pression`, gardent la dernière mesure de chaque équipe. Elles contiennent deux tirets au départ : on voit ainsi quelle équipe n'a pas encore été entendue.
- **Le nom du message** choisit la variable à modifier. Un nom inconnu ne change rien.
- **La fonction `afficher`** efface l'écran et réécrit les trois mesures. Elle sert au démarrage, puis à chaque message.

:::info[Parler ou écouter, il faut choisir]
Pendant qu'elle envoie un message, une carte n'entend rien. C'est pour cela que la collectrice se contente d'écouter.
:::

---

## Étape 4 : Réunir la station

1. Mettez chaque programme sur sa carte. Pour qu'il démarre seul sur batterie, enregistrez-le sous le nom `main.py`. En Arduino, le programme reste toujours sur la carte.
2. Allumez la collectrice : elle affiche des tirets.
3. Allumez les émettrices une par une. Chaque mesure apparaît en quelques secondes.
4. Soufflez doucement sur le capteur d'une émettrice : la valeur change aussi sur la collectrice.
5. Éloignez une émettrice, passez derrière une porte, puis derrière un mur. À quelle distance les messages n'arrivent-ils plus ?

:::info[Si cela ne marche pas]

- **Rien n'arrive** : vérifiez que le numéro de groupe est le même sur toutes les cartes.
- **Une seule mesure manque** : comparez son nom, lettre par lettre, dans les deux programmes.
- **Les valeurs changent sans raison** : une autre station utilise le même groupe.
- **L'émettrice en MicroPython s'arrête sur une V1a ou une V1b** : il lui manque la bibliothèque de son capteur. Envoyez le programme depuis [python.steami.cc](https://python.steami.cc), qui l'ajoute.

:::

:::info[Mesure et réalité]
La carte chauffe un peu en marchant : la température lue dépasse celle de la pièce d'environ 5 °C sur une STeaMi V1c. Pour comparer deux lieux, ce n'est pas gênant : l'écart est presque le même sur les deux cartes. La fiche [Afficher un thermomètre très lisible](/ressources/inovmicro-exao/i11-thermometre-lisible) montre comment le corriger.
:::

---

## Étape 5 : Améliorer

1. **Repérer une panne** : allumez la LED de la collectrice en rouge si aucun message n'arrive pendant 20 secondes.
2. **Comparer dehors et dedans** : placez une émettrice à l'extérieur, à l'abri de la pluie et du soleil, et une autre dans la classe. Il faut deux noms différents, par exemple `dehors` et `dedans`.
3. **Garder les mesures** : enregistrez chaque message reçu dans un fichier, comme dans la fiche [Collecter des données avec la STeaMi](/ressources/inovmicro-exao/i15-collecter-donnees).

<details>
<summary>Un corrigé pour repérer une panne, en MicroPython</summary>

Ajoutez ces lignes avant la boucle :

```python norun
from time import ticks_diff, ticks_ms

from steami import Led

led = Led()
dernier_message = ticks_ms()
```

Puis, dans la boucle, après la réception :

```python norun
    if recu is not None:
        dernier_message = ticks_ms()
        led.off()
    elif ticks_diff(ticks_ms(), dernier_message) > 20000:
        led.on(Led.RED)
```

</details>

:::info[Notes pour l'enseignant·e]

**Une séance possible de 50 minutes**

- 10 min : répartir les rôles, choisir le groupe radio, écrire les noms au tableau.
- 20 min : programmer chaque carte.
- 10 min : réunir la station et chercher les pannes ensemble.
- 10 min : mesurer la portée, puis comparer les résultats des groupes.

**Et le secret ?** Les messages ne sont pas chiffrés : toute carte réglée sur ce groupe les entend. On n'envoie donc rien de personnel. La fiche [Écouter une conversation radio](/ressources/inovmicro-exao/c05-ecoute) le montre avec une carte espionne.

:::

---

## Aller plus loin

### Pour comprendre

- **[Réseau de capteurs sans fil (Wikipédia)](https://fr.wikipedia.org/wiki/R%C3%A9seau_de_capteurs_sans_fil)** : surveiller une forêt, un volcan ou un pont avec de nombreuses petites cartes.
- **[Hedy Lamarr (Wikipédia)](https://fr.wikipedia.org/wiki/Hedy_Lamarr)** : actrice et inventrice de la radio qui saute de fréquence en fréquence.
- **[Station météorologique (Wikipédia)](https://fr.wikipedia.org/wiki/Station_m%C3%A9t%C3%A9orologique)** : quels instruments, et où les placer ?

### Pour s'inspirer

- **[Envoyer un premier message par radio](/ressources/inovmicro-exao/c03-premier-programme-radio)** : les blocs de radio un par un, pour commencer plus doucement.
- **[Écouteur radio](/ressources/inovmicro-exao/ecouteur-radio)** : voir en direct tous les messages qui circulent dans la salle.
- **[Messages radio](https://wiki.steami.cc/docs/software/blocs/explorer/radio/messages-radio/)** : d'autres exemples, sur le wiki de la carte STeaMi.

---

_Cette fiche fait partie du projet [I-Novmicro #2 : Action EXAO](/projets/inovmicro-exao). Adaptée du projet [Let's STEAM](/projets/lets-steam) (fiche [`r1as16-multicartes`](/ressources/lets-steam/r1as16-multicartes)) sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._

_La première version de cette activité a été écrite avec le projet [Magnetics](/projets/magnetics), financé par le ministère de l'Éducation nationale dans le cadre du dispositif Edu-up._
