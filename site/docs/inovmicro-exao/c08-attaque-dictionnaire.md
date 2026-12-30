---
id: c08-attaque-dictionnaire
title: Casser un mot de passe par dictionnaire
sidebar_label: "8. Attaque par dictionnaire"
sidebar_position: 28
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import EssayerExemple from '@site/src/components/EssayerExemple';

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2rem', marginBottom: '1.5rem'}}>

<div style={{flex: 1}}>

# Casser un mot de passe par dictionnaire

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--info">Radio</span>
  <span className="badge badge--info">Cybersécurité</span>
  <span className="badge badge--info">Servomoteur</span>
  <span className="badge badge--warning">MicroPython</span>
  <span className="badge badge--secondary">Vittascience</span>
  <span className="badge badge--secondary">Arduino</span>
</div>

| Projet        | Durée  | Difficulté | Âge       | Logiciel STeaMi testé |
| ------------- | ------ | ---------- | --------- | --------------------- |
| I-Novmicro #2 | 30 min | Débutant   | 11-99 ans | 0.70.0                |

## Matériel

- 2 cartes STeaMi : le coffre-fort de la fiche [Ouvrir un coffre-fort par radio avec un mot de passe](/ressources/inovmicro-exao/c07-coffre-fort-radio), servomoteur branché, et une carte attaquante
- 1 câble USB de données par carte (micro-USB pour une STeaMi V1a ou V1b, USB-C pour une V1c). Attention : un câble qui ne sert qu'à charger un téléphone ne fonctionnera pas.
- 1 ordinateur avec le navigateur Chrome, Edge ou un autre navigateur basé sur Chromium
- Un éditeur : Vittascience pour les blocs et MicroPython (voir la fiche [Ouvrir l'éditeur Vittascience pour le kit cybersécurité](/ressources/inovmicro-exao/c02-editeur-vittascience)), ou l'Arduino IDE, installé et configuré comme dans la page [Installer l'Arduino IDE](https://wiki.steami.cc/docs/software/arduino/outils/arduino-ide), avec la [bibliothèque STeaMi](https://wiki.steami.cc/docs/software/arduino/installation)

</div>

<img src="/img/ressources/inovmicro-exao/c08-attaque-dictionnaire/icone.png" alt="Livre rouge fermé avec une loupe bleu clair posée sur la couverture" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

## De quoi parle-t-on ?

Beaucoup de gens choisissent le même genre de mot de passe : `123456`, `azerty`, `password`, le prénom d'un proche, le nom d'une équipe de football. Ceux qui cherchent à entrer dans un compte le savent. Plutôt que de tout essayer au hasard, ils tentent d'abord les mots de passe les plus courants, rangés dans une liste que l'on appelle un **dictionnaire**. Un jeu de piste fonctionne de la même façon : on essaie d'abord les réponses les plus probables.

Cette fiche reprend le coffre-fort de la fiche précédente et lui oppose une **carte attaquante**. Elle n'a aucun secret : elle envoie par radio les mots de passe de son dictionnaire, l'un après l'autre, jusqu'à ce que le coffre-fort s'ouvre.

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '800px'}}>
  <img src="/img/ressources/inovmicro-exao/c08-attaque-dictionnaire/boucle-dictionnaire.svg" alt="La carte attaquante parcourt la liste de ses mots de passe : pour chaque mot, elle l'envoie par radio puis attend 50 millisecondes avant de passer au suivant. Le coffre-fort, dont le mot de passe est password, reste fermé pour 123456, 123456789, 12345, 000000, azerty, qwerty et motdepasse, puis s'ouvre au huitième mot, password. Les 42 mots suivants sont envoyés aussi, et le verrou ne se referme pas seul." style={{width: '100%', height: 'auto'}} />
  <figcaption>La carte attaquante ne sait rien : elle essaie, un mot après l'autre.</figcaption>
</figure>

:::info[Un jeu entre cartes de l'équipe]
L'attaque se joue avec ses propres cartes, sur un coffre-fort monté pour l'occasion. Essayer de deviner le mot de passe d'une autre personne ou d'un compte qui n'est pas le sien est interdit et puni par la loi.
:::

### Glossaire

- **Attaque par dictionnaire** : essayer, l'un après l'autre, les mots d'une liste de mots de passe courants.
- **Dictionnaire** : ici, une liste de 50 mots de passe fréquents, comme `123456`, `azerty` ou `soleil`.
- **Force brute** : essayer toutes les combinaisons possibles de caractères, sans liste. C'est plus long, mais cela finit par marcher sur un mot de passe court.
- **Mot de passe faible** : un mot de passe que l'on trouve dans un dictionnaire ou que l'on devine vite.

---

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de :

- **Expliquer** le principe d'une attaque par dictionnaire.
- **Programmer** une carte qui parcourt une liste et envoie chaque mot par radio.
- **Constater** qu'un mot de passe courant est trouvé en quelques secondes.
- **Constater** qu'un mot de passe absent de la liste résiste à cette attaque.
- **Proposer** des règles pour choisir un mot de passe solide.

---

## Étape 1 : Comprendre l'attaque

La carte attaquante fait la même chose pour chaque mot de sa liste :

1. envoyer le mot par radio, comme le ferait l'émettrice de la fiche précédente ;
2. attendre 50 millisecondes ;
3. passer au mot suivant.

Elle ne reçoit rien en retour : elle ne sait pas si le coffre-fort s'est ouvert. Seul le coffre-fort le montre, avec son servomoteur et son écran. Quand la liste est finie, l'attaquante écrit « terminé » sur son écran.

Le dictionnaire du programme contient 50 mots de passe courants, de `123456` jusqu'à `1q2w3e4r`. Le mot de passe du coffre-fort, `password`, y figure en huitième position.

### Les blocs nouveaux

| Bloc                                                | Ce qu'il fait                                                                                           |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| <Bloc type="controls_forEach" /> | Refait les blocs qui sont dedans pour chaque élément d'une liste : la variable prend chaque élément à son tour. |
| <Bloc type="communication_steami_radioSendString" /> | Envoie un texte, de 128 octets au plus, à toutes les cartes du groupe.                                  |

La liste des mots de passe est une variable de type liste, rangée au démarrage avec le bloc <Bloc type="variables_set" />. Le bloc « liste avec les éléments » se trouve dans la catégorie **Listes**.

---

## Étape 2 : Le programme de l'attaquante

Le coffre-fort est celui de la fiche précédente, inchangé : les programmes sont ceux de [Ouvrir un coffre-fort par radio avec un mot de passe](/ressources/inovmicro-exao/c07-coffre-fort-radio).

<Tabs groupId="langage" defaultValue="blocs">
<TabItem value="blocs" label="Blocs">

<Blocs sample="kit-cyber/ch08-attaquante" alt="Programme en blocs de la carte attaquante. Au démarrage : la radio est configurée sur le groupe 0, la variable liste_mdp prend une liste de 50 textes, de 123456 à 1q2w3e4r, l'écran est effacé, le titre Attaquante et le nom Bluetooth de la carte s'affichent, puis l'icône d'activité radio est activée. Ensuite, pour chaque élément mdp de la liste liste_mdp : la carte envoie le texte mdp, puis attend 50 millisecondes. Enfin, l'écran affiche terminé au centre." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

Le bouton « Essayer sur la carte » exécute le programme dans la mémoire de la carte, sans l'enregistrer.

```python file=.external/micropython-steami-sample/examples/kit-cyber/ch08-attaquante/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/kit-cyber/ch08-attaquante/ch08-attaquante.ino
```

<EssayerExemple id="kit-cyber/ch08-attaquante" source="sample" />

</TabItem>
</Tabs>

### Fonctionnement du programme

- L'attaque **démarre toute seule** : l'attaquante envoie sa liste dès qu'elle est alimentée, sans appui sur un bouton. Pour la rejouer, appuyer sur RESET sur l'attaquante.
- Les mots sont envoyés **exactement** comme dans la liste, sans espace ni majuscule ajoutés : le coffre-fort compare lettre pour lettre.
- Le programme envoie les 50 mots, même après l'ouverture du coffre-fort : le verrou ne se referme pas seul, il reste donc ouvert.
- Le groupe radio est 0, comme sur le coffre-fort. Si les deux cartes n'ont pas le même groupe, rien ne se passe.
- Une attaquante Arduino ouvre un coffre-fort MicroPython, et inversement.

---

## Étape 3 : Tester avec deux cartes

1. Mettre le programme du coffre-fort de la fiche précédente sur la première carte, servomoteur branché. Mettre le programme de l'attaquante sur la deuxième. Choisir le langage de chaque carte.
   - Avec Vittascience, téléverser chaque programme en l'enregistrant sous le nom `main.py`, comme dans la fiche [Prendre en main la STeaMi sur l'éditeur Vittascience](/ressources/inovmicro-exao/t05-vittascience).
   - En MicroPython, « Essayer sur la carte » exécute le programme dans la mémoire de la carte, sans l'enregistrer : la carte doit rester branchée.
   - En Arduino, « Essayer sur la carte » installe sur la carte le programme déjà compilé, qui reste après le débranchement.
2. Vérifier que les deux cartes sont dans le même groupe radio.
3. Démarrer d'abord le coffre-fort : il affiche « fermé ».
4. Démarrer l'attaquante : son écran affiche le titre « Attaquante », avec les icônes d'activité radio en haut.
5. Après environ 6 secondes, le coffre-fort s'ouvre : le servomoteur tourne et son écran affiche « ouvert ». Le mot `password` vient d'être envoyé.
6. Attendre la fin de l'attaque : l'attaquante affiche « terminé » au bout d'environ 41 secondes.
7. Appuyer sur RESET sur le coffre-fort pour le refermer.

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '640px'}}>
  <video src="/img/ressources/inovmicro-exao/c08-attaque-dictionnaire/deux-cartes.webm" autoPlay loop muted playsInline aria-label="Vidéo de deux V1c côte à côte, l'attaquante et le coffre-fort. L'attaquante envoie les mots de sa liste l'un après l'autre ; le coffre-fort reçoit chacun, puis affiche ouvert quand arrive password ; l'attaquante continue jusqu'à la fin de sa liste." style={{width: '100%', height: 'auto'}} />
  <figcaption>L'attaquante essaie les mots de sa liste : le coffre-fort s'ouvre quand arrive « password ».</figcaption>
