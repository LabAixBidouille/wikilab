---
id: c03-premier-programme-radio
title: Envoyer un premier message par radio
sidebar_label: "3. Envoyer un premier message"
sidebar_position: 23
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import EssayerExemple from '@site/src/components/EssayerExemple';

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2rem', marginBottom: '1.5rem'}}>

<div style={{flex: 1}}>

# Envoyer un premier message par radio

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--primary">Sciences</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--info">Radio</span>
  <span className="badge badge--info">Cybersécurité</span>
  <span className="badge badge--info">Boutons</span>
  <span className="badge badge--warning">MicroPython</span>
  <span className="badge badge--secondary">Vittascience</span>
  <span className="badge badge--secondary">Arduino</span>
</div>

| Projet        | Durée  | Difficulté | Âge       | Logiciel STeaMi testé |
| ------------- | ------ | ---------- | --------- | --------------------- |
| I-Novmicro #2 | 40 min | Débutant   | 11-99 ans | 0.70.0                |

## Matériel

- 2 cartes STeaMi (3 pour voir l'échange complet d'une équipe)
- 1 câble USB de données (micro-USB pour une STeaMi V1a ou V1b, USB-C pour une V1c). Attention : un câble qui ne sert qu'à charger un téléphone ne fonctionnera pas.
- 1 ordinateur avec le navigateur Chrome, Edge ou un autre navigateur basé sur Chromium
- Un éditeur : Vittascience pour les blocs et MicroPython (voir la fiche [Ouvrir l'éditeur Vittascience pour le kit cybersécurité](/ressources/inovmicro-exao/c02-editeur-vittascience)), ou l'Arduino IDE, installé et configuré comme dans la page [Installer l'Arduino IDE](https://wiki.steami.cc/docs/software/arduino/outils/arduino-ide), avec la [bibliothèque STeaMi](https://wiki.steami.cc/docs/software/arduino/installation)

</div>

<img src="/img/ressources/inovmicro-exao/c03-premier-programme-radio/icone.png" alt="Deux talkies-walkies orange vus de face et de dos" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

## De quoi parle-t-on ?

Un talkie-walkie réglé sur le canal 3 n'entend que les autres talkies-walkies du canal 3. Un groupe de discussion sur un téléphone n'envoie ses messages qu'à ses membres. Dans une salle où trois équipes jouent en même temps, chaque carte entendrait pourtant toutes les autres : la carte de la table 1 afficherait les messages de la table 2. Il suffit que chaque équipe convienne d'un numéro pour que les autres ne l'entendent plus.

Ce numéro s'appelle le **groupe radio**. Cette fiche montre comment envoyer et recevoir un message avec quelques blocs de radio, puis comment faire parler deux cartes : sur l'une, un appui sur le bouton A envoie « Bonjour ! », sur l'autre, le message défile à l'écran. Le même programme tourne sur toutes les cartes.

:::info[Composants intégrés, rien à câbler]
L'écran, les boutons et la radio sont déjà sur la STeaMi. Aucun montage à faire : on programme directement.
:::

### Glossaire

- **Radio** : la façon dont les cartes s'envoient des messages sans fil, à courte portée.
- **Groupe radio** : un numéro de 0 à 255. Les cartes d'un même groupe s'entendent, celles de deux groupes différents s'ignorent.
- **Chaîne** : un texte, c'est-à-dire une suite de caractères comme « Bonjour ! ».

---

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de :

- **Distinguer** l'envoi et la réception d'un message radio, et les placer dans un programme.
- **Expliquer** à quoi sert le groupe radio et pourquoi chaque équipe choisit le sien.
- **Faire dialoguer** deux cartes avec le même programme.
- **Lire** le même programme en blocs, en MicroPython et en Arduino.
- **Imaginer** d'autres messages à envoyer avec un bouton.

---

## Étape 1 : Découvrir les blocs de radio

Dans l'éditeur, les blocs de radio se trouvent dans la catégorie **Communication**, sous-catégorie **Radio intégrée**. Voici ceux du premier programme et leurs voisins.

| Bloc                                           | Ce qu'il fait                                                                                  |
| ---------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| <Bloc type="communication_steami_radio_config" /> | Choisit le groupe radio de la carte, de 0 à 255.                                               |
| <Bloc type="communication_steami_radio_sendString" /> | Envoie un texte, de 128 octets au plus, à toutes les cartes du groupe.                         |
| <Bloc type="communication_steami_radio_sendNumber" /> | Envoie un nombre.                                                                              |
| <Bloc type="communication_steami_radio_sendValue" /> | Envoie un nom et sa valeur, par exemple « température = 21 ».                                  |
| <Bloc type="communication_steami_radio_onStringReceived" /> | Exécute ses instructions quand un texte arrive. Le texte est rangé dans la variable indiquée.  |
| <Bloc type="communication_steami_radio_onNumberReceived" /> | Même chose pour un nombre.                                                                     |
| <Bloc type="communication_steami_radio_onValueReceived" /> | Même chose pour un nom et sa valeur, rangés dans deux variables.                               |
| <Bloc type="communication_steami_radio_showActivity" /> | Montre en haut de l'écran une petite icône quand la carte envoie ou reçoit.                    |

Le bloc « configurer » ne règle qu'une chose, le groupe. Le livret d'origine, écrit pour la micro:bit, demandait aussi un canal, une puissance et une taille de données : la STeaMi ne propose que le groupe.

### Les blocs de base du programme

- **Au démarrage** exécute ses instructions une seule fois, quand la carte s'allume. **Répéter indéfiniment** les exécute en boucle, sans s'arrêter.
- <Bloc type="io_steami_buttonWasPressed" /> est vrai si le bouton a été appuyé depuis le dernier test, même brièvement. Son voisin <Bloc type="io_steami_buttonPressed" /> n'est vrai que si le bouton est enfoncé à l'instant précis du test. Pendant qu'une carte envoie, elle ne regarde plus ses boutons : seul « a été appuyé » garde la trace de l'appui.

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '800px'}}>
  <img src="/img/ressources/inovmicro-exao/c03-premier-programme-radio/appui-pendant-envoi.svg" alt="Chronogramme. En haut, la carte est occupée par un envoi pendant lequel elle ne lit pas ses boutons. En dessous, le bouton A est appuyé puis relâché pendant cet envoi. Quand le programme teste le bouton, après l'envoi, « est appuyé » répond non car le bouton est déjà relâché, et « a été appuyé » répond oui car l'appui a été retenu." style={{width: '100%', height: 'auto'}} />
  <figcaption>Un appui fait pendant un envoi : seul « a été appuyé » s'en souvient.</figcaption>
</figure>
- <Bloc type="display_steami_scroll" /> fait passer un texte de droite à gauche au milieu de l'écran, jusqu'au bout.
- <Bloc type="communication_serialWrite" /> (non utilisé ici) envoie un texte à l'ordinateur plutôt qu'à l'écran de la carte, utile pour surveiller un programme.

### Pourquoi un groupe par équipe ?

Les cartes ne s'adressent pas à une autre carte en particulier : un message part dans l'air et toutes les cartes du même groupe le reçoivent. C'est ce qui rend possibles les activités d'espionnage de la suite du kit, puisqu'une carte malveillante entend ce qui passe sans rien faire de spécial.

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '800px'}}>
  <img src="/img/ressources/inovmicro-exao/c03-premier-programme-radio/diffusion.svg" alt="Une carte en groupe 0 envoie « Bonjour ! » après un appui sur A. Le message part vers trois cartes du groupe 0 : les deux cartes de l'équipe le reçoivent, et une carte de la table voisine, restée elle aussi sur le groupe 0, le reçoit également." style={{width: '100%', height: 'auto'}} />
  <figcaption>Le message n'a pas de destinataire : toutes les cartes du groupe le reçoivent, même celle d'une autre table.</figcaption>
