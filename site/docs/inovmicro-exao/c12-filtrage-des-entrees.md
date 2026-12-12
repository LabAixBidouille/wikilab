---
id: c12-filtrage-des-entrees
title: Filtrer les entrées d'un programme
sidebar_label: "12. Filtrer les entrées"
sidebar_position: 32
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import EssayerExemple from '@site/src/components/EssayerExemple';

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2rem', marginBottom: '1.5rem'}}>

<div style={{flex: 1}}>

# Filtrer les entrées d'un programme

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--primary">Mathématiques</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--info">Radio</span>
  <span className="badge badge--info">Cybersécurité</span>
  <span className="badge badge--warning">MicroPython</span>
  <span className="badge badge--secondary">Vittascience</span>
  <span className="badge badge--secondary">Arduino</span>
</div>

| Projet        | Durée  | Difficulté    | Âge       | Logiciel STeaMi testé |
| ------------- | ------ | ------------- | --------- | --------------------- |
| I-Novmicro #2 | 45 min | Intermédiaire | 11-99 ans | 0.70.0                |

## Matériel

- 2 cartes STeaMi : le serveur filtré et un client (celui de la fiche [Faire calculer un serveur à distance](/ressources/inovmicro-exao/c10-calculatrice-a-distance) ou la carte malveillante de la fiche [Comprendre l'injection de code](/ressources/inovmicro-exao/c11-injection-de-code))
- 1 câble USB de données (micro-USB pour une STeaMi V1a ou V1b, USB-C pour une V1c). Attention : un câble qui ne sert qu'à charger un téléphone ne fonctionnera pas.
- 1 ordinateur avec le navigateur Chrome, Edge ou un autre navigateur basé sur Chromium
- Un éditeur : Vittascience pour les blocs et MicroPython (voir la fiche [Ouvrir l'éditeur Vittascience pour le kit cybersécurité](/ressources/inovmicro-exao/c02-editeur-vittascience)), ou l'Arduino IDE, installé et configuré comme dans la page [Installer l'Arduino IDE](https://wiki.steami.cc/docs/software/arduino/outils/arduino-ide), avec la [bibliothèque STeaMi](https://wiki.steami.cc/docs/software/arduino/installation)

</div>

<img src="/img/ressources/inovmicro-exao/c12-filtrage-des-entrees/icone.png" alt="Entonnoir bleu qui trie des billes rouges, jaunes et vertes" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

## De quoi parle-t-on ?

À l'entrée d'une salle de concert, le contrôleur regarde chaque billet avant de laisser passer : un billet de cinéma, une photocopie ou un papier blanc ne passent pas. Sur un site, le champ « âge » refuse les lettres, et celui du code postal refuse tout ce qui n'a pas cinq chiffres. Un distributeur de boissons n'accepte que les pièces qu'il reconnaît. Une application de paiement vérifie qu'un montant est un nombre avant de le débiter.

Dans la fiche précédente, le serveur acceptait tout et laissait passer l'injection. Cette fiche lui ajoute un **filtre** : avant d'exécuter un texte, le serveur vérifie qu'il ne contient que les caractères d'un calcul. Si ce n'est pas le cas, il le refuse sans rien exécuter. La tête de mort n'apparaît plus, alors que les calculs ordinaires du client continuent de marcher.

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '800px'}}>
  <img src="/img/ressources/inovmicro-exao/c12-filtrage-des-entrees/filtre-liste-blanche.svg" alt="Un filtre, est_valide, se dresse entre le texte reçu et la réponse du serveur. Le calcul 3*(2+7) passe : le serveur l'exécute et répond RESULTAT = 27. Le texte 3a+4 est arrêté par une croix rouge parce que la lettre a est interdite : réponse RESULTAT = erreur. Le message injecté de la fiche précédente, 1+1 suivi de steami_screen.face('skull') et steami_screen.show(), est arrêté aussi : rien n'est exécuté, réponse RESULTAT = erreur. Une bande en bas rappelle les caractères autorisés, 0123456789 + - * / ( ), et que tout le reste est refusé." style={{width: '100%', height: 'auto'}} />
  <figcaption>Le filtre laisse passer un calcul ordinaire et refuse tout texte qui contient un autre caractère.</figcaption>
</figure>

:::info[Composants intégrés, rien à câbler]
L'écran, les boutons et la radio sont déjà sur la STeaMi. Aucun montage à faire : on programme directement.
:::

### Glossaire

- **Filtrer, valider une entrée** : vérifier ce que reçoit un programme avant de s'en servir, et refuser ce qui n'est pas attendu.
- **Caractères autorisés** : la liste de ce que l'on accepte. Ici : les chiffres, les opérateurs `+ - * /` et les parenthèses.
- **Fonction** : un morceau de programme qui a un nom et qui rend une réponse. `est_valide` rend « vrai » ou « faux ».
- **Liste blanche** : une liste de ce qui est permis, par opposition à une liste de ce qui est interdit.

---

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de :

- **Écrire** une fonction qui vérifie, caractère par caractère, qu'un texte n'utilise que des caractères autorisés.
- **Brancher** cette fonction devant l'exécution du calcul pour refuser les textes invalides.
- **Constater** que le serveur filtré calcule toujours pour le client mais refuse l'injection de la fiche précédente.
- **Expliquer** pourquoi on liste ce qui est permis plutôt que ce qui est interdit.
- **Transposer** le filtre à une autre entrée, comme un code à quatre chiffres.

---

## Étape 1 : Comprendre le filtre

### Une idée qui ne suffit pas

On pourrait ne garder que la première ligne du texte reçu : l'injection de la fiche précédente se trouvait sur les lignes suivantes. Cette idée est fragile : elle suppose une instruction par ligne, alors qu'en Python un attaquant peut écrire toutes les instructions sur une seule ligne, séparées par des points-virgules (`1+1;steami_screen.face('skull');steami_screen.show()`). Et si l'instruction prend la place du calcul, le serveur la lit comme un calcul et l'exécute. Pour qu'un visage s'affiche, il faut `face()` puis `show()` : un `face()` seul n'affiche rien sur la STeaMi. Il faut donc vérifier le contenu du texte, et pas seulement sa forme.

### La fonction `est_valide`

La fonction `est_valide` reçoit un texte et le parcourt caractère par caractère. Elle rend « faux » dès qu'un caractère n'est pas dans la liste autorisée, et « vrai » si elle arrive au bout :

| Caractères autorisés | Rôle                                                  |
| -------------------- | ----------------------------------------------------- |
| `0123456789`         | les chiffres                                          |
| `+ - * /`            | les quatre opérations                                 |
| `( )`                | les parenthèses                                       |

Tout le reste est refusé : les lettres, les espaces, les points, les guillemets, les sauts de ligne. Or l'injection de la fiche précédente contient des lettres, des points, des guillemets et des sauts de ligne.

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '800px'}}>
  <img src="/img/ressources/inovmicro-exao/c12-filtrage-des-entrees/parcours-caracteres.svg" alt="Le message injecté de la fiche précédente, lu un caractère à la fois. Le premier caractère, 1, est autorisé. Le deuxième, +, est autorisé. Le troisième, 1, est autorisé. Le quatrième est le saut de ligne : il est absent de la liste, une croix rouge le marque, est_valide rend faux et la suite du message n'est pas lue." style={{width: '100%', height: 'auto'}} />
  <figcaption>Le saut de ligne qui suit 1+1 est le quatrième caractère : il suffit à refuser tout le message.</figcaption>
</figure>

### Les blocs du filtre

| Bloc                                                              | Ce qu'il fait                                                                  |
| ----------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| <Bloc type="procedures_defreturn" /> | Crée la fonction `est_valide`, qui reçoit un texte et rend une réponse.         |
| <Bloc type="controls_forEach" /> | Parcourt le texte caractère par caractère.                                      |
| <Bloc type="text_indexOf" /> | Donne la place d'un caractère dans un texte, ou -1 s'il n'y est pas.            |
| <Bloc type="procedures_simple_return" /> | Termine la fonction et donne sa réponse.                                        |

---

## Étape 2 : Écrire le filtre

Le programme de départ est le serveur de la fiche [Faire calculer un serveur à distance](/ressources/inovmicro-exao/c10-calculatrice-a-distance), sans filtre. Le travail consiste à :

1. écrire la fonction `est_valide` : un texte qui contient un caractère absent de `0123456789+-/*()` donne « faux », sinon « vrai » ;
2. dans la boucle, n'exécuter le calcul que si `est_valide` rend « vrai » pour la valeur reçue ;
3. dans le cas contraire, envoyer `RESULTAT` avec le texte `erreur`, sans rien exécuter.

Pour se débloquer : avec la recherche d'un caractère dans un texte, une réponse de -1 signifie « absent » ; la fonction rend « faux » dès le premier caractère refusé ; afficher la valeur reçue et la réponse de `est_valide` dans la console pour voir ce qui se passe.

### Le serveur, version de départ

<Tabs groupId="langage" defaultValue="blocs">
<TabItem value="blocs" label="Blocs">

<Blocs sample="kit-cyber/ch12-serveur-depart" alt="Programme de départ du serveur, sans filtre. Au démarrage : la radio est configurée sur le groupe 0, la variable resultat vaut 0, puis l'écran affiche le titre Serveur, le nom Bluetooth de la carte et l'activité radio. En boucle : si une valeur est reçue dont le nom est CALCUL, le bloc essayer exécute le code Python formé du texte resultat = suivi de la valeur reçue, puis envoie la valeur RESULTAT avec la variable resultat ; en cas d'exception, il envoie la valeur RESULTAT avec le texte erreur ; une courte attente termine chaque tour." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/kit-cyber/ch12-serveur-depart/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

Il n'y a pas de programme de départ en Arduino. Partir du croquis du serveur de la fiche [Faire calculer un serveur à distance](/ressources/inovmicro-exao/c10-calculatrice-a-distance) et ajouter la fonction `estValide` devant l'appel de `executer`. La correction se trouve plus bas.

</TabItem>
</Tabs>

---

## Étape 3 : La correction

### Le serveur filtré

<Tabs groupId="langage" defaultValue="blocs">
<TabItem value="blocs" label="Blocs">

<Blocs sample="kit-cyber/ch12-serveur" alt="Programme en blocs du serveur filtré. Une fonction est_valide reçoit un texte chaine : elle range le texte 0123456789+-/*() dans la variable caracteres_autorises, puis, pour chaque élément i de la chaîne, si la première occurrence de i dans caracteres_autorises vaut -1, elle rend faux ; à la fin elle rend vrai. Au démarrage : la radio est configurée sur le groupe 0, la variable resultat vaut 0, puis l'écran affiche le titre Serveur, le nom Bluetooth de la carte et l'activité radio. En boucle : si une valeur est reçue dont le nom est CALCUL et que est_valide de la valeur convertie en texte est vrai, le bloc essayer exécute le code Python formé du texte resultat = suivi de la valeur, puis envoie la valeur RESULTAT avec la variable resultat, et en cas d'exception envoie RESULTAT avec le texte erreur ; si est_valide est faux, il envoie RESULTAT avec le texte erreur ; une courte attente termine chaque tour." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

Le bouton « Essayer sur la carte » exécute le programme dans la mémoire de la carte, sans l'enregistrer.

```python file=.external/micropython-steami-sample/examples/kit-cyber/ch12-serveur/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/kit-cyber/ch12-serveur/ch12-serveur.ino
```

<EssayerExemple id="kit-cyber/ch12-serveur" source="sample" />

</TabItem>
</Tabs>

### Fonctionnement du programme

- `est_valide` rend « faux » à la première lettre, au premier espace, au premier point ou saut de ligne : le texte de la fiche précédente est refusé dès le saut de ligne qui suit `1+1`, au quatrième caractère.
- Un calcul ordinaire comme `3*(2+7)` ne contient que des caractères autorisés : il passe le filtre et le serveur répond 27, comme avant.
- Quand le texte est refusé, le serveur n'exécute rien et répond `erreur` : la tête de mort n'apparaît pas.
- Un texte qui passe le filtre peut rester un calcul faux (`3+`) : le `try` de la fiche précédente est donc conservé, il répond aussi `erreur`.
- En Arduino, le serveur est le même que celui de la fiche précédente, avec le même mini-interpréteur : la seule différence est la fonction `estValide`, appelée avant l'exécution.

---

## Étape 4 : Tester avec deux cartes

1. Mettre sur la première carte le serveur filtré. Sur la deuxième, mettre d'abord le client de la fiche [Faire calculer un serveur à distance](/ressources/inovmicro-exao/c10-calculatrice-a-distance). Choisir le langage de chaque carte.
   - Avec Vittascience, téléverser chaque programme en l'enregistrant sous le nom `main.py`, comme dans la fiche [Prendre en main la STeaMi sur l'éditeur Vittascience](/ressources/inovmicro-exao/t05-vittascience) : il démarre alors dès que la carte est alimentée.
   - En MicroPython, « Essayer sur la carte » exécute le programme dans la mémoire de la carte, sans l'enregistrer : la carte doit rester branchée.
   - En Arduino, « Essayer sur la carte » installe sur la carte le programme déjà compilé, qui reste après le débranchement.
