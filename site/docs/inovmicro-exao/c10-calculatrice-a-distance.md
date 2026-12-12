---
id: c10-calculatrice-a-distance
title: Faire calculer un serveur à distance
sidebar_label: "10. Faire calculer un serveur"
sidebar_position: 30
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import EssayerExemple from '@site/src/components/EssayerExemple';

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2rem', marginBottom: '1.5rem'}}>

<div style={{flex: 1}}>

# Faire calculer un serveur à distance

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--primary">Mathématiques</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--info">Radio</span>
  <span className="badge badge--info">Cybersécurité</span>
  <span className="badge badge--info">Boutons</span>
  <span className="badge badge--warning">MicroPython</span>
  <span className="badge badge--secondary">Vittascience</span>
  <span className="badge badge--secondary">Arduino</span>
</div>

| Projet        | Durée  | Difficulté    | Âge       | Logiciel STeaMi testé |
| ------------- | ------ | ------------- | --------- | --------------------- |
| I-Novmicro #2 | 45 min | Intermédiaire | 11-99 ans | 0.70.0                |

## Matériel

- 2 cartes STeaMi : un client et un serveur
- 1 câble USB de données (micro-USB pour une STeaMi V1a ou V1b, USB-C pour une V1c). Attention : un câble qui ne sert qu'à charger un téléphone ne fonctionnera pas.
- 1 ordinateur avec le navigateur Chrome, Edge ou un autre navigateur basé sur Chromium
- Un éditeur : Vittascience pour les blocs et MicroPython (voir la fiche [Ouvrir l'éditeur Vittascience pour le kit cybersécurité](/ressources/inovmicro-exao/c02-editeur-vittascience)), ou l'Arduino IDE, installé et configuré comme dans la page [Installer l'Arduino IDE](https://wiki.steami.cc/docs/software/arduino/outils/arduino-ide), avec la [bibliothèque STeaMi](https://wiki.steami.cc/docs/software/arduino/installation)

</div>

<img src="/img/ressources/inovmicro-exao/c10-calculatrice-a-distance/icone.png" alt="Calculatrice jaune, orange, rouge et bleue avec les signes plus, moins, fois et divisé" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

## De quoi parle-t-on ?

Dans un tableur en ligne, on tape une formule et la cellule affiche le résultat. Dans la barre de recherche d'un moteur, on écrit `12*7` et la réponse apparaît avant même d'avoir validé. Sur un forum, un robot répond aux commandes que les membres lui écrivent. Dans un jeu, une console permet de taper une instruction pour obtenir un objet. Dans chaque cas, un programme reçoit un texte écrit par quelqu'un d'autre, puis le **fait exécuter**.

Cette fiche construit la version la plus simple de cette idée : une **calculatrice à distance**. Le client envoie par radio un calcul écrit en texte, comme `3*(2+7)`. Le serveur exécute ce texte et renvoie le résultat. Cela marche, et c'est très pratique. C'est aussi dangereux, comme la fiche suivante le montrera : le serveur exécute tout ce qu'on lui envoie, sans se demander si c'est bien un calcul.

:::info[Composants intégrés, rien à câbler]
L'écran, les boutons et la radio sont déjà sur la STeaMi. Aucun montage à faire : on programme directement.
:::

### Glossaire

- **Expression** : un calcul écrit sous forme de texte, comme `3*(2+7)`.
- **Exécuter du texte** : demander à l'ordinateur de lire un texte comme s'il s'agissait d'un morceau de programme. En Python, la fonction `exec` le fait.
- **Entrée** : tout ce qu'un programme reçoit de l'extérieur (un message radio, une saisie au clavier, un fichier). Une entrée n'est jamais sûre d'avance.
- **Requête et réponse** : le client demande (`CALCUL`), le serveur répond (`RESULTAT`), comme dans la fiche [Interroger un serveur par radio](/ressources/inovmicro-exao/c04-messages-en-clair).

---

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de :

- **Décrire** le dialogue entre le client et le serveur : quel message part, lequel revient.
- **Programmer** un serveur qui exécute un calcul reçu par radio et renvoie le résultat.
- **Utiliser** une gestion d'erreur (`try` et `except`) pour que le serveur ne s'arrête pas sur un calcul faux.
- **Expliquer** pourquoi exécuter un texte reçu sans le vérifier est risqué.
- **Imaginer** d'autres services qui exécutent ce qu'on leur envoie, et ce qu'ils devraient contrôler.

---

## Étape 1 : Comprendre le dialogue

Les deux cartes se parlent avec deux messages, de la forme « nom = valeur » :

| Message    | Sens               | Valeur                                    |
| ---------- | ------------------ | ----------------------------------------- |
| `CALCUL`   | client vers serveur | le calcul écrit en texte, par exemple `3*(2+7)` |
| `RESULTAT` | serveur vers client | le résultat du calcul, ou `erreur`         |

Au démarrage, et à chaque appui sur le bouton A, le client envoie le calcul `3*(2+7)`. Le serveur le calcule, ce qui donne 27, et le renvoie. Le client fait défiler la valeur reçue sur son écran. Toutes les cartes du groupe entendent aussi la réponse, y compris le client : c'est lui qui l'affiche.

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '800px'}}>
  <img src="/img/ressources/inovmicro-exao/c10-calculatrice-a-distance/echange-calcul.svg" alt="Le client à gauche envoie au serveur à droite le message CALCUL = 3*(2+7), flèche orange. Le serveur exécute le texte reçu, resultat = 3*(2+7), et répond RESULTAT = 27, flèche verte. Le client fait défiler 27 sur son écran : il ne calcule jamais." style={{width: '100%', height: 'auto'}} />
  <figcaption>Le dialogue : le client envoie le calcul, le serveur le fait et renvoie le résultat.</figcaption>
</figure>

### Exécuter du texte

Le texte reçu est une chaîne de caractères, pas encore un calcul. Pour obtenir le résultat, le serveur compose la phrase `resultat = 3*(2+7)` et la fait exécuter comme si elle faisait partie du programme. Après cette ligne, la variable `resultat` vaut 27 et le serveur peut l'envoyer.

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '800px'}}>
  <img src="/img/ressources/inovmicro-exao/c10-calculatrice-a-distance/execution-texte.svg" alt="Quatre étapes de gauche à droite. 1, le texte reçu 3*(2+7). 2, la phrase composée resultat = 3*(2+7). 3, exec exécute la phrase et la variable resultat vaut 27. 4, le serveur envoie RESULTAT = 27, la variable et non le texte. Si l'exécution échoue, par exemple avec 3+, une flèche rouge en pointillés mène à l'envoi de RESULTAT = erreur. Aucune étape ne vérifie que le texte reçu est bien un calcul." style={{width: '100%', height: 'auto'}} />
  <figcaption>Le serveur compose une phrase avec le calcul reçu, l'exécute, puis envoie la variable ou erreur.</figcaption>
