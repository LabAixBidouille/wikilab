---
id: c06-chiffrement-cesar
title: Chiffrer un message avec le chiffre de César
sidebar_label: "6. Chiffrer avec César"
sidebar_position: 26
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import EssayerExemple from '@site/src/components/EssayerExemple';

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2rem', marginBottom: '1.5rem'}}>

<div style={{flex: 1}}>

# Chiffrer un message avec le chiffre de César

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

| Projet        | Durée  | Difficulté | Âge       | Logiciel STeaMi testé |
| ------------- | ------ | ---------- | --------- | --------------------- |
| I-Novmicro #2 | 45 min | Débutant   | 11-99 ans | 0.70.0                |

## Matériel

- 3 cartes STeaMi : le client, le serveur et la carte qui écoute des deux fiches précédentes
- 1 câble USB de données (micro-USB pour une STeaMi V1a ou V1b, USB-C pour une V1c). Attention : un câble qui ne sert qu'à charger un téléphone ne fonctionnera pas.
- 1 ordinateur avec le navigateur Chrome, Edge ou un autre navigateur basé sur Chromium
- Un éditeur : Vittascience pour les blocs et MicroPython (voir la fiche [Ouvrir l'éditeur Vittascience pour le kit cybersécurité](/ressources/inovmicro-exao/c02-editeur-vittascience)), ou l'Arduino IDE, installé et configuré comme dans la page [Installer l'Arduino IDE](https://wiki.steami.cc/docs/software/arduino/outils/arduino-ide), avec la [bibliothèque STeaMi](https://wiki.steami.cc/docs/software/arduino/installation)

</div>

<img src="/img/ressources/inovmicro-exao/c06-chiffrement-cesar/icone.png" alt="Cadenas bleu portant des chiffres binaires orange" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

## De quoi parle-t-on ?

Jules César, dit-on, protégeait ses ordres militaires en remplaçant chaque lettre par celle qui se trouve trois places plus loin dans l'alphabet. Dans les forums, on cache la réponse d'une devinette ou d'un jeu en décalant ses lettres, pour que personne ne la lise par mégarde. Dans un jeu d'évasion, un cadenas à lettres ou un disque à deux couronnes décale l'alphabet pour faire apparaître l'indice. Et sur la table de la classe, une carte qui écoute lit les échanges de la fiche précédente : il faut les rendre illisibles pour elle.

Cette fiche protège l'échange entre le client et le serveur avec le **chiffre de César**. Avant d'être envoyé, chaque message est chiffré par un décalage de lettres ; à l'arrivée, le destinataire le déchiffre. Le client affiche toujours le bon solde, alors que la carte qui écoute ne voit plus que du texte incompréhensible.

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '800px'}}>
  <img src="/img/ressources/inovmicro-exao/c06-chiffrement-cesar/echange-chiffre.svg" alt="Le client et le serveur connaissent la même clé, un décalage de 3. Le client envoie ghpdqgh_vrogh = defghi, le serveur répond uhsrqvh_vrogh = fhqw ylqjw flqt. Le client déchiffre la réponse et affiche cent vingt cinq. La carte qui écoute, dans le même groupe, capte les deux messages chiffrés : sans la clé, elle n'y comprend rien et n'affiche rien." style={{width: '100%', height: 'auto'}} />
  <figcaption>Le même échange qu'à la fiche précédente, chiffré : seule la carte qui connaît la clé lit le solde.</figcaption>
</figure>

:::info[Composants intégrés, rien à câbler]
L'écran, les boutons et la radio sont déjà sur la STeaMi. Aucun montage à faire : on programme directement.
:::

### Glossaire

- **Chiffrer** : transformer un message pour le rendre illisible. **Déchiffrer** : retrouver le message d'origine.
- **Clé** : l'information secrète qui permet de chiffrer et de déchiffrer. Pour César, c'est le décalage.
- **Décalage** : le nombre de places dont on avance dans l'alphabet. Avec un décalage de 3, `a` devient `d`, `b` devient `e`, et `z` revient au début pour devenir `c`.
- **Texte chiffré** : le message une fois chiffré.

---

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de :

- **Chiffrer** et **déchiffrer** un court message à la main avec un décalage donné.
- **Expliquer** pourquoi le client et le serveur doivent utiliser le même décalage.
- **Compléter** les programmes du client et du serveur pour qu'ils chiffrent ce qu'ils envoient et déchiffrent ce qu'ils reçoivent.
- **Constater** qu'une carte qui écoute ne voit plus que du texte chiffré.
- **Évaluer** la limite du chiffre de César : seulement 25 décalages à essayer.
- **Proposer** une façon de mieux protéger un échange.

---

## Étape 1 : Comprendre le chiffre de César

### Chiffrer à la main

Avec un décalage de 3, chaque lettre avance de trois places :

| Message | Décalage | Texte chiffré |
| ------- | -------- | ------------- |
| `bonjour` | 3 | `erqmrxu` |
| `attaque` | 3 | `dwwdtxh` |

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '800px'}}>
  <img src="/img/ressources/inovmicro-exao/c06-chiffrement-cesar/bande-cesar.svg" alt="Deux alphabets l'un au-dessus de l'autre. En haut l'alphabet clair, de a à z ; en bas le même décalé de 3, de d à c. Une flèche relie chaque lettre à celle qui la remplace. Les lettres de bonjour sont mises en avant : b devient e, o devient r, n devient q, j devient m, u devient x, r devient u. Les lettres x, y et z reviennent au début et deviennent a, b et c." style={{width: '100%', height: 'auto'}} />
  <figcaption>Le décalage de 3 : chaque lettre descend vers celle qui la remplace ; pour déchiffrer, on remonte.</figcaption>
