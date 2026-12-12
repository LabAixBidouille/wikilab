---
id: c04-messages-en-clair
title: Interroger un serveur par radio
sidebar_label: "4. Interroger un serveur"
sidebar_position: 24
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import EssayerExemple from '@site/src/components/EssayerExemple';

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2rem', marginBottom: '1.5rem'}}>

<div style={{flex: 1}}>

# Interroger un serveur par radio

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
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
| I-Novmicro #2 | 45 min | Débutant   | 11-99 ans | 0.70.0                |

## Matériel

- 2 cartes STeaMi : une pour le client, une pour le serveur
- 1 câble USB de données (micro-USB pour une STeaMi V1a ou V1b, USB-C pour une V1c). Attention : un câble qui ne sert qu'à charger un téléphone ne fonctionnera pas.
- 1 ordinateur avec le navigateur Chrome, Edge ou un autre navigateur basé sur Chromium
- Un éditeur : Vittascience pour les blocs et MicroPython (voir la fiche [Ouvrir l'éditeur Vittascience pour le kit cybersécurité](/ressources/inovmicro-exao/c02-editeur-vittascience)), ou l'Arduino IDE, installé et configuré comme dans la page [Installer l'Arduino IDE](https://wiki.steami.cc/docs/software/arduino/outils/arduino-ide), avec la [bibliothèque STeaMi](https://wiki.steami.cc/docs/software/arduino/installation)

</div>

<img src="/img/ressources/inovmicro-exao/c04-messages-en-clair/icone.png" alt="Enveloppe jaune et orange ouverte, avec une lettre qui en sort" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

## De quoi parle-t-on ?

Quand vous consultez le solde de votre compte dans l'application de votre banque, votre téléphone ne le connaît pas : il pose la question à un ordinateur de la banque, qui répond. Quand vous ouvrez un site, votre navigateur demande la page à un autre ordinateur qui la lui envoie. Une borne de commande dans un restaurant, un classement de jeu en ligne ou une prévision météo sur une application fonctionnent de la même façon : un appareil demande, un autre répond.

Cette fiche reproduit ce schéma avec deux cartes. Une carte joue l'application bancaire : un appui sur le bouton A envoie une demande avec un identifiant de client. L'autre joue la banque : elle cherche l'identifiant dans sa liste de comptes et renvoie le solde, que la première fait défiler sur son écran.

Tout circule **en clair** : les messages sont écrits tels quels dans l'air. Cette fiche ne s'en préoccupe pas encore. La suivante montrera ce que cela change quand une troisième carte écoute.

:::info[Composants intégrés, rien à câbler]
L'écran, les boutons et la radio sont déjà sur la STeaMi. Aucun montage à faire : on programme directement.
:::

### Glossaire

- **Client** : l'appareil qui pose une question (ici, l'application bancaire).
- **Serveur** : l'appareil qui détient les informations et répond (ici, la banque).
- **Requête et réponse** : la question envoyée par le client, puis ce que le serveur lui renvoie.
- **Identifiant** : le code qui désigne un client, ici une suite de lettres comme `abcdef`.
- **En clair** : sans aucune protection, lisible par tous ceux qui reçoivent le message.
- **Liste** : une série de valeurs rangées dans un ordre, chacune repérée par sa position (0, 1, 2...).

---

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de :

- **Distinguer** le rôle du client et celui du serveur dans un échange.
- **Décrire** une requête et sa réponse sous la forme de deux messages radio, chacun avec un nom et une valeur.
- **Programmer** un serveur qui cherche un identifiant dans une liste et qui gère le cas d'un identifiant inconnu.
- **Lire** le même programme en blocs, en MicroPython et en Arduino.
- **Transposer** ce schéma à une autre situation de la vie courante.

---

## Étape 1 : Comprendre l'échange

Deux messages suffisent. Chacun est un message radio « nom = valeur » : le nom dit de quoi il s'agit, la valeur porte l'information.

| Message          | Envoyé par | Nom             | Valeur                       |
| ---------------- | ---------- | --------------- | ---------------------------- |
| La requête       | le client  | `demande_solde` | l'identifiant du client      |
| La réponse       | le serveur | `reponse_solde` | le solde du compte           |

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '800px'}}>
  <img src="/img/ressources/inovmicro-exao/c04-messages-en-clair/echange-client-serveur.svg" alt="Diagramme d'échange. Le client, l'application bancaire, envoie au serveur, la banque, la requête demande_solde = abcdef après un appui sur A. Le serveur cherche abcdef dans ses listes, puis renvoie la réponse reponse_solde = cent vingt cinq, que le client fait défiler. Les deux messages sont en clair : toute carte du même groupe peut les lire." style={{width: '100%', height: 'auto'}} />
  <figcaption>Une requête, puis une réponse : deux messages « nom = valeur », lisibles par toutes les cartes du groupe.</figcaption>