</figure>

Dans une salle, il faut donc séparer les équipes. Les programmes du kit sont fournis avec le groupe 0. Avec plusieurs équipes, chacune choisit un numéro différent (1, 2, 3...) et le règle sur ses trois cartes, avant de commencer. Si deux équipes gardent le même numéro, leurs cartes se parlent entre elles.

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '800px'}}>
  <img src="/img/ressources/inovmicro-exao/c03-premier-programme-radio/groupes-salle.svg" alt="Trois tables dans une salle, avec trois cartes chacune. La table 1 est en groupe 1, la table 2 en groupe 2, la table 3 en groupe 3. Une carte de la table 1 envoie : ses deux voisines reçoivent « Bonjour ! », les cartes des tables 2 et 3 ignorent le message." style={{width: '100%', height: 'auto'}} />
  <figcaption>Un groupe par équipe : le message traverse la salle, mais seul le groupe 1 le garde.</figcaption>
</figure>

---

## Étape 2 : Programmer

Le programme est le même pour toutes les cartes. Au démarrage, il règle le groupe radio, puis affiche son titre et le nom radio de la carte. Ensuite il tourne en boucle :

1. si le bouton A **a été appuyé**, la carte envoie la chaîne « Bonjour ! » ;
2. si une chaîne est reçue, elle défile sur l'écran.

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '640px'}}>
  <img src="/img/ressources/inovmicro-exao/c03-premier-programme-radio/boucle-programme.svg" alt="Organigramme. Au démarrage, le programme règle le groupe radio sur 0 et affiche le titre et le nom radio. Puis il répète indéfiniment : si le bouton A a été appuyé, il envoie « Bonjour ! » ; si une chaîne est reçue, il la fait défiler ; il attend un peu et recommence." style={{width: '100%', height: 'auto'}} />
  <figcaption>Le programme, tour après tour : un test pour envoyer, un test pour recevoir.</figcaption>
