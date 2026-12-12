---
id: t04-vscode
title: "Prendre en main MicroPython avec VS Code"
sidebar_label: "Prendre en main MicroPython avec VS Code"
sidebar_position: 4
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import EssayerExemple from '@site/src/components/EssayerExemple';

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2rem', marginBottom: '1.5rem'}}>
<div style={{flex: 1}}>
# Prendre en main MicroPython avec VS Code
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
  <span className="badge badge--secondary">VS Code</span>
</div>
| Projet        | Durée   | Difficulté | Âge       | Logiciel STeaMi testé |
| ------------- | ------- | ---------- | --------- | --------------------- |
| I-Novmicro #2 | 40 min  | Débutant   | 11-99 ans | 0.70.0                |

## Matériel

- 1 carte STeaMi
- 1 câble USB de données (micro-USB pour une STeaMi V1a ou V1b, USB-C pour une V1c). Attention : un câble qui ne sert qu'à charger un téléphone ne fonctionnera pas.
- 1 ordinateur avec le navigateur Chrome, Edge ou un autre navigateur basé sur Chromium, pour le bouton « Essayer sur la carte »
- [VS Code](https://code.visualstudio.com/) installé (version récente, sous Windows, macOS ou Linux) et Python 3
- Le fichier MicroPython STeaMi (`.hex`), à télécharger depuis les [versions publiées sur GitHub](https://github.com/steamicc/micropython-steami-lib/releases) si la carte n'en est pas déjà équipée
</div>
<img src="/img/ressources/inovmicro-exao/t04-vscode/VSCode.png" alt="Logo VS Code" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />
</div>

---

## De quoi parle-t-on ?

Lorsque vous rédigez un texte dans un traitement de texte, le logiciel souligne les fautes d'orthographe en rouge. Sur un téléphone, le clavier propose la fin du mot dès les premières lettres. Dans un cahier de cours, utiliser des couleurs différentes pour les titres et les définitions aide à relire plus vite. Un **éditeur de code** comme [Visual Studio Code](https://code.visualstudio.com/) (« VS Code ») offre ces mêmes aides, adaptées aux langages informatiques : il colore les mots-clés, signale les fautes de frappe, propose la suite des instructions et intègre un terminal pour lancer les programmes.

VS Code est gratuit et fonctionne sous Windows, macOS et Linux (son code source est libre, comme détaillé en fin de fiche). Avec une extension Python et un outil en ligne de commande, il permet d'écrire du **MicroPython** sur l'ordinateur puis de l'exécuter sur la STeaMi reliée en USB.

Cette fiche présente l'installation de VS Code, sa configuration pour communiquer avec la STeaMi, et un premier programme qui change la couleur de la LED RGB selon le bouton appuyé. D'autres éditeurs fonctionnent avec la STeaMi ([Thonny](/ressources/inovmicro-exao/t03-decouverte-thonny), [Vittascience](/ressources/inovmicro-exao/t05-vittascience)) ; VS Code est un outil polyvalent largement répandu au lycée, dans les formations en ligne et dans le monde professionnel.

:::info[Rien à câbler, tout est déjà sur la carte]
La LED RGB et les boutons A et B utilisés dans cette activité sont déjà soudés sur la STeaMi. Aucun montage n'est nécessaire : il suffit de brancher la carte et de passer au code.
:::

---

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de :

- **Installer** VS Code sur Windows, macOS ou Linux et ajouter l'extension Python (avec Pylance) pour profiter de l'autocomplétion et de la détection d'erreurs.
- **Distinguer** le rôle de MicroPython (le logiciel qui exécute le code sur la carte), de VS Code (l'éditeur sur l'ordinateur) et de `mpremote` (l'outil qui envoie le code à la carte).
- **Exécuter** un premier programme pilotant la LED RGB et les boutons sur la STeaMi depuis le terminal de VS Code, de manière temporaire ou permanente (`main.py`).
- **Utiliser** la console interactive (REPL) pour tester une instruction en direct sur la carte sans écrire de fichier complet.
- **Transposer** cette méthode de travail (éditeur de code et `mpremote`) à d'autres cartes MicroPython, comme un Raspberry Pi Pico ou un ESP32.

---

## Étape 1 : Construire

Dans cette activité, l'étape « Construire » consiste à installer et configurer l'environnement logiciel nécessaire pour programmer la STeaMi depuis l'ordinateur.

### Installer VS Code

Téléchargez et installez Visual Studio Code depuis le [site officiel](https://code.visualstudio.com/) en choisissant la version correspondant à votre système d'exploitation (Windows, macOS ou Linux), puis suivez les instructions à l'écran.

### Installer l'extension Python

À l'installation, VS Code colore déjà les fichiers `.py`, mais il ne comprend pas le code qu'ils contiennent. Deux extensions Microsoft complètent l'édition :

- **Python** (`ms-python.python`) : exécution des programmes sur l'ordinateur et détection des environnements Python installés. VS Code propose d'ailleurs de l'installer dès l'ouverture d'un fichier `.py`.
- **Pylance** : analyse statique, autocomplétion (suggestions automatiques pendant la frappe) et vérification des types. Elle est **installée automatiquement** avec l'extension Python.

Pour les installer, ouvrez le panneau **Extensions** (icône de carrés dans la barre latérale, ou `Ctrl+Shift+X`), recherchez « Python » puis cliquez sur **Install** sur l'extension publiée par Microsoft.

Une fois l'installation terminée, VS Code propose la suite des instructions et signale les erreurs dans les programmes en Python standard. L'autocomplétion sur les modules propres à MicroPython (`machine`, `time.sleep_ms`...) est détaillée à l'Étape 3.

### Configurer VS Code pour la STeaMi

Au premier lancement, VS Code affiche une fenêtre d'accueil semblable à celle-ci :

<figure style={{textAlign: 'center', margin: '1rem auto'}}>
  <img
    src="/img/ressources/inovmicro-exao/t04-vscode/page.png"
    alt="Fenêtre principale de Visual Studio Code au premier démarrage"
    style={{maxWidth: '800px', height: 'auto'}}
  />
  <figcaption style={{fontStyle: 'italic', marginTop: '0.5rem'}}>
    La page d'accueil propose des raccourcis pour ouvrir un dossier et des guides de prise en main de l'interface.
  </figcaption>
</figure>

Cette fiche n'utilise pas d'extension MicroPython : `mpremote` suffit dans le terminal intégré de VS Code. Créez un dossier sur votre ordinateur pour votre projet, ouvrez-le dans VS Code (`File > Open Folder...`), puis créez-y un fichier `projet.py`.

### Installer MicroPython sur la STeaMi

Une carte STeaMi neuve est en général livrée avec MicroPython déjà installé. Si c'est le cas, passez directement à la section suivante.

Sinon, installez MicroPython sur la carte :

1. **Branchez** la STeaMi en USB avec un câble de données.
2. La carte apparaît sur l'ordinateur comme un lecteur USB nommé `STEAMI`.
3. **Téléchargez** le fichier `steami-micropython-firmware-vX.Y.Z.hex` depuis la page des [versions publiées sur GitHub](https://github.com/steamicc/micropython-steami-lib/releases).
4. **Glissez-déposez** ce fichier `.hex` sur le lecteur `STEAMI`.
5. La carte se reprogramme puis **redémarre** avec MicroPython. **Ne débranchez pas la carte pendant la copie.**

<figure style={{textAlign: 'center', margin: '1rem auto'}}>
  <img
    src="/img/ressources/inovmicro-exao/t03-decouverte-thonny/02-drag-drop-firmware.gif"
    alt="Animation : glisser-déposer du fichier .hex sur le disque STEAMI"
    style={{maxWidth: '100%', height: 'auto'}}
  />
  <figcaption style={{fontStyle: 'italic', marginTop: '0.5rem'}}>
    Glisser-déposer du fichier .hex sur le lecteur STEAMI pour installer MicroPython sur la carte.
  </figcaption>
</figure>

:::info[Important avant de copier un fichier `.hex`]
Ne déposez jamais un fichier `.py` sur le lecteur `STEAMI` : ce lecteur ne sert qu'à installer le logiciel de la carte (`.hex`). Par ailleurs, installer ou mettre à jour MicroPython efface tous les fichiers enregistrés dans la mémoire interne de la carte, y compris `main.py`. Pensez à sauvegarder vos programmes sur l'ordinateur avant l'opération.
:::

### Installer `mpremote`

VS Code ne communique pas directement avec la STeaMi : il faut installer `mpremote`, un outil officiel de MicroPython en ligne de commande qui permet d'envoyer des fichiers sur la carte et d'y lancer des programmes. Comme c'est un paquet Python, **Python 3** doit être installé sur l'ordinateur ([python.org/downloads](https://www.python.org/downloads/) ; sur Linux et macOS récents, il est généralement déjà présent).

Ouvrez un terminal (PowerShell sous Windows, Terminal sous macOS ou Linux) et exécutez :

```bash
# Recommandé : pipx isole l'outil et ajoute la commande au PATH automatiquement
pipx install mpremote

# Si pipx n'est pas installé :
# - Windows / macOS : pip install --user pipx && pipx ensurepath
# - Linux (Debian/Ubuntu) : sudo apt install pipx && pipx ensurepath
# - Linux (Fedora) : sudo dnf install pipx && pipx ensurepath
```

:::info[Si `pip install mpremote` renvoie `externally-managed-environment`]
Sur les versions récentes de Debian, Ubuntu, Fedora ou avec Homebrew sur macOS, l'installation globale via `pip install` est bloquée (PEP 668) pour éviter de modifier le Python du système. Utilisez `pipx install mpremote` comme indiqué ci-dessus.
:::

:::info[Poste sans droits administrateur (salle informatique)]
Si `pipx` n'est pas disponible et que vous ne disposez pas des droits administrateur, créez un **environnement virtuel Python** (un dossier isolé contenant ses propres paquets) dans votre espace personnel :

```bash
# Une seule fois, dans le terminal :
python3 -m venv ~/.venvs/mpremote
~/.venvs/mpremote/bin/pip install mpremote

# Exécuter ensuite mpremote par son chemin complet :
~/.venvs/mpremote/bin/mpremote run projet.py

# Ou définir un alias permanent (dans ~/.bashrc ou ~/.zshrc) :
alias mpremote='~/.venvs/mpremote/bin/mpremote'
```

Sous Windows, remplacez `bin` par `Scripts` dans le chemin (par exemple `.venv\Scripts\pip`). L'outil `venv` est inclus dans Python 3 et ne nécessite aucun droit administrateur.
:::

---

## Étape 2 : Programmer

Ce premier programme change la couleur de la LED RGB selon le bouton appuyé : le bouton A l'allume en rouge, le bouton B en vert, et les deux boutons ensemble en bleu. Quand aucun bouton n'est appuyé, la LED reste éteinte ; elle s'éteint également proprement lorsque vous arrêtez le programme.

Copiez le programme MicroPython ci-dessous dans le fichier `projet.py` de votre dossier VS Code. Vous pouvez aussi le tester directement depuis cette page : le bouton « Essayer sur la carte » exécute le programme MicroPython dans la mémoire de la carte, sans l'enregistrer ; pour qu'il démarre à chaque allumage, enregistrez-le sur la carte sous le nom `main.py` depuis l'éditeur (ou via `mpremote`).

<Tabs groupId="langage" defaultValue="micropython">
<TabItem value="blocs" label="Blocs">

<Blocs sample="inovmicro/premier-programme" alt="Programme en blocs Vittascience : dans une boucle infinie, lecture des boutons A et B, extinction de la LED RGB, puis allumage en bleu si A et B sont appuyés, en rouge si seul A est appuyé, en vert si seul B est appuyé, avec une pause de 20 ms et extinction de la LED à l'arrêt." />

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

### Fonctionnement du programme

- `from time import sleep_ms` et `from steami import Buttons, Led` importent la fonction de pause en millisecondes et les deux classes de la couche `steami` qui pilotent la LED et les boutons.
- `leds = Led()` crée l'objet qui commande la LED RGB ; `boutons = Buttons()` suivi de `boutons.begin()` prépare la lecture des boutons.
- Le bloc `try: ... finally: ...` encadre la boucle infinie `while True:`. À chaque passage, `boutons.is_pressed('A')` et `boutons.is_pressed('B')` indiquent si les boutons sont maintenus appuyés.
- `leds.off()` éteint d'abord la LED, puis les conditions `if` / `elif` allument la couleur souhaitée avec `leds.on(Led.BLUE)`, `leds.on(Led.RED)` ou `leds.on(Led.GREEN)`.
- `sleep_ms(PAUSE_MS)` marque une courte pause de 20 ms entre deux vérifications. Lorsque le programme est interrompu (avec `Ctrl+C`), la partie `finally:` exécute `leds.off()` pour ne pas laisser la LED allumée.

En Arduino, la bibliothèque `STeaMi.h` suit la même logique avec `SteamiLed` et `SteamiButtons` : `boutons.begin()` est placé dans `setup()`, la boucle de lecture et `delay(PAUSE_MS)` dans `loop()`.

:::info[Sous le capot : les broches]
Les classes `Led` et `Buttons` pilotent pour nous les broches `LED_RED`, `LED_GREEN`, `LED_BLUE` (1 = allumée, 0 = éteinte), `A_BUTTON` et `B_BUTTON` (1 au repos, 0 quand on appuie, à cause de résistances de la carte) ; on peut aussi les lire directement avec `machine.Pin`.
:::

### Exécuter le programme avec `mpremote`

Ouvrez le terminal intégré de VS Code (`Terminal > New Terminal`, ou `` Ctrl+` ``) dans le dossier qui contient `projet.py`. Deux modes d'exécution existent :

**Exécution temporaire (sans enregistrer sur la carte) :**

```bash
mpremote run projet.py
```

Le programme s'exécute immédiatement, sans être copié dans un fichier de la carte : il disparaît au redémarrage. Pour l'arrêter avant, ouvrez la console avec `mpremote repl` et appuyez sur `Ctrl+C`.

**Installation permanente (démarre à chaque allumage) :**

```bash
mpremote cp projet.py :main.py
mpremote reset
```

Le fichier est copié dans la mémoire interne de la STeaMi sous le nom `main.py`, puis la carte redémarre et le lance automatiquement.

:::info[Un programme empêche l'exécution du nouveau]
Si un programme tourne déjà en boucle sur la STeaMi et bloque `mpremote`, ouvrez la console avec `mpremote repl`, appuyez sur `Ctrl+C` pour interrompre le programme en cours, puis sur `Ctrl+X` (ou `Ctrl+]`) pour quitter la console et libérer la carte.
:::

:::info[Sous Linux : `Permission denied` sur `/dev/ttyACM*`]
Si `mpremote` signale une erreur de permission, ajoutez votre compte utilisateur au groupe `dialout` (procédure détaillée dans la fiche [Dépanner la STeaMi](/ressources/inovmicro-exao/depannage)), puis fermez et rouvrez votre session.
:::

---

## Étape 3 : Améliorer

Une fois le premier programme fonctionnel, voici trois pistes pour mieux exploiter VS Code avec la STeaMi.

### Tester du code en direct avec le REPL

Le **REPL** (*Read-Eval-Print Loop*) est une console interactive qui lit une instruction, l'exécute sur la carte et affiche immédiatement le résultat. C'est très utile pour tester un capteur ou vérifier une commande sans créer de fichier.

Dans le terminal intégré de VS Code, lancez :

```bash
mpremote repl
```

Les `>>>` ci-dessous sont l'invite affichée par MicroPython pour indiquer qu'il attend une commande : ne les tapez pas, écrivez seulement ce qui suit.

```python norun
# Piloter la LED RGB et lire le bouton A
>>> from steami import Buttons, Led
>>> leds = Led()
>>> leds.on(Led.RED)
>>> leds.off()
>>> boutons = Buttons()
>>> boutons.begin()
>>> boutons.is_pressed('A')
False

# Lister les composants du bus I2C interne
>>> from steami import Steami
>>> [hex(adresse) for adresse in Steami.i2c().scan()]
```

La liste d'adresses renvoyée par `scan()` dépend de la révision de la carte. Sur une STeaMi V1c, on y trouve notamment `0x1e` (magnétomètre), `0x20` (extension d'entrées qui lit le pavé directionnel), `0x29` (capteur de distance), `0x3b` (puce USB de la carte), `0x6b` (accéléromètre et gyroscope), `0x76` (température, humidité et pression), ainsi que `0x55` (jauge) si une batterie est branchée. La page [I2C du wiki STeaMi](https://wiki.steami.cc/docs/software/micropython/communication/i2c) détaille la liste par révision.

Raccourcis utiles dans le REPL :

| Raccourci          | Effet |
| ------------------ | ----- |
| `Ctrl+C`           | Interrompre le programme en cours |
| `Ctrl+D`           | Redémarrer MicroPython (relance `main.py`, sans fermer la connexion) |
| `Ctrl+X` / `Ctrl+]` | Quitter le REPL et revenir au terminal |
| Flèche haut (`↑`)  | Rappeler la commande précédente |

### Activer l'autocomplétion sur les modules MicroPython

Avec l'extension Python seule, Pylance connaît la syntaxe Python mais pas les modules propres à MicroPython (`machine.Pin`, `time.sleep_ms`...). Il souligne alors ces imports en jaune et ne propose pas de complétion.

Pour y remédier, installez des **stubs** : ce sont des fichiers de description des fonctions (sans leur code interne) qui indiquent à Pylance ce que contiennent les modules MicroPython. Pour la STeaMi (basée sur un microcontrôleur STM32WB55), il faut installer le paquet `micropython-stm32-stubs`, qui inclut automatiquement les modules de la bibliothèque standard (`micropython-stdlib-stubs`).

La méthode la plus simple consiste à créer un environnement virtuel `.venv` dans le dossier du projet :

```bash
# Dans le dossier du projet, une seule fois (Linux / macOS) :
python3 -m venv .venv
.venv/bin/pip install -U micropython-stm32-stubs

# Sous Windows, le dossier des scripts est .venv\Scripts :
# .venv\Scripts\pip install -U micropython-stm32-stubs
```

VS Code détecte ensuite `.venv` et propose de l'utiliser comme interpréteur Python du projet. Acceptez puis redémarrez VS Code : l'autocomplétion sur `machine` et `time.sleep_ms` s'active. Le dépôt [josverl/micropython-stubs](https://github.com/Josverl/micropython-stubs) propose aussi des paquets pour d'autres cartes (`micropython-rp2-stubs`, `micropython-esp32-stubs`...).

:::info[Limite : pas de stubs publiés pour les modules STeaMi]
Les modules propres à la STeaMi (`steami` et `steami_screen`) ne sont pas publiés sous forme de stubs. Pylance signale donc ces imports comme non résolus. Deux contournements existent :

- **Solution complète** : copier dans un dossier `typings/` du projet les dossiers `lib/steami/steami` et `lib/steami_screen/steami_screen` issus du dépôt [micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib), puis ajouter dans `.vscode/settings.json` :

  ```json
  {
    "python.analysis.extraPaths": ["typings"]
  }
  ```

- **Solution rapide** : ignorer ces soulignements jaunes. L'avertissement est uniquement visuel dans VS Code et n'empêche pas le programme de tourner sur la carte.
:::

### Dépanner les erreurs courantes

La plupart des blocages concernent le matériel ou la connexion série (câble, permissions, programme déjà lancé). Ils sont recensés dans la fiche [Dépanner la STeaMi](/ressources/inovmicro-exao/depannage), qui couvre notamment :

- la carte qui n'apparaît pas comme lecteur `STEAMI` (câble de charge seul) ;
- le port série introuvable ou refusé (Windows / Linux) ;
- la console vide après connexion (MicroPython absent) ;
- `Couldn't find the device` (plusieurs cartes branchées) ou `Device is busy` (programme en cours) ;
- un fichier `main.py` qui bloque ou redémarre en boucle.

---

## Aller plus loin

### Pour comprendre

- **[Visual Studio Code (Wikipédia)](https://fr.wikipedia.org/wiki/Visual_Studio_Code)** : lancé par Microsoft en 2015, son code source (Code-OSS) est sous licence libre MIT, tandis que la distribution officielle ajoute télémétrie et quelques extensions propriétaires sous licence Microsoft (VSCodium en propose une version 100 % libre). L'application repose sur Electron, qui permet d'obtenir la même interface sous Windows, macOS et Linux.
- **[Le Language Server Protocol (Wikipédia)](https://fr.wikipedia.org/wiki/Language_Server_Protocol)** : standardisé avec VS Code en 2016, ce protocole permet à un éditeur de dialoguer avec n'importe quel langage (autocomplétion, détection d'erreurs, renommage) et est aujourd'hui adopté par Neovim, Emacs, Sublime ou IntelliJ.
- **[MicroPython (Wikipédia)](https://fr.wikipedia.org/wiki/MicroPython)** : lancé en 2013 par Damien George, c'est une implémentation de Python conçue pour fonctionner sur des microcontrôleurs disposant de très peu de mémoire.

### Pour s'inspirer

- **[Live Share](https://visualstudio.microsoft.com/services/live-share/)** : extension Microsoft permettant à plusieurs personnes d'éditer le même fichier en temps réel dans VS Code, utile pour s'entraider en classe ou coder en binôme.
- **[Editor war (Wikipédia en anglais)](https://en.wikipedia.org/wiki/Editor_war)** : depuis les années 1980, les développeurs débattent avec humour de leur éditeur favori (historiquement Vim face à Emacs, rejoints ensuite par bien d'autres outils).
- **[GitHub Copilot (Wikipédia)](https://fr.wikipedia.org/wiki/GitHub_Copilot)** : extension qui suggère du code à l'aide d'une intelligence artificielle (accessible aux élèves et enseignant·es via GitHub Education), point de départ intéressant pour discuter en classe d'aide et d'apprentissage.

### Pour approfondir

- **[Wiki STeaMi : Premiers pas](https://wiki.steami.cc/docs/premiers-pas)**
- **[Wiki STeaMi : utiliser `mpremote`](https://wiki.steami.cc/docs/software/micropython/outils/mpremote)**
- **[Dépôt `micropython-steami-lib`](https://github.com/steamicc/micropython-steami-lib)** : code source des modules `steami` et `steami_screen` et téléchargement des versions
- **[Documentation VS Code](https://code.visualstudio.com/docs)**

---

_Cette fiche fait partie du projet [I-Novmicro #2 : Action EXAO](/projets/inovmicro-exao). Contenu sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr). Informations basées sur la [documentation officielle STeaMi](https://wiki.steami.cc/)._
