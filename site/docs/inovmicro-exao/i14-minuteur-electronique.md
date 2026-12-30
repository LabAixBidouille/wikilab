---
id: i14-minuteur-electronique
title: Fabriquer un minuteur électronique
sidebar_label: "14. Minuteur électronique"
sidebar_position: 14
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import EssayerExemple from '@site/src/components/EssayerExemple';

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2rem', marginBottom: '1.5rem'}}>
<div style={{flex: 1}}>
# Fabriquer un minuteur électronique

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--warning">MicroPython</span>
  <span className="badge badge--secondary">Vittascience</span>
  <span className="badge badge--secondary">Arduino</span>
  <span className="badge badge--info">Écran</span>
  <span className="badge badge--info">Buzzer</span>
</div>

| Projet        | Durée  | Difficulté | Âge       | Logiciel STeaMi testé |
| ------------- | ------ | ---------- | --------- | --------------------- |
| I-Novmicro #2 | 35 min | Avancé     | 11-99 ans | 0.70.0                |

## Matériel

- 1 carte STeaMi
- 1 câble USB de données (micro-USB pour une STeaMi V1a ou V1b, USB-C pour une V1c). Attention : un câble qui ne sert qu'à charger un téléphone ne fonctionnera pas.
- 1 ordinateur avec le navigateur Chrome, Edge ou un autre navigateur basé sur Chromium, pour le bouton « Essayer sur la carte »
- Un éditeur : Thonny (voir la fiche [Thonny : Prise en main de MicroPython](/ressources/inovmicro-exao/t03-decouverte-thonny)) ou tout autre éditeur MicroPython, Vittascience pour les blocs (voir la fiche [Prendre en main la STeaMi sur l'éditeur Vittascience](/ressources/inovmicro-exao/t05-vittascience)), ou l'Arduino IDE avec la [bibliothèque STeaMi](https://wiki.steami.cc/docs/software/arduino/installation)

</div>
<img src="/img/ressources/inovmicro-exao/i14-minuteur-electronique/icone.svg" alt="Minuteur électronique sur la STeaMi" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />
</div>

---

## De quoi parle-t-on ?

Un minuteur de cuisine qui sonne quand un gâteau est cuit, le compte à rebours d'un four à micro-ondes, le sablier que l'on retourne au début d'un tour de jeu de société : dans toutes ces situations, un objet mesure une durée fixée à l'avance et signale l'instant où elle s'achève.

Un **minuteur électronique** remplit ce rôle grâce à une horloge interne, un afficheur et un avertisseur sonore. Dans cette activité, vous allez programmer un minuteur à œufs directement sur la STeaMi : les boutons choisissent la durée, l'écran affiche le temps restant et une barre de progression, et le buzzer joue une alarme à la fin du décompte.

Pour la cuisson d'un œuf dans l'eau bouillante, les cuisiniers retiennent souvent la règle des 3, 6 et 9 minutes :

- **3 minutes** : œuf à la coque (blanc pris, jaune coulant)
- **6 minutes** : œuf mollet (blanc cuit, jaune encore crémeux)
- **9 minutes** : œuf dur (blanc et jaune fermes)

La même structure de programme se transpose ensuite à d'autres usages : un minuteur de travail Pomodoro, un compte à rebours sportif ou un sablier numérique pour un jeu de société.

:::info[Aucun montage à réaliser]
L'écran, le buzzer et les boutons A, B et MENU sont déjà soudés sur la STeaMi. Il suffit de brancher la carte à l'ordinateur.
:::

---

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de :

- **Combiner** plusieurs composants intégrés à la STeaMi (écran, boutons et buzzer) dans un programme découpé en fonctions.
- **Mettre en forme** une durée en millisecondes sous forme d'affichage `MM:SS` et de barre de progression.
- **Utiliser** une boucle non bloquante fondée sur `ticks_ms()` et `ticks_diff()` pour rafraîchir l'écran sans accumuler de retard.
- **Vérifier** la précision d'un minuteur en comparant sa mesure à celle d'un chronomètre externe.
- **Adapter** le programme à un autre usage du quotidien, comme un minuteur Pomodoro ou un sablier de jeu de société.

---

## Étape 1 : Construire

Tous les composants utilisés sont intégrés à la carte. Avant d'écrire le minuteur complet, voyons comment piloter chacun d'eux avec la bibliothèque `steami`.

### L'écran de la STeaMi

La STeaMi embarque un [écran](https://wiki.steami.cc/docs/hardware/main-components/display) rond de 240 × 240 pixels en couleur (TFT) sur la révision V1c, ou de 128 × 128 pixels en niveaux de gris sur les révisions V1a et V1b. La classe `Screen` du module `steami` fournit les mêmes fonctions sur toutes les révisions et gère les caractères accentués :

- `ecran.begin()` : initialise l'écran
- `ecran.clear()` : efface le contenu préparé en mémoire
- `ecran.title('...')` : affiche un titre en haut de l'écran
- `ecran.value(val, label='...')` : affiche une grande valeur au centre, avec une légende optionnelle
- `ecran.subtitle('...')` : affiche une à trois lignes en bas de l'écran
- `ecran.bar(valeur, maximum)` : dessine une barre de progression
- `ecran.text('...', at='CENTER')` : place un texte au centre, ou à un autre repère de l'écran (`'W'`, `'E'`...)
- `ecran.show()` : envoie l'image préparée vers l'écran

:::info[Le tampon d'affichage]
Les méthodes `clear()`, `title()`, `value()`, `subtitle()`, `bar()` et `text()` préparent l'image dans un **tampon** (une zone de mémoire temporaire). Rien n'apparaît à l'écran tant que `ecran.show()` n'est pas appelé. Ce principe évite les scintillements : toute l'image s'affiche d'un seul coup. Pour en savoir plus, consultez la fiche [Afficher du texte sur l'écran](/ressources/inovmicro-exao/i10-texte-oled).
:::

### Le buzzer

Le buzzer de la STeaMi est un transducteur électromagnétique passif : une tension qui alterne rapidement fait vibrer une petite membrane, et la fréquence de cette vibration fixe la hauteur de la note (en hertz).

La bibliothèque `steami` fournit `tone(frequence, duree_ms)` et `no_tone()`. Attention : `tone()` lance le son et rend aussitôt la main au programme. Il faut donc ajouter un `sleep_ms()` derrière si l'on veut attendre la fin de la note avant d'en jouer une autre (voir aussi la fiche [Composer une mélodie](/ressources/inovmicro-exao/i07-musique)) :

```python run
from time import sleep_ms
from steami import tone

tone(880, 150)
sleep_ms(230)
tone(660, 150)
sleep_ms(230)
tone(440, 300)
sleep_ms(300)
```

### Les boutons A, B et MENU

La classe `Buttons` (`boutons = Buttons()`, `boutons.begin()`) lit l'état des boutons de la carte :

- `boutons.wait_for_press()` : attend un nouvel appui et renvoie le nom du bouton (`'A'`, `'B'`, `'MENU'`...)
- `boutons.was_pressed('A')` : renvoie `True` une seule fois si le bouton A a été appuyé depuis la dernière vérification
- `boutons.is_pressed('A')` : renvoie `True` tant que le bouton A reste enfoncé

L'anti-rebond (le filtrage des micro-contacts électriques qui surviennent quand on appuie sur un bouton mécanique) est déjà pris en charge par `steami`. Pour approfondir, voir la fiche [Utiliser des boutons-poussoirs](/ressources/inovmicro-exao/i03-boutons).

### Mesurer le temps sans bloquer

Écrire `sleep_ms(180000)` attend bien 3 minutes, mais fige le programme pendant tout ce temps : impossible de rafraîchir l'écran ni de détecter un appui sur un bouton.

La bonne méthode consiste à relever l'heure de départ avec `ticks_ms()`, puis à calculer régulièrement le temps écoulé grâce à `ticks_diff()`. Cet essai lance un mini-décompte de 3 secondes sur l'écran :

```python run
from time import sleep_ms, ticks_diff, ticks_ms
from steami import Screen

ecran = Screen()
ecran.begin()

duree_ms = 3000
debut = ticks_ms()
restant_ms = duree_ms

while restant_ms > 0:
    ecran.clear()
    ecran.title('Essai')
    ecran.value((restant_ms + 999) // 1000, unit='s')
    ecran.bar(restant_ms, duree_ms)
    ecran.show()
    sleep_ms(100)
    restant_ms = duree_ms - ticks_diff(ticks_ms(), debut)

ecran.clear()
ecran.title('Essai')
ecran.value(0, unit='s')
ecran.show()
```

:::info[`ticks_ms()` et `ticks_diff()`]
`ticks_ms()` renvoie le nombre de millisecondes écoulées depuis le démarrage de la carte. Comme ce compteur finit par revenir à zéro lorsqu'il atteint sa valeur maximale, on utilise `ticks_diff(a, b)` à la place de `a - b` : cette fonction calcule la durée écoulée correctement même lors de ce passage à zéro.
:::

---

## Étape 2 : Programmer

Au démarrage, le programme affiche un menu qui propose trois durées : le bouton **A** lance 3 minutes (œuf à la coque), **B** lance 6 minutes (œuf mollet) et **MENU** lance 9 minutes (œuf dur) ; les autres boutons sont ignorés. Pendant le décompte, l'écran affiche le temps restant au format `MM:SS` et une barre de progression qui se vide peu à peu. Lorsque le compteur atteint zéro, le message « Temps écoulé ! » apparaît, le buzzer joue l'alarme, puis le menu revient.

Dans l'onglet MicroPython, le bouton « Simuler » lance le programme sur une carte affichée dans la page, sans rien brancher. Le bouton « Essayer sur la carte » exécute le programme MicroPython dans la mémoire de la carte, sans l'enregistrer ; pour qu'il démarre à chaque allumage, l'enregistrer sur la carte sous le nom `main.py` depuis l'éditeur.

<Tabs groupId="langage" defaultValue="micropython">
<TabItem value="blocs" label="Blocs">

<Blocs sample="inovmicro/i14-minuteur" alt="Programme en blocs Vittascience du minuteur électronique : il initialise l'écran et les boutons, définit les fonctions afficher_menu, minutes_choisies, afficher_temps, decompter, jouer_note et sonner_alarme, puis attend un appui dans une boucle principale pour décompter 3, 6 ou 9 minutes avant de faire sonner l'alarme." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/inovmicro/i14-minuteur/main.py simuler consigne="Choisir la durée : A pour 3 minutes, B pour 6, MENU pour 9."
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/inovmicro/i14-minuteur/i14-minuteur.ino
```

<EssayerExemple id="inovmicro/i14-minuteur" source="sample" />

</TabItem>
</Tabs>

<div style={{display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', margin: '1rem 0'}}>
  <figure style={{textAlign: 'center', margin: 0, flex: '1 1 200px', maxWidth: '260px'}}>
    <img src="/img/ressources/inovmicro-exao/i14-minuteur-electronique/i14-menu.png" alt="Écran rond de la STeaMi V1c : le titre Minuteur, l'invitation Choisir au centre, puis A : 3 min, B : 6 min et MENU : 9 min" style={{width: '100%', height: 'auto'}} />
    <figcaption>Le menu, au démarrage.</figcaption>
  </figure>
  <figure style={{textAlign: 'center', margin: 0, flex: '1 1 200px', maxWidth: '260px'}}>
    <img src="/img/ressources/inovmicro-exao/i14-minuteur-electronique/i14-decompte.png" alt="Écran rond de la STeaMi V1c : le titre Minuteur, Temps restant 02:59 au centre et une barre presque pleine en dessous" style={{width: '100%', height: 'auto'}} />
    <figcaption>Le décompte, une seconde après l'appui sur A.</figcaption>
  </figure>
  <figure style={{textAlign: 'center', margin: 0, flex: '1 1 200px', maxWidth: '260px'}}>
    <img src="/img/ressources/inovmicro-exao/i14-minuteur-electronique/i14-temps-ecoule.png" alt="Écran rond de la STeaMi V1c : le titre Minuteur, 00:00 au centre et Temps écoulé ! en bas" style={{width: '100%', height: 'auto'}} />
    <figcaption>La fin, pendant l'alarme.</figcaption>
  </figure>
</div>

### Fonctionnement du programme

En haut du fichier, les constantes `MINUTES_COQUE`, `MINUTES_MOLLET`, `MINUTES_DUR` et `PAUSE_MS` regroupent les réglages, puis `ecran = Screen()` et `boutons = Buttons()` sont initialisés avec `begin()`. Le programme est découpé en six fonctions :

- **`afficher_menu()`** : efface le tampon, écrit le titre `'Minuteur'`, l'invitation `'Choisir :'` au centre et les trois durées (`A`, `B`, `MENU`) en bas de l'écran avec `ecran.subtitle()`, puis appelle `ecran.show()`.
- **`minutes_choisies(bouton)`** : renvoie `3`, `6` ou `9` selon le bouton reçu, ou `0` pour tout autre bouton (qui sera ignoré).
- **`afficher_temps(restant_ms, duree_ms)`** : convertit `restant_ms` en secondes en arrondissant à la seconde supérieure (`(restant_ms + 999) // 1000`), afin que `00:00` ne s'affiche qu'à la toute fin. Elle formate ensuite les minutes et les secondes sur deux chiffres (`MM:SS`) dans `ecran.value(..., label='Temps restant')` et met à jour la barre avec `ecran.bar(restant_ms, duree_ms)`.
- **`decompter(duree_ms)`** : enregistre l'instant de départ `debut = ticks_ms()`. À chaque tour de la boucle `while restant_ms > 0`, elle rafraîchit l'écran, attend `PAUSE_MS` (100 ms), puis recalcule `restant_ms = duree_ms - ticks_diff(ticks_ms(), debut)`. Le temps étant toujours mesuré depuis `debut`, le minuteur ne dérive pas.
- **`jouer_note(frequence, duree_ms, silence_ms)`** et **`sonner_alarme()`** : affichent `00:00` et le sous-titre `'Temps écoulé !'`, puis répètent trois fois une descente de trois notes (880 Hz, 660 Hz, 440 Hz). Comme `tone()` ne bloque pas, `sleep_ms(duree_ms + silence_ms)` laisse chaque note se terminer et ménage le silence avant la suivante.
- **La boucle principale (`try: ... finally:`)** : affiche le menu, attend un appui avec `boutons.wait_for_press()`, puis lance `decompter(minutes * 60000)` et `sonner_alarme()` si `minutes > 0`. À l'arrêt du programme (Ctrl-C dans l'éditeur), le bloc `finally` coupe le buzzer avec `no_tone()` et efface l'écran.

En **Blocs**, les six fonctions sont les mêmes, mais les durées 3, 6 et 9 et la pause de 100 ms s'écrivent directement dans les blocs. Le programme ajoute toujours un `0` devant les minutes, ce qui convient jusqu'à 9 minutes.

En Arduino, les mêmes fonctions s'appuient sur `SteamiScreen`, `SteamiButtons`, `millis()`, `delay()` et `tone(SPEAKER, ...)`, avec `setup()` pour l'initialisation et `loop()` pour la boucle principale.

:::info[Pourquoi une boucle toutes les 100 ms plutôt qu'une seule grande pause ?]
Avec une pause unique de `sleep_ms(180000)`, le programme resterait figé pendant 3 minutes sans pouvoir rafraîchir l'écran ni réagir à un bouton. En consultant l'horloge toutes les 100 ms, l'affichage reste fluide et le programme demeure prêt à répondre à d'autres événements, comme une mise en pause.
:::

---

## Étape 3 : Améliorer

Voici quatre pistes pour enrichir le minuteur ou vérifier son comportement.

### 1. Mode Pomodoro pour les devoirs

La **technique Pomodoro**, imaginée par un étudiant italien dans les années 1980, alterne des séances de travail de 25 minutes et des pauses courtes de 5 minutes. En pratique, on prend souvent une pause plus longue de 15 minutes après quatre cycles.

Pour transformer le minuteur à œufs en minuteur Pomodoro, remplacez les trois constantes `MINUTES_COQUE`, `MINUTES_MOLLET`, `MINUTES_DUR` ainsi que les fonctions `afficher_menu()` et `minutes_choisies()` par celles-ci :

```python norun
MINUTES_TRAVAIL = 25
MINUTES_PAUSE_COURTE = 5
MINUTES_PAUSE_LONGUE = 15


def afficher_menu():
    ecran.clear()
    ecran.title('Pomodoro')
    ecran.text('Choisir :', at='CENTER')
    ecran.subtitle(
        f'A : {MINUTES_TRAVAIL} min',
        f'B : {MINUTES_PAUSE_COURTE} min',
        f'MENU : {MINUTES_PAUSE_LONGUE} min',
    )
    ecran.show()


def minutes_choisies(bouton):
    if bouton == 'A':
        return MINUTES_TRAVAIL
    if bouton == 'B':
        return MINUTES_PAUSE_COURTE
    if bouton == 'MENU':
        return MINUTES_PAUSE_LONGUE
    return 0
```

La fonction `afficher_temps()` n'a pas besoin de changer : le décompte démarre directement à `25:00`. En **Blocs**, retirer le `0` placé devant les minutes dans `afficher_temps`, sinon l'écran montre `025:00`.

### 2. Ajouter un mode pause

Pour suspendre le décompte en cours de cuisson, on peut surveiller le bouton A à l'intérieur de `decompter()` avec `boutons.was_pressed('A')`. Pendant la pause, le temps restant reste figé à l'écran ; à la reprise, l'instant de départ `debut` est décalé de la durée de la pause.

Remplacez la fonction `decompter()` par celle-ci :

```python norun
def decompter(duree_ms):
    debut = ticks_ms()
    restant_ms = duree_ms
    en_pause = False
    debut_pause = 0
    boutons.was_pressed('A')

    while restant_ms > 0:
        if boutons.was_pressed('A'):
            if not en_pause:
                debut_pause = ticks_ms()
                restant_ms = duree_ms - ticks_diff(debut_pause, debut)
                if restant_ms <= 0:
                    break
                en_pause = True
                secondes = (restant_ms + 999) // 1000
                ecran.clear()
                ecran.title('En pause')
                ecran.value(f'{secondes // 60:02d}:{secondes % 60:02d}')
                ecran.subtitle('A : reprendre')
                ecran.show()
            else:
                debut += ticks_diff(ticks_ms(), debut_pause)
                en_pause = False

        if not en_pause:
            restant_ms = duree_ms - ticks_diff(ticks_ms(), debut)
            if restant_ms > 0:
                afficher_temps(restant_ms, duree_ms)

        sleep_ms(PAUSE_MS)
```

### 3. Personnaliser la mélodie de fin

Pour remplacer l'alarme d'origine par une mélodie de votre choix, définissez une liste de couples `(frequence, duree_ms)` et remplacez la fonction `sonner_alarme()` en réutilisant `jouer_note()` :

```python norun
MELODIE = [
    (523, 200),  # Do
    (587, 200),  # Ré
    (659, 200),  # Mi
    (698, 400),  # Fa
    (659, 200),  # Mi
    (587, 200),  # Ré
    (523, 600),  # Do
]


def sonner_alarme():
    ecran.clear()
    ecran.title('Minuteur')
    ecran.value('00:00')
    ecran.subtitle('Temps écoulé !')
    ecran.show()
    for frequence, duree in MELODIE:
        jouer_note(frequence, duree, 50)
```

La fiche [Composer une mélodie](/ressources/inovmicro-exao/i07-musique) propose d'autres partitions à adapter.

### 4. Vérifier la précision

Lancez le minuteur de 3 minutes sur la STeaMi en même temps que le chronomètre d'un téléphone, puis relevez la durée affichée sur le téléphone au moment où l'alarme sonne. Comme `decompter()` recalcule toujours le temps restant depuis `debut`, le minuteur ne dérive pas avec le temps d'affichage : le léger écart constaté vient surtout du temps de réaction au lancement (et du rafraîchissement toutes les 100 ms).

À l'inverse, si l'on soustrayait simplement `PAUSE_MS` à chaque tour de boucle, le temps nécessaire pour dessiner l'écran s'ajouterait à chaque pause de 100 ms. Sur 3 minutes (environ 1 800 tours), quelques millisecondes perdues par tour finiraient par créer plusieurs secondes de retard. Vous pouvez le constater en remplaçant temporairement `restant_ms = duree_ms - ticks_diff(ticks_ms(), debut)` par `restant_ms -= PAUSE_MS` (en **Blocs**, retirer 100 à `restant_ms`), puis en refaisant la comparaison avec le chronomètre du téléphone.

---

## Aller plus loin

### Pour comprendre

- **[Histoire de la mesure du temps (Wikipédia)](https://fr.wikipedia.org/wiki/Histoire_de_la_mesure_du_temps)** : du cadran solaire aux clepsydres, des sabliers aux horloges mécaniques, comment les sociétés ont appris à mesurer et partager le temps.
- **[Horloge à quartz (Wikipédia)](https://fr.wikipedia.org/wiki/Horloge_%C3%A0_quartz)** : comment un minuscule cristal de quartz qui vibre 32 768 fois par seconde rythme la plupart des montres modernes.
- **[Dilatation du temps (Wikipédia)](https://fr.wikipedia.org/wiki/Dilatation_du_temps)** : en relativité, le temps ne s'écoule pas exactement au même rythme selon la vitesse et la gravité ; les horloges des satellites GPS dérivent d'environ 38 microsecondes par jour par rapport au sol et doivent être corrigées en permanence.
- **[Pourquoi le temps passe-t-il de plus en plus vite ? (CNRS Le Journal)](https://lejournal.cnrs.fr/articles/pourquoi-le-temps-passe-de-plus-en-plus-vite)** : une piste scientifique pour comprendre pourquoi la perception du temps varie avec l'âge et l'attention.

### Pour s'inspirer

- **[Compte à rebours (Wikipédia)](https://fr.wikipedia.org/wiki/Compte_%C3%A0_rebours)** : de l'astronautique au cinéma, comment le décompte synchronise les étapes critiques avant un lancement.
- **[Technique Pomodoro (Wikipédia)](https://fr.wikipedia.org/wiki/Technique_Pomodoro)** : la méthode des 25 minutes de travail suivies de 5 minutes de pause, nommée d'après le minuteur de cuisine en forme de tomate (*pomodoro* en italien).
- **[Time's Up ! (Wikipédia)](https://fr.wikipedia.org/wiki/Time%27s_Up!)** : dans ce jeu de société, un sablier de 30 secondes rythme chaque manche ; la STeaMi peut facilement le remplacer.
- **[Time Timer](https://www.timetimer.com/)** : un minuteur visuel dont le disque coloré rétrécit au fil du temps, sur le même principe que la barre de progression de la STeaMi, utilisable sans savoir lire l'heure.

---

_Cette fiche fait partie du projet [I-Novmicro #2 : Action EXAO](/projets/inovmicro-exao). Adaptée du projet [Let's STEAM](/projets/lets-steam) (fiche [`r1as14-minuteur`](/ressources/lets-steam/r1as14-minuteur)) sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