</figure>

Choisir un seul des trois langages : ils font la même chose et se parlent entre eux. Une carte programmée en blocs peut discuter avec une carte programmée en Arduino.

<Tabs groupId="langage" defaultValue="blocs">
<TabItem value="blocs" label="Blocs">

<Blocs sample="kit-cyber/ch03-premier-programme" alt="Programme en blocs. Au démarrage : le message prend la valeur Bonjour !, la radio est configurée sur le groupe 0, puis l'écran est effacé, le titre Premier programme et le nom Bluetooth de la carte sont dessinés, l'écran est actualisé et l'activité radio est affichée. En boucle : si le bouton A a été appuyé, la carte envoie le message par radio ; si une chaîne est reçue, elle défile sur l'écran ; une courte attente termine chaque tour." />

Le cadre affiche le programme en blocs. Son onglet MicroPython montre le code que l'éditeur génère à partir des blocs. L'onglet MicroPython de la page, à côté, présente un programme écrit à la main : il fait la même chose et se lit plus facilement. Le bouton « Ouvrir dans Vittascience » ouvre les blocs dans l'éditeur.

</TabItem>
<TabItem value="micropython" label="MicroPython">

Ce programme, écrit à la main, fait la même chose que les blocs. Le bouton « Essayer sur la carte » l'exécute dans la mémoire de la carte, sans l'enregistrer.

```python file=.external/micropython-steami-sample/examples/kit-cyber/ch03-premier-programme/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/kit-cyber/ch03-premier-programme/ch03-premier-programme.ino
```

<EssayerExemple id="kit-cyber/ch03-premier-programme" source="sample" />

</TabItem>
</Tabs>

### Fonctionnement du programme

- Le programme commence par régler le groupe radio sur 0. C'est la seule chose à changer pour qu'une équipe ait son propre groupe : le bloc « configurer Groupe » en blocs, la constante `GROUPE` en MicroPython et en Arduino.
- Le titre « Premier programme » et le nom radio de la carte (le bloc « nom Bluetooth de la carte ») s'affichent. Ce nom, de la forme `STeaMi-XXXX`, est propre à chaque carte et permet de les reconnaître sur la table.
- Pour l'envoi, le test porte sur le bouton A « a été appuyé ». Il retient un appui même si la carte était occupée à ce moment-là, ce qui compte puisqu'un envoi la bloque environ 0,6 s.
- Chaque chaîne reçue défile sur l'écran. Les nombres et les valeurs, qui existent aussi, ne servent pas ici.

