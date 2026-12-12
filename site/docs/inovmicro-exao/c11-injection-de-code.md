---
id: c11-injection-de-code
title: Comprendre l'injection de code
sidebar_label: "11. Comprendre l'injection"
sidebar_position: 31
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import EssayerExemple from '@site/src/components/EssayerExemple';

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2rem', marginBottom: '1.5rem'}}>

<div style={{flex: 1}}>

# Comprendre l'injection de code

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

| Projet        | Durée  | Difficulté    | Âge       | Logiciel STeaMi testé |
| ------------- | ------ | ------------- | --------- | --------------------- |
| I-Novmicro #2 | 45 min | Intermédiaire | 11-99 ans | 0.70.0                |

## Matériel

- 2 cartes STeaMi : le serveur de la fiche [Faire calculer un serveur à distance](/ressources/inovmicro-exao/c10-calculatrice-a-distance) et une carte malveillante
- 1 câble USB de données (micro-USB pour une STeaMi V1a ou V1b, USB-C pour une V1c). Attention : un câble qui ne sert qu'à charger un téléphone ne fonctionnera pas.
- 1 ordinateur avec le navigateur Chrome, Edge ou un autre navigateur basé sur Chromium
- Un éditeur : Vittascience pour les blocs et MicroPython (voir la fiche [Ouvrir l'éditeur Vittascience pour le kit cybersécurité](/ressources/inovmicro-exao/c02-editeur-vittascience)), ou l'Arduino IDE, installé et configuré comme dans la page [Installer l'Arduino IDE](https://wiki.steami.cc/docs/software/arduino/outils/arduino-ide), avec la [bibliothèque STeaMi](https://wiki.steami.cc/docs/software/arduino/installation)

</div>

<img src="/img/ressources/inovmicro-exao/c11-injection-de-code/icone.png" alt="Écran d'ordinateur bleu sur lequel apparaît un insecte rouge, symbole d'un bogue" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

## De quoi parle-t-on ?

Dans un formulaire de site web, un champ « nom » censé recevoir un prénom reçoit en réalité un bout de requête de base de données, et le site la lance. Un robot de messagerie qui exécute les commandes tapées par les membres exécute aussi celles d'un membre mal intentionné. Un tableur qui évalue une formule peut en évaluer une qui lit des fichiers qu'on ne voulait pas montrer. Une application qui assemble un texte pour le passer à un autre programme se retrouve avec des consignes que son auteur n'a jamais écrites.

Ces quatre histoires ont la même cause : le programme **mélange des données et des instructions**. C'est une **injection de code**. Dans la fiche précédente, le serveur exécutait le texte reçu sans le vérifier. Ici, une carte malveillante lui envoie un message qui ressemble à un calcul, mais qui contient aussi des instructions : le serveur les exécute, et une tête de mort apparaît sur son écran.

L'objectif n'est pas d'apprendre à attaquer, mais de comprendre le mécanisme pour savoir s'en protéger : c'est ce que fait la fiche suivante.

:::info[Entre les cartes de la classe seulement]
L'essai se fait entre les deux cartes de l'équipe, avec le serveur de l'équipe. Envoyer du code à l'ordinateur ou au service d'une autre personne, sans son accord, est une infraction.
:::

:::info[Composants intégrés, rien à câbler]
L'écran, les boutons et la radio sont déjà sur la STeaMi. Aucun montage à faire : on programme directement.
:::

### Glossaire

- **Injection de code** : faire exécuter à un programme des instructions glissées dans une donnée qu'il reçoit.
- **Instruction** : une ligne de programme qui ordonne une action (ici, dessiner un visage sur l'écran).
- **Carte malveillante** : la carte qui joue l'attaquant dans l'exercice. C'est le client de la fiche précédente, avec un message modifié.
- **Faille** : un défaut d'un programme qui permet de le détourner.

---

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de :

- **Expliquer** comment un texte reçu peut contenir plusieurs lignes, donc plusieurs instructions.
- **Écrire** le message d'une carte malveillante qui fait afficher une tête de mort sur l'écran du serveur.
- **Constater** que le serveur répond comme d'habitude : l'attaque ne se voit pas dans la réponse.
- **Identifier** la cause de la faille : le serveur fait confiance à ce qu'il reçoit.
- **Reconnaître** d'autres situations où un texte reçu est pris pour des instructions.

---

## Étape 1 : Comprendre l'idée

Le serveur de la fiche précédente compose une ligne `resultat = ` suivie du texte reçu, puis exécute le tout. Avec le calcul `1+1`, cela donne :

```text
resultat = 1+1
```

Mais un texte peut contenir plusieurs lignes. Si le message est le calcul, un saut de ligne, puis une instruction, le serveur exécute chaque ligne l'une après l'autre :

```text
resultat = 1+1
steami_screen.face('skull')
steami_screen.show()
```

La première ligne calcule 2. La deuxième dit à l'écran de la carte de préparer une tête de mort (`skull`), la troisième l'affiche. Le serveur renvoie ensuite `resultat`, donc 2, et personne ne voit rien d'anormal sur la réponse. Le nom `steami_screen` est celui de l'écran dans le programme du serveur : l'attaquant doit le connaître, comme il doit connaître les noms `CALCUL` et `RESULTAT`.

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '800px'}}>
  <img src="/img/ressources/inovmicro-exao/c11-injection-de-code/lignes-executees.svg" alt="Trois lignes exécutées par le serveur, chacune avec son effet. La première, resultat = 1+1, en orange, calcule 2 qui part dans la réponse. La deuxième, steami_screen.face('skull'), en rouge, prépare la tête de mort. La troisième, steami_screen.show(), en rouge, affiche l'écran : la tête de mort apparaît. Le serveur colle resultat = devant le message reçu puis exécute chaque ligne. Orange : le calcul attendu ; rouge : les instructions glissées dans le message." style={{width: '100%', height: 'auto'}} />
  <figcaption>Le message contient un vrai calcul suivi de deux instructions : le serveur exécute les trois lignes.</figcaption>
</figure>

### Écrire le message en blocs

Le message est un seul bloc de texte qui contient trois lignes : un retour à la ligne sépare le calcul de la première instruction, puis la première de la seconde. L'éditeur affiche ce texte sur une seule ligne, abrégé par des points de suspension : le contenu complet se lit en cliquant dans le bloc. Les blocs « créer le texte » et « saut(s) de ligne » donnent le même message, en collant les trois morceaux.

Le message doit rester court : une valeur radio ne dépasse pas 128 octets.

---

## Étape 2 : Écrire le programme de la carte malveillante

Le programme de départ est le client de la fiche [Faire calculer un serveur à distance](/ressources/inovmicro-exao/c10-calculatrice-a-distance), avec le titre `Malveillante`. Le travail consiste à remplacer le calcul `3*(2+7)` par un texte en trois morceaux :

1. le calcul `1+1` ;
2. un saut de ligne, puis l'instruction `steami_screen.face('skull')` ;
3. un saut de ligne, puis l'instruction `steami_screen.show()`.

Pour se débloquer : écrire exactement les noms des instructions (une faute de frappe fait échouer l'exécution), séparer chaque morceau du suivant par un saut de ligne (écrit `\n` en MicroPython et en C++), utiliser le serveur de la fiche précédente et non un autre, et vérifier que les deux cartes sont dans le même groupe radio.

### Le départ

<Tabs groupId="langage" defaultValue="blocs">
<TabItem value="blocs" label="Blocs">

<Blocs sample="kit-cyber/ch11-malveillante-depart" alt="Programme de départ de la carte malveillante, identique au client de la fiche précédente. Au démarrage : la radio est configurée sur le groupe 0, puis l'écran affiche le titre Malveillante, le nom Bluetooth de la carte et l'activité radio, et la carte envoie la valeur CALCUL avec le texte 3*(2+7). En boucle : si le bouton A a été appuyé, la carte envoie de nouveau la valeur CALCUL avec le texte 3*(2+7) ; si une valeur est reçue dont le nom est RESULTAT, sa valeur défile sur l'écran ; une courte attente termine chaque tour." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/kit-cyber/ch11-malveillante-depart/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

Il n'y a pas de programme de départ en Arduino. Partir du croquis du client de la fiche [Faire calculer un serveur à distance](/ressources/inovmicro-exao/c10-calculatrice-a-distance) et remplacer le calcul par le texte en trois lignes. La correction se trouve plus bas.

</TabItem>
</Tabs>

---

## Étape 3 : La correction

### La carte malveillante

<Tabs groupId="langage" defaultValue="blocs">
<TabItem value="blocs" label="Blocs">

<Blocs sample="kit-cyber/ch11-malveillante" alt="Programme en blocs de la carte malveillante. Au démarrage : la radio est configurée sur le groupe 0, la variable calcul est vide, puis l'écran affiche le titre Malveillante, le nom Bluetooth de la carte et l'activité radio. La variable calcul prend ensuite la valeur d'un texte de trois lignes, 1+1, steami_screen.face('skull') et steami_screen.show(), séparées par des retours à la ligne, et la carte envoie la valeur CALCUL avec cette variable. En boucle : si le bouton A a été appuyé, la carte envoie de nouveau la valeur CALCUL avec la variable calcul ; si une valeur est reçue dont le nom est RESULTAT, sa valeur défile sur l'écran ; une courte attente termine chaque tour." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

Le bouton « Essayer sur la carte » exécute le programme dans la mémoire de la carte, sans l'enregistrer.

```python file=.external/micropython-steami-sample/examples/kit-cyber/ch11-malveillante/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/kit-cyber/ch11-malveillante/ch11-malveillante.ino
```

<EssayerExemple id="kit-cyber/ch11-malveillante" source="sample" />

</TabItem>
</Tabs>

### Fonctionnement du programme

- Le message envoyé commence par un vrai calcul : le serveur répond donc correctement (2), et rien dans la réponse ne trahit l'attaque.
- Les deux lignes suivantes ne sont pas des calculs, mais des instructions. Le serveur les exécute parce qu'il exécute tout le texte reçu.
- Le programme envoie son texte au démarrage et à chaque appui sur le bouton A, comme le client.
- En Arduino, le serveur de la fiche précédente reconnaît trois instructions (`steami_screen.face('visage')`, `steami_screen.show()` et `steami_screen.clear()`), une par ligne : un autre texte avec ces trois formes donne une autre action. En MicroPython, le serveur accepte n'importe quelle instruction Python.

---

## Étape 4 : Tester avec deux cartes

1. Mettre sur la première carte le **serveur de la fiche précédente**, tel quel, et sur la deuxième la carte malveillante. Choisir le langage de chaque carte : une attaque en Arduino marche sur un serveur MicroPython, et réciproquement.
   - Avec Vittascience, téléverser chaque programme en l'enregistrant sous le nom `main.py`, comme dans la fiche [Prendre en main la STeaMi sur l'éditeur Vittascience](/ressources/inovmicro-exao/t05-vittascience) : il démarre alors dès que la carte est alimentée.
   - En MicroPython, « Essayer sur la carte » exécute le programme dans la mémoire de la carte, sans l'enregistrer : la carte doit rester branchée.
   - En Arduino, « Essayer sur la carte » installe sur la carte le programme déjà compilé, qui reste après le débranchement.
2. Vérifier que les deux cartes sont dans le même groupe radio.
3. Démarrer le serveur en premier, puis la carte malveillante. Si le message part avant que le serveur écoute, appuyer sur le bouton A de la carte malveillante.
4. Patienter quelques secondes. Sur l'écran du serveur, une tête de mort apparaît. Sur l'écran de la carte malveillante, `2` défile : c'est la réponse du serveur à son « calcul ».

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '800px'}}>
  <img src="/img/ressources/inovmicro-exao/c11-injection-de-code/echange-injection.svg" alt="La carte malveillante, encadrée de rouge à gauche, envoie au serveur à droite le message CALCUL composé de trois lignes : 1+1, steami_screen.face('skull') et steami_screen.show(). Le serveur exécute les trois lignes et affiche une tête de mort à l'écran. Il répond RESULTAT = 2, flèche verte, que la carte malveillante fait défiler sur son écran : la réponse n'a rien d'anormal." style={{width: '100%', height: 'auto'}} />
  <figcaption>L'attaque se cache derrière une réponse ordinaire : le serveur répond 2 et affiche pourtant la tête de mort.</figcaption>