2. Vérifier que les deux cartes sont dans le même groupe radio.
3. Démarrer le serveur, puis le client. Le client affiche toujours `27` : le filtre laisse passer un calcul ordinaire.
4. Remplacer le programme du client par celui de la carte malveillante de la fiche [Comprendre l'injection de code](/ressources/inovmicro-exao/c11-injection-de-code), sans toucher au serveur. Patienter quelques secondes : l'écran du serveur ne change pas, aucune tête de mort ne s'affiche, et `erreur` défile sur l'écran de la carte malveillante.

<div style={{display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', margin: '1rem auto'}}>
  <figure style={{margin: 0, textAlign: 'center', flex: '0 1 280px'}}>
    <img src="/img/ressources/inovmicro-exao/c12-filtrage-des-entrees/serveur-demarrage.png" alt="Écran rond du serveur filtré après le démarrage : le titre Serveur en haut, le nom radio de la carte en bas, le centre vide" style={{width: '100%', height: 'auto'}} />
    <figcaption style={{margin: 0}}>Le serveur filtré. Après l'injection, son écran ne change pas.</figcaption>
  </figure>
  <figure style={{margin: 0, textAlign: 'center', flex: '0 1 300px'}}>
    <video src="/img/ressources/inovmicro-exao/c12-filtrage-des-entrees/malveillante-erreur.webm" autoPlay loop muted playsInline aria-label="Vidéo de l'écran de la carte malveillante sur la V1c : le titre Malveillante, l'icône d'envoi de l'injection, puis la réponse erreur du serveur qui traverse l'écran." style={{width: '100%', height: 'auto'}} />
    <figcaption style={{margin: 0}}>Le serveur filtré refuse l'injection : « erreur » défile chez Mallory.</figcaption>
  </figure>
</div>

:::info[Un filtre trop strict]
Dans le programme du client, remplacer le calcul par `3 + 4`, avec des espaces. Le filtre refuse le texte : un espace n'est pas dans la liste. Ajouter l'espace aux caractères autorisés change ce comportement.
:::

---

## Étape 5 : Améliorer

### Pour réfléchir

- Pourquoi liste-t-on les caractères permis plutôt que ceux qui sont interdits ?
- Pourquoi ne pas se contenter de lire la première ligne du texte ?
- Le serveur répond `erreur` à un texte refusé. Que sait alors celui qui l'a envoyé ? Vaudrait-il mieux ne pas répondre ?
- Le texte `3+` passe le filtre, mais ce n'est pas un calcul. Qu'est-ce qui empêche qu'il arrête le serveur ?
- Où a-t-on déjà vu un champ qui refuse certains caractères, sur un site ou une application ? À quoi sert-il ?
- Un filtre sur les caractères suffit-il à protéger un serveur ? Que pourrait encore faire envoyer un attaquant avec des chiffres et des opérateurs ?

### À essayer

- Autoriser aussi l'espace, puis vérifier que `3 + 4` donne 7.
- Écrire une variante qui n'accepte que des chiffres, pour contrôler un code à quatre chiffres : refuser tout texte qui n'a pas exactement quatre chiffres.
- Envoyer au serveur un texte contenant un seul caractère interdit au milieu d'un calcul, comme `3a+4`, et observer la réponse.

Les programmes Arduino de la page sont déjà compilés et fixés sur le groupe 0 : pour changer le groupe ou la liste des caractères autorisés en Arduino, il faut recompiler le croquis sur l'ordinateur, avec l'[Arduino IDE](https://wiki.steami.cc/docs/software/arduino/outils/arduino-ide). En blocs et en MicroPython, la modification se fait directement dans le programme.

:::info[Notes pour l'enseignant·e]

- Les programmes utilisent le groupe 0. Avec plusieurs équipes dans la salle, attribuer un numéro de groupe par équipe avant la séance.
- Valeurs vérifiées sur cartes : le serveur filtré répond 27 au client de la fiche [Faire calculer un serveur à distance](/ressources/inovmicro-exao/c10-calculatrice-a-distance), et il répond `erreur` au texte de la carte malveillante, sans afficher la tête de mort. La carte malveillante, elle, fait défiler `erreur`. Un serveur Arduino filtré refuse lui aussi l'injection, avec la même réponse `erreur`. Les autres réponses de cette fiche découlent du code.
- Écart au livret : le livret dit que le serveur ne répond pas à un texte refusé. La correction du livret et les programmes du kit répondent `erreur`, pour que l'émetteur ne reste pas à attendre. La question de ce choix est posée dans « Pour réfléchir ».
- Écart au livret : le client renvoie aussi son calcul sur le bouton A, ce qui permet de refaire l'essai sans redémarrer la carte.
- Écart au livret : en Arduino, `estValide` précède le mini-interpréteur de la fiche précédente, qui exécute volontairement tout ce qu'il comprend. Hors du kit, il refuse `**`, `//`, `%` et les nombres décimaux (réponse `erreur`), là où Python les accepte.
- Le filtre contrôle les caractères, pas le sens du calcul. Avec des chiffres et des opérateurs, on peut encore envoyer un calcul très long à effectuer (des puissances en cascade avec `**` en MicroPython, par exemple) qui occupe le serveur. C'est une piste de discussion sur les limites d'un filtre et sur l'intérêt de limiter aussi la taille et la durée du calcul.
- Les espaces sont refusés par le filtre, en MicroPython comme en Arduino : `estValide` a la même liste de caractères dans les deux langages. Seul l'interpréteur de la fiche précédente accepte les espaces, parce qu'il n'est pas filtré.
- Cadre à rappeler aux élèves : l'objectif est de se protéger. Ne tester une injection que sur les cartes de l'équipe, jamais sur le système d'autrui (articles 323-1 et suivants du Code pénal).
- Un envoi bloque la carte de 1,6 à 3 s, et jusqu'à 3 s de plus si d'autres cartes émettent. Les programmes testent « a été appuyé » : inviter à appuyer une seule fois et à patienter.
- Réponses à « Pour réfléchir » :
  - Une liste d'interdits est toujours incomplète : il suffit d'oublier un caractère ou une instruction pour ouvrir la faille. Une liste de permis ferme tout ce qu'on n'a pas prévu.
  - L'attaquant peut mettre l'instruction en première ligne, à la place du calcul : il faut vérifier le contenu, pas seulement la forme.
  - Il sait que son message a été refusé et que le serveur filtre ce qu'il reçoit : une réponse trop précise aide l'attaquant. Se taire laisse l'émetteur légitime sans nouvelle. Les deux choix se défendent.
  - Le `try` autour de l'exécution : l'erreur est attrapée et le serveur répond `erreur`.
  - Champs de formulaire (code postal, numéro de téléphone, âge), distributeur de pièces, saisie d'un code PIN : chacun limite ce qu'on peut entrer.
  - Non : il laisse passer des calculs valides mais très lourds (voir la note précédente). Il faut aussi limiter la taille et la durée.
- Réponses à « À essayer » : avec l'espace autorisé dans la liste, `3 + 4` donne 7 en MicroPython, et en Arduino après recompilation ; pour le code à quatre chiffres, tester que la longueur vaut 4 et que chaque caractère est un chiffre ; `3a+4` donne `erreur` car la lettre `a` est refusée.
- Pour recompiler en Arduino, la bibliothèque STeaMi doit être en version 0.75.0 ou plus récente (fonction de défilement du texte).
- Le simulateur ne simule pas plusieurs cartes. Cette séance demande deux vraies cartes.
- Les cartes dont la puce n'a que 256 Kio de mémoire flash ne peuvent pas recevoir MicroPython, donc ni les programmes en blocs ni ceux en MicroPython.

:::

---

## Aller plus loin

### Pour comprendre

- **[Validation des données (OWASP, en anglais)](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html)** : aide-mémoire de la fondation OWASP sur la validation des entrées.
- **[Liste blanche (Wikipédia)](https://fr.wikipedia.org/wiki/Liste_blanche)** : le principe de n'autoriser que ce qui est connu.
- **[Injection de code (Wikipédia)](https://fr.wikipedia.org/wiki/Injection_de_code)** : la famille de failles que le filtre ferme.

### Pour s'inspirer

- **[Comprendre l'injection de code](/ressources/inovmicro-exao/c11-injection-de-code)** : l'attaque que ce serveur refuse.
- **[Faire calculer un serveur à distance](/ressources/inovmicro-exao/c10-calculatrice-a-distance)** : le serveur sans filtre, dont on est parti.
- **[Chiffrer un message avec le chiffre de César](/ressources/inovmicro-exao/c06-chiffrement-cesar)** : une autre façon de protéger un échange, en cachant le message au lieu de le contrôler.
- **[Interroger un serveur par radio](/ressources/inovmicro-exao/c04-messages-en-clair)** : le dialogue client-serveur d'origine, où l'identifiant reçu est lui aussi une entrée à vérifier.
- **[Cybermalveillance.gouv.fr](https://www.cybermalveillance.gouv.fr/)** : conseils publics pour se protéger en ligne.

---

_Cette fiche fait partie du projet [I-Novmicro #2 : Action EXAO](/projets/inovmicro-exao). Informations basées sur la [documentation officielle STeaMi](https://wiki.steami.cc/)._

_Adapté du livret *Kit cybersécurité* de Vittascience (A. Escriva, P. Flores), licence [CC BY-NC-SA](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.fr), disponible sur [le site de Vittascience](https://fr.vittascience.com/). Modifications : messages radio de la STeaMi avec un groupe radio, écran rond de la carte, réponse `erreur` à un texte refusé, calcul renvoyé aussi sur appui du bouton A, versions MicroPython et Arduino des programmes (mini-interpréteur en Arduino), programme de départ en blocs et en MicroPython._
