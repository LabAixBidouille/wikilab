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
  <span className="badge badge--info">Jacdac</span>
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
- Les modules **Servo** et **Power** du kit Jacdac B de KittenBot, avec deux câbles Jacdac
- **1 chargeur USB**, à brancher sur le module Power

:::info[Alimentation du servomoteur]
Un servomoteur consomme beaucoup plus de courant qu'une LED : de l'ordre de 200 mA en charge pour un SG-90, davantage pour les modèles plus gros. La carte ne fournit pas assez de courant pour lui. Le module Power, relié à son chargeur, alimente toute la chaîne Jacdac : il est indispensable ici.
:::

</div>

<img src="/img/ressources/inovmicro-exao/i13-servomoteur/icone.png" alt="Servomoteur SG-90" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

## De quoi parle-t-on ?

Dans une vitrine de Noël, une figurine tourne la tête d'un côté, puis de l'autre. Sur un bateau de modélisme, le gouvernail s'oriente dès qu'on pousse le levier de la télécommande. Dans un jouet motorisé qu'on a ouvert, un petit boîtier en plastique fait pivoter un bras qui s'arrête net. Dans une usine, un bras robotisé pose une pièce exactement au même endroit, des milliers de fois de suite.

Chaque fois, il faut amener une pièce à un angle précis et l'y maintenir. C'est le rôle du **servomoteur**. Un moteur ordinaire, comme celui d'un ventilateur, tourne tant qu'il est alimenté. Un servomoteur, lui, se place à l'angle qu'on lui demande et y reste jusqu'à l'ordre suivant.

Dans cette fiche, vous allez relier un mini-servomoteur à la STeaMi, avec le module Jacdac Servo, et lui faire parcourir sa course de 0° à 180° en boucle. Vous apprendrez ensuite à l'arrêter sur des positions intermédiaires pour fabriquer une aiguille de minuterie, un essuie-glace miniature ou un bras de tri.

:::info[Composant externe]
La STeaMi n'a pas de servomoteur intégré : il faut en ajouter un. Le SG-90 est courant dans les kits éducatifs. Un autre servomoteur à trois fils se pilote de la même façon, avec parfois une course un peu différente (voir le dépannage à l'étape 2).
:::

---

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de :

- **Expliquer** ce qu'est un servomoteur, en quoi il diffère d'un moteur à courant continu, et citer des objets qui en contiennent.
- **Décrire** le signal de commande : une impulsion toutes les 20 ms (50 Hz), dont la durée fixe l'angle entre 0° et 180°.
- **Brancher** un servomoteur sur le module Jacdac Servo et expliquer le rôle du module Power.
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

Quand on demande au circuit d'aller à 135°, il mesure la position actuelle, fait tourner le moteur juste ce qu'il faut, puis l'arrête. Si l'on pousse le bras à la main, il résiste : le circuit détecte l'écart, relance le moteur et revient à 135°. Ce principe, mesurer puis corriger en continu, s'appelle la **rétroaction**. C'est lui qui permet au servomoteur de tenir sa position.

:::info[Moteur à courant continu, servomoteur, moteur pas à pas]
- **Moteur à courant continu** : tourne tant qu'on l'alimente, d'autant plus vite que la tension est élevée, sans aucune notion d'angle. On l'utilise pour faire avancer ou tourner : ventilateur, robot mobile.
- **Servomoteur** : se place à un angle précis sur une course d'environ 180° (de 0° à 180° dans cette fiche) et tient sa position. On l'utilise pour une articulation, un gouvernail, un tri.
- **Moteur pas à pas** : tourne par petits crans de quelques degrés, les « pas ». Il ne mesure pas sa position, mais on connaît son angle si l'on a compté les pas. On le trouve dans les imprimantes 3D et les scanners.

Le choix dépend du besoin : tourner librement, tenir une position précise ou avancer d'un nombre de pas connu.
:::

### Comprendre le signal de commande

Le servomoteur reçoit ses ordres par un seul fil, le fil de signal. Le module Servo y envoie une impulsion, c'est-à-dire un bref passage de la tension à l'état haut, toutes les 20 ms, soit 50 fois par seconde (**50 Hz**). C'est la **durée** de chaque impulsion qui indique l'angle voulu. Les valeurs les plus courantes sont :

