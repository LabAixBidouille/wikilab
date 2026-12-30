---
id: t05-vittascience
title: "Prendre en main la STeaMi sur l'éditeur Vittascience"
sidebar_label: "Vittascience"
sidebar_position: 5
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import EssayerExemple from '@site/src/components/EssayerExemple';

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2rem', marginBottom: '1.5rem'}}>
<div style={{flex: 1}}>

# Prendre en main la STeaMi sur l'éditeur Vittascience

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--primary">Sciences</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--info">LED</span>
  <span className="badge badge--info">Boutons</span>
  <span className="badge badge--warning">MicroPython</span>
  <span className="badge badge--secondary">Vittascience</span>
  <span className="badge badge--secondary">Arduino</span>
</div>

| Projet        | Durée  | Difficulté | Âge       | Logiciel STeaMi testé |
| ------------- | ------ | ---------- | --------- | --------------------- |
| I-Novmicro #2 | 40 min | Débutant   | 11-99 ans | 0.70.0                |

## Matériel

- 1 carte STeaMi
- 1 câble USB de données (micro-USB pour une STeaMi V1a ou V1b, USB-C pour une V1c). Attention : un câble qui ne sert qu'à charger un téléphone ne fonctionnera pas.
- 1 ordinateur avec le navigateur Chrome, Edge ou un autre navigateur basé sur Chromium, pour le bouton « Essayer sur la carte » et la connexion à Vittascience
- L'éditeur en ligne [Vittascience pour STeaMi](https://vittascience.steami.cc/steami/?mode=mixed) (sans installation ni compte)

</div>

<img src="/img/ressources/inovmicro-exao/t05-vittascience/icone.png" alt="Logo Vittascience" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

## De quoi parle-t-on ?