---

## Étape 3 : Tester avec deux cartes

1. Mettre le programme sur la première carte, puis sur la seconde, selon le langage choisi.
   - Avec Vittascience, téléverser le programme en l'enregistrant sous le nom `main.py`, comme dans la fiche [Prendre en main la STeaMi sur l'éditeur Vittascience](/ressources/inovmicro-exao/t05-vittascience) : il démarre alors dès que la carte est alimentée.
   - En MicroPython, « Essayer sur la carte » exécute le programme dans la mémoire de la carte, sans l'enregistrer : la carte doit rester branchée.
   - En Arduino, « Essayer sur la carte » installe sur la carte le programme déjà compilé, qui reste après le débranchement.
2. Vérifier l'écran de chaque carte : le titre « Premier programme » apparaît en haut, le nom radio de la carte en bas.
3. Appuyer sur le bouton A de la première carte.
4. Observer la seconde : « Bonjour ! » défile sur son écran.
5. Appuyer sur A de la seconde carte : le message défile sur la première.

<div style={{display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', margin: '1rem auto'}}>
  <figure style={{margin: 0, textAlign: 'center', flex: '0 1 280px'}}>
    <img src="/img/ressources/inovmicro-exao/c03-premier-programme-radio/demarrage.png" alt="Écran rond d'une STeaMi V1c au démarrage : le titre Premier programme en haut, le nom radio STeaMi-39FA en bas" style={{width: '100%', height: 'auto'}} />
    <figcaption style={{margin: 0}}>Au démarrage. Le nom radio, ici STeaMi-39FA, change d'une carte à l'autre.</figcaption>
  </figure>
  <figure style={{margin: 0, textAlign: 'center', flex: '0 1 280px'}}>
    <img src="/img/ressources/inovmicro-exao/c03-premier-programme-radio/reception.png" alt="Écran rond d'une STeaMi V1c qui reçoit un message : le titre et le nom radio restent, le texte Bonjour ! défile au milieu" style={{width: '100%', height: 'auto'}} />
    <figcaption style={{margin: 0}}>À la réception. Le titre reste en place, « Bonjour ! » défile au milieu.</figcaption>
  </figure>
</div>

« Bonjour ! » tient dans une seule trame : pendant l'envoi, la carte ne répond plus à ses boutons pendant environ 0,6 s, et jusqu'à 3 s de plus si d'autres cartes émettent. C'est normal : elle émet, et elle ne peut pas écouter en même temps.

:::info[Rejouer avec trois cartes]
Avec une troisième carte, un appui sur A d'une carte fait défiler « Bonjour ! » sur les deux autres. Le groupe radio ne change rien tant que toutes les cartes ont le même numéro.
:::

---

## Étape 4 : Améliorer

### Pour réfléchir

- Que se passe-t-il si une carte de la table voisine, réglée sur le même groupe, appuie sur son bouton A ?
- Que se passe-t-il si vous réglez une de vos cartes sur le groupe 1 et laissez les autres sur 0 ?

### À essayer

- Remplacer « Bonjour ! » par un autre message, puis le renvoyer.
- Régler vos trois cartes sur un groupe de votre choix et vérifier que votre équipe se parle toujours.
- Faire envoyer un second message par le bouton B.
- Imaginer un message qui aurait un sens pour votre équipe, par exemple un mot de passe de salle, et le faire envoyer par un bouton.

Le programme Arduino de la page est déjà compilé et fixé sur le groupe 0 : pour changer le groupe ou le message en Arduino, il faut recompiler le croquis sur l'ordinateur, avec l'[Arduino IDE](https://wiki.steami.cc/docs/software/arduino/outils/arduino-ide). En blocs et en MicroPython, la modification se fait directement dans le programme.

:::info[Notes pour l'enseignant·e]

- Tous les programmes du kit utilisent le groupe 0 dans leur version de correction. Pour plusieurs équipes dans la même salle, attribuer un numéro par équipe avant la séance, à régler sur les trois cartes (bloc « configurer Groupe » ou constante `GROUPE` en MicroPython ; en Arduino, voir la note suivante). Deux équipes sur le même numéro se perturbent, ce qui illustre aussi l'écoute.
- Un envoi bloque la carte environ 0,6 s par trame (un des petits paquets radio dans lesquels un message est découpé) : « Bonjour ! » en fait une seule. Il bloque jusqu'à 3 s de plus si d'autres cartes émettent en même temps. Un appui sur A reste donc sans effet visible pendant ce temps : inviter à appuyer une seule fois et à patienter.
- « Est appuyé » ne regarde que l'état du bouton à l'instant du test, alors que « a été appuyé » retient tout appui depuis le test précédent. La carte étant bloquée pendant un envoi, le premier raterait des appuis, d'où le second dans tous les programmes du kit.
- Le simulateur ne simule pas plusieurs cartes. Une séance de radio demande de vraies cartes, au moins deux.
- Réponses à « Pour réfléchir » : une carte du même groupe, même d'une autre équipe, reçoit le message, donc la table voisine voit « Bonjour ! » défiler. Une carte réglée sur un autre groupe ne reçoit rien.
- Les cartes dont la puce n'a que 256 Kio de mémoire flash ne peuvent pas recevoir MicroPython, donc ni le programme en blocs ni celui en MicroPython.
- Le `.bin` Arduino de la page est précompilé sur le groupe 0. Pour donner un groupe à chaque équipe ou changer le message en Arduino, compiler le croquis en local (voir [Installer l'Arduino IDE](https://wiki.steami.cc/docs/software/arduino/outils/arduino-ide)) et modifier `GROUPE` ou `MESSAGE`.
- Une carte en Arduino et une carte en MicroPython échangent les mêmes messages dans le même groupe.

:::

---

## Aller plus loin

### Pour comprendre

- **[Talkie-walkie (Wikipédia)](https://fr.wikipedia.org/wiki/Talkie-walkie)** : un émetteur-récepteur où l'on parle à tour de rôle, comme la radio de la STeaMi.
- **[Bluetooth à basse consommation (Wikipédia)](https://fr.wikipedia.org/wiki/Bluetooth_%C3%A0_basse_consommation)** : la technique radio que la carte utilise pour ses messages.
- **[Radioamateur (Wikipédia)](https://fr.wikipedia.org/wiki/Radioamateur)** : des passionnés qui échangent par radio depuis plus d'un siècle, avec leurs règles de fréquences.

### Pour s'inspirer

- **[Repérer la STeaMi dans le kit cybersécurité](/ressources/inovmicro-exao/c01-carte-steami)** : l'écran, les boutons et la radio de la carte.
- **[Ouvrir l'éditeur Vittascience pour le kit cybersécurité](/ressources/inovmicro-exao/c02-editeur-vittascience)** : l'éditeur et ses commandes.
- **[Afficher du texte sur l'écran OLED](/ressources/inovmicro-exao/i10-texte-oled)** : pour changer l'aspect du message affiché.
- **[Utiliser les boutons](/ressources/inovmicro-exao/i03-boutons)** : pour aller plus loin avec A et B.
- **[Enigma (Wikipédia)](https://fr.wikipedia.org/wiki/Enigma_(machine))** : la machine qui chiffrait les messages radio de l'armée allemande, des messages que n'importe qui pouvait capter.
- **[Cybermalveillance.gouv.fr](https://www.cybermalveillance.gouv.fr/)** : conseils publics pour se protéger en ligne.

---

_Cette fiche fait partie du projet [I-Novmicro #2 : Action EXAO](/projets/inovmicro-exao). Informations basées sur la [documentation officielle STeaMi](https://wiki.steami.cc/)._

_Adapté du livret *Kit cybersécurité* de Vittascience (A. Escriva, P. Flores), licence [CC BY-NC-SA](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.fr), disponible sur [le site de Vittascience](https://fr.vittascience.com/). Modifications : blocs de radio de la STeaMi avec un groupe radio à la place du canal, de la puissance et de la taille des données ; écran et nom radio ; versions MicroPython et Arduino du programme._