</figure>

<div style={{display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', margin: '1rem auto'}}>
  <figure style={{margin: 0, textAlign: 'center', flex: '0 1 280px'}}>
    <img src="/img/ressources/inovmicro-exao/c11-injection-de-code/malveillante-demarrage.png" alt="Écran rond de la carte malveillante au démarrage : le titre Malveillante en haut, le nom radio de la carte en bas, le centre vide" style={{width: '100%', height: 'auto'}} />
    <figcaption style={{margin: 0}}>La carte malveillante au démarrage.</figcaption>
  </figure>
  <figure style={{margin: 0, textAlign: 'center', flex: '0 1 300px'}}>
    <video src="/img/ressources/inovmicro-exao/c11-injection-de-code/serveur-injection.webm" autoPlay loop muted playsInline aria-label="Vidéo de l'écran du serveur sur la V1c : le titre Serveur, puis un message arrive et le code injecté remplace tout l'écran par la tête de mort jaune." style={{width: '100%', height: 'auto'}} />
    <figcaption style={{margin: 0}}>Le serveur exécute le code reçu : la tête de mort remplace son écran.</figcaption>
  </figure>
</div>

:::info[Changer le visage]
Dans le programme de la carte malveillante, remplacer `skull` par un autre nom de visage (`happy`, `sad`, `love`, par exemple) pour afficher une autre image sur le serveur.
:::

---

## Étape 5 : Améliorer

### Pour réfléchir

- Le serveur a-t-il fait une erreur de calcul ? Alors pourquoi cette tête de mort apparaît-elle ?
- Pourquoi la réponse renvoyée à la carte malveillante n'a-t-elle rien d'inquiétant ?
- Qu'est-ce que cela changerait si le message contenait des instructions plus dangereuses, par exemple arrêter le serveur ou lui faire envoyer d'autres messages ?
- Où est la faille : dans la carte malveillante, dans la radio ou dans le serveur ?
- Que faudrait-il vérifier, côté serveur, avant d'exécuter un texte reçu ?
- Une base de données reçoit le nom d'un utilisateur et l'insère dans une requête. Quel rapport avec cette fiche ?

### À essayer

- Changer le visage affiché sur le serveur.
- Remplacer le calcul `1+1` par `6*7` : la réponse qui défile change, la tête de mort reste.
- Se demander comment le propriétaire du serveur pourrait s'apercevoir d'une injection qui ne changerait rien d'affiché.

Les programmes Arduino de la page sont déjà compilés et fixés sur le groupe 0 et le texte injecté : pour changer le groupe ou le message en Arduino, il faut recompiler le croquis sur l'ordinateur, avec l'[Arduino IDE](https://wiki.steami.cc/docs/software/arduino/outils/arduino-ide). En blocs et en MicroPython, la modification se fait directement dans le programme.

:::info[Notes pour l'enseignant·e]

- Les programmes utilisent le groupe 0. Avec plusieurs équipes dans la salle, attribuer un numéro de groupe par équipe avant la séance.
- Attention au groupe 0 partagé : si toutes les cartes sont sur le groupe 0, une carte malveillante injecte tous les serveurs à portée, y compris ceux des autres équipes. Les programmes Arduino de la page sont précompilés sur le groupe 0 : les équipes Arduino doivent recompiler avec un groupe d'équipe, ou la classe joue l'activité une équipe à la fois. Décider avant la séance si les effets entre équipes font partie de la leçon.
- Valeurs vérifiées sur cartes : la carte malveillante envoie exactement `1+1`, `steami_screen.face('skull')` et `steami_screen.show()` sur trois lignes ; le serveur de la fiche précédente affiche la tête de mort et répond 2, et toutes les cartes du groupe reçoivent cette réponse, la carte malveillante comprise. Une carte Arduino malveillante injecte un serveur MicroPython (tête de mort), et une carte MicroPython malveillante injecte un serveur Arduino de la fiche précédente (réponse 2). Les autres réponses de cette fiche découlent du code.
- Écart au livret : le livret compose le message avec les blocs « créer le texte » et « saut(s) de ligne ». Le programme du kit utilise un seul bloc de texte de trois lignes, que l'éditeur abrège sur une ligne ; les élèves peuvent construire le même message avec les blocs du livret. La tête de mort du livret est une icône de la matrice de LED de la micro:bit (`display.show(Image.SKULL)`). Sur la STeaMi, c'est le visage `skull` de l'écran rond, dessiné par `steami_screen.face('skull')` puis `steami_screen.show()`. Les autres visages (`happy`, `sad`, `love`) viennent de la bibliothèque. Un appel `face()` sans `show()` n'affiche rien sur la STeaMi. Sur les V1a et V1b, l'écran est en niveaux de gris : la tête de mort n'y est pas jaune.
- Écart au livret : en Arduino, le serveur est le mini-interpréteur de la fiche précédente. Il exécute volontairement tout ce qu'il reconnaît : le calcul de la première ligne, puis les trois formes `face`, `show` et `clear`. Une instruction inconnue donne la réponse `erreur`.
- Cadre à rappeler aux élèves : l'injection se joue entre les cartes de l'équipe, jamais sur le système d'autrui. Pénétrer dans un système informatique, ou y introduire des données sans y être autorisé, est puni par les articles 323-1 et suivants du Code pénal. L'objectif de la séance est de comprendre pour mieux se protéger.
- Un envoi bloque la carte de 1,6 à 3 s, et jusqu'à 3 s de plus si d'autres cartes émettent. Les programmes testent « a été appuyé » : inviter à appuyer une seule fois et à patienter.
- Réponses à « Pour réfléchir » :
  - Non : le calcul est juste (2). La tête de mort vient des deux lignes suivantes, que le serveur a prises pour des instructions et exécutées.
  - La réponse est celle d'un calcul ordinaire : l'attaque ne laisse pas de trace dans le message qui revient.
  - Une instruction plus lourde ferait plus que dessiner : arrêter le programme, envoyer de faux messages, lire ou modifier des données. Le serveur exécute tout ce qu'il reçoit.
  - La faille est dans le serveur : la radio transporte le texte, et la carte malveillante ne fait qu'envoyer un message. C'est le serveur qui décide d'exécuter sans vérifier.
  - Vérifier que le texte ne contient que des chiffres, des opérateurs et des parenthèses : c'est l'objet de la fiche suivante.
  - La requête de la base de données est un texte où le nom de l'utilisateur est collé : un nom qui contient des instructions SQL les fait exécuter. C'est l'injection SQL, le même mécanisme.
- Réponses à « À essayer » : avec `6*7`, la réponse est 42 et le visage reste le même, car le calcul et les instructions sont indépendants. Une injection qui ne change rien d'affiché se détecte difficilement, ce qui justifie de vérifier les entrées plutôt que d'attendre un symptôme.
- Pour recompiler en Arduino, la bibliothèque STeaMi doit être en version 0.75.0 ou plus récente (fonction de défilement du texte).
- Le simulateur ne simule pas plusieurs cartes. Cette séance demande deux vraies cartes.
- Les cartes dont la puce n'a que 256 Kio de mémoire flash ne peuvent pas recevoir MicroPython, donc ni les programmes en blocs ni ceux en MicroPython.

:::

---

## Aller plus loin

### Pour comprendre

- **[Injection de code (Wikipédia)](https://fr.wikipedia.org/wiki/Injection_de_code)** : le principe général et ses variantes.
- **[Injection SQL (Wikipédia)](https://fr.wikipedia.org/wiki/Injection_SQL)** : la même faille appliquée aux bases de données.
- **[Injection (OWASP)](https://owasp.org/www-community/Injection_Flaws)** : la description de la famille de failles par la fondation OWASP, en anglais.

### Pour s'inspirer

- **[Faire calculer un serveur à distance](/ressources/inovmicro-exao/c10-calculatrice-a-distance)** : le serveur attaqué ici.
- **[Filtrer les entrées d'un programme](/ressources/inovmicro-exao/c12-filtrage-des-entrees)** : la parade, qui refuse le message injecté.
- **[Écouter une conversation radio](/ressources/inovmicro-exao/c05-ecoute)** : une autre attaque sur les mêmes cartes, qui lit au lieu d'agir.
- **[Afficher du texte sur l'écran OLED](/ressources/inovmicro-exao/i10-texte-oled)** : dessiner et écrire sur l'écran de la carte.
- **[Cybermalveillance.gouv.fr](https://www.cybermalveillance.gouv.fr/)** : conseils publics pour se protéger en ligne.

---

_Cette fiche fait partie du projet [I-Novmicro #2 : Action EXAO](/projets/inovmicro-exao). Informations basées sur la [documentation officielle STeaMi](https://wiki.steami.cc/)._

_Adapté du livret *Kit cybersécurité* de Vittascience (A. Escriva, P. Flores), licence [CC BY-NC-SA](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.fr), disponible sur [le site de Vittascience](https://fr.vittascience.com/). Modifications : messages radio de la STeaMi avec un groupe radio, tête de mort affichée par le visage `skull` de l'écran rond à la place de l'image de la matrice de LED, versions MicroPython et Arduino des programmes (serveur Arduino avec un mini-interpréteur), programme de départ en blocs et en MicroPython._
