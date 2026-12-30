---
id: c07-coffre-fort-radio
title: Ouvrir un coffre-fort par radio avec un mot de passe
sidebar_label: "7. Coffre-fort par radio"
sidebar_position: 27
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import EssayerExemple from '@site/src/components/EssayerExemple';

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2rem', marginBottom: '1.5rem'}}>

<div style={{flex: 1}}>

# Ouvrir un coffre-fort par radio avec un mot de passe

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--info">Radio</span>
  <span className="badge badge--info">Cybersécurité</span>
  <span className="badge badge--info">Servomoteur</span>
  <span className="badge badge--info">Boutons</span>
  <span className="badge badge--warning">MicroPython</span>
  <span className="badge badge--secondary">Vittascience</span>
  <span className="badge badge--secondary">Arduino</span>
</div>

| Projet        | Durée  | Difficulté | Âge       | Logiciel STeaMi testé |
| ------------- | ------ | ---------- | --------- | --------------------- |
| I-Novmicro #2 | 45 min | Débutant   | 11-99 ans | 0.70.0                |

## Matériel

- 2 cartes STeaMi : la carte coffre-fort et la carte émettrice
- 1 servomoteur à trois fils, qui joue le verrou du coffre-fort
- les modules **Servo** et **Power** du kit Jacdac B de KittenBot, avec deux câbles Jacdac
- 1 chargeur USB, à brancher sur le module Power
- 1 câble USB de données par carte (micro-USB pour une STeaMi V1a ou V1b, USB-C pour une V1c). Attention : un câble qui ne sert qu'à charger un téléphone ne fonctionnera pas.
- 1 ordinateur avec le navigateur Chrome, Edge ou un autre navigateur basé sur Chromium
- Un éditeur : Vittascience pour les blocs et MicroPython (voir la fiche [Ouvrir l'éditeur Vittascience pour le kit cybersécurité](/ressources/inovmicro-exao/c02-editeur-vittascience)), ou l'Arduino IDE, installé et configuré comme dans la page [Installer l'Arduino IDE](https://wiki.steami.cc/docs/software/arduino/outils/arduino-ide), avec la [bibliothèque STeaMi](https://wiki.steami.cc/docs/software/arduino/installation)

</div>

<img src="/img/ressources/inovmicro-exao/c07-coffre-fort-radio/icone.png" alt="Coffre-fort rouge et bleu foncé, avec une roue à trois branches sur la porte" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

## De quoi parle-t-on ?

Un téléphone qui se déverrouille avec un code, un cadenas à quatre chiffres, une porte d'immeuble qui s'ouvre avec un digicode, un compte de jeu protégé par un mot de passe : dans tous ces cas, un secret joue le rôle de clé. Celui qui le connaît entre, les autres restent dehors.

Cette fiche construit un **coffre-fort numérique**. Une carte STeaMi commande un servomoteur qui joue le verrou. Une deuxième carte, l'**émettrice**, envoie par radio un mot de passe : le coffre-fort compare ce qu'il reçoit au mot de passe qu'il connaît, et il ne s'ouvre que si les deux sont identiques.

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '800px'}}>
  <img src="/img/ressources/inovmicro-exao/c07-coffre-fort-radio/echange-coffre.svg" alt="Deux échanges entre la carte émettrice et le coffre-fort, qui connaît le mot de passe password. Un appui sur le bouton A envoie password : le texte est identique au mot de passe, le servo passe à 90 degrés et l'écran affiche ouvert. Un appui sur le bouton B envoie NIMPORTE QUOI : le texte est différent, rien ne change et le verrou reste fermé." style={{width: '100%', height: 'auto'}} />
  <figcaption>Le coffre-fort compare chaque texte reçu à son mot de passe : un seul le fait ouvrir.</figcaption>
</figure>

:::info[Un servomoteur à brancher]
Cette fiche est la première du kit à demander un montage : le servomoteur se branche sur un module Jacdac, relié à la carte par un câble. L'écran, les boutons et la radio sont, eux, déjà sur la carte.
:::

### Glossaire

- **Mot de passe** : un texte secret que l'on donne pour prouver que l'on a le droit d'entrer.
- **Servomoteur** : un petit moteur qui se place à un angle demandé et y reste. Ici, il tient lieu de verrou.
- **Verrou fermé, verrou ouvert** : deux angles du servomoteur. Le programme utilise 0° pour fermé et 90° pour ouvert.
- **Module Jacdac** : un petit circuit qui se relie à la carte par un câble unique. Les modules se branchent les uns à la suite des autres et la carte les reconnaît seule.
- **Comparaison** : le coffre-fort ne cherche pas un texte qui ressemble au mot de passe : il exige le même texte, lettre pour lettre, majuscules et espaces compris.

---

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de :

- **Brancher** un servomoteur sur la STeaMi par un module Jacdac, et expliquer pourquoi il lui faut sa propre alimentation.
- **Expliquer** comment un coffre-fort numérique décide d'ouvrir ou non.
- **Programmer** deux cartes : un coffre-fort qui compare un texte reçu à son mot de passe, et une émettrice qui envoie un bon et un mauvais mot de passe.
- **Constater** que seul le texte exact ouvre le verrou.
- **Repérer** la faiblesse du système : le mot de passe voyage en clair par radio.

---

## Étape 1 : Comprendre le coffre-fort

La carte **coffre-fort** fait trois choses.

1. **Au démarrage**, elle place le servomoteur sur l'angle « fermé » (0°) et affiche « fermé » sur son écran.
2. **En permanence**, elle écoute la radio. Chaque texte reçu est comparé au mot de passe, rangé dans une variable.
3. **Si le texte est identique**, elle place le servomoteur sur l'angle « ouvert » (90°) et affiche « ouvert ». Sinon, rien ne change.

La carte **émettrice** n'a qu'un rôle : le bouton A envoie le bon mot de passe, `password`, et le bouton B envoie un texte qui n'est pas le mot de passe, `NIMPORTE QUOI`.

### Le bloc du servomoteur

| Bloc                                                | Ce qu'il fait                                                                                  |
| --------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| <Bloc type="actuators_steami_setJacdacServoAngle" /> | Place le servomoteur branché sur la sortie 1 ou 2 du module Servo à un angle donné, de 0° à 180°. |

Il se trouve dans la catégorie **Actionneurs**, sous-catégorie **Moteurs**. Ne pas le confondre avec le bloc « [Servomoteur] », qui commande un servomoteur relié directement à une broche. Le coffre-fort utilise aussi une fonction, `afficher` : elle efface le bas de l'écran avec un rectangle noir, puis écrit l'état du verrou au centre. Les autres blocs de la fiche sont ceux des fiches précédentes : radio, écran, boutons et variables.

---

## Étape 2 : Brancher le servomoteur

Le module **Servo** commande le servomoteur. Un servomoteur demande plus de courant que la carte n'en donne : le module **Power**, relié à un chargeur, s'en occupe.

1. Brancher le servomoteur sur la sortie 1 du module Servo, marquée `S1`, en suivant les couleurs écrites sur le module : marron, rouge, orange. Sur certains servomoteurs, le fil marron est noir et le fil orange est jaune.
2. Relier le module Servo au connecteur Jacdac de la carte coffre-fort avec un câble.
3. Relier le module Power au module Servo avec un second câble, puis brancher le chargeur sur le module Power.

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '800px'}}>
  <img src="/img/ressources/inovmicro-exao/c07-coffre-fort-radio/cablage-servo.svg" alt="Schéma de branchement : la carte STeaMi, le module Servo et le module Power se suivent sur un même câble. Le servomoteur est sur la sortie 1 du module Servo, le chargeur sur le module Power. En dessous, les deux positions du verrou : à 0 degré le bras est couché, fermé ; après le bon mot de passe, à 90 degrés, il est dressé, ouvert." style={{width: '100%', height: 'auto'}} />
  <figcaption>Un seul câble relie la carte aux modules. Le verrou est fermé à 0° et ouvert à 90°.</figcaption>
