---
id: i09-inclinaison-accelerometre
title: Mesurer l'inclinaison avec l'accéléromètre
sidebar_label: "9. Mesurer l'inclinaison"
sidebar_position: 9
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import EssayerExemple from '@site/src/components/EssayerExemple';

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2rem', marginBottom: '1.5rem'}}>
<div style={{flex: 1}}>
# Mesurer l'inclinaison avec l'accéléromètre

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--primary">Sciences</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--info">Accéléromètre</span>
  <span className="badge badge--info">Écran</span>
  <span className="badge badge--warning">MicroPython</span>
  <span className="badge badge--secondary">Vittascience</span>
  <span className="badge badge--secondary">Arduino</span>
</div>

| Projet        | Durée  | Difficulté | Âge       | Logiciel STeaMi testé |
| ------------- | ------ | ---------- | --------- | --------------------- |
| I-Novmicro #2 | 30 min | Avancé     | 11-99 ans | 0.70.0                |

## Matériel et Montage

- 1 carte STeaMi
- 1 câble USB de données (micro-USB pour une STeaMi V1a ou V1b, USB-C pour une V1c). Attention : un câble qui ne sert qu'à charger un téléphone ne fonctionnera pas.
- 1 ordinateur avec le navigateur Chrome, Edge ou un autre navigateur basé sur Chromium, pour le bouton « Essayer sur la carte »
- Un éditeur : Thonny (voir la fiche [Thonny : Prise en main de MicroPython](/ressources/inovmicro-exao/t03-decouverte-thonny)) ou tout autre éditeur MicroPython, Vittascience pour les blocs (voir la fiche [Prendre en main la STeaMi sur l'éditeur Vittascience](/ressources/inovmicro-exao/t05-vittascience)), ou l'Arduino IDE avec la [bibliothèque STeaMi](https://wiki.steami.cc/docs/software/arduino/installation)

</div>
<img src="/img/ressources/inovmicro-exao/i09-inclinaison-accelerometre/icone.png" alt="Inclinaison avec accéléromètre sur la STeaMi" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />
</div>

---

## De quoi parle-t-on ?

Lorsqu'on incline un téléphone, l'écran bascule du mode portrait au mode paysage. Quand on secoue une manette de jeu, le personnage à l'écran réagit aussitôt. Lors d'un accident de voiture, un airbag se déclenche en une fraction de seconde. Ces trois réactions reposent sur le même composant : un [**accéléromètre**](https://fr.wikipedia.org/wiki/Acc%C3%A9l%C3%A9rom%C3%A8tre).

Un accéléromètre est un capteur qui mesure les **accélérations** qu'il subit : un coup, une secousse, une chute, mais aussi, en permanence, la **pesanteur** qui attire tout vers le sol. Quand un téléphone est tenu droit, la pesanteur s'exerce vers le bas de l'appareil ; quand on l'incline, elle s'oriente vers un autre bord. C'est ainsi que l'appareil détermine dans quel sens il est tenu.

Dans cette activité, l'accéléromètre intégré à la STeaMi sert à fabriquer un **détecteur d'inclinaison et de choc** : la carte affiche son orientation et ses mesures en temps réel sur l'écran, puis émet un bip d'alarme dès qu'on la secoue. C'est le principe du détecteur anti-triche d'un flipper ou d'une alarme antivol pour sac.

:::info[Capteur intégré, rien à câbler]
L'accéléromètre est déjà soudé sur la carte STeaMi. Aucun branchement n'est nécessaire : il suffit de l'utiliser depuis le programme.
:::

---

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de :

- **Expliquer** le rôle d'un accéléromètre et citer plusieurs objets du quotidien qui en contiennent un (téléphone, manette de jeu, montre connectée, voiture, drone...).
- **Relier** la pesanteur terrestre à l'orientation d'un objet pour comprendre comment un capteur immobile indique dans quel sens il est tenu.
- **Lire** et **interpréter** les valeurs d'accélération sur les trois axes X, Y et Z (carte à plat, sur la tranche ou retournée).
- **Détecter** un événement physique (un choc ou une chute libre) à partir de la norme de l'accélération sur les trois axes.
- **Transposer** l'utilisation du capteur à d'autres usages : alarme antivol, podomètre, manette de jeu ou niveau à bulle numérique.

---

## Étape 1 : Construire

Tous les composants utilisés (accéléromètre, écran et buzzer) étant déjà soudés sur la STeaMi, cette étape consiste à comprendre ce que mesure le capteur et comment l'interroger en MicroPython.

### Comment un accéléromètre « voit » le monde

Un accéléromètre mesure les accélérations selon **trois directions** appelées **axes** : X (haut-bas, dans la longueur de la carte), Y (gauche-droite, dans sa largeur) et Z (perpendiculaire à la carte, entre l'écran et le dos). Quand la carte est immobile, seule la **pesanteur** agit sur le capteur. Selon la position de la carte, elle se répartit différemment sur les trois axes : c'est ce qui permet d'en déduire l'orientation.

L'unité utilisée est le **g**, qui correspond à l'accélération de la pesanteur terrestre. Au repos, le capteur mesure une accélération totale d'environ 1 g (à plat, écran vers le haut, Z vaut environ -1 g). En chute libre ou en apesanteur, il indique près de 0 g. Un choc brusque peut dépasser 2 ou 3 g.

:::info[Une image pour s'y retrouver]
Imaginons la carte comme une petite boîte transparente contenant une bille suspendue par de minuscules ressorts. La bille est toujours tirée vers le bas. Selon l'inclinaison de la boîte, elle s'appuie davantage vers une face ou une autre. L'accéléromètre fonctionne de façon semblable avec une masse microscopique gravée dans du silicium : c'est un capteur **MEMS** (microsystème électromécanique).
:::

### Lire l'accélération et l'orientation

Avec la couche `steami`, la méthode `read()` renvoie les trois composantes X, Y et Z en g, et `orientation()` analyse ces valeurs pour retourner un texte qui décrit la position de la carte (à plat, retournée, sur une tranche...). Brancher la STeaMi à l'ordinateur, puis exécuter ce court essai dans différentes positions :

```python run
from steami import Accelerometer

accelerometre = Accelerometer()
accelerometre.begin()

x, y, z = accelerometre.read()
print('X :', x, 'Y :', y, 'Z :', z)
print('Orientation :', accelerometre.orientation())
```

À plat, écran vers le haut, `z` vaut environ `-1` g tandis que `x` et `y` restent proches de `0`. En inclinant la carte dans différentes directions avant de relancer l'essai, on observe les valeurs et le texte d'orientation changer.

### Valeur absolue : ignorer la direction

Pour savoir si la carte penche sans se soucier du côté (gauche ou droite), le signe pose un problème : une inclinaison à gauche peut donner `y = -0.7`, et la même inclinaison à droite `y = +0.7`.

La fonction `abs()` (valeur absolue) supprime le signe : `abs(-0.7)` et `abs(0.7)` valent tous les deux `0.7`. On peut ainsi tester l'inclinaison quel que soit le sens :

```python run
from steami import Accelerometer

accelerometre = Accelerometer()
accelerometre.begin()

x, y, z = accelerometre.read()
if abs(y) > 0.5:
    print('La carte penche fortement sur le côté !')
else:
    print('La carte est presque horizontale sur Y.')
```

---

## Étape 2 : Programmer

Le programme répète en permanence la même **boucle de mesure** : toutes les 200 ms, il lit l'accéléromètre, affiche l'orientation au centre de l'écran et les valeurs X, Y et Z en dessous, puis déclenche un bip de 80 ms à 880 Hz si la secousse dépasse 1,5 g.

Dans l'onglet MicroPython, le bouton « Simuler » lance le programme sur une carte affichée dans la page, sans rien brancher. Le bouton « Essayer sur la carte » exécute le programme MicroPython dans la mémoire de la carte, sans l'enregistrer ; pour qu'il démarre à chaque allumage, l'enregistrer sur la carte sous le nom `main.py` depuis l'éditeur.

:::info[Première fois avec l'écran ?]
La STeaMi dispose d'un écran intégré (rond et en couleur sur la V1c, en niveaux de gris sur les V1a et V1b). Si vous n'avez encore jamais piloté cet écran, la fiche [Afficher du texte sur l'écran](/ressources/inovmicro-exao/i10-texte-oled) explique le fonctionnement de `Screen` (`title()`, `text()`, `subtitle()`, `show()` et le placement des textes).
:::

### Composants utilisés

| Composant     | Nom dans le programme | Rôle                                                    |
| ------------- | --------------------- | ------------------------------------------------------- |
| Accéléromètre | `accelerometre`       | Lecture des accélérations, de l'orientation et de la norme |
| Écran         | `ecran`               | Affichage des valeurs en temps réel                     |
| Buzzer        | `tone()`, `no_tone()` | Alerte sonore en cas de choc détecté                    |

### Programme

<Tabs groupId="langage" defaultValue="micropython">
<TabItem value="blocs" label="Blocs">

<Blocs sample="inovmicro/i09-inclinaison" alt="Blocs Vittascience qui définissent SEUIL_CHOC à 1,5 puis, dans une boucle infinie, affichent sur l'écran l'orientation et les valeurs X, Y et Z arrondies à deux décimales. Si la norme dépasse le seuil, un bloc joue un bip de 880 Hz pendant 80 ms, avant une pause de 200 ms." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/inovmicro/i09-inclinaison/main.py simuler consigne="Faire glisser les deux inclinaisons, puis essayer Retourner et Secouer : l'orientation et les mesures changent."
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/inovmicro/i09-inclinaison/i09-inclinaison.ino
```

<EssayerExemple id="inovmicro/i09-inclinaison" source="sample" />

</TabItem>
</Tabs>

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '320px'}}>
  <video src="/img/ressources/inovmicro-exao/i09-inclinaison-accelerometre/i09-inclinaison.webm" autoPlay loop muted playsInline aria-label="Écran de la STeaMi V1c : le titre Inclinaison, l'orientation au centre, qui passe de SCREEN_UP à MOVING puis RIGHT_EDGE_DOWN, et les trois accélérations X, Y et Z en dessous" style={{width: '100%', height: 'auto'}} />
  <figcaption>Ce qu'affiche une STeaMi V1c : à plat, penchée, posée sur le côté droit, puis secouée.</figcaption>
</figure>

### Fonctionnement du programme

Le programme MicroPython s'organise en trois parties :

- **Réglages et initialisation** : on importe `sleep_ms` ainsi que `Accelerometer`, `Screen`, `tone` et `no_tone` depuis `steami`. Les constantes `SEUIL_CHOC` (1,5 g), `FREQUENCE_BIP` (880 Hz), `DUREE_BIP_MS` (80 ms) et `PAUSE_MS` (200 ms) regroupent les paramètres au début du fichier. Les appels `ecran.begin()` et `accelerometre.begin()` démarrent les deux composants.
- **Boucle principale** (`while True`) : à chaque tour, `accelerometre.read()` récupère `x`, `y` et `z`. L'écran est effacé avec `ecran.clear()`, puis l'image est préparée en mémoire : un titre, l'orientation au centre avec `ecran.text(accelerometre.orientation(), at='CENTER')`, et les trois mesures en bas avec `ecran.subtitle()`, qui accepte jusqu'à trois lignes (le format `:+.2f` affiche toujours le signe et deux chiffres après la virgule). Rien n'apparaît avant `ecran.show()`, qui met à jour l'affichage d'un seul coup. Ensuite, si `accelerometre.strength()` dépasse `SEUIL_CHOC`, `tone(FREQUENCE_BIP, DUREE_BIP_MS)` lance un bip sans bloquer le programme. Enfin, `sleep_ms(PAUSE_MS)` marque une pause de 200 ms (environ 5 mesures par seconde).
- **Arrêt propre** (`try: ... finally: no_tone()`) : si le programme est interrompu (par exemple avec Ctrl-C dans l'éditeur), le bloc `finally` coupe le buzzer pour éviter qu'une note reste bloquée.

En **Blocs**, les valeurs positives s'affichent sans signe `+` devant le nombre. En **Arduino**, le programme utilise `SteamiScreen` et `SteamiAccelerometer`, récupère les trois axes dans une structure `SteamiVector`, formate chaque ligne avec `formaterAxe()`, puis appelle `tone(SPEAKER, FREQUENCE_BIP, DUREE_BIP_MS)` et `delay(PAUSE_MS)` dans `loop()`.

:::info[Comment est calculée la norme avec strength() ?]
Pour détecter un choc quelle que soit sa direction, on combine les trois axes avec le **théorème de Pythagore en 3D** :

$$\text{norme} = \sqrt{x^2 + y^2 + z^2}$$

Si la carte est posée à plat (`z` vaut environ -1 g) et qu'on la heurte sur le côté, c'est `y` qui varie ; si le choc vient du haut ou du bas de la carte, c'est `x`. En calculant la racine carrée de la somme des carrés, on obtient l'intensité totale de l'accélération dans l'espace : le détecteur réagit aux chocs venus de n'importe quelle direction.

Au repos, cette norme vaut toujours environ **1 g**, dans toutes les positions : c'est la pesanteur. Dès qu'on secoue la carte, elle dépasse 1,5 g ou 2 g. La méthode `accelerometre.strength()` effectue directement ce calcul, que l'on peut vérifier à la main :

```python run
import math
from steami import Accelerometer

accelerometre = Accelerometer()
accelerometre.begin()

x, y, z = accelerometre.read()
norme = math.sqrt(x ** 2 + y ** 2 + z ** 2)
print('Calculée :', round(norme, 2), 'g')
print('strength() :', round(accelerometre.strength(), 2), 'g')
```
:::

---

## Étape 3 : Améliorer

Trois pistes pour faire évoluer le programme de l'étape 2.

### 1. Trouver le bon seuil expérimentalement

La valeur `SEUIL_CHOC = 1.5` est un point de départ : selon l'usage, elle peut être trop sensible ou pas assez. Pour **calibrer** le capteur à partir de mesures réelles, remplacer la boucle `while True:` (à l'intérieur de `try:`) par celle-ci afin d'observer la norme dans la console de l'éditeur :

```python norun
    while True:
        print(f'{accelerometre.strength():.3f} g')
        sleep_ms(100)
```

Relever la valeur affichée dans quatre situations : carte immobile (environ 1 g), léger tapotement, secousse franche, choc fort. Choisir ensuite un `SEUIL_CHOC` situé entre les mouvements à ignorer et l'événement à détecter.

### 2. Détecter la chute libre

Un objet en **chute libre** tombe avec la même accélération que la pesanteur : à l'intérieur, la petite masse du capteur ne s'appuie plus sur aucune paroi et l'accéléromètre indique près de 0 g sur tous les axes. C'est aussi ce qui se produit pour les astronautes en orbite autour de la Terre.

La méthode `accelerometre.is_falling(0.3)` renvoie `True` dès que la norme descend sous 0,3 g. Remplacer la boucle `while True:` du programme principal par ce code, qui vérifie le capteur toutes les 50 ms pour ne pas manquer une chute brève :

```python norun
    while True:
        if accelerometre.is_falling(0.3):
            ecran.clear()
            ecran.title('Alerte')
            ecran.text('CHUTE !', at='CENTER', scale=2)
            ecran.show()
            tone(FREQUENCE_BIP, DUREE_BIP_MS)

        sleep_ms(50)
```

:::info[Tester en toute sécurité]
Pour tester cette détection sans abîmer la carte, la lâcher de faible hauteur (une vingtaine de centimètres) au-dessus d'un coussin épais.
:::

### 3. Transformer la carte en niveau à bulle

Plutôt que trois nombres, l'écran peut afficher une jauge horizontale comme un **niveau à bulle** de menuisier grâce à `ecran.bar()`. On convertit la valeur de l'axe Y (bornée entre `-1` g et `+1` g) en pourcentage entre `0` et `100` : à plat (`0` g), la barre se place au centre (`50`) ; elle se remplit quand la carte penche à droite.

Ajouter la fonction `axe_vers_pourcent()` avant le bloc `try:` du programme principal, puis remplacer la boucle `while True:` :

```python norun
def axe_vers_pourcent(valeur_g):
    valeur_bornee = max(-1.0, min(1.0, valeur_g))
    return int((valeur_bornee + 1.0) * 50)
```

```python norun
    while True:
        x, y, z = accelerometre.read()
        pourcent_y = axe_vers_pourcent(y)

        ecran.clear()
        ecran.title('Inclinaison Y')
        ecran.value(round(y, 2), unit='g')
        ecran.bar(pourcent_y, 100)
        ecran.show()

        sleep_ms(100)
```

---

## Aller plus loin

### Pour comprendre

- **[Accéléromètre (Wikipédia)](https://fr.wikipedia.org/wiki/Acc%C3%A9l%C3%A9rom%C3%A8tre)** : le principe physique des microcapteurs MEMS et leurs usages dans les téléphones, manettes, voitures, drones et montres.
- **[Système microélectromécanique (Wikipédia)](https://fr.wikipedia.org/wiki/Microsyst%C3%A8me_%C3%A9lectrom%C3%A9canique)** : comment sont fabriquées des pièces mécaniques mobiles de quelques micromètres directement sur une puce de silicium.
- **[Norme d'un vecteur (Wikipédia)](https://fr.wikipedia.org/wiki/Norme_(math%C3%A9matiques))** : la quantité calculée par `strength()` est la norme euclidienne du vecteur accélération, utilisée en physique et en mathématiques pour calculer des longueurs et des distances.
- **[Centrale inertielle (Wikipédia)](https://fr.wikipedia.org/wiki/Centrale_%C3%A0_inertie)** : associer un accéléromètre et un gyroscope permet de suivre les déplacements et rotations d'un avion ou d'un sous-marin sans repère extérieur ni GPS.
- **[Sismographe (Wikipédia)](https://fr.wikipedia.org/wiki/Sismographe)** : un capteur de vibrations d'une sensibilité extrême, qui détecte les séismes à des milliers de kilomètres selon un principe physique proche.
- **[Apesanteur (Wikipédia)](https://fr.wikipedia.org/wiki/Apesanteur)** : pourquoi les astronautes flottent alors que la gravité terrestre agit toujours sur eux, en lien direct avec la détection de chute libre.

### Pour s'inspirer

- **[Détecteur de chute libre (Hackster)](https://www.hackster.io/RVLAD/free-fall-detection-using-3-axis-accelerometer-06383e)** : un montage qui mesure le temps de chute d'un objet pour en déduire la hauteur grâce aux lois de Newton.
- **[Wii Remote](https://fr.wikipedia.org/wiki/Wii_Remote)** : la manette qui a popularisé l'accéléromètre auprès du grand public en 2006 grâce à un capteur trois axes intégré.
- **[Podomètre (Wikipédia)](https://fr.wikipedia.org/wiki/Podom%C3%A8tre)** : un appareil qui compte les pas, aujourd'hui en repérant leur motif dans les mesures d'un accéléromètre, comme dans une montre connectée.
- **[Dé numérique](https://makezine.com/projects/electronic-dice-with-arduino/)** : secouer la carte déclenche un tirage aléatoire entre 1 et 6 dès que le mouvement s'arrête.
- **[Robot équilibriste / Segway](https://en.wikipedia.org/wiki/Self-balancing_unicycle)** : maintenir un véhicule en équilibre sur une ou deux roues demande de mesurer sans cesse son inclinaison pour corriger la vitesse des moteurs.

---

_Cette fiche fait partie du projet [I-Novmicro #2 : Action EXAO](/projets/inovmicro-exao). Adaptée du projet [Let's STEAM](/projets/lets-steam) (fiche [`r1as09-accelerometre`](/ressources/lets-steam/r1as09-accelerometre)) sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