</figure>

| Bloc                                   | Ce qu'il fait                                                                  |
| -------------------------------------- | ------------------------------------------------------------------------------ |
| <Bloc type="io_steami_exec" /> | Exécute le texte donné comme du code Python (c'est le `exec` de Python).       |
| <Bloc type="text_join" /> | Colle plusieurs textes bout à bout : ici `resultat = ` et le calcul reçu.      |
| <Bloc type="exception_try" /> | Tente d'exécuter les blocs ; en cas d'erreur, passe à la partie « exception ». |

Le bloc d'exécution se trouve dans la catégorie **Entrées/Sorties**, le bloc « essayer » dans la catégorie **Exceptions**. Ce dernier évite que la carte s'arrête si le texte reçu n'est pas un calcul valable : le serveur répond alors `erreur`.

---

## Étape 2 : Écrire le client et le serveur

Les deux programmes sont courts. Le travail consiste à les écrire à partir de ces consignes, puis à comparer avec les corrections plus bas.

Pour le **client** :

1. régler la radio sur le groupe de l'équipe, puis afficher le titre `Client` ;
2. au démarrage, envoyer la valeur `CALCUL` avec le texte `3*(2+7)` ;
3. dans la boucle, renvoyer ce même calcul quand le bouton A a été appuyé ;
4. quand une valeur arrive avec le nom `RESULTAT`, faire défiler sa valeur sur l'écran.

Pour le **serveur** :

1. régler la radio sur le même groupe, puis afficher le titre `Serveur` ;
2. dans la boucle, attendre une valeur dont le nom est `CALCUL` ;
3. essayer d'exécuter le texte `resultat = ` suivi du calcul reçu, puis envoyer `RESULTAT` avec la variable `resultat` ;
4. si l'exécution échoue, envoyer `RESULTAT` avec le texte `erreur`.

Pour se débloquer : n'exécuter le calcul que si le nom reçu est bien `CALCUL`, composer `resultat = ` et la valeur reçue sans ajouter de guillemets autour du calcul, envoyer la variable `resultat` et non le texte du calcul, et afficher le nom et la valeur reçus dans la console pour voir ce qui arrive.

---

## Étape 3 : Les corrections

### Le client

<Tabs groupId="langage" defaultValue="blocs">
<TabItem value="blocs" label="Blocs">

<Blocs sample="kit-cyber/ch10-client" alt="Programme en blocs du client de la calculatrice. Au démarrage : la radio est configurée sur le groupe 0, puis l'écran affiche le titre Client, le nom Bluetooth de la carte et l'activité radio, et la carte envoie la valeur CALCUL avec le texte 3*(2+7). En boucle : si le bouton A a été appuyé, la carte envoie de nouveau la valeur CALCUL avec le texte 3*(2+7) ; si une valeur est reçue dont le nom est RESULTAT, sa valeur défile sur l'écran ; une courte attente termine chaque tour." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

Le bouton « Essayer sur la carte » exécute le programme dans la mémoire de la carte, sans l'enregistrer.

```python file=.external/micropython-steami-sample/examples/kit-cyber/ch10-client/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/kit-cyber/ch10-client/ch10-client.ino
```

<EssayerExemple id="kit-cyber/ch10-client" source="sample" />

</TabItem>
</Tabs>

### Le serveur

<Tabs groupId="langage" defaultValue="blocs">
<TabItem value="blocs" label="Blocs">

<Blocs sample="kit-cyber/ch10-serveur" alt="Programme en blocs du serveur de la calculatrice. Au démarrage : la radio est configurée sur le groupe 0, la variable resultat vaut 0, puis l'écran affiche le titre Serveur, le nom Bluetooth de la carte et l'activité radio. En boucle : si une valeur est reçue dont le nom est CALCUL, le bloc essayer exécute le code Python formé du texte resultat = suivi de la valeur reçue, puis envoie la valeur RESULTAT avec la variable resultat ; en cas d'exception, il envoie la valeur RESULTAT avec le texte erreur ; une courte attente termine chaque tour." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/kit-cyber/ch10-serveur/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/kit-cyber/ch10-serveur/ch10-serveur.ino
```

<EssayerExemple id="kit-cyber/ch10-serveur" source="sample" />

</TabItem>
</Tabs>

### Fonctionnement des programmes

- Le serveur lit le texte reçu, le colle derrière `resultat = ` et l'exécute : c'est ce qui transforme `3*(2+7)` en 27. Il ne vérifie rien avant.
- Le `try` (« essayer ») empêche un calcul faux, comme `3+`, d'arrêter la carte : le serveur répond `erreur` et continue d'écouter.
- Le client ne calcule jamais : il envoie un texte et affiche ce qui revient.
- **Arduino n'a pas de `exec`.** Un croquis ne peut pas exécuter du texte comme le fait Python. Le serveur Arduino embarque donc un petit interpréteur, écrit pour le kit (fichier `calculatrice.h`, à côté du croquis dans le [dossier du serveur](https://github.com/steamicc/arduino-steami-sample/tree/main/examples/kit-cyber/ch10-serveur)). Il lit un calcul sur la première ligne du texte, puis des instructions sur les lignes suivantes, et exécute tout ce qu'il reconnaît, sans le vérifier. Il joue le rôle du `exec` : la faille est la même, et la fiche suivante s'en sert.

---

## Étape 4 : Tester avec deux cartes

1. Mettre le programme du serveur sur la première carte et celui du client sur la deuxième. Choisir le langage de chaque carte : un serveur Arduino répond à un client MicroPython, et l'inverse.
   - Avec Vittascience, téléverser chaque programme en l'enregistrant sous le nom `main.py`, comme dans la fiche [Prendre en main la STeaMi sur l'éditeur Vittascience](/ressources/inovmicro-exao/t05-vittascience) : il démarre alors dès que la carte est alimentée.
   - En MicroPython, « Essayer sur la carte » exécute le programme dans la mémoire de la carte, sans l'enregistrer : la carte doit rester branchée.
   - En Arduino, « Essayer sur la carte » installe sur la carte le programme déjà compilé, qui reste après le débranchement.
2. Vérifier que les deux cartes sont dans le même groupe radio.
3. Démarrer le serveur en premier. Le client envoie son calcul dès son démarrage ; s'il part avant que le serveur écoute, appuyer sur le bouton A du client.
4. Patienter : l'envoi et la réponse prennent quelques secondes. Le résultat `27` défile sur l'écran du client.

<div style={{display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', margin: '1rem auto'}}>
  <figure style={{margin: 0, textAlign: 'center', flex: '0 1 280px'}}>
    <img src="/img/ressources/inovmicro-exao/c10-calculatrice-a-distance/client-demarrage.png" alt="Écran rond du client au démarrage : le titre Client en haut, le nom radio de la carte en bas, le centre vide" style={{width: '100%', height: 'auto'}} />
    <figcaption style={{margin: 0}}>Le client au démarrage.</figcaption>
  </figure>
  <figure style={{margin: 0, textAlign: 'center', flex: '0 1 280px'}}>
    <img src="/img/ressources/inovmicro-exao/c10-calculatrice-a-distance/serveur-demarrage.png" alt="Écran rond du serveur au démarrage : le titre Serveur en haut, le nom radio de la carte en bas, le centre vide" style={{width: '100%', height: 'auto'}} />
    <figcaption style={{margin: 0}}>Le serveur au démarrage.</figcaption>
  </figure>
  <figure style={{margin: 0, textAlign: 'center', flex: '0 1 280px'}}>
    <img src="/img/ressources/inovmicro-exao/c10-calculatrice-a-distance/client-reponse.png" alt="Écran rond du client : le titre Client reste en haut, le nombre 27 défile au milieu" style={{width: '100%', height: 'auto'}} />
    <figcaption style={{margin: 0}}>Le client affiche la réponse du serveur : 27.</figcaption>
  </figure>
</div>

:::info[Changer le calcul]
Dans le programme du client, remplacer `3*(2+7)` par `5+4` (le client affiche 9) ou par un calcul de votre choix, puis renvoyer le programme sur la carte. Le serveur calcule ce qu'on lui envoie, quel qu'il soit.
:::

---

## Étape 5 : Améliorer

### Pour réfléchir

- Pourquoi le serveur ne se contente-t-il pas de renvoyer le texte reçu ?
- À quoi sert le bloc « essayer » ? Que se passerait-il sans lui si le client envoyait `3+` ?
- Le serveur exécute le texte reçu sans le regarder. Qu'est-ce qui l'empêche, aujourd'hui, de recevoir autre chose qu'un calcul ?
- Le client est un programme de l'équipe, mais n'importe quelle carte du groupe peut envoyer un message `CALCUL`. Qu'en conclure sur la confiance à accorder à ce que le serveur reçoit ?
- Quels services en ligne exécutent un texte envoyé par l'utilisateur (formule, requête, commande) ? Que devraient-ils contrôler avant ?

### À essayer

- Envoyer d'autres calculs : `5+4`, `2*(3+4)`, `100-1`. Vérifier chaque résultat à la main.
- Envoyer un calcul incomplet, comme `3+`, et observer ce qui défile sur le client.
- Ajouter au client un second calcul qui part sur le bouton B.

Les programmes Arduino de la page sont déjà compilés et fixés sur le groupe 0 et le calcul `3*(2+7)` : pour changer le groupe ou le calcul en Arduino, il faut recompiler le croquis sur l'ordinateur, avec l'[Arduino IDE](https://wiki.steami.cc/docs/software/arduino/outils/arduino-ide). En blocs et en MicroPython, la modification se fait directement dans le programme.

:::info[Notes pour l'enseignant·e]

- Les programmes utilisent le groupe 0. Avec plusieurs équipes dans la salle, attribuer un numéro de groupe par équipe avant la séance (bloc « configurer Groupe », constante `GROUPE`, ou recompilation en Arduino).
- Valeurs vérifiées sur les cartes : le client envoie `3*(2+7)` au démarrage et à chaque appui sur le bouton A, le serveur répond 27 et le client le fait défiler. Un serveur Arduino répond à un client MicroPython, et réciproquement (vérifié sur cartes). Les autres réponses de cette fiche découlent du code.
- Écart au livret : le client renvoie aussi son calcul quand le bouton A a été appuyé, alors que le livret n'envoie le calcul qu'au démarrage. Cela permet de relancer l'essai sans redémarrer la carte.
- Écart au livret : en Arduino, le serveur ne peut pas exécuter de Python. Un mini-interpréteur (`calculatrice.h`) joue ce rôle : il accepte l'arithmétique sur la première ligne, puis quelques instructions reconnues. Il est volontairement naïf ici (il exécute tout ce qu'il comprend) et filtré à la fiche [Filtrer les entrées d'un programme](/ressources/inovmicro-exao/c12-filtrage-des-entrees). Hors des calculs du kit, il refuse ce qu'il ne connaît pas : `**`, `//`, `%` et les nombres décimaux donnent `erreur`, alors que Python les accepte.
- Un envoi bloque la carte de 1,6 à 3 s, et jusqu'à 3 s de plus si d'autres cartes émettent. Les programmes testent « a été appuyé » : inviter à appuyer une seule fois et à patienter.
- Cette fiche présente le risque, sans montrer l'attaque : la suite est dans la fiche [Comprendre l'injection de code](/ressources/inovmicro-exao/c11-injection-de-code). Ne pas laisser entendre que « exécuter du texte » est une mauvaise idée en soi : c'est ce que font les tableurs et les interpréteurs, à condition de maîtriser ce qui entre.
- Réponses à « Pour réfléchir » :
  - Le serveur doit calculer pour le client, qui n'a pas à le faire : renvoyer le texte reçu ne rendrait que le calcul non fait.
  - Le bloc « essayer » attrape l'erreur d'un calcul invalide ; sans lui, le programme du serveur s'arrête sur `3+` et ne répond plus à personne.
  - Rien : le serveur exécute n'importe quel texte du nom `CALCUL`, même s'il ne ressemble pas à un calcul.
  - Toute carte du même groupe peut envoyer ce message : le serveur ne peut pas savoir si l'expéditeur est le client attendu ni si le texte est honnête, donc il ne doit pas lui faire confiance.
  - Exemples : un moteur de recherche (formule), un tableur (formule), une base de données (requête SQL), un robot de messagerie (commande). Ils doivent limiter ce qui est accepté.