- **0,5 ms** (500 µs) : bras à **0°**
- **1,5 ms** (1500 µs) : bras à **90°**, au centre
- **2,5 ms** (2500 µs) : bras à **180°**

Entre ces valeurs, la durée suit l'angle de façon proportionnelle : durée en µs = 500 + angle × 2000 / 180. Cette façon de coder une information dans la largeur d'une impulsion s'appelle la **modulation de largeur d'impulsion**, souvent abrégée PWM (de l'anglais *Pulse Width Modulation*).

Le programme de cette fiche n'a pas à faire ce calcul : la carte envoie l'angle au module Servo par le câble Jacdac, et c'est le module qui fabrique les impulsions. Pour voir les durées, ce petit programme fait le calcul pour quelques angles ; il n'a pas besoin du montage :

```python run
for angle in (0, 45, 90, 135, 180):
    impulsion_us = 500 + angle * 2000 / 180
    print(angle, 'degres :', impulsion_us, 'microsecondes')
```

### Brancher le servomoteur

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '800px'}}>
  <img src="/img/ressources/inovmicro-exao/i13-servomoteur/montage-servo.svg" alt="La carte STeaMi, le module Servo et le module Power sont sur un même câble. Le servomoteur est sur la sortie 1 du module Servo, le chargeur sur le module Power. En bas, le bras du servomoteur à 0 degré, à 90 degrés au centre, puis à 180 degrés." style={{width: '100%', height: 'auto'}} />
  <figcaption>Le montage, et les trois positions du bras.</figcaption>
</figure>

1. Brancher le servomoteur sur la sortie 1 du module Servo, marquée `S1`. Suivre les couleurs de fils écrites sur le module : marron (la masse), rouge (l'alimentation), orange (le signal). Une prise branchée à l'envers empêche le servomoteur de tourner.
2. Relier le module Servo au connecteur Jacdac de la carte, puis le module Power au module Servo. L'ordre des modules ne compte pas.
3. Brancher le chargeur sur le module Power.
4. Fixer un bras léger sur l'axe, sans forcer. À la mise sous tension, le bras peut faire un petit sursaut : c'est normal.

### Connecter la STeaMi à l'ordinateur

Relier la carte à l'ordinateur avec le câble USB de données, puis ouvrir l'éditeur.

---

## Étape 2 : Programmer

### Programme

Le programme fait aller le bras du servomoteur d'un bout à l'autre de sa course : 0°, une seconde de pause, 180°, une seconde de pause, et ainsi de suite. Il affiche chaque angle dans la console, ce qui permet de l'essayer même sans montage. À l'arrêt, il ramène le bras au centre.

Le bouton « Essayer sur la carte » exécute le programme MicroPython dans la mémoire de la carte, sans l'enregistrer. La première fois, il installe aussi la bibliothèque `jacdac`, en quelques secondes. Pour que le programme démarre à chaque allumage, l'enregistrer sur la carte sous le nom `main.py` depuis l'éditeur.

<Tabs groupId="langage" defaultValue="micropython">
<TabItem value="blocs" label="Blocs">

<Blocs sample="inovmicro/i13-servomoteur" alt="Dans une boucle répétée indéfiniment, le servomoteur de la sortie 1 du module Servo est placé à 0°, l'angle s'affiche et le programme attend une seconde, puis il fait de même à 180°. À l'arrêt, le servomoteur revient à 90°." />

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

1. **Importations** : `sleep_ms` pour les pauses, `Servo` depuis la bibliothèque `jacdac` pour parler au module.
2. **Constante** : `PAUSE = 1000` est le temps d'arrêt, en millisecondes, à chaque bout de la course.
3. **Le servomoteur** : `servo = Servo(output=1)` désigne celui de la sortie 1 du module. Pour la seconde sortie, écrire `output=2`.
4. **`regler_servo(angle)`** : la fonction borne d'abord l'angle avec `max(0, min(180, angle))`. Elle l'envoie ensuite au module avec `servo.set_angle(angle)`, puis l'affiche dans la console avec `print(angle)`.
5. **Boucle principale** : à l'intérieur de `try:`, la boucle `while True:` alterne `regler_servo(0)` et `regler_servo(180)`, séparés par `sleep_ms(PAUSE)`. `set_angle()` n'attend pas la fin du mouvement : c'est la pause qui laisse au bras le temps d'arriver.
6. **Arrêt** : la partie `finally:` s'exécute quand on arrête le programme (Ctrl-C dans l'éditeur). Elle ramène le bras au centre avec `regler_servo(90)`. Le servomoteur continue à tenir cette position.

