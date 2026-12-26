---
id: i03-boutons
title: Utiliser des boutons-poussoirs
sidebar_label: "3. Utiliser des boutons"
sidebar_position: 10
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import EssayerExemple from '@site/src/components/EssayerExemple';

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2rem', marginBottom: '1.5rem'}}>
<div style={{flex: 1}}>
# Utiliser des boutons-poussoirs

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--warning">MicroPython</span>
  <span className="badge badge--secondary">Vittascience</span>
  <span className="badge badge--secondary">Arduino</span>
  <span className="badge badge--info">Boutons</span>
  <span className="badge badge--info">LED</span>
</div>

| Projet        | Durée  | Difficulté    | Âge       | Logiciel STeaMi testé |
| ------------- | ------ | ------------- | --------- | --------------------- |
| I-Novmicro #2 | 25 min | Intermédiaire | 11-99 ans | 0.70.0                |

## Matériel

- 1 carte STeaMi
- 1 câble USB de données (micro-USB pour une STeaMi V1a ou V1b, USB-C pour une V1c). Attention : un câble qui ne sert qu'à charger un téléphone ne fonctionnera pas.
- 1 ordinateur avec le navigateur Chrome, Edge ou un autre navigateur basé sur Chromium, pour le bouton « Essayer sur la carte »
- Un éditeur : Thonny (voir la fiche [Thonny : Prise en main de MicroPython](/ressources/inovmicro-exao/t03-decouverte-thonny)) ou tout autre éditeur MicroPython, Vittascience pour les blocs (voir la fiche [Prendre en main la STeaMi sur l'éditeur Vittascience](/ressources/inovmicro-exao/t05-vittascience)), ou l'Arduino IDE avec la [bibliothèque STeaMi](https://wiki.steami.cc/docs/software/arduino/installation)

<PdfLink href="/pdf/inovmicro-exao/STeaMi_Boutons.pdf">Télécharger en PDF</PdfLink>

</div>
<img src="/img/ressources/inovmicro-exao/i03-boutons/icone.png" alt="Boutons-poussoirs de la STeaMi" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />
</div>

---

## De quoi parle-t-on ?

Appeler l'ascenseur, sonner à une porte, demander l'arrêt du bus, sauter dans un jeu vidéo : chaque fois, un doigt appuie sur un petit bouton et quelque chose se produit. Ce bouton revient à sa place dès qu'on le lâche. On l'appelle un **bouton-poussoir**.

Il fait le lien entre un geste et un programme. Quand on appuie, deux contacts métalliques se touchent et le courant électrique passe : on dit que le bouton **ferme** le circuit. Quand on lâche, un ressort sépare les contacts et le courant ne passe plus. Le programme surveille ce changement et réagit.

La STeaMi porte trois boutons-poussoirs prêts à l'emploi, sans aucun câblage : **A**, **B** et **MENU**. Dans cette activité, on lit leur état en MicroPython pour construire un **duel de réflexes à deux joueurs** : un arbitre donne le signal, et le premier joueur qui appuie sur son bouton allume sa LED.

---

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de :

- **Repérer** les boutons A, B et MENU sur la carte et les désigner dans un programme.
- **Lire** l'état d'un bouton et allumer une LED en fonction de cet état.
- **Expliquer** la différence entre « le bouton est appuyé » (`is_pressed`) et « le bouton a été appuyé » (`was_pressed`).
- **Modifier** le programme pour compter les points ou faire clignoter la LED du gagnant.
- **Transposer** le principe du « premier qui appuie prend la main » à un autre objet : buzzer de quiz, bouton d'appel, sonnette.

---

## Étape 1 : Construire

Il n'y a rien à câbler : les trois boutons-poussoirs sont déjà soudés sur la carte.

### 1. Localiser les boutons

<figure style={{textAlign: 'center', margin: '1rem auto'}}>
  <img
    src="/img/ressources/inovmicro-exao/i03-boutons/bouton.png"
    alt="Emplacement des boutons A, B et Menu sur la STeaMi"
    style={{maxWidth: '450px', width: '100%', height: 'auto', borderRadius: '8px', border: '1px solid #eee', boxShadow: '0 2px 8px rgba(0,0,0,0.05)'}}
  />
  <figcaption style={{fontStyle: 'italic', marginTop: '0.5rem'}}>
    Les trois boutons-poussoirs de la face avant : A, B et Menu.
  </figcaption>
</figure>

Dans le programme, chaque bouton est désigné par un nom court :

| Bouton      | Nom dans le programme |
| ----------- | --------------------- |
| Bouton A    | `'A'`                 |
| Bouton B    | `'B'`                 |
| Bouton Menu | `'MENU'`              |

:::info[Pour les curieux : ce qui se passe dans le fil]

Chaque bouton est relié à une broche du **microcontrôleur**, la puce qui exécute le programme. Bouton relâché, une résistance de 4,7 kΩ relie cette broche à l'alimentation de 3,3 V : elle « tire » la broche vers le haut, d'où son nom de **résistance de tirage** (*pull-up* en anglais). Sans elle, la broche ne serait reliée à rien et lirait des valeurs au hasard. Bouton appuyé, la broche est reliée directement à la masse, 0 V.

| État du bouton | Tension sur la broche | `is_pressed` rend |
| -------------- | --------------------- | ----------------- |
| Relâché        | 3,3 V                 | `False`           |
| Appuyé         | 0 V                   | `True`            |

L'électronique lit donc 0 V quand on appuie : c'est une **logique inverse**. La couche `steami` s'occupe de la conversion : `is_pressed` rend simplement `True` quand le bouton est appuyé.

:::

### 2. Brancher la carte et tester un bouton

Brancher la STeaMi à l'ordinateur avec le câble USB. Le petit programme ci-dessous affiche l'état du bouton A deux fois par seconde, pendant 5 secondes. Le lancer avec le bouton « Essayer sur la carte », puis maintenir A enfoncé pendant quelques lectures : `False` devient `True`.

```python run
from time import sleep_ms
from steami import Buttons

boutons = Buttons()
boutons.begin()

for i in range(10):
    print('A appuyé :', boutons.is_pressed('A'))
    sleep_ms(500)
```

### 3. Les règles du jeu

Il faut deux joueurs et un arbitre. Le joueur rouge prend le bouton A, le joueur bleu le bouton B.

1. L'arbitre donne le signal de départ, par exemple « Top ! ».
2. Le premier qui appuie allume sa LED, rouge pour A, bleue pour B : il gagne le tour.
3. Tant qu'il garde le doigt sur son bouton, sa LED reste allumée et le bouton de l'autre joueur est sans effet.
4. Quand les deux boutons sont relâchés, la LED s'éteint et le tour suivant peut commencer.

Seul, on peut observer comment chaque appui et chaque relâchement modifient le comportement du programme. Le programme se trouve à l'[Étape 2 : Programmer](#étape-2--programmer).

---

## Étape 2 : Programmer

### Le programme

Le programme lit les boutons A et B toutes les 20 millisecondes. Le premier bouton appuyé allume sa LED et l'autre bouton est alors ignoré. La LED ne s'éteint que lorsque les deux boutons sont relâchés : un nouveau tour commence.

Dans l'onglet MicroPython, le bouton « Simuler » lance le programme sur une carte affichée dans la page, sans rien brancher : c'est pratique pour découvrir le jeu avant d'avoir une STeaMi en main. Le bouton « Essayer sur la carte » exécute le programme MicroPython dans la mémoire de la carte, sans l'enregistrer. Pour qu'il démarre à chaque allumage, l'enregistrer sur la carte sous le nom `main.py` depuis l'éditeur.

<Tabs groupId="langage" defaultValue="micropython">
<TabItem value="blocs" label="Blocs">

<Blocs sample="inovmicro/i03-boutons" alt="Une boucle « répéter indéfiniment » range l'état des boutons A et B dans deux variables, puis un bloc « si / sinon si » éteint les LED quand les deux boutons sont relâchés, ou allume la LED rouge ou bleue du premier bouton appuyé si le tour est libre. Une pause de 20 millisecondes termine chaque tour de boucle." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/inovmicro/i03-boutons/main.py simuler consigne="Garder le doigt sur A (LED rouge) ou sur B (LED bleue), puis relâcher."
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/inovmicro/i03-boutons/i03-boutons.ino
```

<EssayerExemple id="inovmicro/i03-boutons" source="sample" />

</TabItem>
</Tabs>

<div style={{display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', margin: '1rem 0'}}>
  <figure style={{textAlign: 'center', margin: 0, flex: '1 1 200px', maxWidth: '260px'}}>
    <img src="/img/ressources/inovmicro-exao/i03-boutons/led-rouge.jpg" alt="STeaMi V1c vue de face, LED de la carte allumée en rouge" style={{width: '100%', height: 'auto'}} />
    <figcaption>A a été le plus rapide : LED rouge.</figcaption>
  </figure>
  <figure style={{textAlign: 'center', margin: 0, flex: '1 1 200px', maxWidth: '260px'}}>
    <img src="/img/ressources/inovmicro-exao/i03-boutons/led-bleue.jpg" alt="STeaMi V1c vue de face, LED de la carte allumée en bleu" style={{width: '100%', height: 'auto'}} />
    <figcaption>B a été le plus rapide : LED bleue.</figcaption>
  </figure>
</div>

### Fonctionnement du programme

- **Préparation** : `boutons = Buttons()` puis `boutons.begin()` préparent la lecture des boutons, et `leds = Led()` donne accès à la LED de la carte. La variable `tour_libre = True` indique qu'au départ, personne n'a encore gagné le tour.
- **Lecture des boutons** : à chaque tour de boucle, `a_actif = boutons.is_pressed('A')` et `b_actif = boutons.is_pressed('B')` rangent l'état des deux boutons. Ces variables valent `True` (vrai) si le bouton est appuyé en ce moment, `False` (faux) sinon.
- **Décision** : le bloc `if / elif / elif` examine trois cas, dans l'ordre :
  - les deux boutons sont relâchés : `leds.off()` éteint la LED et `tour_libre` repasse à `True` ;
  - le tour est libre et A est appuyé : `leds.on(Led.RED)` allume le rouge et `tour_libre` passe à `False` ;
  - le tour est libre et B est appuyé : `leds.on(Led.BLUE)` allume le bleu et `tour_libre` passe à `False`.
- **Le drapeau** : tant que `tour_libre` vaut `False`, les deux derniers cas ne peuvent plus se produire. L'autre joueur a beau appuyer, rien ne change jusqu'à ce que les deux boutons soient relâchés. Une variable qui sert ainsi de signal s'appelle un **drapeau**.
- **La pause** : `sleep_ms(20)` espace les lectures. Le processeur n'est pas occupé en permanence, et les petits rebonds du contact au moment de l'appui sont moins gênants.
- **L'arrêt** : la partie `finally` exécute `leds.off()` quand on arrête le programme (Ctrl-C dans l'éditeur) : la LED ne reste pas allumée.

**`is_pressed` ou `was_pressed` ?** `is_pressed('A')` répond à la question « A est-il tenu en ce moment ? ». C'est ce qu'il faut ici, puisque le programme doit savoir quand les deux boutons sont relâchés pour éteindre la LED. `was_pressed('A')` répond à « A a-t-il été appuyé depuis la dernière fois que je l'ai demandé ? » : chaque appui n'est compté qu'une fois, même si le doigt reste dessus. C'est l'outil adapté pour compter des appuis ou réagir à un clic, comme dans l'amélioration 1.

**Question à poser** : que se passe-t-il si A et B sont appuyés exactement en même temps, c'est-à-dire pendant la même pause de 20 ms ? C'est A qui gagne, parce que le programme le teste avant B. Le jeu est-il vraiment équitable ?

:::info[Machine à états]

Grâce au drapeau `tour_libre`, le programme est toujours dans l'un de deux états : « tour libre » (LED éteinte, on attend un appui) ou « tour gagné » (une LED allumée, on attend que les deux boutons soient relâchés). Ce principe, appelé **machine à états**, se retrouve partout en programmation interactive : distributeurs, menus, jeux vidéo.

:::

En Arduino, le croquis suit la même logique : `setup()` exécute une seule fois `boutons.begin()`, `loop()` joue le rôle de la boucle `while True`, `boutons.isPressed(SteamiButton::A)` remplace `is_pressed('A')` et `delay(20)` remplace `sleep_ms(20)`.

---

## Étape 3 : Améliorer

### 1. Compter les points

Ajouter deux compteurs qui augmentent de 1 à chaque tour gagné et afficher le score dans la console avec `print()`.

```python norun
# Avant la boucle, à côté de tour_libre = True
score_a = 0
score_b = 0

# Dans la branche du bouton A, juste après leds.on(Led.RED)
score_a = score_a + 1
print('A :', score_a, ' B :', score_b)
```

Faire de même dans la branche du bouton B. Variante : remettre les scores à zéro avec le bouton MENU. Ici, `was_pressed` convient mieux que `is_pressed`, car un seul appui doit donner une seule remise à zéro. Placer ces lignes dans la boucle, juste avant `sleep_ms(20)`, au même niveau que le `if` :

```python norun
if boutons.was_pressed('MENU'):
    score_a = 0
    score_b = 0
    print('Scores remis à zéro')
```

### 2. Faire clignoter la LED du gagnant

Pour marquer la victoire, faire clignoter la LED trois fois avant de la laisser allumée. Dans la branche du bouton A, remplacer `leds.on(Led.RED)` par :

```python norun
for i in range(3):
    leds.on(Led.RED)
    sleep_ms(100)
    leds.off(Led.RED)
    sleep_ms(100)
leds.on(Led.RED)
```

Faire de même avec `Led.BLUE` dans la branche du bouton B. La fiche [Faire clignoter une LED](/ressources/inovmicro-exao/i01-led) détaille cette technique.

### 3. Afficher le résultat sur l'écran

Combiner cette activité avec la fiche [Afficher du texte sur l'écran](/ressources/inovmicro-exao/i10-texte-oled) pour écrire le nom du gagnant en grand sur l'écran de la carte.

### 4. Jeu de réaction (bonus)

Remplacer l'arbitre par la carte : attendre un délai tiré au hasard entre 1 et 5 secondes, puis allumer brièvement la LED comme signal de départ. Le premier qui appuie après le signal gagne ; celui qui appuie avant fait un faux départ. Indice : appeler `was_pressed` une première fois avant l'attente, puis de nouveau juste après, permet de savoir si un joueur a appuyé trop tôt. L'idée centrale est de mesurer le **temps de réaction**, comme dans la fiche [Temps de réaction](/ressources/thedexterlab/programmation/programmation-distraction-temps-reaction).

---

## Aller plus loin

### Pour comprendre

- **[Bouton-poussoir (Wikipedia)](https://fr.wikipedia.org/wiki/Bouton-poussoir)** : histoire, types (à fermeture, à ouverture, à accrochage) et usages d'un composant présent dans presque toutes les interfaces.
- **[Filtrer les rebonds d'un bouton (documentation Arduino, en anglais)](https://docs.arduino.cc/built-in-examples/digital/Debounce/)** : au moment de l'appui, les contacts rebondissent pendant quelques millisecondes, ce qui peut faire compter plusieurs appuis pour un seul. Les solutions sont logicielles (attendre que le contact se stabilise) ou matérielles (un condensateur).
- **[Automate fini (Wikipedia)](https://fr.wikipedia.org/wiki/Automate_fini)** : le drapeau `tour_libre` forme une petite machine à deux états. Les automates finis décrivent aussi le fonctionnement des ascenseurs, des distributeurs ou des compilateurs.

### Pour s'inspirer

- **[Le buzzer de jeu télévisé](https://fr.wikipedia.org/wiki/Questions_pour_un_champion)** : le principe de ce duel, sur les plateaux de télévision (*Questions pour un champion*, *Slam*, *Burger Quiz*...), où le premier qui appuie prend la main.
- **[Borne d'arcade (projet JediTrack)](/ressources/jeditrack/borne-arcade)** : fiche du wiki sur la fabrication d'une borne d'arcade complète. Ses boutons fonctionnent comme ceux de la STeaMi, en plus gros et plus colorés.
- **[Bouton STOP des bus](https://fr.wikipedia.org/wiki/Arr%C3%AAt_de_bus)** : un simple bouton-poussoir qui demande l'arrêt d'un véhicule de transport en commun.
- **[Manette NES (Nintendo)](https://fr.wikipedia.org/wiki/Nintendo_Entertainment_System)** : une croix directionnelle et quatre boutons sur un circuit imprimé, dans la manette d'une console des années 1980. L'occasion de regarder ce qu'il y a *à l'intérieur* d'un objet familier.

---

_Cette fiche fait partie du projet [I-Novmicro #2 : Action EXAO](/projets/inovmicro-exao). Adaptée du projet [Let's STEAM](/projets/lets-steam) (fiche [`r1as03-boutons`](/ressources/lets-steam/r1as03-boutons)) sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
