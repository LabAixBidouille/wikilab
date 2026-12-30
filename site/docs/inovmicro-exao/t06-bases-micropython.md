---
id: t06-bases-micropython
title: "Découvrir les bases de MicroPython"
sidebar_label: "Bases de MicroPython"
sidebar_position: 6
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import EssayerExemple from '@site/src/components/EssayerExemple';

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2rem', marginBottom: '1.5rem'}}>
<div style={{flex: 1}}>
# Découvrir les bases de MicroPython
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
</div>

| Projet        | Durée  | Difficulté | Âge       | Logiciel STeaMi testé |
| ------------- | ------ | ---------- | --------- | --------------------- |
| I-Novmicro #2 | 40 min | Débutant   | 11-99 ans | 0.70.0                |

## Matériel

- 1 carte STeaMi
- 1 câble USB de données (micro-USB pour une STeaMi V1a ou V1b, USB-C pour une V1c). Attention : un câble qui ne sert qu'à charger un téléphone ne fonctionnera pas.
- 1 ordinateur avec le navigateur Chrome, Edge ou un autre navigateur basé sur Chromium, pour le bouton « Essayer sur la carte »
- Un éditeur MicroPython doté d'une console interactive : [Thonny](/ressources/inovmicro-exao/t03-decouverte-thonny) ou [VS Code](/ressources/inovmicro-exao/t04-vscode)

</div>
<img src="/img/ressources/inovmicro-exao/t06-bases-micropython/icone.png" alt="Logo MicroPython" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />
</div>

---

## De quoi parle-t-on ?

Une lampe qui s'allume dès que la pièce s'assombrit, un chronomètre qui démarre quand on appuie sur un bouton, une station météo qui affiche la température sur un petit écran : dans chacun de ces objets, un composant minuscule lit des capteurs, prend des décisions et commande un affichage ou un voyant.

Ce composant est un **microcontrôleur**, un ordinateur de taille réduite intégré à la STeaMi comme à de nombreux objets électroniques. Pour lui donner des instructions, on utilise ici **MicroPython**, une version compacte du langage de programmation **Python** conçue pour fonctionner avec peu de mémoire et piloter directement le matériel (LED, boutons, capteurs, écran).

Cette fiche présente les quatre briques de base du langage : **variables, conditions, boucles et fonctions**. Elle commence par une exploration directe de la carte grâce à sa console interactive (le **REPL**), puis illustre chaque notion par de courts exemples exécutables sur la carte, avant de les réunir dans un jeu de pile ou face avec la LED RGB et les boutons A et B.

:::info[Composants intégrés, rien à câbler]
Le programme final utilise la LED RGB et les boutons A et B de la STeaMi. Ces composants sont intégrés à la carte : aucun montage externe n'est nécessaire.
:::

---

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de :

- **Distinguer** les principaux types de variables en MicroPython (entier, décimal, chaîne de caractères, booléen, liste) et les combiner avec les opérateurs arithmétiques, de comparaison et logiques.
- **Écrire** une condition `if` / `elif` / `else` pour adapter le comportement d'un programme à une situation.
- **Construire** une boucle `for` ou `while` pour répéter une action sans recopier le code.
- **Définir** une fonction qui regroupe une suite d'instructions réutilisables, avec ou sans paramètres.
- **Explorer** la carte depuis le REPL pour tester une instruction et identifier les modules intégrés (`steami`, `machine`, `time`, `random`).
- **Adapter** ces briques pour créer d'autres petits programmes interactifs sur la STeaMi (chronomètre, jeu de réflexes, signal lumineux...).

---

## Étape 1 : Construire

Dans cette fiche, construire consiste à poser les briques du langage. On explore d'abord la carte en direct dans le REPL, puis on aborde les variables, les opérateurs, les listes, les conditions, les boucles et les fonctions.

### Explorer la STeaMi via le REPL