- Réponses à « À essayer » : `5+4` donne 9, `2*(3+4)` donne 14, `100-1` donne 99. Pour `3+`, la réponse est `erreur` (le `try` en MicroPython et en blocs, l'interpréteur en Arduino).
- Il n'y a pas de programme de départ pour cette fiche : le livret fait écrire le client et le serveur, et la page donne les consignes puis la correction. Pour garder l'exercice, ne montrer les corrections qu'après la tentative.
- Pour recompiler en Arduino, la bibliothèque STeaMi doit être en version 0.75.0 ou plus récente (fonction de défilement du texte).
- Le simulateur ne simule pas plusieurs cartes. Cette séance demande deux vraies cartes.
- Les cartes dont la puce n'a que 256 Kio de mémoire flash ne peuvent pas recevoir MicroPython, donc ni les programmes en blocs ni ceux en MicroPython.

:::

---

## Aller plus loin

### Pour comprendre

- **[Eval (Wikipédia)](https://fr.wikipedia.org/wiki/Eval)** : la fonction qui exécute un texte comme du code, présente dans beaucoup de langages.
- **[Exécution de code arbitraire (Wikipédia, en anglais)](https://en.wikipedia.org/wiki/Arbitrary_code_execution)** : l'exécution de code à distance, le risque que cette fiche annonce.
- **[Interpréteur (Wikipédia)](https://fr.wikipedia.org/wiki/Interpr%C3%A8te_(informatique))** : le programme qui lit des instructions et les exécute, comme `exec` ou le mini-interpréteur d'Arduino.
- **[Client-serveur (Wikipédia)](https://fr.wikipedia.org/wiki/Client-serveur)** : le modèle où un programme demande et un autre répond.

### Pour s'inspirer

- **[Interroger un serveur par radio](/ressources/inovmicro-exao/c04-messages-en-clair)** : le même dialogue client-serveur, avec un solde au lieu d'un calcul.
- **[Comprendre l'injection de code](/ressources/inovmicro-exao/c11-injection-de-code)** : la suite, où un message bien choisi détourne ce serveur.
- **[Découvrir les bases de MicroPython](/ressources/inovmicro-exao/t06-bases-micropython)** : variables, fonctions et gestion d'erreur en Python.
- **[Afficher du texte sur l'écran OLED](/ressources/inovmicro-exao/i10-texte-oled)** : faire défiler un message sur l'écran de la carte.
- **[Cybermalveillance.gouv.fr](https://www.cybermalveillance.gouv.fr/)** : conseils publics pour se protéger en ligne.

---

_Cette fiche fait partie du projet [I-Novmicro #2 : Action EXAO](/projets/inovmicro-exao). Informations basées sur la [documentation officielle STeaMi](https://wiki.steami.cc/)._

_Adapté du livret *Kit cybersécurité* de Vittascience (A. Escriva, P. Flores), licence [CC BY-NC-SA](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.fr), disponible sur [le site de Vittascience](https://fr.vittascience.com/). Modifications : messages radio de la STeaMi avec un groupe radio, écran rond de la carte, calcul renvoyé aussi sur appui du bouton A, versions MicroPython et Arduino des programmes (serveur Arduino avec un mini-interpréteur à la place de `exec`)._