</figure>

---

## Étape 3 : Les programmes

### Le coffre-fort

<Tabs groupId="langage" defaultValue="blocs">
<TabItem value="blocs" label="Blocs">

<Blocs sample="kit-cyber/ch07-coffre-fort" alt="Programme en blocs de la carte coffre-fort. Au démarrage : la radio est configurée sur le groupe 0, les variables FERME et OUVERT prennent les valeurs 0 et 90, la variable mdp prend la valeur password, puis le servomoteur de la sortie 1 du module Jacdac Servo est placé à l'angle FERME, la fonction afficher écrit fermé sur l'écran et l'icône d'activité radio est activée. La fonction afficher efface l'écran sous l'icône de la radio, écrit le titre Coffre-fort, le nom Bluetooth de la carte en sous-titre et l'état au centre. En boucle : si une chaîne est reçue et qu'elle est égale à mdp, le servomoteur est placé à l'angle OUVERT et l'écran affiche ouvert ; une courte attente termine chaque tour." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

Le bouton « Essayer sur la carte » exécute le programme dans la mémoire de la carte, sans l'enregistrer.

```python file=.external/micropython-steami-sample/examples/kit-cyber/ch07-coffre-fort/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/kit-cyber/ch07-coffre-fort/ch07-coffre-fort.ino
```

