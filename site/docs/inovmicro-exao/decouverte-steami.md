---
id: decouverte-steami
title: Découvrir la carte STeaMi
sidebar_label: "Découvrir la carte"
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import EssayerExemple from '@site/src/components/EssayerExemple';

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2rem', marginBottom: '1.5rem'}}>

<div style={{flex: 1}}>

# Découvrir la carte STeaMi

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--primary">Sciences</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--warning">MicroPython</span>
  <span className="badge badge--secondary">Vittascience</span>
  <span className="badge badge--secondary">Arduino</span>
</div>

| Projet        | Durée | Difficulté | Âge       | Logiciel STeaMi testé |
| ------------- | ----- | ---------- | --------- | --------------------- |
| I-Novmicro #2 | 1h30  | Débutant   | 11-99 ans | 0.70.0                |

## Matériel

- 1 carte STeaMi
- 1 câble USB de données (micro-USB pour une STeaMi V1a ou V1b, USB-C pour une V1c). Attention : un câble qui ne sert qu'à charger un téléphone ne fonctionnera pas.
- 1 ordinateur avec le navigateur Chrome, Edge ou un autre navigateur basé sur Chromium, pour le bouton « Essayer sur la carte »
- Un accès à Internet pour consulter la documentation en ligne

</div>

<img src="/img/ressources/inovmicro-exao/decouverte-steami/icone.png" alt="Découvrir la carte STeaMi" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

## De quoi parle-t-on ?

Une station météo de salon qui affiche la température et la pression, un télémètre laser de bricolage qui mesure la distance jusqu'à un mur, un bracelet qui compte les pas : tous ces objets associent un petit circuit programmable, des capteurs et un afficheur. Ce domaine s'appelle l'informatique embarquée.

La **STeaMi** est une carte électronique éducative conçue en France pour découvrir l'informatique embarquée, les objets connectés et la mesure scientifique, du collège au lycée. Elle réunit sur un même circuit plusieurs capteurs intégrés, un écran couleur, des boutons, une LED, un buzzer et une liaison radio sans fil.

Cette fiche présente le matériel de la carte (révision V1c), les environnements disponibles pour la programmer, un premier programme fonctionnel et des pistes d'expérimentation. Pour consulter la référence complète, voir la [documentation officielle](https://wiki.steami.cc/).

<img src="/img/ressources/inovmicro-exao/decouverte-steami/16159881_5700395_edited.png" alt="Carte STeaMi" style={{width: '70%', display: 'block', marginLeft: 0, marginRight: 'auto'}} />

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de :

- **Identifier** les principaux composants, capteurs et connecteurs de la carte STeaMi V1c
- **Expliquer** le rôle des deux processeurs et des entrées-sorties de la carte
- **Choisir** un environnement de programmation adapté (blocs, MicroPython ou Arduino)
- **Tester** et **enregistrer** un premier programme qui fait clignoter la LED de la carte
- **Concevoir** l'idée d'un objet connecté ou d'un instrument de mesure en associant plusieurs capteurs et sorties de la carte

---

## Présentation de la carte

### Caractéristiques principales

La STeaMi embarque deux processeurs, chacun ayant un rôle précis :

- un microcontrôleur **STM32WB55RG** (architecture Cortex-M4 à 64 MHz), qui exécute vos programmes et gère la communication sans fil **Bluetooth Low Energy 5.2** (liaison radio à basse consommation) ;
- un second processeur **STM32F103**, qui prend en charge la liaison USB : le lecteur USB nommé `STEAMI`, la console interactive et la programmation.

Un connecteur est prévu pour brancher une batterie rechargeable (LiPo, un élément). La carte intègre le circuit de charge ainsi qu'une jauge permettant de suivre l'état de la batterie lors d'usages autonomes.