Au collège ou au lycée, vous avez peut-être déjà assemblé des briques colorées dans [Scratch](https://scratch.mit.edu/) pour animer un personnage, résolu des défis sur [code.org](https://code.org/), ou travaillé sur un ordinateur de classe sur lequel on ne peut installer aucun logiciel.

L'interface en ligne [Vittascience pour STeaMi](https://vittascience.steami.cc/steami/?mode=mixed) répond à ces situations : c'est un **éditeur de programmation** qui fonctionne directement dans le navigateur web, sans installation ni création de compte. Il affiche côte à côte des **blocs** (des instructions visuelles à assembler à la souris) et le code **MicroPython** correspondant (du texte généré en temps réel). Les élèves qui débutent peuvent ainsi programmer en blocs tout en découvrant progressivement le code texte.

Cette fiche montre comment ouvrir l'éditeur, installer ou mettre à jour MicroPython sur la STeaMi si nécessaire, puis écrire et transférer un premier programme qui pilote la LED RGB (rouge, verte, bleue) avec les boutons A et B.

:::info[Composants intégrés, rien à câbler]
La LED RGB et les boutons A et B utilisés dans cette activité sont déjà soudés sur la STeaMi. Aucun montage n'est nécessaire.
:::

---

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de :

- **Expliquer** le principe de la programmation embarquée : un programme écrit sur l'ordinateur est envoyé sur la carte, qui l'exécute ensuite par elle-même.
- **Distinguer** le rôle de l'éditeur (Vittascience), du langage (blocs ou MicroPython) et de la carte (STeaMi).
- **Construire** un premier programme en blocs qui allume la LED RGB selon le bouton appuyé, et **associer** ces blocs au code MicroPython affiché en face.
- **Téléverser** un programme sur la STeaMi pour qu'il démarre à chaque allumage, et **tester** une instruction ponctuelle dans la console interactive (REPL) ou le simulateur.
- **Transposer** cette méthode à d'autres programmes sur la STeaMi ou à un autre éditeur MicroPython (comme Thonny ou VS Code).

---

## Étape 1 : Construire

Dans cette fiche, « construire » consiste à préparer l'environnement logiciel : ouvrir l'éditeur, vérifier que MicroPython est présent sur la carte et repérer les commandes principales de l'interface.

### Ouvrir l'éditeur Vittascience

Ouvrez la version de l'éditeur préparée pour la carte : [Vittascience pour STeaMi](https://vittascience.steami.cc/steami/?mode=mixed). Elle fonctionne directement dans le navigateur, sans installation ni compte.

La communication USB avec la carte utilise les interfaces WebUSB et Web Serial du navigateur : il faut utiliser **Chrome**, **Edge** ou un autre navigateur basé sur Chromium sur un ordinateur. Firefox et Safari ne prennent pas en charge cette connexion.

<figure style={{textAlign: 'center', margin: '1rem auto'}}>
  <img
    src="/img/ressources/inovmicro-exao/t05-vittascience/ligne.png"
    alt="Éditeur en ligne Vittascience pour STeaMi : blocs à gauche, code MicroPython à droite, console en bas"
    style={{maxWidth: '100%', height: 'auto'}}
  />
  <figcaption style={{fontStyle: 'italic', marginTop: '0.5rem'}}>
    L'éditeur Vittascience : les blocs à gauche, le code MicroPython à droite, la console en bas.
  </figcaption>
</figure>

### Installer MicroPython sur la STeaMi

Une STeaMi neuve est en général livrée avec MicroPython déjà installé. Si votre carte est prête, vous pouvez passer directement à la section suivante.

#### Méthode 1 : depuis l'éditeur Vittascience

Au premier téléversement, l'éditeur propose automatiquement d'installer MicroPython si la carte n'en possède pas ou utilise une version ancienne. Vous pouvez aussi lancer cette opération à tout moment en cliquant sur la petite flèche à droite du bouton **Téléverser**, puis sur **Installer MicroPython**.

L'opération dure moins d'une minute. **Ne débranchez pas la carte et ne fermez pas la page** pendant l'installation. Attention : cette mise à jour efface les fichiers déjà enregistrés dans la mémoire interne de la carte, y compris `main.py`.

#### Méthode 2 : sans l'éditeur, par copie sur le lecteur USB

Vous pouvez aussi installer le logiciel de la carte sans passer par Vittascience :

1. **Branchez** la STeaMi en USB avec un câble de données.
2. La carte apparaît comme un lecteur amovible nommé `STEAMI`.
3. **Téléchargez** le fichier `steami-micropython-firmware-vX.Y.Z.hex` depuis la [page des versions MicroPython STeaMi](https://github.com/steamicc/micropython-steami-lib/releases).
4. **Glissez-déposez** ce fichier `.hex` sur le lecteur `STEAMI`. La carte se reprogramme puis redémarre.

**Ne débranchez pas la carte pendant la copie.** Cette installation efface les fichiers déjà enregistrés dans la mémoire interne de la carte, `main.py` compris. Ne déposez jamais un fichier `.py` sur le lecteur `STEAMI` : ce lecteur ne sert qu'à installer le fichier `.hex` de MicroPython.

:::info[Câble incompatible]
Si le lecteur `STEAMI` n'apparaît pas, changez d'abord de câble USB : un câble destiné uniquement à la recharge ne transmet pas les données.
:::

<figure style={{textAlign: 'center', margin: '1rem auto'}}>
  <img
    src="/img/ressources/inovmicro-exao/t03-decouverte-thonny/02-drag-drop-firmware.gif"
    alt="Animation : glisser-déposer du fichier .hex sur le lecteur STEAMI"
    style={{maxWidth: '100%', height: 'auto'}}
  />
  <figcaption style={{fontStyle: 'italic', marginTop: '0.5rem'}}>
    Glisser-déposer du fichier .hex sur le lecteur STEAMI : la carte se reprogramme puis redémarre.
  </figcaption>
</figure>

### Prendre ses repères dans Vittascience

L'interface s'organise autour de trois zones principales :

- **À gauche et à droite** : les blocs et le code MicroPython correspondant. Quand vous assemblez des blocs, le code texte se met à jour en face.
- **En haut** : le bouton **Téléverser** (au centre) envoie le programme sur la carte. La petite flèche à sa droite ouvre un menu contenant **Installer MicroPython** et **Déconnecter** (pour libérer la carte avant d'utiliser un autre outil comme Thonny ou `mpremote`). En haut à droite, le bouton en forme de triangle ouvre le **simulateur**, qui permet de tester un programme sans carte branchée.
- **En bas** : la console regroupe les boutons **REPL** (console interactive MicroPython), **Fichiers** (contenu de la mémoire interne de la carte) et **Graphique** (tracé de valeurs).

---

## Étape 2 : Programmer

Ce premier programme change la couleur de la LED RGB selon le bouton maintenu enfoncé : rouge avec le bouton A, verte avec le bouton B, bleue lorsque A et B sont pressés ensemble, et éteinte lorsqu'aucun bouton n'est appuyé. Lorsque le programme s'arrête, la LED s'éteint proprement.

Le bouton « Essayer sur la carte » exécute le programme MicroPython dans la mémoire de la carte, sans l'enregistrer ; pour qu'il démarre à chaque allumage, il faut l'enregistrer sur la carte sous le nom `main.py` depuis l'éditeur (dans Vittascience, le bouton **Téléverser** effectue cet enregistrement automatiquement).

<Tabs groupId="langage" defaultValue="blocs">
<TabItem value="blocs" label="Blocs">

<Blocs sample="inovmicro/premier-programme" alt="Programme en blocs dans une boucle infinie : lecture des boutons A et B dans les variables a et b, extinction de la LED, puis test si a et b allumer en bleu, sinon si a allumer en rouge, sinon si b allumer en vert, suivi d'une pause de 20 ms." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/inovmicro/premier-programme/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/inovmicro/premier-programme/premier-programme.ino
```

<EssayerExemple id="inovmicro/premier-programme" source="sample" />

</TabItem>
</Tabs>

### Reconstruire le programme en blocs

Pour recréer cet exemple dans Vittascience, assemblez les blocs dans cet ordre :

1. Dans la catégorie **Boucles**, placez un bloc « essayer », avec sa partie « dans tous les cas », puis, dans « essayer », un bloc « répéter tant que » réglé sur « vrai » : il lit l'état des boutons en continu.
2. Dans la catégorie **Entrées/Sorties**, ajoutez la lecture des boutons A et B (stockés dans deux variables `a` et `b`). Le bloc qui éteint la LED est dans la catégorie **Affichage**, sous-catégorie **STeaMi** : placez-le au début de la boucle, puis une seconde fois dans « dans tous les cas », pour éteindre la LED à l'arrêt du programme.
3. Dans la catégorie **Logique**, insérez un bloc « si ... sinon si » pour tester d'abord si A et B sont appuyés ensemble, puis A seul, puis B seul.
4. Dans chaque branche, placez le bloc de la catégorie **Affichage**, sous-catégorie **STeaMi**, qui allume la LED en bleu, en rouge ou en vert, puis ajoutez une pause en fin de boucle. Sa durée, 20 ms, est rangée avant la boucle dans une variable `PAUSE_MS` (catégorie **Variables**).

En observant le panneau de droite dans Vittascience, vous retrouvez le code de l'onglet MicroPython ci-dessus, à quelques détails près : l'éditeur nomme par exemple les objets `steami_led` et `steami_buttons`, et utilise le module `utime`.

### Fonctionnement du programme

1. **Imports et constante** : `sleep_ms` (de `time`) permet de faire une pause en millisecondes, et `Buttons` et `Led` (de la couche `steami`) pilotent les boutons et la LED RGB. `PAUSE_MS = 20` fixe l'attente entre deux tours de boucle.
2. **Initialisation** : `leds = Led()`, `boutons = Buttons()` et `boutons.begin()` préparent les deux composants intégrés.
3. **Arrêt propre (`try` / `finally`)** : la boucle est placée dans un bloc `try`. Si le programme est interrompu (par exemple avec `Ctrl+C` dans la console), le bloc `finally` s'exécute aussitôt et appelle `leds.off()` pour éteindre la LED.
4. **Boucle principale** : à chaque tour de `while True:`, `boutons.is_pressed('A')` et `boutons.is_pressed('B')` renvoient `True` tant que le bouton correspondant est maintenu appuyé. Le programme éteint la LED (`leds.off()`), puis teste `if a and b:` en premier (sinon le test `elif a:` intercepterait l'appui simultané) et allume `Led.BLUE`, `Led.RED` ou `Led.GREEN`. Enfin, `sleep_ms(PAUSE_MS)` évite de solliciter inutilement le processeur.

En Arduino, l'initialisation `boutons.begin()` se place dans `setup()`, la répétition dans `loop()`, et les classes se nomment `SteamiLed` et `SteamiButtons` (avec `isPressed` et `delay`).

:::info[Sous le capot : les broches]
Les classes `Led` et `Buttons` pilotent pour nous les broches `LED_RED`, `LED_GREEN`, `LED_BLUE` (1 = allumée, 0 = éteinte), ainsi que `A_BUTTON` et `B_BUTTON` (1 au repos, 0 quand on appuie, à cause de résistances câblées sur la carte). On peut aussi les piloter directement avec `machine.Pin`.
:::

### Téléverser le programme

1. Cliquez sur **Téléverser** en haut au centre de l'éditeur.
2. Lors de la première connexion, le navigateur demande de choisir le périphérique : sélectionnez **STeaMi CMSIS-DAP** puis validez.
3. En trois secondes environ, Vittascience enregistre le programme dans le fichier `main.py` de la carte et le démarre.

Le programme reste enregistré sur la STeaMi : il redémarre automatiquement à chaque mise sous tension, même sans ordinateur. Pour plus de détails, consultez la page [Téléverser avec les blocs](https://wiki.steami.cc/docs/software/blocs/outils/televerser).

Quand vous avez terminé et souhaitez utiliser un autre éditeur (Thonny ou `mpremote`), cliquez sur la petite flèche à droite de **Téléverser**, puis sur **Déconnecter** afin de libérer la carte.

:::info[Un programme est déjà en cours d'exécution]
Si un programme tourne déjà sur la carte et bloque la console interactive, cliquez dans la zone REPL en bas de l'éditeur et appuyez sur **`Ctrl+C`** pour l'interrompre.
:::

---

## Étape 3 : Améliorer

Une fois ce premier programme fonctionnel, trois pistes permettent d'aller plus loin avec Vittascience.

### Tester du code en direct avec le REPL

Le bouton **REPL**, dans la barre de la console en bas de l'interface, ouvre une console interactive (REPL signifie *Read-Eval-Print Loop* : MicroPython lit une instruction, l'exécute et affiche immédiatement le résultat). C'est un moyen rapide de tester une commande sans modifier votre programme.

Les `>>>` ci-dessous sont l'invite affichée par MicroPython pour indiquer qu'il attend une commande : ne les tapez pas, écrivez seulement ce qui suit.

```python norun
>>> from steami import Buttons, Led
>>> leds = Led()
>>> leds.on(Led.RED)
>>> leds.off()
>>> boutons = Buttons()
>>> boutons.begin()
>>> boutons.is_pressed('A')
False
```

Vous pouvez aussi lister les composants reliés au bus I2C interne de la carte (un bus sur lequel plusieurs capteurs communiquent chacun à leur adresse) :

```python norun
>>> from steami import Steami
>>> [hex(adresse) for adresse in Steami.i2c().scan()]
```

La liste d'adresses renvoyée dépend de la révision de la STeaMi. Sur une V1c, on y lit `0x1e` (magnétomètre), `0x20` (extension d'entrées qui lit le pavé directionnel), `0x29` (capteur de distance), `0x3b` (puce USB de la carte), `0x6b` (accéléromètre et gyroscope), `0x76` (température, humidité, pression), ainsi que `0x55` (jauge) si une batterie est branchée. La page [Communication I2C du wiki STeaMi](https://wiki.steami.cc/docs/software/micropython/communication/i2c) donne la liste par révision.

Raccourcis utiles dans le REPL :

| Raccourci | Effet                                    |
| --------- | ---------------------------------------- |
| `Ctrl+C`  | Interrompre le programme en cours        |
| `Ctrl+D`  | Redémarrage logiciel (relance `main.py`) |
| Flèche ↑  | Rappeler la dernière commande            |

### Suivre l'exécution avec `print()`

Vittascience ne dispose pas de débogueur pas à pas. Pour observer ce que fait le programme pendant qu'il tourne, ajoutez une ligne `print()` dans la boucle `while True:`, juste après la lecture de `a` et `b`, puis regardez la console en bas de l'écran :

```python norun
print('Bouton A :', a, '| Bouton B :', b)
```

La boucle tourne environ 50 fois par seconde : pendant l'essai, remplacez la valeur de `PAUSE_MS` par `500` pour avoir le temps de lire.

### Dépanner les erreurs courantes

La plupart des blocages viennent du câble, de la connexion USB ou d'un programme déjà lancé sur la carte. La page [Dépanner la STeaMi](/ressources/inovmicro-exao/depannage) recense les solutions pour :

- la carte qui n'apparaît pas comme lecteur `STEAMI` (câble de charge seul) ;
- le port série introuvable ou inaccessible (Windows ou Linux) ;
- la console vide après connexion (MicroPython non installé) ;
- le message `Couldn't find the device` (plusieurs cartes branchées) ;
- le message `Device is busy` (programme déjà en cours) ;
- un fichier `main.py` qui redémarre en boucle.

---

## Aller plus loin

### Pour comprendre

- **[L'histoire de MicroPython (Wikipédia)](https://fr.wikipedia.org/wiki/MicroPython)** : lancé en 2013 par Damien George, MicroPython est une version de Python conçue pour les systèmes embarqués, capable de fonctionner sur des cartes dotées de peu de mémoire.
- **[Programmation visuelle par blocs (Wikipédia, en anglais)](https://en.wikipedia.org/wiki/Visual_programming_language)** : de Scratch à Blockly en passant par MakeCode, la programmation par blocs s'est imposée dans l'enseignement depuis les années 2000. Comprendre comment ces blocs sont traduits en code texte éclaire la différence entre représentation graphique et calcul exécuté.
- **[Blockly, le moteur derrière les éditeurs par blocs](https://developers.google.com/blockly)** : bibliothèque libre de Google sur laquelle reposent de nombreux éditeurs par blocs, dont MakeCode, Scratch (en partie) et Vittascience.

### Pour s'inspirer

- **[MOOC FUN : Programmer un objet avec MicroPython](https://www.fun-mooc.fr/fr/cours/programmer-un-objet-avec-micropython/)** : cours en ligne gratuit (licence CC BY-SA) couvrant les bases de MicroPython sur différentes cartes programmables.
- **[Vittascience pour la classe](https://vittascience.com/)** : la plateforme propose également la gestion de classe, des kits pédagogiques et des tutoriels pour préparer une séquence complète.

### Pour approfondir

Documentation technique pour préparer une séance ou répondre aux questions des élèves :

- **[Wiki STeaMi : Vittascience](https://wiki.steami.cc/docs/software/micropython/outils/vittascience)** : présentation de l'éditeur avec la STeaMi.
- **[Wiki STeaMi : Premiers pas](https://wiki.steami.cc/docs/premiers-pas)** : mise en route générale de la carte.
- **[Wiki STeaMi : Matériel](https://wiki.steami.cc/docs/hardware/)** : brochage détaillé et caractéristiques matérielles.
- **[Bibliothèque MicroPython STeaMi](https://github.com/steamicc/micropython-steami-lib)** : code source de la couche `steami` et des pilotes MicroPython de la carte.
- **[Documentation MicroPython](https://docs.micropython.org/)** : référence complète du langage et de ses modules.

---

_Cette fiche fait partie du projet [I-Novmicro #2 : Action EXAO](/projets/inovmicro-exao). Contenu sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr). Informations basées sur la [documentation officielle STeaMi](https://wiki.steami.cc/)._