</figure>

Le serveur garde deux listes de même longueur : les identifiants et les soldes. Le solde d'un compte est rangé à la même position que son identifiant. Dans les programmes, le premier compte est `abcdef` avec le solde « cent vingt cinq », le deuxième `ghijkl` avec « quarante six ». Les soldes sont déjà écrits en lettres, ce qui servira dans la fiche sur le chiffrement.

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '800px'}}>
  <img src="/img/ressources/inovmicro-exao/c04-messages-en-clair/listes-paralleles.svg" alt="Deux listes côte à côte. Identifiants : abcdef en position 0, ghijkl en 1, mnopqr en 2, stuvwx en 3. Soldes : cent vingt cinq en 0, quarante six en 1, mille trois cents quarante quatre en 2, trois en 3. Une flèche relie abcdef à cent vingt cinq, tous deux en position 0." style={{width: '100%', height: 'auto'}} />
  <figcaption>La position relie les deux listes : le solde de abcdef est à la même position que lui.</figcaption>
</figure>

Pour répondre, le serveur cherche la position de l'identifiant reçu, puis lit le solde à cette position. Si l'identifiant n'existe pas, la recherche échoue et provoque une erreur qui arrêterait la carte. Le serveur la rattrape alors et répond `-999`, une valeur qui signifie « compte inconnu ».

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '800px'}}>
  <img src="/img/ressources/inovmicro-exao/c04-messages-en-clair/essayer-exception.svg" alt="Organigramme. Le serveur reçoit demande_solde et essaie de chercher la position de l'identifiant dans la liste. S'il le trouve, par exemple abcdef, il envoie le solde de la même position, reponse_solde = cent vingt cinq. S'il ne le trouve pas, par exemple zzzzzz, l'erreur est rattrapée et il envoie reponse_solde = -999." style={{width: '100%', height: 'auto'}} />
  <figcaption>Le bloc « essayer » : une réponse dans tous les cas, même pour un compte inconnu.</figcaption>
</figure>

### Les blocs nouveaux

| Bloc                                                   | Ce qu'il fait                                                                                    |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| <Bloc type="communication_steami_radio_sendValue" /> | Envoie un message avec un nom et une valeur (voir la fiche précédente).                          |
| <Bloc type="communication_steami_radio_onValueReceived" /> | Exécute ses instructions quand un message arrive. Le nom et la valeur sont rangés dans deux variables. |
| <Bloc type="lists_indexOf" /> | Donne la position d'un élément dans une liste. Si l'élément n'y est pas, c'est une erreur.        |
| <Bloc type="lists_getIndex" /> | Donne l'élément qui se trouve à une position.                                                    |
| <Bloc type="exception_try" /> | Exécute la première partie ; si une erreur survient, exécute la seconde au lieu d'arrêter la carte. |

Les blocs de liste se trouvent dans la catégorie **Listes**, et le bloc « essayer » dans la catégorie **Exceptions**.

---