<div style={{display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '1.5rem'}}>
  <figure style={{flex: '1 1 300px', margin: 0}}>
    <img src="/img/ressources/inovmicro-exao/decouverte-steami/steami-v1c-recto.webp" alt="STeaMi V1c face avant" style={{width: '100%', height: 'auto'}} />
    <figcaption style={{margin: 0, textAlign: 'center'}}>Face avant (STeaMi V1c)</figcaption>
  </figure>
  <figure style={{flex: '1 1 300px', margin: 0}}>
    <img src="/img/ressources/inovmicro-exao/decouverte-steami/steami-v1c-verso.webp" alt="STeaMi V1c face arrière" style={{width: '100%', height: 'auto'}} />
    <figcaption style={{margin: 0, textAlign: 'center'}}>Face arrière (STeaMi V1c)</figcaption>
  </figure>
</div>

### Les capteurs intégrés

La STeaMi V1c dispose de capteurs soudés directement sur la carte, utilisables sans montage externe :

- **Accéléromètre et gyroscope (ISM330DL)** : mesurent les mouvements, les chocs, l'inclinaison et la vitesse de rotation
- **Magnétomètre (LIS2MDL)** : détecte les champs magnétiques et sert de boussole numérique
- **Capteur de distance par laser (VL53L1X)** : mesure la distance jusqu'à un obstacle à l'aide d'un faisceau laser
- **Capteur de température, d'humidité et de pression (BME280)** : mesure la température ambiante, l'humidité relative et la pression atmosphérique
- **Microphone** : capte les sons, par exemple pour estimer un niveau sonore

La STeaMi V1c ne comporte pas de capteur de lumière intégré : pour mesurer une luminosité, on branche un capteur externe.