<EssayerExemple id="kit-cyber/ch07-coffre-fort" source="sample" />

</TabItem>
</Tabs>

### L'émettrice

<Tabs groupId="langage" defaultValue="blocs">
<TabItem value="blocs" label="Blocs">

<Blocs sample="kit-cyber/ch07-emettrice" alt="Programme en blocs de la carte émettrice. Au démarrage : la radio est configurée sur le groupe 0, l'écran est effacé, le titre Émettrice et le nom Bluetooth de la carte s'affichent, puis l'icône d'activité radio est activée. En boucle : si le bouton A a été appuyé, la carte envoie le texte password ; si le bouton B a été appuyé, elle envoie le texte NIMPORTE QUOI ; une courte attente termine chaque tour." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/kit-cyber/ch07-emettrice/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/kit-cyber/ch07-emettrice/ch07-emettrice.ino
```

<EssayerExemple id="kit-cyber/ch07-emettrice" source="sample" />

</TabItem>
</Tabs>

### Fonctionnement des programmes

- Le coffre-fort ne regarde que les **textes** reçus. Un message avec un nom et une valeur, comme ceux des fiches précédentes, ne l'ouvre pas.
- La comparaison est exacte : `Password` avec une majuscule ou `password ` avec une espace à la fin ne l'ouvrent pas.
- Les deux angles sont écrits une seule fois, au début du programme : `FERME` vaut 0 et `OUVERT` vaut 90.
- Le coffre-fort **ne se referme pas seul**. Pour le refermer, appuyer sur le bouton RESET de la carte coffre-fort : le programme repart du début, verrou fermé.
- Le groupe radio est 0 sur les deux cartes. Un coffre-fort et une émettrice qui ne sont pas dans le même groupe ne se parlent pas.
- Une carte Arduino et une carte MicroPython se comprennent : l'émettrice peut être dans un langage et le coffre-fort dans un autre.

---

## Étape 4 : Tester avec deux cartes

1. Brancher les modules, le servomoteur et le chargeur sur la carte coffre-fort (étape 2).
2. Mettre le programme du coffre-fort sur la première carte et celui de l'émettrice sur la deuxième. Choisir le langage de chaque carte.
   - Avec Vittascience, téléverser chaque programme en l'enregistrant sous le nom `main.py`, comme dans la fiche [Prendre en main la STeaMi sur l'éditeur Vittascience](/ressources/inovmicro-exao/t05-vittascience) : il démarre alors dès que la carte est alimentée.
   - En MicroPython, « Essayer sur la carte » exécute le programme dans la mémoire de la carte, sans l'enregistrer : la carte doit rester branchée.
   - En Arduino, « Essayer sur la carte » installe sur la carte le programme déjà compilé, qui reste après le débranchement.
3. Vérifier que les deux cartes sont dans le même groupe radio.
4. Au démarrage du coffre-fort, le servomoteur se place sur « fermé » et l'écran affiche « fermé ».
5. Sur l'émettrice, appuyer **une fois** sur le bouton B, puis patienter : le coffre-fort reçoit `NIMPORTE QUOI`, rien ne change, le verrou reste fermé.
6. Appuyer **une fois** sur le bouton A, puis patienter : le coffre-fort reçoit `password`, le servomoteur tourne et l'écran affiche « ouvert ».
7. Appuyer sur RESET sur le coffre-fort pour le refermer.

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '640px'}}>
  <video src="/img/ressources/inovmicro-exao/c07-coffre-fort-radio/deux-cartes.webm" autoPlay loop muted playsInline aria-label="Vidéo de deux V1c côte à côte, l'émettrice et le coffre-fort. Après l'appui sur B, le coffre-fort reçoit NIMPORTE QUOI et reste fermé ; après l'appui sur A, il reçoit password et affiche ouvert." style={{width: '100%', height: 'auto'}} />
  <figcaption>Le mauvais mot de passe ne change rien, le bon ouvre le coffre-fort.</figcaption>
</figure>

Un envoi bloque la carte émettrice un moment : elle n'entend plus ses boutons pendant ce temps. Le programme teste « a été appuyé », qui garde la trace d'un appui même bref. Il suffit donc d'appuyer une seule fois et d'attendre.

:::info[Essayer d'autres mots de passe]
Dans le programme de l'émettrice, remplacer le texte envoyé par le bouton B par `Password`, puis par `password` suivi d'une espace : le coffre-fort reste fermé dans les deux cas.
:::

Pour voir ce qui circule entre les cartes : [Écouteur radio](/ressources/inovmicro-exao/ecouteur-radio).

---

## Étape 5 : Améliorer

### Pour réfléchir

- Pourquoi le coffre-fort exige-t-il le même texte, lettre pour lettre ?
- Le mot de passe est envoyé par radio. Qui peut l'entendre ? Que retenir de la fiche [Écouter une conversation radio](/ressources/inovmicro-exao/c05-ecoute) ?
- Le chiffre de César de la fiche [Chiffrer un message avec le chiffre de César](/ressources/inovmicro-exao/c06-chiffrement-cesar) protégerait-il le mot de passe ? Ce serait suffisant ?
- Le coffre-fort ne se referme jamais seul. Quel risque cela comporte-t-il, et comment le programme pourrait-il se refermer ?
- Un mot de passe de quatre lettres et un mot de passe de douze lettres : lequel est le plus difficile à deviner, et pourquoi ?

### À essayer

- Changer le mot de passe du coffre-fort, puis celui de l'émettrice, et vérifier que le bouton A ouvre de nouveau le coffre-fort.
- Faire envoyer au bouton B un mot de passe presque juste (une lettre en moins, par exemple) et constater que le coffre-fort reste fermé.
- Faire afficher sur l'écran de la carte coffre-fort le texte reçu, pour voir ce qui arrive.
- Changer le groupe radio du coffre-fort et constater que l'émettrice ne l'ouvre plus.

Les programmes Arduino de la page sont déjà compilés et fixés sur le groupe 0 et sur le mot de passe `password` : pour les modifier en Arduino, il faut recompiler le croquis sur l'ordinateur, avec l'[Arduino IDE](https://wiki.steami.cc/docs/software/arduino/outils/arduino-ide). En blocs et en MicroPython, la modification se fait directement dans le programme.

:::info[Notes pour l'enseignant·e]

- **Angles à ajuster.** Le côté du 0° dépend du servomoteur. Ajuster `FERME` et `OUVERT` au mécanisme réel (un loquet, un volet) si le servomoteur ne place pas le verrou comme attendu. Cette page n'a pas encore de photo du montage.
- **Le verrou ne bouge pas.** Ouvrir la console : une ligne qui commence par `J01` signale que le module Servo ne répond pas, une ligne `J05` que le module Power manque. Vérifier les câbles et le chargeur, puis appuyer sur RESET.
- Les programmes utilisent le groupe 0 et le mot de passe `password`. Avec plusieurs équipes dans la salle, attribuer un numéro de groupe par équipe avant la séance (bloc « [Radio] choisir le groupe », constante `GROUPE`, ou recompilation en Arduino).
- Écart au livret : sur la micro:bit, le servomoteur est relié à la broche P0. Sur la STeaMi, il passe par un module Jacdac, qui a sa propre alimentation. Les angles sont ceux du livret : 0° (fermé) et 90° (ouvert).
- Le coffre-fort ne se referme pas seul : c'est le programme qui le veut, pas le livret. Le bouton RESET referme le verrou. Les élèves peuvent chercher à le refermer par programme.
- Un envoi bloque la carte environ 0,8 s (une seule trame), et jusqu'à 3 s de plus si d'autres cartes émettent. Les programmes testent « a été appuyé » : inviter à appuyer une seule fois et à patienter.
- Le mot de passe voyage en clair : c'est voulu. Cette fiche prépare les deux suivantes, où une carte devine le mot de passe par essais, puis où le mot de passe ne circule plus.
- Réponses à « Pour réfléchir » :
  - Un coffre-fort qui accepterait un texte « presque juste » s'ouvrirait pour des textes que personne n'a choisis ; la comparaison exacte est la règle des mots de passe.
  - Toute carte du même groupe, à portée, entend le message, y compris une carte qui écoute : elle y lit le mot de passe tel quel.
  - Chiffrer avec César masquerait le mot de passe, mais une carte qui le rejoue tel qu'elle l'a entendu ouvrirait quand même le coffre-fort, et le chiffre de César se casse en essayant 25 décalages. Il faut mieux : c'est l'objet de la fiche sur le hachage.
  - Un verrou resté ouvert protège moins qu'un verrou qui se referme. Le programme pourrait remettre `FERME` après quelques secondes.
  - Le mot de passe de douze lettres : il y a bien plus de combinaisons à essayer. La fiche suivante montre qu'un mot de passe court ou courant tombe très vite.
- Le simulateur ne simule pas plusieurs cartes. Cette séance demande deux vraies cartes.
- Les cartes dont la puce n'a que 256 Kio de mémoire flash ne peuvent pas recevoir MicroPython, donc ni les programmes en blocs ni ceux en MicroPython.

:::

---

## Aller plus loin

### Pour comprendre

- **[Mot de passe (Wikipédia)](https://fr.wikipedia.org/wiki/Mot_de_passe)** : à quoi sert un mot de passe et comment il est attaqué.
- **[Servomoteur (Wikipédia)](https://fr.wikipedia.org/wiki/Servomoteur)** : comment un servomoteur se place à un angle.
- **[Les conseils de la CNIL pour un bon mot de passe](https://www.cnil.fr/fr/les-conseils-de-la-cnil-pour-un-bon-mot-de-passe)** : comment en choisir un solide.

### Pour s'inspirer

- **[Animer avec un servomoteur](/ressources/inovmicro-exao/i13-servomoteur)** : le servomoteur seul, sans radio, avec les mêmes modules Jacdac.
- **[Les servomoteurs avec Jacdac](https://wiki.steami.cc/docs/software/micropython/parcours/jacdac/servo)** : le module Servo en détail.
- **[Écouter une conversation radio](/ressources/inovmicro-exao/c05-ecoute)** : la carte qui écoute, qui entendrait aussi le mot de passe.
- **[Casser un mot de passe par dictionnaire](/ressources/inovmicro-exao/c08-attaque-dictionnaire)** : la suite, où une carte essaie des mots de passe courants.
- **[Cybermalveillance.gouv.fr](https://www.cybermalveillance.gouv.fr/)** : conseils publics pour se protéger en ligne.

---

_Cette fiche fait partie du projet [I-Novmicro #2 : Action EXAO](/projets/inovmicro-exao). Informations basées sur la [documentation officielle STeaMi](https://wiki.steami.cc/)._

_Adapté du livret *Kit cybersécurité* de Vittascience (A. Escriva, P. Flores), licence [CC BY-NC-SA](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.fr), disponible sur [le site de Vittascience](https://fr.vittascience.com/). Modifications : messages radio de la STeaMi avec un groupe radio, écran rond de la carte, servomoteur commandé par un module Jacdac, état « fermé » et « ouvert » affiché à l'écran, versions MicroPython et Arduino des programmes._
