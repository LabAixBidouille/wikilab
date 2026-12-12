---
id: t03-decouverte-thonny
title: "Prendre en main MicroPython avec Thonny"
sidebar_label: "Prendre en main MicroPython avec Thonny"
sidebar_position: 3
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import EssayerExemple from '@site/src/components/EssayerExemple';

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2rem', marginBottom: '1.5rem'}}>
<div style={{flex: 1}}>
# Prendre en main MicroPython avec Thonny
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
  <span className="badge badge--secondary">Thonny</span>
</div>

| Projet        | Durée   | Difficulté | Âge       | Logiciel STeaMi testé |
| ------------- | ------- | ---------- | --------- | --------------------- |
| I-Novmicro #2 | 40 min  | Débutant   | 11-99 ans | 0.70.0                |

## Matériel

- 1 carte STeaMi
- 1 câble USB de données (micro-USB pour une STeaMi V1a ou V1b, USB-C pour une V1c). Attention : un câble qui ne sert qu'à charger un téléphone ne fonctionnera pas.
- 1 ordinateur avec le navigateur Chrome, Edge ou un autre navigateur basé sur Chromium, pour le bouton « Essayer sur la carte »
- [Thonny](https://thonny.org/) installé (version 4.x ou supérieure)
- Le fichier `.hex` de MicroPython pour la STeaMi ([dernière version](https://github.com/steamicc/micropython-steami-lib/releases)), si MicroPython n'est pas encore installé sur la carte

</div>
<img src="/img/ressources/inovmicro-exao/t03-decouverte-thonny/Thonny.png" alt="Logo Thonny" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />
</div>

---

## De quoi parle-t-on ?

Une lampe de bureau change de couleur quand on appuie sur un bouton, un minuteur de cuisine sonne à la fin du décompte, une station météo affiche la température dès qu'on la branche. Ces objets du quotidien contiennent un **microcontrôleur**, un petit ordinateur tenant dans une seule puce, qui exécute son programme sans rester relié à un autre ordinateur.

Pour écrire ce programme puis l'envoyer à la carte STeaMi, on utilise un éditeur de code sur ordinateur et un langage compris par la carte. **MicroPython** est une version du langage Python adaptée aux cartes électroniques. **Thonny** est un éditeur gratuit et utilisable hors ligne, conçu pour l'apprentissage : il permet d'écrire des programmes, de les exécuter sur la STeaMi et de dialoguer en direct avec elle dans une console interactive appelée **REPL** (*Read-Eval-Print Loop*, une boucle qui lit une commande, l'exécute et affiche aussitôt la réponse).

Cette fiche guide la mise en place complète : installation de Thonny, installation de MicroPython sur la carte si nécessaire, configuration de la liaison entre les deux, puis premier programme pilotant la **LED RGB** (une diode lumineuse rouge, verte et bleue) avec les **boutons A et B**. Thonny est bien adapté aux salles informatiques équipées de postes fixes ; sur des ordinateurs verrouillés ou sans installation possible, privilégiez **Vittascience** en ligne. Tout autre éditeur compatible MicroPython (Mu, VS Code, Vittascience, `mpremote`, etc.) permet de programmer la STeaMi de la même manière.

---

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de :

- **Expliquer** le rôle de l'éditeur (Thonny), du langage (MicroPython) et de la carte (STeaMi) dans la programmation d'un objet électronique.
- **Installer** Thonny et MicroPython sur la STeaMi, puis **configurer** la connexion entre l'ordinateur et la carte.
- **Exécuter** un premier programme MicroPython qui pilote la LED RGB avec les boutons A et B, en distinguant l'essai temporaire et l'enregistrement persistant dans `main.py`.
- **Utiliser** la console interactive (REPL) pour tester des commandes en direct sur la carte et repérer ses composants internes.
- **Transposer** cette démarche d'installation et de mise au point pour programmer un autre objet autonome (un thermomètre, un minuteur ou un jeu de réflexes) sur la STeaMi.

---

## Étape 1 : Construire

Ici, « construire » signifie mettre en place l'environnement logiciel : installer Thonny, installer MicroPython sur la carte si besoin, puis configurer la liaison entre les deux.

### Installer Thonny

**Windows / macOS** : télécharger l'installeur sur [thonny.org](https://thonny.org/), lancer le fichier et suivre l'assistant. Ouvrir Thonny depuis le menu Démarrer ou le Launchpad.

**Linux (Debian / Ubuntu)** :

```bash
# Via les dépôts de la distribution (recommandé pour débuter)
sudo apt install thonny

# Ou via pipx pour disposer de la dernière version
# (pipx doit être installé au préalable :
#  sudo apt install pipx && pipx ensurepath)
pipx install thonny
```

<figure style={{textAlign: 'center', margin: '1rem auto'}}>
  <img
    src="/img/ressources/inovmicro-exao/t03-decouverte-thonny/01-thonny-premier-lancement.png"
    alt="Fenêtre principale de Thonny au premier démarrage"
    style={{maxWidth: '100%', height: 'auto'}}
  />
  <figcaption style={{fontStyle: 'italic', marginTop: '0.5rem'}}>
    Thonny au premier lancement : l'éditeur en haut, le <strong>panneau Shell</strong> en bas. Ce panneau sert de console interactive (<strong>REPL</strong>) pour envoyer des commandes directes à MicroPython.
  </figcaption>
</figure>

### Installer MicroPython sur la STeaMi

:::info[Étape éventuellement déjà faite]

Une carte neuve est en général livrée avec MicroPython déjà installé. Si, à la section suivante (*Configurer Thonny pour la STeaMi*), l'invite `>>>` apparaît dans le panneau Shell (le signe qui indique que MicroPython attend une commande), cette étape est déjà faite : passez directement à l'étape 2.

:::

Branchée en USB, la STeaMi se présente comme un lecteur amovible nommé `STEAMI` : installer MicroPython se fait par un simple glisser-déposer.

1. **Brancher** la STeaMi à l'ordinateur avec un câble USB de données.
2. Vérifier que le lecteur USB nommé `STEAMI` apparaît dans l'explorateur de fichiers.
3. **Télécharger** le fichier `steami-micropython-firmware-vX.Y.Z.hex` depuis la page des [versions MicroPython STeaMi](https://github.com/steamicc/micropython-steami-lib/releases).
4. **Glisser-déposer** ce fichier `.hex` sur le lecteur `STEAMI`.
5. La carte se reprogramme puis redémarre. **Ne pas débrancher la carte pendant la copie.**

:::info[Précautions avec le lecteur STEAMI]

Ne déposez jamais un fichier `.py` sur le lecteur `STEAMI` : ce lecteur ne sert qu'à installer le fichier `.hex` de MicroPython. Attention également : cette installation efface tous les fichiers enregistrés dans la mémoire interne de la carte, y compris `main.py`. Pensez à sauvegarder vos programmes sur l'ordinateur avant de recommencer.

:::

:::info[Câble incompatible]

Si le lecteur `STEAMI` n'apparaît pas, essayez un autre câble : un câble prévu uniquement pour la charge ne transmet pas les données.

:::

<figure style={{textAlign: 'center', margin: '1rem auto'}}>
  <img
    src="/img/ressources/inovmicro-exao/t03-decouverte-thonny/02-drag-drop-firmware.gif"
    alt="Animation : glisser-déposer du fichier .hex sur le lecteur STEAMI"
    style={{maxWidth: '100%', height: 'auto'}}
  />
  <figcaption style={{fontStyle: 'italic', marginTop: '0.5rem'}}>
    Glisser-déposer du fichier .hex sur le lecteur STEAMI : la carte se reprogramme.
  </figcaption>
</figure>

### Configurer Thonny pour la STeaMi

Si Thonny démarre en anglais : **Tools > Options > onglet General > Language : Français**, puis redémarrer Thonny. La suite utilise les menus en français.

1. Ouvrir Thonny.
2. Ouvrir **Outils > Options... > onglet Interpréteur** (l'interpréteur désigne le programme qui va exécuter votre code, ici celui de la carte).
3. Dans **Quel interpréteur ou appareil utiliser**, choisir **MicroPython (generic)**.
4. Dans **Port** (le canal USB par lequel l'ordinateur dialogue avec la carte), sélectionner celui de la STeaMi :
   - Linux : `/dev/ttyACM0`
   - macOS : `/dev/cu.usbmodemXXXX`
   - Windows : `COM3`, `COM4`, etc.
5. Cliquer sur **OK**.

:::info[Identifier le bon port]

- **Windows** : si plusieurs ports `COM` apparaissent, ouvrir le **Gestionnaire de périphériques** (clic droit sur le menu Démarrer), rubrique **Ports (COM et LPT)**, puis brancher et débrancher la STeaMi pour repérer le port qui apparaît et disparaît.
- **Linux** : en cas d'erreur `Permission denied` sur le port série, ajouter votre utilisateur au groupe `dialout` avec la commande ci-dessous, puis fermer et rouvrir la session :

```bash
sudo usermod -aG dialout $USER
```

:::

Le panneau **Shell** affiche alors :

```text
MicroPython v... on ...; STeaMi with STM32WB55RG
Type "help()" for more information.
>>>
```

<figure style={{textAlign: 'center', margin: '1rem auto'}}>
  <img
    src="/img/ressources/inovmicro-exao/t03-decouverte-thonny/03-thonny-options-interpreter.png"
    alt="Fenêtre des options de Thonny avec le sélecteur d'interpréteur MicroPython"
    style={{maxWidth: '100%', height: 'auto'}}
  />
  <figcaption style={{fontStyle: 'italic', marginTop: '0.5rem'}}>
    Outils &gt; Options &gt; Interpréteur : choisir « MicroPython (generic) » et le port de la STeaMi.
  </figcaption>
</figure>

<figure style={{textAlign: 'center', margin: '1rem auto'}}>
  <img
    src="/img/ressources/inovmicro-exao/t03-decouverte-thonny/04-thonny-repl-prompt.png"
    alt="Invite MicroPython >>> dans le Shell de Thonny"
    style={{maxWidth: '100%', height: 'auto'}}
  />
  <figcaption style={{fontStyle: 'italic', marginTop: '0.5rem'}}>
    L'invite &gt;&gt;&gt; confirme que Thonny dialogue avec MicroPython sur la STeaMi.
  </figcaption>
</figure>

---

## Étape 2 : Programmer

Ce premier programme change la couleur de la LED RGB selon le bouton maintenu enfoncé : le bouton A l'allume en rouge, le bouton B en vert et les deux boutons ensemble en bleu. Quand aucun bouton n'est appuyé, ou quand le programme est arrêté, la LED s'éteint.

Le bouton « Essayer sur la carte » exécute le programme MicroPython dans la mémoire de la carte, sans l'enregistrer ; pour qu'il démarre à chaque allumage, l'enregistrer sur la carte sous le nom `main.py` depuis l'éditeur. Pour le lancer depuis Thonny, utilisez le bouton « Copier » du bloc MicroPython ci-dessous et collez le code dans l'éditeur.

<Tabs groupId="langage" defaultValue="micropython">
<TabItem value="blocs" label="Blocs">

<Blocs sample="inovmicro/premier-programme" alt="Programme en blocs Vittascience : dans une boucle sans fin, la carte lit l'état des boutons A et B, éteint la LED puis l'allume en bleu si A et B sont appuyés, en rouge pour A seul ou en vert pour B seul, avant une pause de 20 ms." />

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

- **Importation et préparation.** Le programme importe `sleep_ms` (pause en millisecondes) depuis `time`, ainsi que `Buttons` et `Led` depuis la couche `steami`. Il crée ensuite `leds = Led()` et `boutons = Buttons()`, puis active les boutons avec `boutons.begin()`.
- **Arrêt propre avec `try` / `finally`.** La boucle est placée dans un bloc `try: ... finally: leds.off()`. Lorsque le programme est interrompu (par `Ctrl+C` ou le bouton Stop), la partie `finally` s'exécute automatiquement et garantit que la LED s'éteint.
- **Lecture des boutons et choix de la couleur.** Dans `while True:`, `boutons.is_pressed('A')` et `boutons.is_pressed('B')` stockent dans `a` et `b` l'état actuel des boutons (`True` si appuyé, `False` sinon). Le programme éteint la LED (`leds.off()`), puis allume `Led.BLUE` si `a and b`, `Led.RED` si `a` seul, ou `Led.GREEN` si `b` seul. Le cas `a and b` est testé en premier, sinon `elif a:` serait choisi dès que A est enfoncé.
- **Cadence de la boucle.** `sleep_ms(PAUSE_MS)` marque une pause de 20 ms entre deux lectures, soit environ 50 vérifications par seconde : la réaction paraît instantanée sans surcharger la carte.

En Arduino, `SteamiLed` et `SteamiButtons` assurent le même rôle : `boutons.begin()` se place dans `setup()`, tandis que les tests `boutons.isPressed(SteamiButton::A)` et la pause `delay(PAUSE_MS)` tournent dans `loop()`.

:::info[Sous le capot : les broches]

Les classes `Led` et `Buttons` pilotent pour nous les broches `LED_RED`, `LED_GREEN`, `LED_BLUE` (`1` = allumée, `0` = éteinte), ainsi que `A_BUTTON` et `B_BUTTON` (`1` au repos, `0` quand on appuie, à cause de résistances présentes sur la carte). On peut aussi les commander ou les lire directement avec `machine.Pin`.

:::

### Exécution dans Thonny

- **Test rapide** : coller le programme dans l'éditeur de Thonny, puis cliquer sur **Exécuter** (▶) ou appuyer sur `F5`. Le code s'exécute sur la carte sans y être enregistré.
- **Programme persistant** : passer par **Fichier > Enregistrer sous... > Appareil MicroPython**, puis nommer le fichier **`main.py`**. Il démarrera automatiquement à chaque mise sous tension de la carte.

:::info[Un programme est déjà en cours d'exécution]

Si un programme tourne déjà sur la carte (par exemple un `main.py` précédemment enregistré), arrêtez-le d'abord avec **`Ctrl+C`** dans le panneau Shell ou en cliquant sur le bouton **Stop** (■).

:::

<div style={{display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', margin: '1rem auto'}}>
  <figure style={{textAlign: 'center', margin: 0, flex: '1 1 200px', maxWidth: '300px'}}>
    <img
      src="/img/ressources/inovmicro-exao/t03-decouverte-thonny/06-steami-led-rouge.jpeg"
      alt="STeaMi avec LED RGB allumée en rouge (bouton A)"
      style={{maxWidth: '100%', height: 'auto'}}
    />
    <figcaption style={{fontStyle: 'italic', marginTop: '0.5rem'}}>
      Bouton A : LED rouge (photos d'une STeaMi V1b ; la LED s'allume de la même façon sur la V1c).
    </figcaption>
  </figure>
  <figure style={{textAlign: 'center', margin: 0, flex: '1 1 200px', maxWidth: '300px'}}>
    <img
      src="/img/ressources/inovmicro-exao/t03-decouverte-thonny/07-steami-led-verte.jpeg"
      alt="STeaMi avec LED RGB allumée en vert (bouton B)"
      style={{maxWidth: '100%', height: 'auto'}}
    />
    <figcaption style={{fontStyle: 'italic', marginTop: '0.5rem'}}>
      Bouton B : LED verte.
    </figcaption>
  </figure>
  <figure style={{textAlign: 'center', margin: 0, flex: '1 1 200px', maxWidth: '300px'}}>
    <img
      src="/img/ressources/inovmicro-exao/t03-decouverte-thonny/08-steami-led-bleue.jpeg"
      alt="STeaMi avec LED RGB allumée en bleu (boutons A + B)"
      style={{maxWidth: '100%', height: 'auto'}}
    />
    <figcaption style={{fontStyle: 'italic', marginTop: '0.5rem'}}>
      A + B : LED bleue.
    </figcaption>
  </figure>
</div>

---

## Étape 3 : Améliorer

Une fois le premier programme fonctionnel, trois pistes permettent de tirer parti de Thonny.

### Tester du code en direct avec le REPL

Le **REPL** (`>>>` dans le panneau Shell) sert à tester des instructions directement sur la carte sans créer de fichier, ce qui facilite les essais rapides et la mise au point.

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

On peut aussi lister les composants reliés au bus interne **I2C** (le bus de communication qui relie les capteurs intégrés au microcontrôleur) :

```python norun
>>> from steami import Steami
>>> [hex(adresse) for adresse in Steami.i2c().scan()]
```

La liste renvoyée dépend de la révision de la carte. Sur une STeaMi V1c, on y lit `0x1e` (magnétomètre), `0x20` (extension d'entrées qui lit le pavé directionnel), `0x29` (distance), `0x3b` (puce USB de la carte), `0x6b` (accéléromètre et gyroscope), `0x76` (température, humidité, pression), ainsi que `0x55` (jauge) si une batterie est branchée. La page [Communication I2C du wiki STeaMi](https://wiki.steami.cc/docs/software/micropython/communication/i2c) donne la liste complète par révision.

Raccourcis utiles dans le REPL :

| Raccourci | Effet                                    |
| --------- | ---------------------------------------- |
| `Ctrl+C`  | Interrompre le programme en cours        |
| `Ctrl+D`  | Redémarrage logiciel (relance `main.py`) |
| Flèche ↑  | Rappeler la dernière commande            |

### Déboguer pas à pas

Le débogueur pas à pas de Thonny fonctionne uniquement avec l'interpréteur **Python 3 local** de l'ordinateur, et non avec un programme exécuté sur la STeaMi : un script qui importe `steami` ou `machine` ne peut donc pas être suivi pas à pas dans Thonny.

Pour tester cet outil sur un algorithme sans matériel, sélectionnez temporairement l'interpréteur **Python 3 local** (en bas à droite de la fenêtre ou via **Outils > Options > Interpréteur**), puis saisissez un petit programme de calcul :

```python norun
total = 0
for i in range(1, 5):
    total = total + i
print(total)
```

1. Cliquer dans la marge à gauche d'une ligne pour poser un **point d'arrêt**.
2. Lancer le débogage avec `Ctrl+F5` (menu **Exécuter**).
3. Avancer d'une ligne avec `F6`, entrer dans le détail d'une instruction ou d'une fonction avec `F7`, reprendre jusqu'au point d'arrêt suivant avec `F8`.
4. Observer l'évolution des valeurs dans le panneau **Variables** (**Affichage > Variables**).

De retour sur l'interpréteur **MicroPython (generic)** pour un programme exécuté sur la carte, deux méthodes remplacent le débogueur pas à pas :

- insérer des appels à `print(...)` dans le programme afin d'afficher les valeurs (état d'un bouton, mesure d'un capteur) dans le panneau Shell au fil de l'exécution ;
- afficher le panneau **Variables** (**Affichage > Variables**), qui montre les variables présentes dans la mémoire de la carte une fois le programme arrêté avec `Ctrl+C` ou le bouton Stop.

### Dépanner les erreurs courantes

La plupart des problèmes rencontrés en classe concernent le câble, le port série ou un programme bloqué. Ils sont rassemblés sur la page [Dépanner la STeaMi](/ressources/inovmicro-exao/depannage), qui couvre :

- la carte qui n'apparaît pas comme lecteur `STEAMI` (câble) ;
- le port série introuvable ou avec accès refusé (Windows / Linux) ;
- la console vide après connexion (MicroPython non installé) ;
- `Couldn't find the device` (plusieurs cartes branchées) ;
- `Device is busy` (programme déjà en cours) ;
- un `main.py` qui redémarre en boucle.

---

## Aller plus loin

### Pour comprendre

- **[L'histoire de MicroPython](https://fr.wikipedia.org/wiki/MicroPython)** : lancé en 2013 par Damien George lors d'une campagne de financement participatif, MicroPython est une version compacte de Python capable de tourner sur des microcontrôleurs disposant de très peu de mémoire.
- **[Thonny, conçu pour l'enseignement](https://thonny.org/)** : développé par Aivar Annamaa à l'université de Tartu pour rendre Python accessible aux débutant·es, avec visualisation des variables et débogueur didactique.

### Pour s'inspirer

- **[MOOC FUN : Programmer un objet avec MicroPython](https://www.fun-mooc.fr/fr/cours/programmer-un-objet-avec-micropython/)** : un cours en ligne gratuit (licence CC BY-SA) couvrant les bases de MicroPython sur différentes cartes électroniques, utile pour prendre en main le langage avant de l'enseigner.

### Pour approfondir

Documentation technique pour préparer une séance ou répondre aux questions des élèves :

- **[Site STeaMi](https://www.steami.cc/)** : présentation générale de la carte
- **[Wiki STeaMi : Thonny](https://wiki.steami.cc/docs/software/micropython/outils/thonny)** : prise en main de Thonny avec la STeaMi
- **[Wiki STeaMi : Premiers pas](https://wiki.steami.cc/docs/premiers-pas)** : mise en route de la carte
- **[Wiki STeaMi : Matériel](https://wiki.steami.cc/docs/hardware/)** : brochage et composants de la carte
- **[Wiki STeaMi : Révisions](https://wiki.steami.cc/docs/hardware/revisions)** : différences entre les révisions V1a, V1b et V1c
- **[Bibliothèque MicroPython STeaMi](https://github.com/steamicc/micropython-steami-lib)** : code source de la bibliothèque `steami`
- **[Documentation MicroPython](https://docs.micropython.org/)** : référence complète du langage et des modules

---

_Cette fiche fait partie du projet [I-Novmicro #2 : Action EXAO](/projets/inovmicro-exao). Contenu sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr). Informations basées sur la [documentation officielle STeaMi](https://wiki.steami.cc/)._