En **Blocs**, il n'y a ni `PAUSE` ni `regler_servo` : les angles 0°, 180° et 90° et la pause de 1000 ms s'écrivent directement dans les blocs.

En Arduino, `JacdacServo servo(0, 1);` désigne le premier module Servo, sortie 1. `reglerServo` borne l'angle avec `constrain` et l'envoie avec `servo.setAngle(...)`. Les angles s'affichent sur la console série à 115200 bauds. Le croquis n'a pas de partie d'arrêt : il tourne tant que la carte est alimentée.

### Dépannage : le servomoteur tremble ou ne tourne pas

Si le servomoteur **tremble, bourdonne sur place ou n'atteint pas sa position**, vérifier dans cet ordre :

1. **Console** : une ligne qui commence par `J01` signale que le module Servo ne répond pas, une ligne `J05` que le module Power manque.
2. **Alimentation** : le chargeur est-il branché sur le module Power, et sur une prise ?
3. **Branchement** : le servomoteur est-il sur la sortie 1 du module, avec les fils dans le sens indiqué ?
4. **Obstacle mécanique** : le bras bute-t-il contre quelque chose ? Le dégager, puis relancer le programme sans charge.
5. **Course** : si le bras force et bourdonne aux deux extrémités, ce servomoteur accepte une course plus courte. Dans `regler_servo`, remplacer `max(0, min(180, angle))` par `max(30, min(150, angle))`. En **Blocs**, remplacer 0 par 30 et 180 par 150, dans les blocs du servomoteur et dans ceux de la console.

Au démarrage, le bras part de sa position du moment et rejoint 0° d'un seul coup. Pour qu'il passe d'abord par le centre, insérer ces deux lignes juste avant `try:` :

```python norun
regler_servo(90)
sleep_ms(500)
```

---

## Étape 3 : Améliorer

### Défi 1 : Un mouvement fluide

Le passage direct de 0° à 180° est brutal. Pour un mouvement fluide, le bras doit passer par tous les angles intermédiaires, par petits pas. Remplacer la boucle `while True:` (à l'intérieur de `try:`) par :

```python norun
    while True:
        for angle in range(0, 181, 2):
            regler_servo(angle)
            sleep_ms(20)
        for angle in range(180, -1, -2):
            regler_servo(angle)
            sleep_ms(20)
```

Avec 90 pas de 2° et 20 ms par pas, chaque aller dure 1,8 s : le bras se déplace régulièrement, comme un essuie-glace.

### Défi 2 : Une pause au centre

Dans la boucle principale, ajouter un arrêt de 200 ms au centre entre les deux extrémités, avec `regler_servo(90)` suivi de `sleep_ms(200)`, pour marquer une courte respiration.

### Défi 3 : Une minuterie à aiguille

Transformer le servomoteur en **aiguille de minuterie** : en 60 secondes, le bras va de 0° à 180° en avançant de 3° chaque seconde (180° / 60 s = 3° par seconde). À la fin, faire clignoter la LED rouge de la carte et sonner le buzzer.

Indice : remplacer la boucle `while True:` par `for i in range(61):`, qui appelle `regler_servo(3 * i)` puis `sleep_ms(1000)`. Pour le signal de fin, placé après cette boucle et toujours dans `try:`, utiliser `from steami import Led, tone`, `led = Led()`, `led.on(Led.RED)`, `led.off(Led.RED)` et `tone(880, 500)`. Une fois le signal terminé, la partie `finally:` ramène l'aiguille au centre.

### Défi 4 : Démarrer au bouton A

Faire attendre le programme : le bras reste immobile au centre jusqu'à un appui sur le bouton A, puis le mouvement commence. Insérer ces lignes juste avant `try:` :

```python norun
from steami import Buttons

boutons = Buttons()
boutons.begin()

regler_servo(90)
print('Appuyer sur A pour démarrer')
while not boutons.was_pressed('A'):
    sleep_ms(20)
```

---

## Aller plus loin

### Pour comprendre

- **[Les servomoteurs avec Jacdac](https://wiki.steami.cc/docs/software/micropython/parcours/jacdac/servo)** : le module Servo en détail.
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