Quand on tape une ligne de code et que la carte l'exécute aussitôt en affichant le résultat, on utilise le **REPL** (de l'anglais _Read-Eval-Print Loop_, « boucle lecture-évaluation-affichage »). C'est une console interactive comparable au terminal d'un ordinateur, à une différence près : chaque commande est exécutée par le microcontrôleur de la STeaMi, et non par l'ordinateur.

Branchez la STeaMi en USB, puis ouvrez la console MicroPython dans votre éditeur : l'invite `>>>` apparaît pour signaler que la carte attend une commande.

#### Inspecter ce qui est déjà chargé

Les `>>>` ci-dessous sont l'invite affichée par MicroPython pour indiquer qu'il attend une commande : ne les tapez pas, écrivez seulement ce qui suit.

Quatre commandes permettent de découvrir ce que contient déjà le logiciel de la carte :

```python norun
>>> dir()
```

`dir()` sans argument liste les noms déjà définis au démarrage : il y en a très peu, tout le reste s'importe à la demande.

```python norun
>>> help('modules')
```

`help('modules')` affiche tous les modules prêts à être importés : on y trouve `steami` (la couche qui donne accès à toute la carte : LED, boutons, écran, capteurs), `steami_screen` (l'écran), ainsi que les modules Python connus comme `time`, `random`, `math` et `json`.

```python norun
>>> import machine
>>> dir(machine)
```

`dir(machine)` liste les classes et fonctions disponibles dans le module `machine` (broches, bus de communication, gestion du redémarrage...).

```python norun
>>> help(machine.Pin)
```

`help(machine.Pin)` affiche l'aide intégrée sur la classe `Pin` et le nom de ses méthodes (`on`, `off`, `value`...).

#### Tester une commande à la volée

On peut piloter la LED, lire un bouton ou faire un calcul directement ligne par ligne :

```python norun
>>> from steami import Buttons, Led
>>> leds = Led()
>>> leds.on(Led.RED)
>>> leds.off()
>>> boutons = Buttons()
>>> boutons.begin()
>>> boutons.is_pressed('A')
False
>>> 2 + 3 * 5
17
>>> 'Bonjour ' + 'STeaMi'
'Bonjour STeaMi'
```

#### Raccourcis utiles dans le REPL

| Raccourci  | Effet                                                              |
| ---------- | ------------------------------------------------------------------ |
| `Ctrl+C`   | Interrompre le programme en cours (utile en cas de boucle infinie) |
| `Ctrl+D`   | Redémarrer MicroPython (relance `main.py` s'il existe)             |
| `Flèche ↑` | Rappeler la commande précédente                                    |
| `Tab`      | Compléter automatiquement un nom disponible                        |

:::info[Le REPL et les fichiers]
Le REPL sert à explorer la carte et à tester une commande à la volée. Pour conserver un programme qui démarre tout seul à l'allumage de la carte, sans ordinateur, il faut l'enregistrer dans un fichier nommé `main.py`.
:::

### Les variables

Une **variable** est une boîte nommée qui conserve une valeur en mémoire. Chaque valeur possède un **type** adapté à son usage :

| Type de variable             | Description                           | Exemple   |
| ---------------------------- | ------------------------------------- | --------- |
| Entier (`int`)               | Représente un nombre entier           | `5`       |
| Décimal (`float`)            | Représente un nombre à virgule        | `3.14`    |
| Chaîne de caractères (`str`) | Représente du texte                   | `'Alice'` |
| Booléen (`bool`)             | Représente une valeur vraie ou fausse | `True`    |

Pour créer une variable, on lui donne un nom et on lui associe une valeur avec le signe `=` :

```python run
age = 15
prix = 3.50
prenom = 'Nathan'
actif = True
print(age, prix, prenom, actif)  # 15 3.5 Nathan True
```

Pour insérer la valeur d'une variable dans un texte, on utilise une **chaîne formatée** (ou _f-string_) : on place la lettre `f` devant la chaîne et le nom de la variable ou du calcul entre accolades `{}`.

```python run
prenom = 'Nathan'
age = 15
prix = 3.5
print(f'Bonjour {prenom}, vous avez {age} ans.')           # Bonjour Nathan, vous avez 15 ans.
print(f'Pour deux articles, le total vaut {prix * 2} €.')  # Pour deux articles, le total vaut 7.0 €.
```

:::info[Typage dynamique : garder le même type]
MicroPython accepte qu'une variable change de type en cours de route (`age = 15` puis `age = 'quinze'`). C'est le **typage dynamique**. Pour garder un programme lisible, la bonne pratique consiste à conserver le même type pour une même variable et à en créer une nouvelle si besoin.
:::

Pour changer volontairement le type d'une valeur (par exemple transformer un texte en nombre ou un nombre en texte), on dispose de fonctions de **conversion** :

```python run
print(int('15') + 5)         # 20 (chaîne convertie en entier)
print(float('3.14'))         # 3.14 (chaîne convertie en décimal)
print('Score : ' + str(15))  # Score : 15 (entier converti en chaîne)
print(int(3.7))              # 3 (tronque vers 0, sans arrondir)
print(bool(0), bool(1))      # False True (0 vaut False, tout autre nombre vaut True)
```

Une conversion impossible comme `int('abc')` déclenche une erreur ; on peut l'intercepter dans un bloc `try` / `except`.

### Les opérateurs

Les **opérateurs** combinent ou comparent des valeurs. Quatre familles reviennent dans la plupart des programmes :

| Famille      | Opérateurs         | Exemple                                            |
| ------------ | ------------------ | -------------------------------------------------- |
| Arithmétique | `+ - * / // % **`  | `7 // 2` vaut `3`, `7 % 2` vaut `1`                |
| Comparaison  | `== != < > <= >=`  | `age >= 18` renvoie `True` ou `False`              |
| Logique      | `and` `or` `not`   | `age >= 13 and age < 18`                           |
| Affectation  | `= += -= *= /=`    | `compteur += 1` équivaut à `compteur = compteur + 1` |

```python run
print(10 + 3 * 2)              # 16 (priorités habituelles : * avant +)
print(10 / 3)                  # 3.333333 (division décimale en simple précision)
print(10 // 3)                 # 3 (division entière : partie entière)
print(10 % 3)                  # 1 (modulo : reste de la division entière)
print(2 ** 8)                  # 256 (puissance : 2 à la puissance 8)

age = 15
print(age >= 13 and age < 18)  # True (combinaison logique)
print(not (age == 15))         # False (négation)
```

Deux erreurs fréquentes à éviter :

- **`=` et `==`** : `=` affecte une valeur à une variable (`age = 15`), tandis que `==` compare deux valeurs (`age == 15`).
- **`/` et `//`** : `7 / 2` donne `3.5` (décimal), alors que `7 // 2` donne `3` (entier).

### Les listes

Une **liste** regroupe plusieurs valeurs dans un ordre précis au sein d'une même variable. Le jeu de l'Étape 2 s'en sert pour stocker les couleurs possibles (`COULEURS = ['rouge', 'bleu']`) en MicroPython.

```python run
couleurs = ['rouge', 'bleu', 'vert']
print(couleurs)            # ['rouge', 'bleu', 'vert']
print(len(couleurs))       # 3 (nombre d'éléments)
print(couleurs[0])         # rouge (premier élément, à l'indice 0)
print(couleurs[-1])        # vert (un indice négatif compte depuis la fin)
couleurs.append('jaune')   # ajoute un élément à la fin
print(couleurs)            # ['rouge', 'bleu', 'vert', 'jaune']
print('bleu' in couleurs)  # True (test d'appartenance)
```

Une liste peut contenir des valeurs de types différents, mais on regroupe en pratique des éléments de même nature. On la parcourt élément par élément avec une boucle `for` :

```python run
couleurs = ['rouge', 'bleu', 'vert', 'jaune']
for couleur in couleurs:
    print(f'Une couleur : {couleur}')
# Une couleur : rouge
# Une couleur : bleu
# Une couleur : vert
# Une couleur : jaune
```

Dans le jeu de l'Étape 2, `choice(COULEURS)` pioche un élément au hasard dans cette liste. La version en **Blocs** se passe de liste : elle tire le nombre 1 ou 2.

### Les conditions

Les **conditions** adaptent l'exécution du programme selon la valeur d'un test :

| Mot-clé           | Effet                                                                 |
| ----------------- | --------------------------------------------------------------------- |
| `if` (si)         | Exécute le bloc qui suit si la condition est vraie.                   |
| `elif` (sinon si) | Testé si toutes les conditions précédentes étaient fausses.           |
| `else` (sinon)    | Exécute son bloc si aucune des conditions précédentes n'était vraie.  |

```python run
note = 15

if note >= 16:
    print('Très bien')
elif note >= 12:
    print('Bien')
elif note >= 10:
    print('Passable')
else:
    print('Insuffisant')
# Bien
```

En Python, c'est l'**indentation** (le décalage par des espaces en début de ligne) qui indique quelles lignes appartiennent au bloc. La convention est d'utiliser 4 espaces, insérés automatiquement par la touche `Tab` dans la plupart des éditeurs.

### Les boucles

Les **boucles** répètent un bloc d'instructions sans avoir à le recopier :

| Mot-clé            | Effet                                                      |
| ------------------ | ---------------------------------------------------------- |
| `for` (pour)       | Répète un bloc un nombre de fois défini à l'avance.        |
| `while` (tant que) | Répète un bloc tant qu'une condition reste vraie.          |

```python run
# Boucle for : afficher les nombres de 0 à 4
for i in range(5):
    print(i)  # 0, 1, 2, 3, 4

# Boucle while : compter de 0 à 4
compteur = 0
while compteur < 5:
    print(compteur)  # 0, 1, 2, 3, 4
    compteur += 1
```

Si la condition d'une boucle `while` reste toujours vraie, le programme ne s'arrête plus : `Ctrl+C` dans la console permet alors de l'interrompre.

### Les fonctions

Une **fonction** rassemble plusieurs instructions sous un même nom pour les réutiliser facilement et clarifier le programme.

```python run
def saluer(prenom):
    print(f'Bonjour, {prenom} !')

saluer('Alice')  # Bonjour, Alice !
saluer('Bob')    # Bonjour, Bob !
```

Une fonction peut aussi renvoyer un résultat avec le mot-clé `return`, afin de le ranger dans une variable :

```python run
def aire_rectangle(largeur, hauteur):
    return largeur * hauteur

surface = aire_rectangle(4, 5)
print(surface)  # 20
```

---

## Étape 2 : Programmer

Ces quatre briques suffisent pour écrire un jeu de pile ou face sur la STeaMi. L'élève choisit une couleur en appuyant sur A (rouge) ou sur B (bleu), la LED affiche son choix pendant une demi-seconde, puis la carte tire une couleur au hasard et l'allume pendant une seconde. La console affiche alors « Gagné ! » si les deux couleurs sont identiques ou « Perdu ! » dans le cas contraire, avant de lancer la manche suivante.

:::info[Sous le capot : les broches]
Les classes `Led` et `Buttons` pilotent pour nous les broches `LED_RED`, `LED_GREEN`, `LED_BLUE` (1 = allumée, 0 = éteinte), `A_BUTTON` et `B_BUTTON` (1 au repos, 0 quand on appuie, à cause de résistances de la carte) ; on peut aussi les lire avec `machine.Pin`.
:::

### Programme

Dans l'onglet MicroPython, le bouton « Simuler » lance le programme sur une carte affichée dans la page, sans rien brancher. Le bouton « Essayer sur la carte » exécute le programme MicroPython dans la mémoire de la carte, sans l'enregistrer ; pour qu'il démarre à chaque allumage, enregistrez-le sur la carte sous le nom `main.py` depuis votre éditeur.

<Tabs groupId="langage" defaultValue="micropython">
<TabItem value="blocs" label="Blocs">

<Blocs sample="inovmicro/t06-bases-micropython" alt="Programme en blocs Vittascience du jeu de pile ou face : une fonction montrer allume la LED rouge ou bleue pendant une durée donnée, et la boucle principale attend un appui sur A ou B, affiche le choix, tire un nombre 1 ou 2 au hasard pour choisir rouge ou bleu, puis affiche Gagné ! ou Perdu ! dans la console." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/inovmicro/t06-bases-micropython/main.py simuler consigne="Appuyer sur A pour parier sur le rouge, sur B pour parier sur le bleu. Lire ensuite le texte affiché : gagné ou perdu ?"
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/inovmicro/t06-bases-micropython/t06-bases-micropython.ino
```

<EssayerExemple id="inovmicro/t06-bases-micropython" source="sample" />

</TabItem>
</Tabs>

### Fonctionnement du programme

1. **Imports et constantes** : le programme importe `choice` (de `random`), `sleep_ms` (de `time`), ainsi que `Buttons` et `Led` (de `steami`). Les paramètres du jeu (`COULEURS`, `DUREE_CHOIX_MS`, `DUREE_TIRAGE_MS`, `PAUSE_MS`) sont regroupés en début de fichier, puis `leds = Led()`, `boutons = Buttons()` et `boutons.begin()` préparent le matériel.
2. **`lire_choix()`** : cette fonction boucle avec `while True` et attend un appui grâce à `boutons.wait_for_press()`. Elle renvoie `'rouge'` si le bouton est `'A'`, `'bleu'` s'il s'agit de `'B'`, et ignore tous les autres boutons en poursuivant l'attente.
3. **`montrer(couleur, duree_ms)`** : elle allume la LED en rouge (`leds.on(Led.RED)`) ou en bleu (`leds.on(Led.BLUE)`), attend `duree_ms` millisecondes avec `sleep_ms`, puis l'éteint avec `leds.off()`.
4. **Boucle principale et `try ... finally`** : à chaque tour, la console demande `'Rouge (A) ou bleu (B) ?'`, lit `choix = lire_choix()`, l'affiche avec `montrer(choix, DUREE_CHOIX_MS)`, puis tire `tirage = choice(COULEURS)` et l'affiche avec `montrer(tirage, DUREE_TIRAGE_MS)`. Le test `if choix == tirage` affiche `'Gagné !'` ou `'Perdu !'`. Quand on interrompt le programme (`Ctrl+C`), le bloc `finally` appelle `leds.off()` pour éteindre la LED.

En **Blocs**, seule la fonction `montrer` est gardée. La lecture du choix se fait dans la boucle principale, les durées s'écrivent directement dans les blocs, et un nombre tiré entre 1 et 2 donne la couleur : 1 pour rouge, 2 pour bleu.

En Arduino, `SteamiLed` et `SteamiButtons` remplacent `Led` et `Buttons`, `randomSeed(micros())` rend le tirage imprévisible à partir de l'instant d'appui sur le bouton, et `random(2)` remplace `choice(COULEURS)` avec un affichage sur le moniteur série à 115 200 bauds.

---

## Étape 3 : Améliorer

Une fois que le jeu fonctionne, quelques habitudes rendent le code plus lisible et plus simple à faire évoluer.

### Bien nommer

- Choisir des noms explicites plutôt que des abréviations (`choix`, `tirage`, `lire_choix`, `montrer` plutôt que `c`, `t`, `lc`, `m`).
- Garder une seule langue tout au long du fichier.
- Suivre une convention constante : `snake_case` (mots en minuscules séparés par `_`) pour les variables et fonctions, et majuscules pour les constantes comme `COULEURS` ou `DUREE_CHOIX_MS`.

### Organiser

- Découper en fonctions courtes ayant chacune un rôle précis : `lire_choix()` gère l'attente des boutons, `montrer(couleur, duree_ms)` gère l'affichage lumineux.
- Regrouper les réglages dans des constantes (`COULEURS`, `DUREE_CHOIX_MS`, `DUREE_TIRAGE_MS`, `PAUSE_MS`) plutôt que d'éparpiller des nombres dans le code : modifier le rythme du jeu ne demande alors qu'une retouche.
- Commenter le pourquoi (une contrainte ou un choix de conception) plutôt que ce que la ligne dit déjà.

### Aérer

- Placer des espaces autour des opérateurs (`x = 5`, `a + b`) et une ligne vide entre deux fonctions ou deux étapes logiques pour parcourir le fichier d'un coup d'œil.

### Défi : compter les victoires

Ajoutez un score qui s'actualise dans la console à chaque manche. Déclarez deux compteurs juste avant `try:` (`victoires = 0` et `manches = 0`), puis remplacez les quatre lignes du `if choix == tirage:` par ce fragment :

```python norun
manches += 1
if choix == tirage:
    victoires += 1
    print(f'Gagné ! Score : {victoires} / {manches}')
else:
    print(f'Perdu ! Score : {victoires} / {manches}')
```

Pour aller plus loin, vous pouvez aussi allumer brièvement la LED en vert (`leds.on(Led.GREEN)`) lorsqu'une manche est gagnée.

---

## Aller plus loin

### Pour comprendre

- **[Python (Wikipédia)](https://fr.wikipedia.org/wiki/Python_%28langage%29)** : créé en 1991 par le Néerlandais **Guido van Rossum**, qui voulait un langage lisible avant tout. Son nom vient de la troupe comique britannique **Monty Python**, et non du reptile.
- **[L'histoire de MicroPython (Wikipédia)](https://fr.wikipedia.org/wiki/MicroPython)** : lancé en 2013 par **Damien George**, MicroPython réécrit Python pour des cartes électroniques disposant de très peu de mémoire vive par rapport à un ordinateur.
- **[Read-eval-print loop (Wikipédia, en anglais)](https://en.wikipedia.org/wiki/Read-eval-print_loop)** : le principe de console interactive remonte aux années 1960 avec le langage **Lisp**, et se retrouve aujourd'hui dans Python, Ruby, JavaScript ou R.

### Pour s'inspirer

- **[Programme Astro Pi](https://astro-pi.org/)** : depuis 2015, l'Agence spatiale européenne (ESA) et la fondation Raspberry Pi invitent des élèves à faire tourner leurs programmes Python sur des Raspberry Pi à bord de la Station spatiale internationale.
- **[Advent of Code](https://adventofcode.com/)** : calendrier de l'Avent gratuit composé de défis de programmation, où Python est largement utilisé pour pratiquer les bases vues dans cette fiche.
- **[France-IOI](http://www.france-ioi.org/)** : plateforme gratuite proposant des centaines d'exercices progressifs d'algorithmique et de programmation, accessibles en Python.

### Pour approfondir

- **[Documentation MicroPython](https://docs.micropython.org/)** : référence officielle complète du langage.
- **[Wiki STeaMi : Premiers pas](https://wiki.steami.cc/docs/premiers-pas)** : prise en main de la carte STeaMi.
- **[Wiki STeaMi : Matériel](https://wiki.steami.cc/docs/hardware/)** : présentation détaillée du matériel et du brochage de la carte.
- **[Bibliothèque MicroPython STeaMi](https://github.com/steamicc/micropython-steami-lib)** : code source de la couche `steami` et des modules intégrés à la carte.

---

_Cette fiche fait partie du projet [I-Novmicro #2 : Action EXAO](/projets/inovmicro-exao). Contenu sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr). Informations basées sur la [documentation officielle STeaMi](https://wiki.steami.cc/) et sur [stm32python](https://stm32python.gitlab.io/fr/)._