</figure>

Pour déchiffrer, on recule du même nombre de places. Le décalage est la **clé** : sans le connaître, un texte comme `erqmrxu` ne dit rien. C'est un chiffrement **symétrique** : la même clé sert des deux côtés, donc le client et le serveur doivent connaître le même décalage.

### Ce que César ne change pas

Le chiffre de César ne décale que les lettres. Les chiffres, les espaces et les tirets restent tels quels : `-999` voyagerait donc en clair. C'est pourquoi les soldes des programmes sont écrits en toutes lettres : « cent vingt cinq » plutôt que `125`. Le solde `1235` s'écrirait « mille deux cent trente cinq ».

### Le bloc de César

| Bloc                                                                | Ce qu'il fait                                                                                    |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| <Bloc type="text_caesar_cipher" /> | Chiffre ou déchiffre un texte, selon le mode choisi (**chiffrer** ou **déchiffrer**).            |

Il se trouve dans la catégorie **Texte**, sous-catégorie **Chiffrement**. Les programmes utilisent un décalage de 3.

---

## Étape 2 : Partir du programme sans chiffrement

Les programmes de départ sont ceux de la fiche [Interroger un serveur par radio](/ressources/inovmicro-exao/c04-messages-en-clair) : le client demande, le serveur répond, tout en clair. Le travail consiste à ajouter le chiffrement.

Pour le **client** :

1. à l'envoi, chiffrer le nom `demande_solde` **et** l'identifiant ;
2. à la réception, déchiffrer le nom pour le comparer à `reponse_solde`, puis déchiffrer la valeur avant de la faire défiler.

Pour le **serveur** :

1. à la réception, déchiffrer le nom et la valeur ;
2. dans la réponse, chiffrer le nom `reponse_solde` **et** le solde.

Les deux cartes utilisent le même décalage. Si l'identifiant est inconnu, le serveur doit aussi chiffrer sa réponse.

### Le client, version de départ

<Tabs groupId="langage" defaultValue="blocs">
<TabItem value="blocs" label="Blocs">

<Blocs sample="kit-cyber/ch06-client-depart" alt="Programme de départ du client, sans chiffrement. Au démarrage : la radio est configurée sur le groupe 0, l'identifiant prend la valeur abcdef, puis l'écran affiche le titre Client, le nom Bluetooth de la carte et l'activité radio. En boucle : si le bouton A a été appuyé, la carte envoie la valeur demande_solde avec l'identifiant ; si une valeur est reçue dont le nom est reponse_solde, elle défile sur l'écran ; une courte attente termine chaque tour." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