Pour consulter le schéma fonctionnel et le repérage détaillé des composants, voir la [documentation matérielle du wiki STeaMi](https://wiki.steami.cc/docs/hardware/).

### Entrées et sorties

En plus de ses capteurs, la carte intègre de quoi interagir directement avec l'utilisateur :

- **Écran rond TFT couleur (240 × 240 pixels)** : affiche du texte, des graphiques, des images ou les mesures des capteurs sans ordinateur
- **LED RGB** : diode lumineuse capable de produire du rouge, du vert, du bleu et leurs mélanges
- **Boutons A, B, MENU et pavé directionnel** : pour déclencher une action ou naviguer dans une interface
- **Buzzer** : petit haut-parleur qui produit des sons et des mélodies simples
- **Bouton Reset** : redémarre la carte

### Connecteurs d'extension

Pour relier des composants ou des modules supplémentaires, la STeaMi V1c propose quatre types de connexions :

- **Connecteur de bord au format micro:bit** : compatible avec de nombreux accessoires conçus pour les cartes micro:bit
- **Pastilles pour pinces crocodile** : pour brancher rapidement des composants simples sans soudure
- **Deux connecteurs Qwiic** : branchement sans soudure de capteurs et modules utilisant le bus I2C (liaison de communication à deux fils)
- **Deux connecteurs Jacdac** : pour raccorder des modules au standard Jacdac

:::info[V1a et V1b : ce qui change]

Il existe trois révisions de la carte : V1a, V1b et V1c. Par rapport à la V1c décrite ci-dessus, les révisions V1a et V1b possèdent un port micro-USB (au lieu de l'USB-C), un écran de 128 × 128 pixels en niveaux de gris, des connecteurs JST PH à la place des connecteurs Qwiic, ainsi qu'un capteur de lumière intégré (APDS-9960) et d'autres capteurs d'environnement. Le détail complet figure sur la page [Révisions matérielles](https://wiki.steami.cc/docs/hardware/revisions).

:::

---

## Premier contact avec la carte

### Étape 1 : Allumer la carte

- Relier la carte STeaMi à l'ordinateur avec un câble USB de données (micro-USB pour une V1a ou une V1b, USB-C pour une V1c).
- La carte s'alimente et apparaît sur l'ordinateur comme un lecteur USB nommé `STEAMI`.
- Une carte neuve est en général livrée avec MicroPython déjà installé.

### Étape 2 : Choisir un environnement de programmation

La STeaMi se programme dans trois environnements, selon le niveau et les objectifs :

- **Blocs avec Vittascience** : programmation visuelle dans le navigateur, sans rien installer, adaptée pour débuter (voir la fiche [Prendre en main la STeaMi sur l'éditeur Vittascience](/ressources/inovmicro-exao/t05-vittascience))
- **MicroPython** : version du langage Python pour microcontrôleurs, recommandée au lycée, dans le navigateur avec STeaMi Python (voir la fiche [Prendre en main la STeaMi sur l'éditeur STeaMi Python](/ressources/inovmicro-exao/t01-editeur-web-steami)), ou avec un logiciel à installer : Thonny (voir la fiche [Thonny : Prise en main de MicroPython](/ressources/inovmicro-exao/t03-decouverte-thonny)) ou VS Code (voir la fiche [VS Code avec la STeaMi](/ressources/inovmicro-exao/t04-vscode))
- **Arduino (C++)** : programmation en C++ avec l'Arduino IDE et la [bibliothèque STeaMi](https://wiki.steami.cc/docs/software/arduino/installation)

### Étape 3 : Écrire un premier programme

Pour vérifier que tout fonctionne, voici un premier programme qui allume la LED bleue de la carte pendant une demi-seconde, l'éteint pendant une demi-seconde et recommence sans fin. Lorsque l'on arrête le programme, la LED s'éteint proprement.

Le bouton « Essayer sur la carte » exécute le programme MicroPython dans la mémoire de la carte, sans l'enregistrer ; pour qu'il démarre à chaque allumage, l'enregistrer sur la carte sous le nom `main.py` depuis l'éditeur.

<Tabs groupId="langage" defaultValue="micropython">
<TabItem value="blocs" label="Blocs">

<Blocs sample="inovmicro/i01-led" alt="Programme en blocs Vittascience : définit une variable delai égale à 500, puis répète sans fin l'allumage de la LED bleue, une pause de 500 millisecondes, l'extinction de la LED bleue et une nouvelle pause de 500 millisecondes. La LED est éteinte à l'arrêt du programme." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/inovmicro/i01-led/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/inovmicro/i01-led/i01-led.ino
```

<EssayerExemple id="inovmicro/i01-led" source="sample" />

</TabItem>
</Tabs>

**Fonctionnement du programme.** Le programme importe la fonction `sleep_ms` et la classe `Led` du module `steami`, définit la durée `DELAI` à `500` ms, puis crée l'objet `led = Led()`. Dans la boucle `while True`, il alterne `led.on(Led.BLUE)` et `led.off(Led.BLUE)` séparés par une pause `sleep_ms(DELAI)`, tandis que la clause `finally` appelle `led.off()` pour éteindre la LED à l'arrêt (Ctrl-C). En Arduino, la fonction `loop()` remplace la boucle `while True`, avec `SteamiLed::BLUE` et `delay(DELAI)`.

Pour aller plus loin avec ce programme et explorer les couleurs de la LED, voir la fiche [Faire clignoter une LED](/ressources/inovmicro-exao/i01-led).

### Étape 4 : Téléverser le programme

Selon l'usage souhaité, deux méthodes existent pour exécuter un programme sur la carte :

- **Essai immédiat** : le bouton « Essayer sur la carte » lance le programme MicroPython directement dans la mémoire de la carte, sans modifier les fichiers enregistrés.
- **Enregistrement permanent** : pour conserver le programme et qu'il démarre automatiquement à chaque mise sous tension, enregistrez-le sur la carte sous le nom `main.py` depuis votre éditeur (Vittascience, Thonny ou VS Code). En Arduino, le téléversement s'effectue directement depuis l'Arduino IDE.

**Attention au lecteur USB `STEAMI` :** on n'y dépose jamais un fichier `.py`. Ce lecteur sert uniquement à installer ou mettre à jour le logiciel MicroPython de la carte (fichier `.hex` téléchargé depuis [les versions de micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib/releases)) ou à copier un programme Arduino compilé (`.hex` ou `.bin`). Ne débranchez pas la carte pendant la copie : elle se reprogramme puis redémarre. Installer MicroPython par cette méthode efface tous les fichiers déjà enregistrés dans la mémoire interne de la carte, `main.py` compris.

:::info[Notes pour l'enseignant·e]

Le bouton « Essayer sur la carte » et l'éditeur web Vittascience permettent aux élèves de démarrer immédiatement sans rien installer sur les postes. Pour enregistrer des programmes MicroPython et utiliser la console interactive, voir les fiches [Thonny : Prise en main de MicroPython](/ressources/inovmicro-exao/t03-decouverte-thonny) et [VS Code avec la STeaMi](/ressources/inovmicro-exao/t04-vscode).

:::

---

## Premières expérimentations

Une fois la LED qui clignote testée, plusieurs fiches permettent de découvrir les autres composants de la carte :

- **Mesurer la lumière ambiante** (avec une photorésistance branchée sur la carte) : voir la fiche [Capteur de lumière en MicroPython](/ressources/inovmicro-exao/i04-capteur-lumiere).
- **Faire sonner le buzzer en code Morse** : voir la fiche [Code Morse avec le buzzer](/ressources/inovmicro-exao/i06-code-morse).
- **Mesurer l'inclinaison de la carte** : voir la fiche [Mesurer l'inclinaison avec l'accéléromètre](/ressources/inovmicro-exao/i09-inclinaison-accelerometre).
- **Afficher du texte sur l'écran** : voir la fiche [Afficher du texte sur l'écran](/ressources/inovmicro-exao/i10-texte-oled).
- **Afficher une mesure de température lisible** : voir la fiche [Construire un thermomètre lisible](/ressources/inovmicro-exao/i11-thermometre-lisible).

En cas de problème (carte qui n'apparaît pas, port série introuvable, console qui reste muette), consulter la fiche [Dépanner la STeaMi](/ressources/inovmicro-exao/depannage).

---

## Aller plus loin

### Pour s'inspirer

Quelques pistes pour amorcer un projet :

- **Station météo** : enregistrer température, humidité et pression sur plusieurs jours (voir la fiche [Collecter des données](/ressources/inovmicro-exao/i15-collecter-donnees))
- **Altimètre** : estimer une altitude à partir de la pression atmosphérique
- **Podomètre** : compter les pas à l'aide de l'accéléromètre
- **Niveau à bulle numérique** : afficher l'inclinaison de la carte
- **Radar de proximité** : déclencher le buzzer lorsqu'un obstacle s'approche du capteur de distance
- **Jeu de réflexes** : utiliser les boutons et l'écran pour mesurer un temps de réaction (voir la fiche [Utiliser les boutons](/ressources/inovmicro-exao/i03-boutons))
- **Transmission sans fil** : envoyer des données de capteur en Bluetooth Low Energy vers un téléphone ou un ordinateur

### Pour approfondir

Documentation technique pour préparer une séquence ou répondre aux questions des élèves :

- **Documentation officielle** : [wiki.steami.cc](https://wiki.steami.cc/)
- **Premiers pas avec la STeaMi** : [wiki.steami.cc/docs/premiers-pas](https://wiki.steami.cc/docs/premiers-pas)
- **Site STeaMi** : [steami.cc](https://steami.cc)
- **Bibliothèque MicroPython STeaMi** : [github.com/steamicc/micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib)
- **Schémas et conception matérielle** : [github.com/steamicc/steami-reference-design](https://github.com/steamicc/steami-reference-design)
- **Documentation MicroPython** : [docs.micropython.org](https://docs.micropython.org/en/latest/)
- **STM32Python** : [stm32python.gitlab.io](https://stm32python.gitlab.io/fr/)

---

*Cette fiche fait partie du projet [I-Novmicro #2 : Action EXAO](/projets/inovmicro-exao). Contenu sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr). Informations basées sur la [documentation officielle STeaMi](https://wiki.steami.cc/).*