## Étape 2 : Programmer le client

Le client doit faire deux choses, dans une boucle sans fin :

1. quand le bouton A **a été appuyé**, envoyer la valeur `demande_solde` avec l'identifiant `abcdef` ;
2. quand un message arrive, ne retenir que celui qui s'appelle `reponse_solde` et faire défiler sa valeur sur l'écran. Tout autre message est ignoré.

Au démarrage, la carte règle son groupe radio, affiche son titre « Client » et son nom radio. Pour trouver la solution sans aide, essayer d'écrire ce programme avant d'ouvrir la correction.

Un conseil pour déboguer : écrire le nom et la valeur reçus dans la console pour voir ce qui arrive vraiment.

**Correction du client**

<Tabs groupId="langage" defaultValue="blocs">
<TabItem value="blocs" label="Blocs">

<Blocs sample="kit-cyber/ch04-client" alt="Programme en blocs du client. Au démarrage : la radio est configurée sur le groupe 0, l'identifiant prend la valeur abcdef, puis l'écran est effacé, le titre Client et le nom Bluetooth de la carte sont dessinés, l'écran est actualisé et l'activité radio est affichée. En boucle : si le bouton A a été appuyé, la carte envoie la valeur demande_solde avec l'identifiant ; si une valeur est reçue et que son nom est reponse_solde, la valeur défile sur l'écran ; une courte attente termine chaque tour." />

Le bouton « Ouvrir dans Vittascience » ouvre les blocs dans l'éditeur.

</TabItem>
<TabItem value="micropython" label="MicroPython">

Le bouton « Essayer sur la carte » exécute le programme dans la mémoire de la carte, sans l'enregistrer.

```python file=.external/micropython-steami-sample/examples/kit-cyber/ch04-client/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/kit-cyber/ch04-client/ch04-client.ino
```

<EssayerExemple id="kit-cyber/ch04-client" source="sample" />

</TabItem>
</Tabs>

---

## Étape 3 : Programmer le serveur

Le serveur n'a pas de bouton : il attend. Pour chaque message reçu :