En MicroPython, ce programme n'a pas de fonction de César : il faut l'écrire (décaler chaque lettre de `a` à `z` avec `ord` et `chr`, en revenant au début de l'alphabet) ou la lire dans la correction plus bas.

```python file=.external/micropython-steami-sample/examples/kit-cyber/ch06-client-depart/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

Il n'y a pas de programme de départ en Arduino. Partir du croquis du client de la fiche [Interroger un serveur par radio](/ressources/inovmicro-exao/c04-messages-en-clair) et ajouter le chiffrement avec la fonction `steamiCaesar(texte, decalage, chiffrer)` de la bibliothèque STeaMi. La correction se trouve plus bas.

</TabItem>
</Tabs>

### Le serveur, version de départ

<Tabs groupId="langage" defaultValue="blocs">
<TabItem value="blocs" label="Blocs">

<Blocs sample="kit-cyber/ch06-serveur-depart" alt="Programme de départ du serveur, sans chiffrement. Au démarrage : la radio est configurée sur le groupe 0, les listes des identifiants et des soldes écrits en lettres sont créées, puis l'écran affiche le titre Serveur, le nom Bluetooth de la carte et l'activité radio. En boucle : si une valeur est reçue dont le nom est demande_solde, le bloc essayer cherche l'identifiant dans la liste et envoie reponse_solde avec le solde de même position ; en cas d'exception, il envoie reponse_solde avec la valeur -999." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/kit-cyber/ch06-serveur-depart/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

Il n'y a pas de programme de départ en Arduino. Partir du croquis du serveur de la fiche [Interroger un serveur par radio](/ressources/inovmicro-exao/c04-messages-en-clair) et ajouter le chiffrement avec `steamiCaesar`. La correction se trouve plus bas.

</TabItem>
</Tabs>

---

## Étape 3 : Les corrections

### Le client chiffré

<Tabs groupId="langage" defaultValue="blocs">
<TabItem value="blocs" label="Blocs">

<Blocs sample="kit-cyber/ch06-client" alt="Programme en blocs du client chiffré. Au démarrage : la radio est configurée sur le groupe 0, l'identifiant prend la valeur abcdef, puis l'écran affiche le titre Client, le nom Bluetooth de la carte et l'activité radio. En boucle : si le bouton A a été appuyé, la carte envoie une valeur dont le nom est le chiffrement César de demande_solde avec un décalage de 3 en mode chiffrer, et la valeur le chiffrement César de l'identifiant ; si une valeur est reçue et que son nom, déchiffré par César avec un décalage de 3, est reponse_solde, la valeur déchiffrée de la même façon défile sur l'écran ; une courte attente termine chaque tour." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

Le bouton « Essayer sur la carte » exécute le programme dans la mémoire de la carte, sans l'enregistrer.

```python file=.external/micropython-steami-sample/examples/kit-cyber/ch06-client/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/kit-cyber/ch06-client/ch06-client.ino
```

<EssayerExemple id="kit-cyber/ch06-client" source="sample" />

</TabItem>
</Tabs>

### Le serveur chiffré

<Tabs groupId="langage" defaultValue="blocs">
<TabItem value="blocs" label="Blocs">

<Blocs sample="kit-cyber/ch06-serveur" alt="Programme en blocs du serveur chiffré. Au démarrage : la radio est configurée sur le groupe 0, les listes des identifiants et des soldes écrits en lettres sont créées, puis l'écran affiche le titre Serveur, le nom Bluetooth de la carte et l'activité radio. En boucle : si une valeur est reçue et que son nom, déchiffré par César avec un décalage de 3, est demande_solde, le bloc essayer cherche l'identifiant déchiffré dans la liste et envoie le nom reponse_solde chiffré avec le solde chiffré de même position ; en cas d'exception, il envoie reponse_solde chiffré avec la valeur erreur chiffrée." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/kit-cyber/ch06-serveur/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/kit-cyber/ch06-serveur/ch06-serveur.ino
```

<EssayerExemple id="kit-cyber/ch06-serveur" source="sample" />

</TabItem>
</Tabs>

### Fonctionnement des programmes

- Le client et le serveur chiffrent et déchiffrent **le nom et la valeur** de chaque message, pas seulement la valeur : sinon la carte qui écoute verrait passer `demande_solde` et `reponse_solde` en clair.
- Le décalage vaut 3 des deux côtés. En MicroPython et en Arduino, il est écrit une seule fois dans chaque programme (`DECALAGE`). En **Blocs**, il est écrit dans chaque bloc de César : quatre dans le client, six dans le serveur.
- Quand l'identifiant est inconnu, le serveur répond `erreur`, chiffré comme le reste. Le `-999` de la fiche précédente serait resté lisible puisque César ne change pas les chiffres.
- En Arduino, `steamiCaesar` donne le même texte que le bloc de César et que la fonction MicroPython : une carte Arduino et une carte MicroPython se comprennent.

---

## Étape 4 : Tester avec trois cartes

1. Mettre le programme du serveur sur la première carte et celui du client sur la deuxième. Mettre sur la troisième le programme de la fiche [Écouter une conversation radio](/ressources/inovmicro-exao/c05-ecoute), qui n'a pas changé. Choisir le langage de chaque carte.
   - Avec Vittascience, téléverser chaque programme en l'enregistrant sous le nom `main.py`, comme dans la fiche [Prendre en main la STeaMi sur l'éditeur Vittascience](/ressources/inovmicro-exao/t05-vittascience) : il démarre alors dès que la carte est alimentée.
   - En MicroPython, « Essayer sur la carte » exécute le programme dans la mémoire de la carte, sans l'enregistrer : la carte doit rester branchée.
   - En Arduino, « Essayer sur la carte » installe sur la carte le programme déjà compilé, qui reste après le débranchement.
