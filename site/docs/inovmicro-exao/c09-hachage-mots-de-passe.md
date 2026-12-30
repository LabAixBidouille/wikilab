---
id: c09-hachage-mots-de-passe
title: Protéger les mots de passe avec une empreinte
sidebar_label: "9. Hachage des mots de passe"
sidebar_position: 29
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import EssayerExemple from '@site/src/components/EssayerExemple';

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2rem', marginBottom: '1.5rem'}}>

<div style={{flex: 1}}>

# Protéger les mots de passe avec une empreinte

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--primary">Mathématiques</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--info">Radio</span>
  <span className="badge badge--info">Cybersécurité</span>
  <span className="badge badge--info">Servomoteur</span>
  <span className="badge badge--info">Boutons</span>
  <span className="badge badge--warning">MicroPython</span>
  <span className="badge badge--secondary">Vittascience</span>
  <span className="badge badge--secondary">Arduino</span>
</div>

| Projet        | Durée  | Difficulté    | Âge       | Logiciel STeaMi testé |
| ------------- | ------ | ------------- | --------- | --------------------- |
| I-Novmicro #2 | 45 min | Intermédiaire | 11-99 ans | 0.70.0                |

## Matériel

- 2 cartes STeaMi : la carte coffre-fort, servomoteur branché comme dans la fiche [Ouvrir un coffre-fort par radio avec un mot de passe](/ressources/inovmicro-exao/c07-coffre-fort-radio), et la carte émettrice
- 1 câble USB de données par carte (micro-USB pour une STeaMi V1a ou V1b, USB-C pour une V1c). Attention : un câble qui ne sert qu'à charger un téléphone ne fonctionnera pas.
- 1 ordinateur avec le navigateur Chrome, Edge ou un autre navigateur basé sur Chromium
- Un éditeur : Vittascience pour les blocs et MicroPython (voir la fiche [Ouvrir l'éditeur Vittascience pour le kit cybersécurité](/ressources/inovmicro-exao/c02-editeur-vittascience)), ou l'Arduino IDE, installé et configuré comme dans la page [Installer l'Arduino IDE](https://wiki.steami.cc/docs/software/arduino/outils/arduino-ide), avec la [bibliothèque STeaMi](https://wiki.steami.cc/docs/software/arduino/installation)

</div>

<img src="/img/ressources/inovmicro-exao/c09-hachage-mots-de-passe/icone.png" alt="Empreinte digitale bleue entourée de quatre angles noirs de cadrage" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

## De quoi parle-t-on ?

Si la base de données d'un site est copiée et que les mots de passe y sont écrits tels quels, celui qui l'a copiée les connaît tous. Les sites sérieux ne gardent donc pas le mot de passe, mais une **empreinte** : le résultat d'un calcul qui transforme le mot de passe en une courte suite de caractères. À la connexion, le site calcule l'empreinte de ce que l'utilisateur tape et la compare à celle qu'il a gardée.

Cette fiche modifie le coffre-fort : il ne connaît plus `password`, mais son empreinte. L'émettrice ne l'envoie plus non plus : elle envoie l'empreinte. Le mot de passe en clair ne circule plus par radio.

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '800px'}}>
  <img src="/img/ressources/inovmicro-exao/c09-hachage-mots-de-passe/mot-de-passe-empreinte.svg" alt="Deux calculs de la fonction simple_hash. Le mot de passe password donne l'empreinte 77323989. Le mot de passe NIMPORTE QUOI donne l'empreinte 74364386. Chaque empreinte fait 8 chiffres, le même mot de passe donne toujours la même empreinte, et retrouver le mot de passe à partir de l'empreinte est très difficile." style={{width: '100%', height: 'auto'}} />
  <figcaption>Un mot de passe entre, une empreinte de 8 chiffres sort, et le chemin inverse est très difficile.</figcaption>
</figure>

:::info[Servomoteur du coffre-fort]
Le coffre-fort est celui des deux fiches précédentes : servomoteur sur la sortie 1 du module Jacdac Servo, avec le module Power et son chargeur. Le branchement est décrit dans [Ouvrir un coffre-fort par radio avec un mot de passe](/ressources/inovmicro-exao/c07-coffre-fort-radio).
:::

### Glossaire

- **Hachage** : un calcul qui transforme un texte, de n'importe quelle longueur, en une suite courte et de taille fixe.
- **Empreinte (ou hash)** : le résultat du hachage. Ici, un nombre de 8 chiffres.
- **Sens unique** : retrouver le texte d'origine à partir de l'empreinte est très difficile, alors que calculer l'empreinte d'un texte est rapide.
- **Collision** : deux textes différents qui ont la même empreinte. Une empreinte courte en a forcément.

---

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de :

- **Expliquer** pourquoi on garde l'empreinte d'un mot de passe plutôt que le mot de passe.
- **Décrire** les propriétés d'une empreinte : même texte, même empreinte ; taille fixe ; sens unique.
- **Calculer** à la main l'empreinte d'un mot très court avec la fonction `simple_hash`.
- **Programmer** une fonction de hachage et l'utiliser dans l'émettrice.
- **Constater** que le coffre-fort s'ouvre avec la bonne empreinte et reste fermé avec le mot de passe en clair.
- **Repérer** ce que le hachage protège, et ce qu'il laisse encore possible.

---

## Étape 1 : Comprendre le hachage

Une bonne empreinte a trois propriétés.

- **Le même texte donne toujours la même empreinte.** C'est ce qui permet au coffre-fort de comparer.
- **L'empreinte a toujours la même taille**, quelle que soit la longueur du texte. Ici, 8 chiffres.
- **Le chemin inverse est très difficile.** Voir l'empreinte `77323989` ne dit pas quel mot de passe l'a produite.

Comme l'empreinte est plus courte que la plupart des textes, des textes différents ont parfois la même empreinte : c'est une **collision**. La fonction de cette fiche est un jeu d'apprentissage, très simple, qui en produit assez facilement. Les fonctions utilisées dans la réalité, comme SHA-256, sont conçues pour que l'on ne puisse pas fabriquer de collision en pratique.

### L'algorithme de `simple_hash`

La fonction `simple_hash` reçoit un texte et suit cinq règles :

1. partir du nombre `12345678` ;
2. pour chaque caractère du texte, ajouter son code (`ord` donne le numéro d'un caractère, par exemple 97 pour `a`) ;
3. multiplier le résultat par 37 ;
4. garder le reste de la division par 100000000, ce qui limite le nombre à 8 chiffres et fait perdre de l'information ;
5. à la fin, compléter par des zéros devant pour obtenir 8 chiffres : c'est le travail de la fonction `pad`.

Les étapes 2 à 4 se refont pour chaque caractère.

### Un exemple à la main : le mot `ab`

| Étape     | Calcul                                      | Résultat       |
| --------- | ------------------------------------------- | -------------- |
| Départ    | `12345678`                                  | `12345678`     |
| Lettre `a` (code 97) | (12345678 + 97) × 37, reste modulo 100000000 | `56793675`     |
| Lettre `b` (code 98) | (56793675 + 98) × 37, reste modulo 100000000 | `01369601`     |

Le dernier calcul donne `2101369601`, dont les 8 derniers chiffres sont `01369601` : le zéro de tête est rajouté par `pad`, sans lui le nombre ne ferait que 7 chiffres. L'empreinte de `ab` est donc `01369601`. Celle de `ba`, avec les mêmes lettres dans l'autre ordre, est `01370933` : l'ordre compte.

### Les blocs nouveaux

| Bloc                                                    | Ce qu'il fait                                                                  |
| ------------------------------------------------------- | ------------------------------------------------------------------------------ |
| <Bloc type="procedures_defreturn" /> | Crée une fonction : ici `simple_hash` et `pad`, qui reçoivent une valeur et en rendent une autre. |
| <Bloc type="procedures_simple_return" /> | Termine la fonction et donne sa réponse.                                       |
| <Bloc type="controls_forEach" /> | Parcourt le texte caractère par caractère.                                     |
| <Bloc type="variables_set" /> | Range une valeur dans une variable pour la retrouver plus tard.                |

Il n'existe pas de bloc de hachage prêt à l'emploi : la fonction se construit à la main. Le code d'un caractère s'obtient avec le bloc « code du caractère » de la catégorie **Texte**, sous-catégorie **Chiffrement**, le reste d'une division avec le bloc « reste de » de la catégorie **Math**, et la taille d'un texte avec « longueur de ».

---

## Étape 2 : Les programmes de départ

Deux programmes de départ reprennent ceux de la fiche [Ouvrir un coffre-fort par radio avec un mot de passe](/ressources/inovmicro-exao/c07-coffre-fort-radio).

- Celui de l'**émettrice** envoie encore les mots de passe en clair. La fonction `pad` est déjà écrite : il reste à écrire `simple_hash` et à envoyer son résultat à la place du mot de passe.
- Celui du **coffre-fort** compare ce qu'il reçoit à une empreinte laissée vide. Il reste à calculer l'empreinte de `password` et à l'écrire à la place du texte vide.

Pour trouver l'empreinte à écrire dans le coffre-fort, faire afficher par l'émettrice l'empreinte de `password`, à l'écran ou dans la console, puis la copier.

### L'émettrice, version de départ

<Tabs groupId="langage" defaultValue="blocs">
<TabItem value="blocs" label="Blocs">

<Blocs sample="kit-cyber/ch09-emettrice-depart" alt="Programme de départ de la carte émettrice. La fonction pad reçoit un nombre, le convertit en texte dans la variable s, puis, tant que la longueur de s est inférieure à 8, ajoute un 0 devant ; elle rend s. Au démarrage : la radio est configurée sur le groupe 0, l'écran est effacé, le titre Émettrice et le nom Bluetooth de la carte s'affichent, puis l'icône d'activité radio est activée. En boucle : si le bouton A a été appuyé, la carte envoie le texte password ; si le bouton B a été appuyé, elle envoie NIMPORTE QUOI ; une courte attente termine chaque tour. La fonction simple_hash n'existe pas encore." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/kit-cyber/ch09-emettrice-depart/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

Il n'y a pas de programme de départ en Arduino. La correction se trouve plus bas, avec la fonction `simpleHash`.

</TabItem>
</Tabs>

### Le coffre-fort, version de départ

<Tabs groupId="langage" defaultValue="blocs">
<TabItem value="blocs" label="Blocs">

<Blocs sample="kit-cyber/ch09-coffre-fort-depart" alt="Programme de départ de la carte coffre-fort. Au démarrage : la radio est configurée sur le groupe 0, les variables FERME et OUVERT prennent les valeurs 0 et 90, la variable hash_mdp prend un texte vide, le servomoteur de la sortie 1 du module Jacdac Servo est placé à l'angle FERME, l'écran affiche fermé et l'icône d'activité radio est activée. En boucle : si une chaîne est reçue et qu'elle est égale à hash_mdp, le servomoteur est placé à l'angle OUVERT et l'écran affiche ouvert ; une courte attente termine chaque tour." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/kit-cyber/ch09-coffre-fort-depart/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

Il n'y a pas de programme de départ en Arduino. La correction se trouve plus bas, avec l'empreinte déjà écrite.

</TabItem>
</Tabs>

---

## Étape 3 : Les corrections

### L'émettrice

<Tabs groupId="langage" defaultValue="blocs">
<TabItem value="blocs" label="Blocs">

<Blocs sample="kit-cyber/ch09-emettrice" alt="Programme en blocs de la carte émettrice avec hachage. La fonction pad complète un nombre à 8 chiffres avec des zéros devant. La fonction simple_hash reçoit un message : la variable h prend la valeur 12345678 ; pour chaque caractère c du message, h augmente du code ord de c, est multipliée par 37, puis prend le reste de sa division par 100000000 ; la fonction rend pad de h. Au démarrage : la radio est configurée sur le groupe 0, l'écran est effacé, le titre Émettrice et le nom Bluetooth de la carte s'affichent, puis l'icône d'activité radio est activée. En boucle : si le bouton A a été appuyé, la carte envoie simple_hash de password ; si le bouton B a été appuyé, elle envoie simple_hash de NIMPORTE QUOI ; une courte attente termine chaque tour." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

Le bouton « Essayer sur la carte » exécute le programme dans la mémoire de la carte, sans l'enregistrer.

```python file=.external/micropython-steami-sample/examples/kit-cyber/ch09-emettrice/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/kit-cyber/ch09-emettrice/ch09-emettrice.ino
```

<EssayerExemple id="kit-cyber/ch09-emettrice" source="sample" />

</TabItem>
</Tabs>

### Le coffre-fort

<Tabs groupId="langage" defaultValue="blocs">
<TabItem value="blocs" label="Blocs">

<Blocs sample="kit-cyber/ch09-coffre-fort" alt="Programme en blocs de la carte coffre-fort avec empreinte. Au démarrage : la radio est configurée sur le groupe 0, les variables FERME et OUVERT prennent les valeurs 0 et 90, la variable hash_mdp prend la valeur 77323989, le servomoteur de la sortie 1 du module Jacdac Servo est placé à l'angle FERME, l'écran affiche fermé et l'icône d'activité radio est activée. En boucle : si une chaîne est reçue et qu'elle est égale à hash_mdp, le servomoteur est placé à l'angle OUVERT et l'écran affiche ouvert ; une courte attente termine chaque tour." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/kit-cyber/ch09-coffre-fort/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/kit-cyber/ch09-coffre-fort/ch09-coffre-fort.ino
```

<EssayerExemple id="kit-cyber/ch09-coffre-fort" source="sample" />

</TabItem>
</Tabs>

### Fonctionnement des programmes

- L'émettrice calcule l'empreinte avec `simple_hash` à chaque appui : le bouton A envoie celle de `password`, `77323989`, le bouton B celle de `NIMPORTE QUOI`, `74364386`.
- Le coffre-fort ne contient plus le mot `password` : seulement l'empreinte `77323989`. Il compare le texte reçu à cette empreinte, comme il comparait le mot de passe dans la première version du coffre-fort.
- Le coffre-fort ne calcule rien : il compare le texte reçu à l'empreinte qu'il garde. Le calcul se fait sur l'émettrice.
- En Arduino, `simpleHash` et `pad` donnent les mêmes empreintes que `simple_hash` et `pad` de MicroPython : une émettrice Arduino ouvre un coffre-fort MicroPython, et inversement.
- Le coffre-fort ne se referme pas seul : appuyer sur RESET pour le refermer.

---

## Étape 4 : Tester avec deux cartes

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '800px'}}>
  <img src="/img/ressources/inovmicro-exao/c09-hachage-mots-de-passe/echange-empreinte.svg" alt="Deux échanges avec le coffre-fort, qui garde l'empreinte 77323989. Le bouton A de l'émettrice envoie l'empreinte 77323989 : c'est la même, le servo passe à 90 degrés et l'écran affiche ouvert. L'ancien programme de l'émettrice envoie password en clair : ce n'est pas l'empreinte, le verrou reste fermé." style={{width: '100%', height: 'auto'}} />
  <figcaption>Le coffre-fort s'ouvre avec l'empreinte, pas avec le mot de passe en clair.</figcaption>
</figure>

1. Mettre le programme du coffre-fort sur la première carte, servomoteur branché, et celui de l'émettrice sur la deuxième. Choisir le langage de chaque carte.
   - Avec Vittascience, téléverser chaque programme en l'enregistrant sous le nom `main.py`, comme dans la fiche [Prendre en main la STeaMi sur l'éditeur Vittascience](/ressources/inovmicro-exao/t05-vittascience).
   - En MicroPython, « Essayer sur la carte » exécute le programme dans la mémoire de la carte, sans l'enregistrer : la carte doit rester branchée.
   - En Arduino, « Essayer sur la carte » installe sur la carte le programme déjà compilé, qui reste après le débranchement.
2. Vérifier que les deux cartes sont dans le même groupe radio.
3. Le coffre-fort démarre : le servomoteur se place sur « fermé » et l'écran affiche « fermé ».
4. Sur l'émettrice, appuyer **une fois** sur le bouton B, puis patienter : l'empreinte `74364386` ne correspond pas, le verrou reste fermé.
5. Appuyer **une fois** sur le bouton A, puis patienter : l'empreinte `77323989` est la bonne, le servomoteur tourne et l'écran affiche « ouvert ».
6. Appuyer sur RESET sur le coffre-fort pour le refermer.

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '640px'}}>
  <video src="/img/ressources/inovmicro-exao/c09-hachage-mots-de-passe/deux-cartes.webm" autoPlay loop muted playsInline aria-label="Vidéo de deux V1c côte à côte, l'émettrice et le coffre-fort. Après l'appui sur B, l'empreinte reçue ne correspond pas et le coffre-fort reste fermé ; après l'appui sur A, l'empreinte est la bonne et il affiche ouvert." style={{width: '100%', height: 'auto'}} />
  <figcaption>Seule la bonne empreinte ouvre le coffre-fort.</figcaption>
</figure>
7. Remplacer le programme de l'émettrice par celui de la fiche [Ouvrir un coffre-fort par radio avec un mot de passe](/ressources/inovmicro-exao/c07-coffre-fort-radio), qui envoie `password` en clair, et appuyer sur le bouton A : le coffre-fort reste fermé. Le mot de passe en clair n'est plus accepté.

:::info[Partir des programmes de départ]
Avec les programmes de départ, le coffre-fort reste fermé tant que son empreinte est vide (seul un texte vide reçu par radio l'ouvrirait). Écrire `simple_hash`, faire afficher l'empreinte de `password` par l'émettrice, la copier dans le coffre-fort à la place du texte vide, puis relancer l'essai.
:::

Pour voir ce qui circule entre les cartes : [Écouteur radio](/ressources/inovmicro-exao/ecouteur-radio).

---

## Étape 5 : Améliorer

### Pour réfléchir

- Pourquoi le coffre-fort garde-t-il l'empreinte plutôt que le mot de passe ? Que se passe-t-il si quelqu'un lit sa mémoire ?
- Quelqu'un écoute la radio et entend l'empreinte `77323989`. Peut-il retrouver `password` ? Et peut-il ouvrir le coffre-fort ?
- Pour retrouver un mot de passe à partir de son empreinte, il suffit de calculer l'empreinte de chaque mot d'une liste et de les comparer. Quelle fiche précédente cela rappelle-t-il ?
- Deux personnes qui choisissent le même mot de passe ont la même empreinte. Qu'est-ce que cela permet de deviner ?
- Pourquoi une empreinte de 8 chiffres ne suffit-elle pas à protéger un vrai site ?
- Que faudrait-il ajouter pour que l'empreinte envoyée par radio ne puisse pas être simplement réécoutée puis renvoyée ?

### À essayer

- Calculer à la main l'empreinte de `a`, puis de `b`, et vérifier avec le programme.
- Changer le mot de passe du coffre-fort : calculer sa nouvelle empreinte avec l'émettrice et l'écrire dans le coffre-fort.
- Comparer les empreintes de `password` et de `Password` (avec une majuscule), puis de `password1`.
- Ajouter à l'émettrice un troisième bouton ou un troisième texte, et comparer leurs empreintes.

Les programmes Arduino de la page sont déjà compilés et fixés sur le groupe 0 et sur l'empreinte `77323989` : pour changer le mot de passe ou le groupe en Arduino, il faut recompiler le croquis sur l'ordinateur, avec l'[Arduino IDE](https://wiki.steami.cc/docs/software/arduino/outils/arduino-ide). En blocs et en MicroPython, la modification se fait directement dans le programme.

:::info[Notes pour l'enseignant·e]

- **Angles du coffre-fort.** Comme dans les deux fiches précédentes : 0° fermé, 90° ouvert, à ajuster selon le mécanisme.
- Les programmes utilisent le groupe 0. Avec plusieurs équipes dans la salle, attribuer un numéro de groupe par équipe avant la séance (bloc « [Radio] choisir le groupe », constante `GROUPE`, ou recompilation en Arduino).
- Écart au livret : le livret calcule l'empreinte d'un mot de passe choisi par les élèves et l'écrit « en dur » dans le coffre-fort. Les programmes du kit fixent `password`, d'empreinte `77323989` ; les programmes de départ laissent l'empreinte vide pour que les élèves la calculent eux-mêmes. Le programme de départ de l'émettrice est celui de la fiche [Ouvrir un coffre-fort par radio avec un mot de passe](/ressources/inovmicro-exao/c07-coffre-fort-radio), avec `pad` déjà écrite.
- Valeurs vérifiées : `password` donne `77323989`, `NIMPORTE QUOI` donne `74364386`, `ab` donne `01369601`, `ba` donne `01370933`. Le programme Arduino donne les mêmes empreintes que le programme MicroPython.
- `simple_hash` est un jeu d'apprentissage, pas une vraie fonction de hachage : deux mots proches ont des empreintes proches (`password` donne `77323989`, `passwore` donne `77324026`), alors qu'une vraie fonction, comme SHA-256, change entièrement l'empreinte à la moindre différence. Les collisions sont faciles à trouver : `aaa` et `obifw` ont la même empreinte, `50677457`. Le livret nomme aussi la résistance et l'effet avalanche ; la fiche ne les mesure pas.
- Réponses à « Pour réfléchir » :
  - Si le coffre-fort est volé ou lu, on y trouve l'empreinte, pas le mot de passe. C'est la raison d'être du hachage.
  - Il ne peut pas retrouver `password` directement, mais il peut très bien **renvoyer l'empreinte** qu'il a entendue : le coffre-fort s'ouvre. L'empreinte joue alors le rôle du mot de passe. Le hachage protège ce que le coffre-fort garde, pas l'échange radio.
  - L'attaque par dictionnaire : calculer l'empreinte de chaque mot courant et chercher la même.
  - Deux utilisateurs qui ont la même empreinte ont le même mot de passe : une fois l'un trouvé, l'autre l'est aussi.
  - Avec seulement 100 millions d'empreintes possibles, un ordinateur les essaie toutes en peu de temps, et des collisions existent.
  - Un nombre qui change à chaque connexion, ou un grain de sel propre à chaque utilisateur, aident à contrer ces attaques. Le livret cite le salage comme piste.
- Le simulateur ne simule pas plusieurs cartes. Cette séance demande deux vraies cartes et un servomoteur.
- Les cartes dont la puce n'a que 256 Kio de mémoire flash ne peuvent pas recevoir MicroPython, donc ni les programmes en blocs ni ceux en MicroPython.

:::

---

## Aller plus loin

### Pour comprendre

- **[Fonction de hachage (Wikipédia)](https://fr.wikipedia.org/wiki/Fonction_de_hachage)** : le principe et les propriétés d'une bonne fonction.
- **[SHA-2 (Wikipédia)](https://fr.wikipedia.org/wiki/SHA-2)** : la famille de fonctions, dont SHA-256, que l'on utilise couramment.
- **[Salage (cryptographie, Wikipédia)](https://fr.wikipedia.org/wiki/Salage_(cryptographie))** : un grain de sel ajouté au mot de passe avant le hachage.
- **[Les conseils de la CNIL pour un bon mot de passe](https://www.cnil.fr/fr/les-conseils-de-la-cnil-pour-un-bon-mot-de-passe)** : comment en choisir un solide.

### Pour s'inspirer

- **[Casser un mot de passe par dictionnaire](/ressources/inovmicro-exao/c08-attaque-dictionnaire)** : l'attaque que le hachage rend plus difficile.
- **[Ouvrir un coffre-fort par radio avec un mot de passe](/ressources/inovmicro-exao/c07-coffre-fort-radio)** : le coffre-fort d'origine.
- **[Faire calculer un serveur à distance](/ressources/inovmicro-exao/c10-calculatrice-a-distance)** : la partie suivante, où l'on attaque autre chose que les mots de passe.
- **[Cybermalveillance.gouv.fr](https://www.cybermalveillance.gouv.fr/)** : conseils publics pour se protéger en ligne.

---

_Cette fiche fait partie du projet [I-Novmicro #2 : Action EXAO](/projets/inovmicro-exao). Informations basées sur la [documentation officielle STeaMi](https://wiki.steami.cc/)._

_Adapté du livret *Kit cybersécurité* de Vittascience (A. Escriva, P. Flores), licence [CC BY-NC-SA](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.fr), disponible sur [le site de Vittascience](https://fr.vittascience.com/). Modifications : messages radio de la STeaMi avec un groupe radio, écran rond de la carte, servomoteur commandé par un module Jacdac, mot de passe et empreinte fixés à `password` et `77323989`, programmes de départ en blocs et en MicroPython, versions MicroPython et Arduino des programmes._
