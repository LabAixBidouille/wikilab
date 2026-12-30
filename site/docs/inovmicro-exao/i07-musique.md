---
id: i07-musique
title: Composer une mélodie
sidebar_label: "7. Composer une mélodie"
sidebar_position: 7
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import EssayerExemple from '@site/src/components/EssayerExemple';
import ABCNotation from '@site/src/components/ABCNotation';

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2rem', marginBottom: '1.5rem'}}>
<div style={{flex: 1}}>
# Composer une mélodie

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--info">Buzzer</span>
  <span className="badge badge--warning">MicroPython</span>
  <span className="badge badge--secondary">Vittascience</span>
  <span className="badge badge--secondary">Arduino</span>
</div>

| Projet        | Durée  | Difficulté | Âge       | Logiciel STeaMi testé |
| ------------- | ------ | ---------- | --------- | --------------------- |
| I-Novmicro #2 | 30 min | Avancé     | 11-99 ans | 0.70.0                |

## Matériel

- 1 carte STeaMi
- 1 câble USB de données (micro-USB pour une STeaMi V1a ou V1b, USB-C pour une V1c). Attention : un câble qui ne sert qu'à charger un téléphone ne fonctionnera pas.
- 1 ordinateur avec le navigateur Chrome, Edge ou un autre navigateur basé sur Chromium, pour le bouton « Essayer sur la carte »
- Un éditeur : Thonny (voir la fiche [Thonny : Prise en main de MicroPython](/ressources/inovmicro-exao/t03-decouverte-thonny)) ou tout autre éditeur MicroPython, Vittascience pour les blocs (voir la fiche [Prendre en main la STeaMi sur l'éditeur Vittascience](/ressources/inovmicro-exao/t05-vittascience)), ou l'Arduino IDE avec la [bibliothèque STeaMi](https://wiki.steami.cc/docs/software/arduino/installation)

</div>
<img src="/img/ressources/inovmicro-exao/i07-musique/icone.png" alt="Composer une mélodie sur la STeaMi" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />
</div>

---

## De quoi parle-t-on ?

Le bip d'un four à micro-ondes en fin de cuisson, la sonnerie d'un réveil, la musique d'une console de jeu portable ou les notes d'un clavier électronique reposent sur le même principe : un petit composant vibre rapidement et met l'air en mouvement jusqu'à nos oreilles.

Cette vibration de l'air est ce qu'on appelle un **son**. La hauteur de la note entendue dépend de sa **fréquence**, c'est-à-dire du nombre de vibrations par seconde, mesuré en **hertz (Hz)**. Plus la fréquence est élevée, plus la note est aiguë : 440 vibrations par seconde (440 Hz) donnent un La, et le double (880 Hz) donne le La de l'octave au-dessus. En enchaînant des notes de hauteurs et de durées choisies, on obtient une **mélodie**.

La carte STeaMi possède un **buzzer**, un petit composant soudé au dos de la carte capable de vibrer à la fréquence demandée par le programme. Dans cette activité, vous allez piloter ce buzzer pour jouer une note précise, puis représenter et jouer en boucle une mélodie de jeu vidéo.

---

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de :

- **Relier** la fréquence d'un signal (en hertz) à la hauteur d'une note, et sa durée (en millisecondes) au rythme.
- **Expliquer** comment le buzzer électromagnétique de la carte STeaMi produit un son lorsqu'il est piloté par `tone()`.
- **Représenter** une mélodie en MicroPython sous forme de liste de couples `(fréquence, durée)` et la parcourir avec une boucle `for`.
- **Utiliser** une fonction (`jouer_note`) pour séparer l'écriture de la partition du pilotage du buzzer.
- **Adapter** ce principe de séquence sonore à un autre usage, comme un avertisseur, une boîte à mélodies commandée par des boutons ou un émetteur en code Morse.

---

## Étape 1 : Construire

Aucun montage n'est nécessaire : le buzzer est déjà soudé sur la carte.

### 1. Localiser le buzzer

Le buzzer est un **transducteur électromagnétique passif**, soudé sur la face arrière de la STeaMi, au centre.

<figure style={{textAlign: 'center', margin: '1rem auto'}}>
  <img
    src="/img/ressources/inovmicro-exao/i07-musique/buzzer.png"
    alt="Emplacement du buzzer sur la face arrière de la STeaMi"
    style={{maxWidth: '450px', width: '100%', height: 'auto', borderRadius: '8px', border: '1px solid #eee', boxShadow: '0 2px 8px rgba(0,0,0,0.05)'}}
  />
  <figcaption style={{fontStyle: 'italic', marginTop: '0.5rem'}}>
    Le buzzer, sur la face arrière de la STeaMi.
  </figcaption>
</figure>

:::info[D'où vient le son ?]

À l'intérieur du buzzer, une petite bobine parcourue par un courant électrique attire puis relâche une fine membrane, à la manière d'un haut-parleur miniature. Lorsque le courant alterne très vite (par exemple 440 fois par seconde), la membrane vibre à la même cadence et pousse l'air autour d'elle : on entend une note.

On qualifie ce buzzer de **passif** car il ne produit pas de son tout seul sous une tension continue : le microcontrôleur doit lui envoyer un signal qui oscille à la fréquence voulue, ce qui permet de jouer différentes notes. Sa fréquence de résonance se situe vers 2 500 Hz : le son est donc plus fort autour de cette zone et plus faible dans les graves.

:::

### 2. Notes et fréquences

Chaque note de musique correspond à une fréquence précise, en hertz (Hz), arrondie ici à l'entier le plus proche :

| Note    | Octave 4 (Hz) | Octave 5 (Hz) |
| ------- | ------------- | ------------- |
| Do (C)  | 262           | 523           |
| Ré (D)  | 294           | 587           |
| Mi (E)  | 330           | 659           |
| Fa (F)  | 349           | 698           |
| Sol (G) | 392           | 784           |
| La (A)  | 440           | 880           |
| Si (B)  | 494           | 988           |

Doubler la fréquence d'une note donne la même note à l'octave au-dessus.

### 3. Lire une portée

Sur une partition, la **hauteur** d'une note se lit à sa position verticale sur les cinq lignes de la **portée** : plus la note est haute sur la portée, plus sa fréquence est élevée et plus le son est aigu. Le symbole au début de la portée, la **clef de sol**, fixe le repère : la deuxième ligne en partant du bas correspond toujours à un Sol.

| Note    | Octave 4                                                           | Octave 5                                                           |
| ------- | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| Do (C)  | <ABCNotation inline>{"X:1\nM:none\nL:1/4\nK:C\nC"}</ABCNotation>   | <ABCNotation inline>{"X:1\nM:none\nL:1/4\nK:C\nc"}</ABCNotation>   |
| Ré (D)  | <ABCNotation inline>{"X:1\nM:none\nL:1/4\nK:C\nD"}</ABCNotation>   | <ABCNotation inline>{"X:1\nM:none\nL:1/4\nK:C\nd"}</ABCNotation>   |
| Mi (E)  | <ABCNotation inline>{"X:1\nM:none\nL:1/4\nK:C\nE"}</ABCNotation>   | <ABCNotation inline>{"X:1\nM:none\nL:1/4\nK:C\ne"}</ABCNotation>   |
| Fa (F)  | <ABCNotation inline>{"X:1\nM:none\nL:1/4\nK:C\nF"}</ABCNotation>   | <ABCNotation inline>{"X:1\nM:none\nL:1/4\nK:C\nf"}</ABCNotation>   |
| Sol (G) | <ABCNotation inline>{"X:1\nM:none\nL:1/4\nK:C\nG"}</ABCNotation>   | <ABCNotation inline>{"X:1\nM:none\nL:1/4\nK:C\ng"}</ABCNotation>   |
| La (A)  | <ABCNotation inline>{"X:1\nM:none\nL:1/4\nK:C\nA"}</ABCNotation>   | <ABCNotation inline>{"X:1\nM:none\nL:1/4\nK:C\na"}</ABCNotation>   |
| Si (B)  | <ABCNotation inline>{"X:1\nM:none\nL:1/4\nK:C\nB"}</ABCNotation>   | <ABCNotation inline>{"X:1\nM:none\nL:1/4\nK:C\nb"}</ABCNotation>   |

D'une colonne à l'autre, chaque note est placée plus haut sur la portée, à l'image de sa fréquence qui double.

### 4. Tester le buzzer

Branchez la carte STeaMi à l'ordinateur avec un câble USB de données. Vous pouvez vérifier le fonctionnement du buzzer en jouant un La (440 Hz) pendant une demi-seconde :

```python run
from time import sleep_ms
from steami import tone

tone(440, 500)
sleep_ms(500)
```

---

## Étape 2 : Programmer

Ce programme joue en boucle sur le buzzer le thème principal de *Tetris* (« Korobeïniki », air traditionnel russe de 1861, popularisé par le jeu Nintendo en 1989). La mélodie se répète jusqu'à l'arrêt du programme, moment auquel le buzzer est coupé proprement.

Dans l'onglet MicroPython, le bouton « Simuler » lance le programme sur une carte affichée dans la page, sans rien brancher. Le bouton « Essayer sur la carte » exécute le programme MicroPython dans la mémoire de la carte, sans l'enregistrer ; pour qu'il démarre à chaque allumage, enregistrez-le sur la carte sous le nom `main.py` depuis l'éditeur.

<Tabs groupId="langage" defaultValue="micropython">
<TabItem value="blocs" label="Blocs">

<Blocs sample="inovmicro/i07-musique" alt="Programme en blocs Vittascience qui définit les fréquences des notes, les durées et la liste partition du thème de Tetris. Dans une boucle infinie, il parcourt chaque note pour la jouer avec tone, attend sa durée puis 30 ms, et coupe le son avec no_tone à l'arrêt." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/inovmicro/i07-musique/main.py simuler consigne="Activer le son pour entendre la mélodie. Elle recommence sans fin."
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/inovmicro/i07-musique/i07-musique.ino
```

<EssayerExemple id="inovmicro/i07-musique" source="sample" />

</TabItem>
</Tabs>

### Lire la partition dans le code

La liste `partition` traduit la première moitié de « Korobeïniki », mesure par mesure :

<ABCNotation caption="Korobeïniki (thème principal de Tetris), transposé d'une octave vers le grave pour mieux sonner sur le buzzer.">
{`X:1
T:Korobeïniki (thème principal de Tetris)
C:Anonyme, Russie (1861)
M:2/4
L:1/8
Q:1/4=120
K:Am
E2 B, C | D2 C B, | A,2 A, C | E2 D C |
B,2 B, C | D2 E2 | C2 A,2 | A,2 D2 |
F A A G | F E2 C- | C E2 D | C B,2 B, |]`}
</ABCNotation>

Le chiffre à la fin du nom de chaque constante indique l'**octave** : `MI_4` correspond au Mi de la 4e octave, et `MI_5` au Mi de l'octave au-dessus.

#### Du symbole musical aux millisecondes

Sur une partition, la durée d'une note dépend de sa forme. De la ronde à la double croche, chaque figure dure deux fois moins longtemps que la précédente : une **ronde** vaut deux **blanches**, une blanche deux **noires**, une noire deux **croches** et une croche deux **doubles croches**.

<ABCNotation caption="Les cinq durées de note, du plus long au plus court. Chaque symbole dure deux fois moins que le précédent.">
{`X:1
M:none
L:1/4
K:C
C4 C2 C C/2 C/4 |]
w: Ronde Blanche Noire Croche Double-croche`}
</ABCNotation>

Le programme reproduit ces rapports en millisecondes :

| Notation musicale | Durée dans le code | Valeur (ms) |
| ----------------- | ------------------ | ----------- |
| Ronde             | `RONDE`            | 2000        |
| Blanche           | `BLANCHE`          | 1000        |
| Noire             | `NOIRE`            | 500         |
| Croche            | `CROCHE`           | 250         |
| Double croche     | `DOUBLE_CROCHE`    | 125         |

À 120 battements par minute (`Q:1/4=120` sur la portée ci-dessus), une noire dure exactement 500 ms. Cette mélodie n'utilise que `NOIRE` et `CROCHE`, mais le même principe permet d'ajouter les trois autres durées si nécessaire. Pour accélérer ou ralentir l'ensemble, il suffit de réduire ou d'augmenter proportionnellement les valeurs de `NOIRE` et `CROCHE`.

### Fonctionnement du programme

Le programme MicroPython s'organise en cinq blocs :

- **Imports** : `sleep_ms` (module `time`) gère les attentes en millisecondes ; `tone` et `no_tone` (module `steami`) pilotent le buzzer.
- **Constantes nommées** : les fréquences (`LA_3` à `LA_4`) et les durées (`CROCHE`, `NOIRE`) reçoivent des noms explicites pour rendre la partition lisible sans manipuler des nombres bruts.
- **Liste `partition`** : chaque élément est un tuple `(fréquence, durée)` décrivant une note de la mélodie.
- **Fonction `jouer_note(frequence, duree_ms)`** : elle appelle `tone(frequence, duree_ms)`, qui lance la note et rend aussitôt la main, puis `sleep_ms(duree_ms)` pour attendre la fin de la note avant de continuer.
- **Boucle `try ... finally`** : tant que le programme tourne (`while True`), la boucle `for frequence, duree in partition:` joue chaque note puis ajoute un silence de 30 ms (`sleep_ms(30)`) afin de détacher les notes. À l'arrêt du programme (Ctrl-C dans l'éditeur), le bloc `finally` appelle `no_tone()` pour couper le buzzer.

En **Blocs**, il n'y a pas de fonction `jouer_note` : dans la boucle, un bloc joue la note, puis deux blocs attendent sa durée et les 30 ms de silence.

En Arduino, la logique reste identique : la partition est stockée dans un tableau `PARTITION` de structures `Note`, la fonction `tone(SPEAKER, frequence, dureeMs)` prend en plus le nom de la broche `SPEAKER`, l'attente passe par `delay()` et la boucle `loop()` assure la répétition.

:::info[Ce que fait `tone()`]

Pour produire un La à 440 Hz, il faut allumer et éteindre la broche `SPEAKER` 440 fois par seconde, soit un changement d'état toutes les 1 136 microsecondes (la demi-période). Produire ce signal directement dans le programme s'appelle le *bit-banging* (pilotage direct bit par bit). Ce court exemple le réalise à la main pendant une demi-seconde (220 allers-retours) :

```python run
from machine import Pin
from time import sleep_us

speaker = Pin('SPEAKER', Pin.OUT_PP)
for _ in range(220):
    speaker.on()
    sleep_us(1136)
    speaker.off()
    sleep_us(1136)
speaker.off()
```

Pendant cette boucle, le microcontrôleur ne peut rien faire d'autre. La fonction `tone()` confie ce va-et-vient à un **compteur matériel** (*timer*) intégré à la carte : le son continue de jouer en arrière-plan et laisse le programme libre pendant la note.

:::

:::info[Pourquoi écrire une fonction ?]

La fonction `jouer_note(frequence, duree_ms)` rassemble les deux instructions nécessaires pour jouer une note complète : `tone(frequence, duree_ms)` puis `sleep_ms(duree_ms)`.

- Si l'on souhaite changer la manière de jouer une note (par exemple allumer une LED pendant la note), il suffit de modifier ces quelques lignes au lieu de reprendre toute la partition.
- La partition reste une simple liste de couples `(fréquence, durée)` que l'on peut modifier indépendamment du code qui pilote le buzzer.

C'est le principe d'**abstraction** : regrouper une suite d'opérations derrière un nom clair (`jouer_note`) pour que le reste du programme décrive la musique plutôt que le détail de son exécution.

:::

:::info[Le format `(fréquence, durée)`]

Représenter une mélodie par une liste de couples `(fréquence, durée)` rend le code facile à lire et à modifier : changer une note, en ajouter une ou ajuster le tempo revient à éditer une liste. Séparer ainsi la hauteur et la durée d'une note est une idée que l'on retrouve dans les formats musicaux numériques comme MIDI ou MusicXML.

:::

---

## Étape 3 : Améliorer

### 1. Changer de mélodie

Voici quatre thèmes de jeux vidéo 8 bits, prêts à être essayés sur la carte. Chacun est un programme complet contenant ses propres constantes de notes et sa partition.

#### Super Mario Bros, Ground Theme (Koji Kondo, 1985)

L'ouverture du thème n'utilise que des notes naturelles et des silences (`SILENCE = 0`, qu'un appel à `tone(0, ...)` traite comme une pause).

<ABCNotation>
{`X:1
T:Super Mario Bros - Ground Theme
M:4/4
L:1/8
Q:1/4=200
K:C
e e z e z c e z | g4 z4 | G4 z4 |]`}
</ABCNotation>

```python file=.external/micropython-steami-sample/examples/inovmicro/i07-musique-mario/main.py
```

#### Pac-Man, air de démarrage (Toshio Kai, 1980)

Le court motif joué au lancement d'une partie sur borne d'arcade. Il introduit les **dièses** (`♯`), qui haussent une note d'un demi-ton (`FA_DIESE_5`, `RE_DIESE_5`).

<ABCNotation>
{`X:1
T:Pac-Man - Game Start
M:2/4
L:1/8
Q:1/4=140
K:C
B b ^f ^d | b ^f ^d2 | c c' g e | c' g e2 |]`}
</ABCNotation>

```python file=.external/micropython-steami-sample/examples/inovmicro/i07-musique-pacman/main.py
```

#### Kirby's Dream Land, Green Greens (Jun Ishikawa, 1992)

Le thème principal du premier *Kirby* sur Game Boy, joué en croches rapides.

<ABCNotation>
{`X:1
T:Kirby - Green Greens
M:4/4
L:1/8
Q:1/4=140
K:C
c e g e c e g2 | c f a f c f a2 | d g b g d g b2 |]`}
</ABCNotation>

```python file=.external/micropython-steami-sample/examples/inovmicro/i07-musique-kirby/main.py
```

#### The Legend of Zelda, thème principal (Koji Kondo, 1986)

Le thème de l'écran-titre du premier *Zelda* sur NES, transcrit sur 30 mesures en si bémol majeur : une introduction lente, le motif principal répété deux fois, une montée vers l'aigu puis la résolution finale.

Ce morceau introduit les **bémols** (`♭`), qui abaissent une note d'un demi-ton (`SI_BEMOL_4`, `MI_BEMOL_5`, `LA_BEMOL_4`...), ainsi que des rythmes plus variés comme les notes pointées et les triolets.

<ABCNotation>
{`X:1
T:The Legend of Zelda, thème principal
M:4/4
L:1/48
Q:1/4=130
K:Bb
B30 F12 B6 | _A3 _G3 A42 | B30 _G12 B6 | A3 G3 A42 |
z48 | z48 |
B9 z3 F12 z6 B9 c3 d3 e3 | f9 z6 C3 D3 E3 F6 z18 |
B9 z3 F12 z6 B9 c3 d3 e3 | f9 z6 C3 D3 E3 F6 z18 |
B12 F18 B9 c3 d3 e3 | f40 _g4 _a4 |
b40 _a4 _g4 | _a8 _g4 f36 |
e9 f3 _g24 f6 e6 | _d9 e3 f24 e6 d6 |
c9 d3 =e24 g12 | f6 F42 |
B12 F18 B9 c3 d3 e3 | f40 _g4 _a4 |
b36 _d'12 | c'12 a24 f12 |
_g36 b12 | a12 f36 |
_g36 b12 | a12 f24 d12 |
e36 _g12 | f12 _d24 B12 |
c9 d3 =e24 g12 | f6 F42 |]`}
</ABCNotation>

```python file=.external/micropython-steami-sample/examples/inovmicro/i07-musique-zelda/main.py
```

Astuce : pour transcrire une mélodie que vous avez en tête, commencez par 4 à 8 notes, testez sur la STeaMi, corrigez les hauteurs ou durées qui sonnent faux, puis prolongez peu à peu. Des partitions de musiques 8 bits (*chiptunes*) sont disponibles sur des archives comme [VGMusic](https://www.vgmusic.com/) et [The Mod Archive](https://modarchive.org/).

### 2. Choisir sa mélodie au bouton

Au lieu de jouer une seule mélodie en boucle, définissez deux listes (`partition_a` et `partition_b`) dans le programme de l'étape 2, puis remplacez le bloc `try ... finally` par ce fragment afin de déclencher l'une ou l'autre à l'aide des boutons A et B :

```python norun
from steami import Buttons