2. Vérifier que les trois cartes sont dans le même groupe radio.
3. Appuyer une fois sur le bouton A du client, puis patienter.
4. Le client affiche toujours le bon solde : « cent vingt cinq » défile sur son écran.
5. Observer la carte qui écoute : rien ne défile sur son écran, et sa console n'affiche que des textes chiffrés. Le solde y apparaît sous la forme `fhqw ylqjw flqt`.

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '800px'}}>
  <video src="/img/ressources/inovmicro-exao/c06-chiffrement-cesar/trois-cartes.webm" autoPlay loop muted playsInline aria-label="Vidéo de trois V1c côte à côte, le client, le serveur et la carte qui écoute, filmées pendant un même échange chiffré. Le client envoie sa demande, le serveur montre son icône radio en recevant la demande puis en répondant. Le client déchiffre la réponse et fait défiler cent vingt cinq. La carte qui écoute montre son icône radio à chaque message capté, mais aucun texte ne défile sur son écran." style={{width: '100%', height: 'auto'}} />
  <figcaption>Le même échange, chiffré : le client affiche le solde, la carte qui écoute capte les messages mais n'affiche plus rien.</figcaption>
</figure>

Le message que la carte qui écoute voit passer, `fhqw ylqjw flqt`, est le solde « cent vingt cinq » avec un décalage de 3 : `c` devient `f`, `e` devient `h`, `n` devient `q`, `t` devient `w`. Elle voit aussi les noms des messages chiffrés, comme `ghpdqgh_vrogh` à la place de `demande_solde`. Elle ne peut plus afficher « identifiant : solde », car elle ne reconnaît plus les noms qu'elle attendait.

:::info[Essayer un identifiant inconnu]
Dans le programme du client, remplacer l'identifiant par un autre qui n'existe pas dans le serveur : le client affiche « erreur ».
:::

Pour voir ce qui circule entre les cartes : [Écouteur radio](/ressources/inovmicro-exao/ecouteur-radio).

---

## Étape 5 : Améliorer

### Pour réfléchir

- Pourquoi chiffrer aussi le nom du message et pas seulement le solde ?
- Si le client et le serveur n'utilisent pas le même décalage, que se passe-t-il ?
- Pourquoi les soldes sont-ils écrits en toutes lettres ?
- Combien de décalages différents faut-il essayer, au plus, pour casser un texte chiffré par César ? Qu'en conclure sur la protection qu'il offre ?
- Pourquoi le serveur répond-il `erreur` plutôt que `-999` dans cette version ?
- Le client et le serveur doivent connaître le même décalage avant de se parler. Comment se mettre d'accord sans que la carte qui écoute l'apprenne ?

### À essayer

- Changer le décalage sur le client et sur le serveur (de 3 à 5, par exemple) et vérifier que l'échange fonctionne toujours. En **Blocs**, le changer dans tous les blocs de César des deux programmes.
- Déchiffrer à la main, sans connaître le décalage, le texte `iyhcv cvbz hclg ayvbcl`.
- Mettre le client sur un décalage et le serveur sur un autre, puis observer ce qui arrive.
- Ajouter au serveur un compte avec un solde en lettres de votre choix, et l'interroger depuis le client.

