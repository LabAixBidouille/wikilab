---
id: i13-servomoteur
title: Animer avec un servomoteur
sidebar_label: "13. Animer un servomoteur"
sidebar_position: 13
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import EssayerExemple from '@site/src/components/EssayerExemple';

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2rem', marginBottom: '1.5rem'}}>
<div style={{flex: 1}}>

# Animer avec un servomoteur

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--primary">Sciences</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--warning">MicroPython</span>
  <span className="badge badge--secondary">Vittascience</span>
  <span className="badge badge--secondary">Arduino</span>
  <span className="badge badge--info">Servomoteur</span>
  <span className="badge badge--info">PWM</span>
</div>

| Projet        | Durée  | Difficulté    | Âge       | Logiciel STeaMi testé |
| ------------- | ------ | ------------- | --------- | --------------------- |
| I-Novmicro #2 | 30 min | Intermédiaire | 11-99 ans | 0.70.0                |

## Matériel et montage

- 1 carte STeaMi
- 1 câble USB de données (micro-USB pour une STeaMi V1a ou V1b, USB-C pour une V1c). Attention : un câble qui ne sert qu'à charger un téléphone ne fonctionnera pas.
- 1 ordinateur avec le navigateur Chrome, Edge ou un autre navigateur basé sur Chromium, pour le bouton « Essayer sur la carte »
- Un éditeur : Thonny (voir la fiche [Thonny : Prise en main de MicroPython](/ressources/inovmicro-exao/t03-decouverte-thonny)) ou tout autre éditeur MicroPython, Vittascience pour les blocs (voir la fiche [Prendre en main la STeaMi sur l'éditeur Vittascience](/ressources/inovmicro-exao/t05-vittascience)), ou l'Arduino IDE avec la [bibliothèque STeaMi](https://wiki.steami.cc/docs/software/arduino/installation)
- **1 mini-servomoteur**, par exemple un SG-90
- **1 alimentation externe d'environ 5 V**, par exemple un boîtier de 4 piles AA (4,8 V avec des piles rechargeables, 6 V avec des piles alcalines neuves : le SG-90 accepte les deux)
- **Des fils de connexion** pour relier le servomoteur, l'alimentation et la carte (le servomoteur se termine par un connecteur femelle à trois broches)

:::info[Alimentation du servomoteur]
Un servomoteur consomme beaucoup plus de courant qu'une LED : de l'ordre de 200 mA en charge pour un SG-90, davantage pour les modèles plus gros. Le connecteur de la carte ne fournit que du 3,3 V : ne jamais y alimenter le servomoteur. Utiliser toujours l'alimentation externe de 5 V, sans aucun fil entre son + et la carte.

En revanche, trois masses doivent être reliées entre elles : celle du servomoteur, celle de l'alimentation et le GND de la carte. Cette **masse commune** est indispensable : sans elle, le signal envoyé par la carte n'a pas de référence électrique partagée avec le servomoteur, qui tremble ou ne bouge pas.
:::

</div>

<img src="/img/ressources/inovmicro-exao/i13-servomoteur/icone.png" alt="Servomoteur SG-90" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

## De quoi parle-t-on ?

Dans une vitrine de Noël, une figurine tourne la tête d'un côté, puis de l'autre. Sur un bateau de modélisme, le gouvernail s'oriente dès qu'on pousse le levier de la télécommande. Dans un jouet motorisé qu'on a ouvert, un petit boîtier en plastique fait pivoter un bras qui s'arrête net. Dans une usine, un bras robotisé pose une pièce exactement au même endroit, des milliers de fois de suite.

Chaque fois, il faut amener une pièce à un angle précis et l'y maintenir. C'est le rôle du **servomoteur**. Un moteur ordinaire, comme celui d'un ventilateur, tourne tant qu'il est alimenté. Un servomoteur, lui, se place à l'angle qu'on lui demande et y reste jusqu'à l'ordre suivant.

Dans cette fiche, vous allez relier un mini-servomoteur à la STeaMi et lui faire parcourir sa course de -90° à +90° en boucle. Vous apprendrez ensuite à l'arrêter sur des positions intermédiaires pour fabriquer une aiguille de minuterie, un essuie-glace miniature ou un bras de tri.

:::info[Composant externe]
La STeaMi n'a pas de servomoteur intégré : il faut en ajouter un. Le SG-90 est courant dans les kits éducatifs. Un autre servomoteur commandé par impulsions à 50 Hz se pilote de la même façon, avec parfois une course un peu différente (voir le dépannage à l'étape 2).
:::

---

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de :

- **Expliquer** ce qu'est un servomoteur, en quoi il diffère d'un moteur à courant continu, et citer des objets qui en contiennent.
- **Décrire** le signal de commande : une impulsion toutes les 20 ms (50 Hz), dont la durée, de 0,6 à 2,5 ms, fixe l'angle entre -90° et +90°.
- **Câbler** un servomoteur sur une alimentation externe de 5 V, avec une masse commune à la carte.
- **Modifier** le programme pour rendre le mouvement fluide ou le faire démarrer au bouton A.
- **Transposer** ce montage à un autre usage : aiguille de minuterie, essuie-glace miniature, bras de tri, radar associé à un capteur de distance.

---

## Étape 1 : Construire

### Comprendre le servomoteur

Sous son boîtier en plastique, un servomoteur rassemble quatre éléments :

1. Un **petit moteur à courant continu**, qui produit la rotation.
2. Un **réducteur**, une série d'engrenages qui ralentit la rotation et augmente la force (le couple).
3. Un **potentiomètre interne**, fixé à l'axe de sortie, qui mesure en permanence l'angle réel.
4. Un **circuit de commande**, qui compare l'angle réel à l'angle demandé et fait tourner le moteur dans le bon sens pour combler l'écart.

Quand on demande au circuit d'aller à +45°, il mesure la position actuelle, fait tourner le moteur juste ce qu'il faut, puis l'arrête. Si l'on pousse le bras à la main, il résiste : le circuit détecte l'écart, relance le moteur et revient à +45°. Ce principe, mesurer puis corriger en continu, s'appelle la **rétroaction**. C'est lui qui permet au servomoteur de tenir sa position.

:::info[Moteur à courant continu, servomoteur, moteur pas à pas]
- **Moteur à courant continu** : tourne tant qu'on l'alimente, d'autant plus vite que la tension est élevée, sans aucune notion d'angle. On l'utilise pour faire avancer ou tourner : ventilateur, robot mobile.
- **Servomoteur** : se place à un angle précis sur une course d'environ 180° (de -90° à +90° dans cette fiche) et tient sa position. On l'utilise pour une articulation, un gouvernail, un tri.
- **Moteur pas à pas** : tourne par petits crans de quelques degrés, les « pas ». Il ne mesure pas sa position, mais on connaît son angle si l'on a compté les pas. On le trouve dans les imprimantes 3D et les scanners.

Le choix dépend du besoin : tourner librement, tenir une position précise ou avancer d'un nombre de pas connu.
:::

### Comprendre le signal de commande

Le servomoteur reçoit ses ordres par un seul fil, le fil de signal. La carte y envoie une impulsion, c'est-à-dire un bref passage de la tension à l'état haut, toutes les 20 ms, soit 50 fois par seconde (**50 Hz**). C'est la **durée** de chaque impulsion qui indique l'angle voulu :

- **0,6 ms** (600 µs) : bras à **-90°**
- **1,55 ms** (1550 µs) : bras à **0°**, au centre
- **2,5 ms** (2500 µs) : bras à **+90°**

Entre ces valeurs, la durée suit l'angle de façon proportionnelle : durée en µs = 1550 + angle × 950 / 90. Cette façon de coder une information dans la largeur d'une impulsion s'appelle la **modulation de largeur d'impulsion**, souvent abrégée PWM (de l'anglais *Pulse Width Modulation*).

En MicroPython, on ne donne pas directement cette durée. La fonction `duty_u16()` attend la part du cycle de 20 ms pendant laquelle le signal reste haut, sur une échelle de 0 à 65535 (65535 : signal haut pendant tout le cycle). Pour 600 µs, cela donne 600 / 20000 × 65535 ≈ 1966. Ce petit programme fait le calcul pour quelques angles ; il n'a pas besoin du montage :

```python run
for angle in (-90, -45, 0, 45, 90):
    impulsion_us = 1550 + angle * 950 / 90
    valeur = int(impulsion_us * 65535 / 20000)
    print(angle, 'degres :', impulsion_us, 'microsecondes, duty_u16 =', valeur)
```

### Câbler le servomoteur

Le SG-90, comme la plupart des servomoteurs de modélisme, a trois fils réunis dans un connecteur femelle :

| Couleur du fil          | Rôle          | À relier à                                                   |
| ----------------------- | ------------- | ------------------------------------------------------------ |
| **Noir** (ou marron)    | Masse         | Masse (-) de l'alimentation externe, elle-même reliée au GND de la carte |
| **Rouge**               | Alimentation  | + 5 V de l'alimentation externe, et rien côté carte          |
| **Jaune** (ou orange)   | Signal        | Broche **P10** de la carte                                   |

Vérifier les couleurs avant de mettre sous tension : inverser le rouge et le noir peut endommager le servomoteur. À la première mise sous tension, le bras peut faire un petit sursaut : c'est normal.

### Connecter la STeaMi à l'ordinateur

Relier la carte à l'ordinateur avec le câble USB de données, puis ouvrir l'éditeur.

---

## Étape 2 : Programmer

### Programme

Le programme fait aller le bras du servomoteur d'un bout à l'autre de sa course : -90°, une seconde de pause, +90°, une seconde de pause, et ainsi de suite. Il affiche chaque angle dans la console, ce qui permet de l'essayer même sans montage. À l'arrêt, il ramène le bras au centre.

Le bouton « Essayer sur la carte » exécute le programme MicroPython dans la mémoire de la carte, sans l'enregistrer. Pour qu'il démarre à chaque allumage, l'enregistrer sur la carte sous le nom `main.py` depuis l'éditeur.

<Tabs groupId="langage" defaultValue="micropython">
<TabItem value="blocs" label="Blocs">

<Blocs sample="inovmicro/i13-servomoteur" alt="Dans une boucle répétée indéfiniment, le servomoteur branché sur P10 est placé à -90°, l'angle s'affiche et le programme attend une seconde, puis il fait de même à +90°. À l'arrêt, le servomoteur revient à 0°." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/inovmicro/i13-servomoteur/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/inovmicro/i13-servomoteur/i13-servomoteur.ino
```

<EssayerExemple id="inovmicro/i13-servomoteur" source="sample" />

</TabItem>
</Tabs>

### Fonctionnement du programme

1. **Importations** : `sleep_ms` pour les pauses, `PWM` et `Pin` depuis `machine` pour produire le signal.
2. **Constantes** : `PERIODE_US = 20000` est la durée d'un cycle en microsecondes (50 Hz) ; `PAUSE = 1000` est le temps d'arrêt, en millisecondes, à chaque bout de la course.
3. **Sortie du signal** : `servo = PWM(Pin('P10'), freq=50, duty_u16=0)` prépare la broche P10 à 50 Hz. Avec `duty_u16=0`, aucune impulsion ne part avant le premier ordre.
4. **`regler_servo(angle)`** : la fonction borne d'abord l'angle avec `max(-90, min(90, angle))`, pour ne jamais pousser le bras contre ses butées mécaniques, ce qui pourrait l'abîmer. Elle calcule ensuite la durée de l'impulsion, `impulsion_us = 1550 + angle * 950 / 90`, la convertit à l'échelle de 0 à 65535 avec `int(impulsion_us * 65535 / PERIODE_US)` et la transmet par `servo.duty_u16(...)`. Enfin, `print(angle)` affiche l'angle dans la console.
5. **Boucle principale** : à l'intérieur de `try:`, la boucle `while True:` alterne `regler_servo(-90)` et `regler_servo(90)`, séparés par `sleep_ms(PAUSE)`. La pause laisse au bras le temps de finir son mouvement.
6. **Arrêt** : la partie `finally:` s'exécute quand on arrête le programme (Ctrl-C dans l'éditeur). Elle ramène le bras au centre avec `regler_servo(0)`, attend 500 ms qu'il y arrive, puis coupe les impulsions avec `servo.duty_u16(0)`. Cette dernière ligne est dans un second `finally:` : elle s'exécute même si un nouveau Ctrl-C interrompt l'attente. Sans signal, le servomoteur ne tient plus sa position. La version en blocs ramène aussi le bras au centre mais ne coupe pas les impulsions : le servomoteur continue à tenir 0°.

En Arduino, la bibliothèque `Servo` se charge du signal : `servo.attach(P10, 600, 2500, 600)` fixe la course de 600 à 2500 µs et la position de départ à 600 µs, soit -90°. Ensuite, `reglerServo` envoie la durée avec `servo.writeMicroseconds(...)` après avoir borné l'angle avec `constrain`. Les angles s'affichent sur la console série à 115200 bauds. Le croquis n'a pas de partie d'arrêt : il tourne tant que la carte est alimentée.

:::info[Pourquoi `int()` ?]
L'opérateur `/` donne toujours un nombre à virgule, alors que `duty_u16()` attend un nombre entier. `int()` ne garde que la partie entière du résultat.
:::

### Dépannage : le servomoteur tremble ou ne tourne pas

Si le servomoteur **tremble, bourdonne sur place ou n'atteint pas sa position**, vérifier dans cet ordre :

1. **Masse commune** : la masse du servomoteur, celle de l'alimentation et le GND de la carte sont-elles bien reliées toutes les trois ? C'est la cause la plus fréquente d'un servomoteur qui tremble.
2. **Alimentation** : le fil rouge est-il bien sur le + 5 V de l'alimentation externe, avec des piles en bon état ?
3. **Obstacle mécanique** : le bras bute-t-il contre quelque chose ? Le dégager, puis relancer le programme sans charge.
4. **Broche** : le fil de signal est-il bien sur **P10**, la broche indiquée dans `Pin('P10')` ?
5. **Course** : si le bras force et bourdonne aux deux extrémités, ce servomoteur accepte une course plus courte. Dans `regler_servo`, réduire la valeur 950, par exemple à 500 : les impulsions iront alors de 1050 à 2050 µs.

Au démarrage, le bras part de sa position du moment et rejoint -90° d'un seul coup. Pour qu'il passe d'abord par le centre, insérer ces deux lignes juste avant `try:` :

```python norun
regler_servo(0)
sleep_ms(500)
```

---

## Étape 3 : Améliorer

### Défi 1 : Un mouvement fluide

Le passage direct de -90° à +90° est brutal. Pour un mouvement fluide, le bras doit passer par tous les angles intermédiaires, par petits pas. Remplacer la boucle `while True:` (à l'intérieur de `try:`) par :

```python norun
    while True:
        for angle in range(-90, 91, 2):
            regler_servo(angle)
            sleep_ms(20)
        for angle in range(90, -91, -2):
            regler_servo(angle)
            sleep_ms(20)
```

Avec 90 pas de 2° et 20 ms par pas, chaque aller dure 1,8 s : le bras se déplace régulièrement, comme un essuie-glace.

### Défi 2 : Une pause au centre

Dans la boucle principale, ajouter un arrêt de 200 ms au centre entre les deux extrémités, avec `regler_servo(0)` suivi de `sleep_ms(200)`, pour marquer une courte respiration.

### Défi 3 : Une minuterie à aiguille

Transformer le servomoteur en **aiguille de minuterie** : en 60 secondes, le bras va de -90° à +90° en avançant de 3° chaque seconde (180° / 60 s = 3° par seconde). À la fin, faire clignoter la LED rouge de la carte et sonner le buzzer.

Indice : remplacer la boucle `while True:` par `for i in range(61):`, qui appelle `regler_servo(-90 + 3 * i)` puis `sleep_ms(1000)`. Pour le signal de fin, placé après cette boucle et toujours dans `try:`, utiliser `from steami import Led, tone`, `led = Led()`, `led.on(Led.RED)`, `led.off(Led.RED)` et `tone(880, 500)`. Une fois le signal terminé, la partie `finally:` ramène l'aiguille au centre.

### Défi 4 : Démarrer au bouton A

Faire attendre le programme : le bras reste immobile au centre jusqu'à un appui sur le bouton A, puis le mouvement commence. Insérer ces lignes juste avant `try:` :

```python norun
from steami import Buttons

boutons = Buttons()
boutons.begin()

regler_servo(0)
print('Appuyer sur A pour démarrer')
while not boutons.was_pressed('A'):
    sleep_ms(20)
```

---

## Aller plus loin

### Pour comprendre

- **[Servomoteur (Wikipédia)](https://fr.wikipedia.org/wiki/Servomoteur)** : histoire et fonctionnement détaillé du servomoteur, de l'industrie au modélisme et à la robotique éducative.
- **[Moteur à courant continu (Wikipédia)](https://fr.wikipedia.org/wiki/Machine_%C3%A0_courant_continu)** : le moteur caché dans chaque servomoteur. Il se branche avec deux fils, et inverser ces fils inverse le sens de rotation.
- **[Modulation de largeur d'impulsion (Wikipédia)](https://fr.wikipedia.org/wiki/Modulation_de_largeur_d%27impulsions)** : la technique de signal utilisée pour commander le servomoteur, qui sert aussi à faire varier la luminosité d'une LED ou la vitesse d'un moteur.
- **[Rétroaction (Wikipédia)](https://fr.wikipedia.org/wiki/R%C3%A9troaction)** : le principe qui permet au servomoteur de tenir sa position. Notion centrale en automatique, on la retrouve dans le régulateur de vitesse d'une voiture ou le thermostat d'un four.

### Pour s'inspirer

- **[Robot industriel (Wikipédia)](https://fr.wikipedia.org/wiki/Robot_industriel)** : les bras qui assemblent les voitures dans les usines comptent le plus souvent six articulations motorisées. Chacune repose sur le même principe de mesure et de correction que le petit servomoteur de cette fiche.
- **[OttoDIY](https://www.ottodiy.com/)** : robot open source imprimé en 3D, qui marche grâce à quatre servomoteurs (deux pour les jambes, deux pour les pieds) pilotés par une carte Arduino. Un bon prolongement en classe, pour passer d'un servomoteur seul à un robot qui se déplace.
- **[Bras robotique de tri par couleurs](https://thestempedia.com/project/diy-color-sorting-robotic-arm/)** : projet où des servomoteurs déplacent un bras qui trie des objets selon leur couleur, repérée par un capteur.
- **[LEGO Technic](https://www.lego.com/fr-fr/themes/technic)** : certains ensembles récents comportent des moteurs pilotés depuis un smartphone, pour animer des engins de construction en briques.

---

_Cette fiche fait partie du projet [I-Novmicro #2 : Action EXAO](/projets/inovmicro-exao). Adaptée du projet [Let's STEAM](/projets/lets-steam) (fiche [`r1as13-servomoteurs`](/ressources/lets-steam/r1as13-servomoteurs)) sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