</figure>

### Un mot de passe qui résiste

Dans le programme du coffre-fort, remplacer `password` par un mot de passe qui n'est pas dans la liste, par exemple un mot inventé avec un chiffre et un signe. Relancer l'attaque : l'attaquante envoie les 50 mots, affiche « terminé », et le coffre-fort reste fermé.

:::info[Raccourcir l'essai]
Un envoi bloque la carte environ 0,8 s. Pour un essai plus court, retirer des mots de la liste de l'attaquante, ou mettre `password` en tête : le coffre-fort s'ouvre alors dès le premier envoi.
:::

Pour voir ce qui circule entre les cartes : [Écouteur radio](/ressources/inovmicro-exao/ecouteur-radio).

---

## Étape 4 : Améliorer

### Pour réfléchir

- Pourquoi un mot de passe courant est-il trouvé si vite ?
- L'attaquante ne devine rien : elle essaie. Qu'est-ce qui lui donne l'avantage sur le coffre-fort ?
- Sur un ordinateur, une attaque comme celle-ci essaie des millions de mots par seconde. Qu'est-ce que cela change pour le choix d'un mot de passe ?
- Comment le coffre-fort pourrait-il se défendre : par exemple en refusant les essais pendant un moment après plusieurs erreurs ?
- Pourquoi est-il dangereux d'utiliser le même mot de passe sur deux comptes ?
- Un mot de passe long et original est-il à l'abri de la force brute ? Pourquoi ?

### À essayer

- Mettre un mot de passe du coffre-fort plus loin dans la liste, comme `chocolat` ou `argent2024`, et chronométrer l'ouverture.
- Ajouter à la liste de l'attaquante trois mots que des élèves de la classe pourraient choisir, et leur faire essayer.
- Écrire ses propres règles pour un bon mot de passe, puis les comparer à celles de la CNIL.

Les programmes Arduino de la page sont déjà compilés et fixés sur le groupe 0 et sur le dictionnaire du livret : pour changer la liste ou le groupe en Arduino, il faut recompiler le croquis sur l'ordinateur, avec l'[Arduino IDE](https://wiki.steami.cc/docs/software/arduino/outils/arduino-ide). En blocs et en MicroPython, la modification se fait directement dans le programme.

:::info[Notes pour l'enseignant·e]

- **Angles du coffre-fort à confirmer.** Cette fiche réutilise le coffre-fort de la fiche précédente, dont les angles (-90° fermé, 0° ouvert) et la tenue du servomoteur sur 3 V restent à valider au banc.
- Durée de l'attaque : un envoi bloque la carte environ 0,8 s par mot court (une trame radio), plus la pause de 50 ms. Les 50 mots demandent donc environ 41 s (mesuré en MicroPython sur deux V1c : les 50 mots reçus, et le coffre-fort ouvert 0,3 s après le début de l'envoi de `password`), alors que la micro:bit les envoyait en quelques secondes. Si d'autres cartes émettent en même temps, chaque envoi peut durer jusqu'à 3 s de plus : l'attaque devient alors beaucoup plus longue. Pour un essai rapide en classe, raccourcir la liste ou mettre le bon mot de passe en tête.
- Le dictionnaire est celui du livret, gardé en entier. La pause de 50 ms est aussi celle du livret ; sur la STeaMi, la durée de l'envoi la rend peu visible.
- Les programmes utilisent le groupe 0. Avec plusieurs équipes dans la salle, attribuer un numéro de groupe par équipe avant la séance (bloc « [Radio] choisir le groupe », constante `GROUPE`, ou recompilation en Arduino), sans quoi l'attaque d'une équipe ouvre le coffre-fort d'une autre.
- Réponses à « Pour réfléchir » :
  - Les gens choisissent souvent les mêmes mots de passe, donc une courte liste en contient beaucoup.
  - L'attaquante essaie vite, sans se fatiguer, et le coffre-fort accepte autant d'essais qu'elle en envoie : rien ne la ralentit.
  - Plus un ordinateur essaie vite, plus il faut un mot de passe loin des listes : long, original, sans mot courant.
  - Défenses possibles : limiter le nombre d'essais, imposer une pause après des erreurs, ou prévenir le propriétaire.
  - Si un mot de passe fuite sur un site, il peut ouvrir tous les autres comptes où il est réutilisé.
  - Non : la force brute essaie toutes les combinaisons, il lui faut seulement plus de temps. Plus le mot de passe est long, plus ce temps est grand.
- Le simulateur ne simule pas plusieurs cartes. Cette séance demande deux vraies cartes et un servomoteur.
- Les cartes dont la puce n'a que 256 Kio de mémoire flash ne peuvent pas recevoir MicroPython, donc ni les programmes en blocs ni ceux en MicroPython.

:::

---

## Aller plus loin

### Pour comprendre

- **[Attaque par dictionnaire (Wikipédia)](https://fr.wikipedia.org/wiki/Attaque_par_dictionnaire)** : le principe, et pourquoi les listes marchent.
- **[Attaque par force brute (Wikipédia)](https://fr.wikipedia.org/wiki/Attaque_par_force_brute)** : essayer toutes les combinaisons.
- **[Les conseils de la CNIL pour un bon mot de passe](https://www.cnil.fr/fr/les-conseils-de-la-cnil-pour-un-bon-mot-de-passe)** : comment en choisir un solide.
- **[Have I Been Pwned](https://haveibeenpwned.com/)** : un site qui dit si une adresse électronique figure dans une fuite de données connue.

### Pour s'inspirer

- **[Ouvrir un coffre-fort par radio avec un mot de passe](/ressources/inovmicro-exao/c07-coffre-fort-radio)** : le coffre-fort attaqué ici.
- **[Protéger les mots de passe avec une empreinte](/ressources/inovmicro-exao/c09-hachage-mots-de-passe)** : la suite, où le mot de passe ne circule plus en clair.
- **[Cybermalveillance.gouv.fr](https://www.cybermalveillance.gouv.fr/)** : conseils publics pour se protéger en ligne.

---

_Cette fiche fait partie du projet [I-Novmicro #2 : Action EXAO](/projets/inovmicro-exao). Informations basées sur la [documentation officielle STeaMi](https://wiki.steami.cc/)._

_Adapté du livret *Kit cybersécurité* de Vittascience (A. Escriva, P. Flores), licence [CC BY-NC-SA](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.fr), disponible sur [le site de Vittascience](https://fr.vittascience.com/). Modifications : messages radio de la STeaMi avec un groupe radio, écran rond de la carte, « terminé » affiché à l'écran, durée de l'attaque adaptée à la cadence d'envoi de la radio, versions MicroPython et Arduino des programmes._