Les programmes Arduino de la page sont déjà compilés et fixés sur le groupe 0 et le décalage 3 : pour changer le décalage, le groupe ou les comptes en Arduino, il faut recompiler le croquis sur l'ordinateur, avec l'[Arduino IDE](https://wiki.steami.cc/docs/software/arduino/outils/arduino-ide). En blocs et en MicroPython, la modification se fait directement dans le programme.

:::info[Notes pour l'enseignant·e]

- Les programmes utilisent le groupe 0 et un décalage de 3. Avec plusieurs équipes dans la salle, attribuer un numéro de groupe par équipe avant la séance (bloc « [Radio] choisir le groupe », constante `GROUPE`, ou recompilation en Arduino). Le décalage peut aussi varier d'une équipe à l'autre, tant que le client et le serveur de l'équipe sont d'accord.
- Valeurs vérifiées sur les cartes : le client affiche les mêmes soldes qu'en clair (`abcdef` donne « cent vingt cinq »), le serveur répond « erreur » à un identifiant inconnu, et la carte qui écoute ne voit que du texte chiffré (`fhqw ylqjw flqt` pour « cent vingt cinq »). Un serveur Arduino répond à un client MicroPython (vérifié sur cartes).
- Écart au livret : dans la correction, le serveur répond `erreur` à un identifiant inconnu, là où la fiche précédente répondait `-999`. Le chiffre de César ne changeant pas les chiffres, un `-999` aurait voyagé en clair. Le programme de départ du serveur garde `-999` : l'élève peut le constater et le corriger.
- En MicroPython, le programme de départ n'a pas la fonction de César, alors que le livret fournit un bloc : les élèves peuvent l'écrire eux-mêmes ou lire la correction. En blocs, le bloc existe déjà.
- Un envoi bloque la carte de 0,8 à 2 s selon la longueur du message, et jusqu'à 3 s de plus si d'autres cartes émettent. Les programmes testent « a été appuyé » : inviter à appuyer une seule fois et à patienter.
- Réponses à « Pour réfléchir » :
  - Sans chiffrer le nom, la carte qui écoute devinerait de quoi parle chaque message, et une demande qui reste en clair se reconnaît.
  - Avec des décalages différents, le serveur ne retrouve pas `demande_solde` après déchiffrement, ignore la demande et le client ne reçoit aucune réponse.
  - César ne change pas les chiffres, d'où les soldes en lettres.
  - Au plus 25 décalages à essayer (le 26e redonne le texte d'origine), donc une personne patiente ou un programme casse le chiffre en un instant, d'autant que la fréquence des lettres trahit le décalage.
  - `erreur` est du texte, donc chiffrable.
  - Pour partager la clé sans qu'elle soit entendue, il faut une autre méthode que celle de cette fiche, un sujet que la suite du kit aborde.
- Réponse à « À essayer » : `iyhcv cvbz hclg ayvbcl` est « bravo vous avez trouve », avec un décalage de 7. Le bloc « forcer le chiffrement César » de la même catégorie essaie tous les décalages d'un texte, mais il n'est pas utilisé dans les programmes du kit.
- Pour recompiler en Arduino, la bibliothèque STeaMi doit être en version 0.75.0 ou plus récente (fonction de défilement du texte).
- Le simulateur ne simule pas plusieurs cartes. Cette séance demande trois vraies cartes.
- Les cartes dont la puce n'a que 256 Kio de mémoire flash ne peuvent pas recevoir MicroPython, donc ni les programmes en blocs ni ceux en MicroPython.

:::

---

## Aller plus loin

### Pour comprendre

- **[Chiffrement par décalage (Wikipédia)](https://fr.wikipedia.org/wiki/Chiffrement_par_d%C3%A9calage)** : le chiffre de César et ses variantes, dont ROT13.
- **[Cryptanalyse (Wikipédia)](https://fr.wikipedia.org/wiki/Cryptanalyse)** : l'art de lire un message chiffré sans en connaître la clé, comme l'analyse des fréquences de lettres.
- **[Cryptographie symétrique (Wikipédia)](https://fr.wikipedia.org/wiki/Cryptographie_sym%C3%A9trique)** : la famille de chiffrements où la même clé sert des deux côtés.

### Pour s'inspirer

- **[Écouter une conversation radio](/ressources/inovmicro-exao/c05-ecoute)** : la carte qui écoute, sur laquelle la protection se mesure.
- **[Interroger un serveur par radio](/ressources/inovmicro-exao/c04-messages-en-clair)** : les programmes de départ.
- **[Envoyer des messages en code Morse](/ressources/inovmicro-exao/i06-code-morse)** : un autre code, qui change la forme d'un message sans le cacher.
- **[Enigma (Wikipédia)](https://fr.wikipedia.org/wiki/Enigma_(machine))** : la machine qui chiffrait les messages radio de l'armée allemande.
- **[Cybermalveillance.gouv.fr](https://www.cybermalveillance.gouv.fr/)** : conseils publics pour se protéger en ligne.

---

_Cette fiche fait partie du projet [I-Novmicro #2 : Action EXAO](/projets/inovmicro-exao). Informations basées sur la [documentation officielle STeaMi](https://wiki.steami.cc/)._

_Adapté du livret *Kit cybersécurité* de Vittascience (A. Escriva, P. Flores), licence [CC BY-NC-SA](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.fr), disponible sur [le site de Vittascience](https://fr.vittascience.com/). Modifications : messages radio de la STeaMi avec un groupe radio, écran rond de la carte, réponse `erreur` chiffrée à la place de `-999`, versions MicroPython et Arduino des programmes, programmes de départ en blocs et en MicroPython._