boutons = Buttons()
boutons.begin()


def jouer_partition(notes):
    for frequence, duree in notes:
        jouer_note(frequence, duree)
        sleep_ms(30)


try:
    while True:
        if boutons.was_pressed('A'):
            jouer_partition(partition_a)
        elif boutons.was_pressed('B'):
            jouer_partition(partition_b)
        sleep_ms(20)
finally:
    no_tone()
```

La lecture des boutons est détaillée dans la fiche [Utiliser des boutons-poussoirs](/ressources/inovmicro-exao/i03-boutons).

### 3. Coder un message en Morse

Le même buzzer peut produire des sons courts (points) et longs (traits) pour transmettre un message en code Morse. La fiche [Envoyer des messages en code Morse](/ressources/inovmicro-exao/i06-code-morse) explore cette piste.

### 4. Mélodie au rythme d'un capteur (bonus)

En lisant un capteur intégré à la carte (accélération, distance ou température) à chaque tour de boucle, il est possible de faire varier la fréquence ou la durée des notes en temps réel. La mélodie réagit alors au mouvement, à l'approche d'une main ou à la température, sur le principe d'un instrument électronique comme le thérémine ou le synthétiseur.

---

## Aller plus loin

### Pour comprendre

- **[Onde sonore (Wikipédia)](https://fr.wikipedia.org/wiki/Onde_sonore)** : la nature physique d'un son, sa propagation dans l'air et le lien entre fréquence et hauteur perçue.
- **[Électroaimant (Wikipédia)](https://fr.wikipedia.org/wiki/%C3%89lectroaimant)** : comment une bobine parcourue par un courant crée un champ magnétique capable d'attirer une membrane métallique, principe utilisé dans les haut-parleurs et dans le buzzer de la STeaMi.
- **[Gamme tempérée (Wikipédia)](https://fr.wikipedia.org/wiki/Gamme_temp%C3%A9r%C3%A9e)** : comment le tempérament égal répartit les 12 demi-tons selon un rapport géométrique constant sur l'octave, ce qui permet de jouer dans toutes les tonalités sur le même instrument.

### Pour s'inspirer

- **[Chiptune (Wikipédia)](https://fr.wikipedia.org/wiki/Chiptune)** : genre musical né dans les années 1980 autour des puces audio des ordinateurs personnels et des consoles 8 bits, comme la Game Boy ou la NES.
- **[Daft Punk (Wikipédia)](https://fr.wikipedia.org/wiki/Daft_Punk)** : le duo français de musique électronique a largement utilisé des synthétiseurs, des boîtes à rythmes et des séquenceurs, mêlant programmation et jeu musical.
- **[Le thérémine, un des premiers instruments électroniques (Wikipédia)](https://fr.wikipedia.org/wiki/Th%C3%A9r%C3%A9mine)** : présenté en 1920 par Léon Thérémine, cet instrument se joue sans contact, la position des mains faisant varier la hauteur et le volume du son. Vous pouvez en construire une version avec la carte dans la fiche [Fabriquer un thérémine](/ressources/inovmicro-exao/i08-theremine).
- **[Sonic Pi](https://sonic-pi.net/)** : environnement de programmation musicale en direct créé pour l'éducation par Sam Aaron à Cambridge, où du code Ruby produit de la musique en temps réel, en classe comme en concert.

---

_Cette fiche fait partie du projet [I-Novmicro #2 : Action EXAO](/projets/inovmicro-exao). Adaptée du projet [Let's STEAM](/projets/lets-steam) (fiche [`r1as07-musique`](/ressources/lets-steam/r1as07-musique)) sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