1. si le nom est `demande_solde`, chercher la valeur reçue (l'identifiant) dans la liste des identifiants ;
2. envoyer `reponse_solde` avec le solde qui se trouve à la même position dans la liste des soldes ;
3. si l'identifiant n'est pas dans la liste, envoyer `reponse_solde` avec la valeur `-999`. C'est le rôle du bloc « essayer ... en cas d'exception » : la recherche est dans la première partie, la réponse `-999` dans la seconde.

**Correction du serveur**

<Tabs groupId="langage" defaultValue="blocs">
<TabItem value="blocs" label="Blocs">

<Blocs sample="kit-cyber/ch04-serveur" alt="Programme en blocs du serveur. Au démarrage : la radio est configurée sur le groupe 0, deux listes sont créées, les identifiants abcdef, ghijkl, mnopqr et stuvwx et les soldes écrits en lettres, puis l'écran affiche le titre Serveur et le nom Bluetooth de la carte avec l'activité radio. En boucle : si une valeur est reçue dont le nom est demande_solde, le bloc essayer cherche la position de l'identifiant dans la liste des identifiants et envoie reponse_solde avec l'élément de même position dans la liste des soldes ; en cas d'exception, il envoie reponse_solde avec la valeur -999." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/kit-cyber/ch04-serveur/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/kit-cyber/ch04-serveur/ch04-serveur.ino
```

<EssayerExemple id="kit-cyber/ch04-serveur" source="sample" />

</TabItem>
</Tabs>

---

## Étape 4 : Tester avec deux cartes

1. Mettre le programme du serveur sur la première carte, puis celui du client sur la seconde, selon le langage choisi.
   - Avec Vittascience, téléverser chaque programme en l'enregistrant sous le nom `main.py`, comme dans la fiche [Prendre en main la STeaMi sur l'éditeur Vittascience](/ressources/inovmicro-exao/t05-vittascience) : il démarre alors dès que la carte est alimentée.
   - En MicroPython, « Essayer sur la carte » exécute le programme dans la mémoire de la carte, sans l'enregistrer : la carte doit rester branchée.
   - En Arduino, « Essayer sur la carte » installe sur la carte le programme déjà compilé, qui reste après le débranchement.
2. Vérifier les écrans : le titre « Serveur » ou « Client » en haut, le nom radio de la carte en bas.
3. Appuyer une fois sur le bouton A du client, puis patienter.
4. Après quelques secondes, « cent vingt cinq » défile sur l'écran du client : c'est le solde du compte `abcdef`.

<div style={{display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', margin: '1rem auto'}}>
  <figure style={{margin: 0, textAlign: 'center', flex: '0 1 220px'}}>
    <img src="/img/ressources/inovmicro-exao/c04-messages-en-clair/serveur-demarrage.png" alt="Écran rond d'une STeaMi V1c au démarrage : le titre Serveur en haut, le nom radio de la carte en bas" style={{width: '100%', height: 'auto'}} />
    <figcaption style={{margin: 0}}>Le serveur au démarrage.</figcaption>
  </figure>
  <figure style={{margin: 0, textAlign: 'center', flex: '0 1 220px'}}>
    <img src="/img/ressources/inovmicro-exao/c04-messages-en-clair/client-demarrage.png" alt="Écran rond d'une STeaMi V1c au démarrage : le titre Client en haut, le nom radio de la carte en bas" style={{width: '100%', height: 'auto'}} />
    <figcaption style={{margin: 0}}>Le client au démarrage.</figcaption>
  </figure>
  <figure style={{margin: 0, textAlign: 'center', flex: '0 1 220px'}}>
    <img src="/img/ressources/inovmicro-exao/c04-messages-en-clair/client-reponse.png" alt="Écran rond du client : le titre Client reste en haut, le texte cent vingt cinq défile au milieu" style={{width: '100%', height: 'auto'}} />
    <figcaption style={{margin: 0}}>Le client reçoit la réponse : « cent vingt cinq » défile.</figcaption>
  </figure>
</div>

Un envoi bloque la carte de 1,6 à 3 s, car le message compte plusieurs trames de [environ 0,6 s chacune](/ressources/inovmicro-exao/c03-premier-programme-radio). Le client ne regarde plus ses boutons pendant ce temps, et le serveur, lui non plus, ne peut pas écouter pendant qu'il répond. Appuyer une seule fois sur A et attendre la réponse.

:::info[Essayer un autre compte]
Pour interroger un autre compte, changer l'identifiant du client : `ghijkl` donne « quarante six ». Avec un identifiant que le serveur ne connaît pas, le client reçoit `-999`.
:::

---

## Étape 5 : Améliorer

### Pour réfléchir

- Pourquoi le serveur répond-il `-999` au lieu de ne rien faire quand l'identifiant est inconnu ?
- Que se passerait-il, sur la carte du serveur, si le bloc « essayer » était retiré et qu'un identifiant inconnu arrivait ?
- Une troisième carte réglée sur le même groupe radio est posée sur la table. Que peut-elle lire de l'échange ?

### À essayer

- Changer l'identifiant du client pour interroger un autre compte, puis un compte qui n'existe pas.
- Ajouter un cinquième compte, avec son identifiant et son solde, dans les deux listes du serveur.
- Faire envoyer par le bouton B la demande d'un second identifiant.
- Imaginer une autre situation client et serveur, par exemple une carte qui demande la température d'une salle et une autre qui répond, et écrire les noms et les valeurs des deux messages.

Le programme Arduino de la page est déjà compilé et fixé sur le groupe 0, avec l'identifiant `abcdef` : pour changer l'identifiant, les comptes ou le groupe en Arduino, il faut recompiler le croquis sur l'ordinateur, avec l'[Arduino IDE](https://wiki.steami.cc/docs/software/arduino/outils/arduino-ide). En blocs et en MicroPython, la modification se fait directement dans le programme.

:::info[Notes pour l'enseignant·e]

- Le livret d'origine demande aux élèves de construire eux-mêmes le client et le serveur, avec une correction. Cette fiche donne la consigne de chaque programme puis la correction : pour garder l'exercice, laisser les élèves écrire leur programme avant d'ouvrir l'onglet de correction.
- Les programmes utilisent le groupe 0. Avec plusieurs équipes dans la salle, attribuer un numéro par équipe (bloc « configurer Groupe », constante `GROUPE` en MicroPython, ou recompilation en Arduino). Deux équipes sur le même numéro se répondent mutuellement.
- Un envoi bloque la carte de 1,6 à 3 s, et jusqu'à 3 s de plus si d'autres cartes émettent. Les programmes testent « a été appuyé » : le bouton garde la trace d'un appui même si la carte était occupée. Inviter à appuyer une seule fois et à patienter.
- Valeurs vérifiées sur les cartes : l'identifiant `abcdef` donne « cent vingt cinq », `ghijkl` donne « quarante six », un identifiant inconnu donne `-999`.
- Réponses à « Pour réfléchir » :
  - Le serveur répond `-999` pour que le client ne reste pas sans nouvelles et pour signaler l'erreur au lieu de se taire.
  - Sans le bloc « essayer », la recherche d'un identifiant absent provoque une erreur qui arrête le programme du serveur, qui ne répond alors plus à personne.
  - Toute carte du même groupe lit la demande et le solde, puisque les messages circulent en clair (suite dans la fiche suivante).
- Une carte en Arduino et une carte en MicroPython se comprennent : le client Arduino peut interroger un serveur MicroPython, et inversement, tant que le groupe est le même.
- Pour recompiler en Arduino, la bibliothèque STeaMi doit être en version 0.75.0 ou plus récente (fonction de défilement du texte).
- Le simulateur ne simule pas plusieurs cartes. Cette séance demande de vraies cartes, au moins deux.
- Les cartes dont la puce n'a que 256 Kio de mémoire flash ne peuvent pas recevoir MicroPython, donc ni le programme en blocs ni celui en MicroPython.

:::

---

## Aller plus loin

### Pour comprendre

- **[Architecture client-serveur (Wikipédia)](https://fr.wikipedia.org/wiki/Client-serveur)** : le modèle où un appareil demande et un autre répond, à l'origine du Web.
- **[HTTP (Wikipédia)](https://fr.wikipedia.org/wiki/Hypertext_Transfer_Protocol)** : le dialogue de requêtes et de réponses entre un navigateur et un site.

### Pour s'inspirer

- **[Envoyer un premier message par radio](/ressources/inovmicro-exao/c03-premier-programme-radio)** : le groupe radio et les blocs d'envoi.
- **[Utiliser les boutons](/ressources/inovmicro-exao/i03-boutons)** : pour aller plus loin avec A et B.
- **[Afficher du texte sur l'écran OLED](/ressources/inovmicro-exao/i10-texte-oled)** : pour changer l'aspect de la réponse affichée.
- **[Cybermalveillance.gouv.fr](https://www.cybermalveillance.gouv.fr/)** : conseils publics pour se protéger en ligne.

---

_Cette fiche fait partie du projet [I-Novmicro #2 : Action EXAO](/projets/inovmicro-exao). Informations basées sur la [documentation officielle STeaMi](https://wiki.steami.cc/)._

_Adapté du livret *Kit cybersécurité* de Vittascience (A. Escriva, P. Flores), licence [CC BY-NC-SA](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.fr), disponible sur [le site de Vittascience](https://fr.vittascience.com/). Modifications : messages radio de la STeaMi avec un groupe radio, écran rond de la carte, soldes écrits en lettres dès ce chapitre, versions MicroPython et Arduino des programmes._
