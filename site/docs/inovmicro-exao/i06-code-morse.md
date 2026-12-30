---
id: i06-code-morse
title: Envoyer des messages en code Morse
sidebar_label: '6. Code Morse'
sidebar_position: 13
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import EssayerExemple from '@site/src/components/EssayerExemple';

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2rem', marginBottom: '1.5rem'}}>
<div style={{flex: 1}}>
# Envoyer des messages en code Morse

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--warning">MicroPython</span>
  <span className="badge badge--secondary">Vittascience</span>
  <span className="badge badge--secondary">Arduino</span>
  <span className="badge badge--info">Buzzer</span>
  <span className="badge badge--info">Boutons</span>
  <span className="badge badge--info">Microphone</span>
</div>

| Projet        | Durée  | Difficulté | Âge       | Logiciel STeaMi testé |
| ------------- | ------ | ---------- | --------- | --------------------- |
| I-Novmicro #2 | 30 min | Avancé     | 11-99 ans | 0.70.0                |

## Matériel

- 1 carte STeaMi
- 1 deuxième carte STeaMi et son câble, pour le décodeur de l'étape 4 (facultatif)
- 1 câble USB de données (micro-USB pour une STeaMi V1a ou V1b, USB-C pour une V1c). Attention : un câble qui ne sert qu'à charger un téléphone ne fonctionnera pas.
- 1 ordinateur avec le navigateur Chrome, Edge ou un autre navigateur basé sur Chromium, pour le bouton « Essayer sur la carte »
- Un éditeur : Thonny (voir la fiche [Thonny : Prise en main de MicroPython](/ressources/inovmicro-exao/t03-decouverte-thonny)) ou tout autre éditeur MicroPython, Vittascience pour les blocs (voir la fiche [Prendre en main la STeaMi sur l'éditeur Vittascience](/ressources/inovmicro-exao/t05-vittascience)), ou l'Arduino IDE avec la [bibliothèque STeaMi](https://wiki.steami.cc/docs/software/arduino/installation)

<PdfLink href="/pdf/inovmicro-exao/STeaMi_Morse.pdf">Télécharger en PDF</PdfLink>

</div>
<img src="/img/ressources/inovmicro-exao/i06-code-morse/icone.png" alt="Code Morse sur la STeaMi" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />
</div>

---

## De quoi parle-t-on ?

Faire clignoter une lampe de poche pour signaler sa présence la nuit, frapper contre un mur pour se faire entendre dans la pièce voisine, donner des coups de sifflet courts ou longs : dans chacun de ces cas, on transmet un message avec seulement deux sortes de signaux, des courts et des longs.

C'est le principe du **code Morse**. Il représente chaque lettre et chaque chiffre par une suite de **points** (signaux courts) et de **traits** (signaux longs). Inventé dans les années 1830 pour le télégraphe électrique, il a servi pendant plus d'un siècle dans la marine, l'aviation et chez les radioamateurs. On le cite encore comme exemple de **codage à longueur variable** : les lettres les plus fréquentes en anglais, E (`.`) et T (`-`), sont les plus courtes à transmettre.

La STeaMi a tout ce qu'il faut pour émettre du Morse : un **buzzer** pour le son, et les **boutons A et B** pour saisir les points et les traits.

<figure style={{textAlign: 'left', margin: '1rem 0'}}>
  <img
    src="/img/ressources/inovmicro-exao/i06-code-morse/01-morse-international.svg"
    alt="Tableau du code Morse international"
    style={{maxWidth: '400px', height: 'auto', marginLeft: 0, marginRight: 0}}
  />
  <figcaption style={{fontStyle: 'italic', marginTop: '0.5rem', textAlign: 'left'}}>
    Le code Morse international : chaque lettre est une combinaison de points et de traits.
  </figcaption>
</figure>

---

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de :

- **Expliquer** comment un buzzer produit un son dont la hauteur dépend de la fréquence du signal reçu.
- **Décrire** les règles de durée du code Morse : point, trait, silences entre signaux, entre lettres et entre mots.
- **Programmer** un émetteur Morse qui réagit aux boutons A et B.
- **Modifier** le programme pour ajouter un signal lumineux ou envoyer un message tout seul.
- **Traduire** un court message en Morse, et inversement.
- **Expliquer** comment une carte reconnaît une lettre à partir de la durée des sons.
- **Transposer** ce codage par signaux courts et longs à un autre support : lumière, vibration, coups frappés.

---

## Étape 1 : Construire

Ici, rien à câbler : le buzzer et les boutons sont déjà sur la carte. Cette étape sert à comprendre comment la carte produit un son.

### Le buzzer de la STeaMi

La carte est équipée d'un petit **transducteur électromagnétique**, qu'on appelle ici buzzer. Il fonctionne comme un haut-parleur miniature : le courant qui traverse une bobine attire puis relâche une fine membrane. Quand le courant change très vite, la membrane vibre au même rythme et produit un son. Le nombre de vibrations par seconde s'appelle la **fréquence** et se mesure en **hertz** (Hz). Elle fixe la **hauteur** du son : 440 Hz donne la note La, 880 Hz le La de l'octave au-dessus. L'oreille humaine entend à peu près de 20 Hz à 20 000 Hz.

:::info[Buzzer actif ou buzzer passif]

Il existe deux familles de buzzers. Un **buzzer actif** contient l'électronique qui produit une fréquence fixe : il suffit de l'alimenter pour qu'il sonne, toujours sur la même note. Un **buzzer passif**, comme celui de la STeaMi, ne sonne que si on lui envoie un signal qui varie. Il est moins simple à piloter, mais il peut jouer n'importe quelle note.

:::

### Tester le buzzer

Brancher la carte à l'ordinateur avec le câble USB, puis lancer cet exemple. La fonction `tone(frequence, duree_ms)` joue une note pendant la durée indiquée en millisecondes.

```python run
from time import sleep_ms

from steami import tone

tone(440, 500)  # un La pendant une demi-seconde
sleep_ms(600)
tone(880, 500)  # le La de l'octave au-dessus
sleep_ms(600)
```

`tone()` lance la note puis rend la main aussitôt : le `sleep_ms(600)` laisse la première note se terminer avant de jouer la suivante.

:::info[Ce que fait `tone()`]

Pour faire sonner un buzzer passif, il faut faire passer sa broche de 0 V à 3,3 V et inversement, des centaines de fois par seconde. À 440 Hz, une période dure 1/440 de seconde, soit environ 2 272 µs (microsecondes) : la broche reste donc 1 136 µs à 3,3 V, puis 1 136 µs à 0 V. Cet exemple fait ce va-et-vient à la main pendant une demi-seconde (220 périodes) :

```python run
from time import sleep_us

from machine import Pin

buzzer = Pin('SPEAKER', Pin.OUT_PP)
for _ in range(220):  # 220 périodes à 440 Hz : environ une demi-seconde
    buzzer.on()
    sleep_us(1136)  # demi-période de 440 Hz
    buzzer.off()
    sleep_us(1136)
buzzer.value(0)  # la broche reste à 0 : la carte se tait
```

Quand le programme fabrique lui-même le signal ainsi, on parle de **bit-banging**. Pendant toute la note, il ne peut rien faire d'autre. La carte, elle, confie ce va-et-vient à un compteur matériel, appelé **timer** : c'est pour cela que `tone()` rend la main tout de suite et que le programme peut faire autre chose pendant la note.

:::

### Les règles de durée du Morse

Pour qu'un message Morse soit lisible, les durées suivent des règles précises, comptées en **unités** :

1. Un **point** dure **1 unité**.
2. Un **trait** dure **3 unités**.
3. Le silence **entre deux signaux d'une même lettre** dure **1 unité**.
4. Le silence **entre deux lettres** dure **3 unités**.
5. Le silence **entre deux mots** dure **7 unités**.

Dans le programme de l'étape suivante, une unité vaut 100 ms : un point dure 100 ms et un trait 300 ms.

---

## Étape 2 : Programmer

Le programme transforme la carte en émetteur Morse. Chaque appui sur le bouton A joue un point (un La de 440 Hz pendant 100 ms), chaque appui sur B un trait (300 ms), et la console affiche « . » ou « - » à chaque signal.

Dans l'onglet MicroPython, le bouton « Simuler » lance le programme sur une carte affichée dans la page, sans rien brancher. Le bouton « Essayer sur la carte » exécute le programme MicroPython dans la mémoire de la carte, sans l'enregistrer. Pour qu'il démarre à chaque allumage, l'enregistrer sur la carte sous le nom `main.py` depuis l'éditeur.

| Composant | Dans le programme          | Rôle                         |
| --------- | -------------------------- | ---------------------------- |
| Buzzer    | `tone()`, `no_tone()`      | Joue le son de chaque signal |
| Bouton A  | `boutons.was_pressed('A')` | Envoie un point              |
| Bouton B  | `boutons.was_pressed('B')` | Envoie un trait              |

<Tabs groupId="langage" defaultValue="micropython">
<TabItem value="blocs" label="Blocs">

<Blocs sample="inovmicro/i06-code-morse" alt="Après l'affichage d'un message d'accueil, une boucle répétée indéfiniment teste les boutons : si A a été appuyé, afficher « . », jouer 440 Hz pendant 100 ms et attendre 100 ms ; si B a été appuyé, afficher « - », jouer 440 Hz pendant 300 ms et attendre 300 ms. À l'arrêt du programme, le son est coupé." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/inovmicro/i06-code-morse/main.py simuler consigne="Activer le son. A joue un point, B un tiret. Pour SOS : trois A, trois B, trois A."

```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/inovmicro/i06-code-morse/i06-code-morse.ino

```

<EssayerExemple id="inovmicro/i06-code-morse" source="sample" />

</TabItem>
</Tabs>

### Fonctionnement du programme

- **Les réglages** : `FREQUENCE = 440`, `DUREE_POINT = 100` et `DUREE_TIRET = 300` (la durée du trait) sont écrits en tête du programme. Pour changer la note ou la vitesse du message, il suffit de modifier ces valeurs.
- **Les boutons** : `boutons = Buttons()` puis `boutons.begin()` préparent les boutons de la carte.
- **La fonction `beep(duree_ms)`** : `tone(FREQUENCE, duree_ms)` lance la note et rend la main aussitôt ; `sleep_ms(duree_ms)` attend ensuite qu'elle se termine, pour que le signal suivant ne commence pas avant la fin de celui-ci.
- **La boucle `while True`** : toutes les 20 ms, `boutons.was_pressed('A')` demande si A a été appuyé depuis la dernière fois. Un appui n'est compté qu'une fois : garder le doigt sur le bouton ne déclenche pas de rafale de sons, et un appui fait pendant un signal est joué juste après. `print('.', end='')` écrit le point sans passer à la ligne, ce qui aligne les signaux dans la console.
- **`try: ... finally: no_tone()`** : quand on arrête le programme (Ctrl-C dans l'éditeur), la partie `finally` coupe le son.

En **Blocs**, il n'y a ni constantes ni fonction `beep` : la fréquence de 440 Hz et les durées de 100 et 300 ms s'écrivent dans les blocs de chaque bouton. Pour changer la note, modifier les deux blocs qui jouent un son ; pour changer une durée, modifier aussi l'attente qui suit.

Le croquis Arduino suit la même logique : `beep()` appelle `tone(SPEAKER, FREQUENCE, dureeMs)` puis `delay(dureeMs)`, et `loop()`, que la carte répète sans fin, teste `boutons.wasPressed(SteamiButton::A)`. Sa console série doit être réglée sur 115200 bauds (la vitesse de la liaison).

### Envoyer SOS

Avec une unité de 100 ms, envoyer **SOS** : trois points (S), une pause d'environ 300 ms, trois traits (O), une pause, trois points (S). Sur les boutons : `A A A` (pause) `B B B` (pause) `A A A`. La console doit afficher `...---...`.

---

## Étape 3 : Améliorer

Les améliorations suivantes s'ajoutent au programme de l'[Étape 2 : Programmer](#étape-2--programmer).

### 1. Un retour visuel pour les personnes malentendantes

On peut allumer la LED rouge pendant chaque signal : le message devient visible autant qu'audible. Ajouter ces lignes après `boutons.begin()`, puis remplacer la fonction `beep()` par celle-ci :

```python norun
from steami import Led

led = Led()


def beep(duree_ms):
    """Joue un La et allume la LED rouge pendant la durée demandée."""
    led.on(Led.RED)
    tone(FREQUENCE, duree_ms)
    sleep_ms(duree_ms)
    led.off(Led.RED)
```

Pour que la LED s'éteigne à l'arrêt, ajouter `led.off()` sous `no_tone()` dans la partie `finally`. Pour changer de couleur, remplacer `Led.RED` par `Led.GREEN` ou `Led.BLUE`.

### 2. Un émetteur automatique de SOS

Au lieu de taper chaque signal, on peut demander à la carte d'envoyer SOS toute seule quand on appuie sur le bouton MENU (A et B restent réservés aux points et aux traits). Ajouter ces fonctions après `beep()` :

```python norun
def point():
    beep(DUREE_POINT)
    sleep_ms(DUREE_POINT)  # 1 unité de silence entre deux signaux


def trait():
    beep(DUREE_TIRET)
    sleep_ms(DUREE_POINT)


def envoyer_sos():
    for _ in range(3):  # S : trois points
        point()
    sleep_ms(2 * DUREE_POINT)  # avec l'unité déjà écoulée : 3 unités entre deux lettres
    for _ in range(3):  # O : trois traits
        trait()
    sleep_ms(2 * DUREE_POINT)
    for _ in range(3):  # S : trois points
        point()
```

Puis, dans la boucle `while True`, avant `sleep_ms(20)` :

```python norun
        if boutons.was_pressed('MENU'):
            envoyer_sos()
```

### 3. Envoyer un message écrit dans le programme

On peut aussi écrire un texte et laisser la carte le traduire. Pour cela, on utilise un **dictionnaire** : une table qui associe à chaque lettre (la clé) sa suite de points et de traits (la valeur). Ajouter ce dictionnaire et cette fonction après `beep()` :

```python norun
MORSE = {
    'A': '.-',   'B': '-...', 'C': '-.-.', 'D': '-..',
    'E': '.',    'F': '..-.', 'G': '--.',  'H': '....',
    'I': '..',   'J': '.---', 'K': '-.-',  'L': '.-..',
    'M': '--',   'N': '-.',   'O': '---',  'P': '.--.',
    'Q': '--.-', 'R': '.-.',  'S': '...',  'T': '-',
    'U': '..-',  'V': '...-', 'W': '.--',  'X': '-..-',
    'Y': '-.--', 'Z': '--..',
    '0': '-----', '1': '.----', '2': '..---', '3': '...--',
    '4': '....-', '5': '.....', '6': '-....', '7': '--...',
    '8': '---..', '9': '----.',
}


def envoyer_message(texte):
    for caractere in texte.upper():
        if caractere == ' ':
            sleep_ms(4 * DUREE_POINT)  # avec les 3 unités après la lettre : 7 unités entre deux mots
            continue
        for signal in MORSE.get(caractere, ''):  # un caractère inconnu est ignoré
            if signal == '.':
                beep(DUREE_POINT)
            else:
                beep(DUREE_TIRET)
            sleep_ms(DUREE_POINT)  # 1 unité entre deux signaux
        sleep_ms(2 * DUREE_POINT)  # 3 unités en tout entre deux lettres


envoyer_message('SOS SALUT')
```

Placé ainsi, avant la boucle, l'appel `envoyer_message('SOS SALUT')` fait jouer le message au démarrage ; la carte redevient ensuite un émetteur manuel. Cet exercice fait découvrir les dictionnaires et les **boucles imbriquées** : la boucle extérieure parcourt les lettres, la boucle intérieure parcourt les points et les traits de chaque lettre.

---

## Étape 4 : Décoder avec une deuxième carte

Une carte joue du Morse, une autre l'écoute et le traduit. Il n'y a ni fil ni radio entre elles : seulement du son. Cette étape demande deux cartes par groupe et une séance de plus.

La première carte garde le programme de l'[Étape 2 : Programmer](#étape-2--programmer) : c'est l'**émettrice**. La deuxième reçoit le programme ci-dessous : c'est la **réceptrice**. Elle écoute avec son microphone et écrit la lettre à l'écran.

<figure style={{margin: '1rem 0', maxWidth: '640px'}}>
  <img
    src="/img/ressources/inovmicro-exao/i06-code-morse/02-durees-decodeur.svg"
    alt="Le niveau du son au fil du temps : un son de 100 ms est un point, un son de 300 ms un trait ; après une seconde de silence, la carte écrit la lettre A. Un son compte s'il dépasse de 10 dB le bruit de la pièce"
    style={{width: '100%', height: 'auto'}}
  />
  <figcaption style={{fontStyle: 'italic', marginTop: '0.5rem'}}>
    La lettre A, un point puis un trait, vue par la réceptrice.
  </figcaption>
</figure>

<Tabs groupId="langage" defaultValue="micropython">
<TabItem value="blocs" label="Blocs">

Ce programme est long, à cause de ses deux listes de 26 éléments. Mieux vaut l'ouvrir avec le lien « Vittascience » que l'assembler bloc par bloc.

<Blocs sample="projets/morse-micro" alt="Au démarrage, la carte mesure le bruit de la pièce pendant une seconde et ajoute 10 dB pour obtenir le seuil. En boucle : si le niveau sonore dépasse le seuil, la LED verte s'allume et la durée du son augmente de 20 ms. Sinon, un son de 200 ms ou plus ajoute un trait, un son de 40 ms ou plus ajoute un point. Après une seconde de silence, la carte cherche la lettre dans une liste et l'affiche." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/projets/morse-micro/main.py simuler consigne="Attendre J'écoute, puis monter le curseur Bruit et le redescendre : un trait, ou un point si le geste est très rapide. Une seconde plus tard, la lettre s'affiche."

```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/projets/morse-micro/morse-micro.ino

```

<EssayerExemple id="projets/morse-micro" source="sample" />

</TabItem>
</Tabs>

### Envoyer une lettre d'une carte à l'autre

1. Poser les deux cartes l'une à côté de l'autre.
2. Lancer le programme de la réceptrice et rester silencieux pendant une seconde, jusqu'au message d'écoute à l'écran.
3. Sur l'émettrice, appuyer sur A, puis sur B. La LED verte de la réceptrice s'allume à chaque son.
4. Attendre une seconde : la lettre A s'affiche.
5. Envoyer ensuite S, O, S, en comptant deux secondes entre les lettres. Le texte s'écrit en bas de l'écran.

La carte connaît les lettres de A à Z. Pour un autre code, elle affiche « ? ».

### Fonctionnement du décodeur

- **Reconnaître un signal** : au départ, la carte mesure le bruit de la pièce. Un son compte ensuite s'il le dépasse de 10 décibels (dB).
- **Mesurer sa durée** : le microphone donne un niveau toutes les 20 ms, et le programme compte ces mesures. Cinq mesures fortes de suite font 100 ms, un point ; quinze font 300 ms, un trait. La limite est à 200 ms, le milieu entre les deux.
- **Ignorer l'écho** : dans une pièce, un son traîne un peu après sa fin, et un point pourrait devenir un trait. Le programme retient donc le niveau le plus fort de la lettre : dès que le son baisse de 10 dB, il est fini.
- **Trouver la lettre** : après une seconde de silence, la carte cherche la suite de points et de traits dans une table. En MicroPython, c'est un dictionnaire, comme celui de l'amélioration 3, mais dans l'autre sens : le code donne la lettre.

:::info[Si cela ne marche pas]

- **La LED verte ne s'allume pas** : rapprocher les cartes, puis relancer la réceptrice en silence. Un bruit pendant la première seconde la rend moins sensible.
- **La LED verte s'allume toute seule** : la pièce est plus bruyante qu'au départ. Relancer le programme.
- **Tout SOS donne « ? »** : les lettres se suivent trop vite. Laisser deux secondes entre elles.
- **Plusieurs groupes dans la même salle** : chaque réceptrice entend aussi les voisins. Éloigner les groupes, ou les faire passer tour à tour.

:::

---

## Aller plus loin

### Pour comprendre

- **[Écouter du Morse (wiki STeaMi)](https://wiki.steami.cc/docs/software/micropython/projets/musique/morse-micro)** : le même décodeur, avec une vidéo de l'écran et un défi de plus.
- **[Code Morse international (Wikipédia)](https://fr.wikipedia.org/wiki/Code_Morse_international)** : histoire, table complète et règles de durée détaillées.
- **[Électroaimant (Wikipédia)](https://fr.wikipedia.org/wiki/%C3%89lectroaimant)** : pourquoi une bobine parcourue par un courant attire le métal. Ce principe fait vibrer la membrane du buzzer ; on le retrouve dans les haut-parleurs, les sonnettes et les relais.
- **[Samuel Morse (Wikipédia)](https://fr.wikipedia.org/wiki/Samuel_Morse)** : la vie du peintre américain qui a mis au point le télégraphe électrique et le code qui porte son nom.
- **[Théorie de l'information (Wikipédia)](https://fr.wikipedia.org/wiki/Th%C3%A9orie_de_l%27information)** : le code Morse est un exemple ancien de codage à longueur variable, où les lettres fréquentes sont les plus courtes. On retrouve cette idée dans le codage de Huffman, utilisé pour compresser des données (zip, JPEG, MP3...).

### Pour s'inspirer

- **[Les « messages personnels » de Radio Londres](https://fr.wikipedia.org/wiki/Radio_Londres)** : pendant la Seconde Guerre mondiale, la BBC ouvrait ses émissions vers la France par les premières notes de la 5ᵉ symphonie de Beethoven. Leur rythme, ta-ta-ta-taa, est celui de la lettre **V** en Morse (`...-`), pour _Victoire_. Suivaient des phrases codées destinées à la Résistance.
- **[SOS, le signal de détresse universel](https://fr.wikipedia.org/wiki/SOS)** : signal de détresse international depuis 1908, choisi pour sa simplicité en Morse (`...---...`). Le Titanic l'a utilisé lors de son naufrage en 1912.
- **[Radioamateurisme](https://fr.wikipedia.org/wiki/Radioamateur)** : un loisir pratiqué dans le monde entier, avec des concours de transmission en Morse à très longue distance, parfois avec très peu d'énergie.
- **[Chiptune (Wikipédia)](https://fr.wikipedia.org/wiki/Chiptune)** : un style musical né dans les années 1980, qui tire parti des puces sonores très simples des consoles 8 bits. Un buzzer et quelques notes bien choisies suffisent pour composer dans cet esprit.

---

_Cette fiche fait partie du projet [I-Novmicro #2 : Action EXAO](/projets/inovmicro-exao). Adaptée du projet [Let's STEAM](/projets/lets-steam) (fiche [`r1as06-morse`](/ressources/lets-steam/r1as06-morse)) sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
