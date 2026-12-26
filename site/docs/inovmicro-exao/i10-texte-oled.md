---
id: i10-texte-oled
title: Afficher du texte sur l'écran
sidebar_label: "10. Afficher du texte"
sidebar_position: 17
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import EssayerExemple from '@site/src/components/EssayerExemple';

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2rem', marginBottom: '1.5rem'}}>
<div style={{flex: 1}}>
# Afficher du texte sur l'écran

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--warning">MicroPython</span>
  <span className="badge badge--secondary">Vittascience</span>
  <span className="badge badge--secondary">Arduino</span>
  <span className="badge badge--info">Écran</span>
</div>

| Projet | Durée | Difficulté | Âge | Logiciel STeaMi testé |
| --- | --- | --- | --- | --- |
| I-Novmicro #2 | 60 min | Intermédiaire | 11-15 ans | 0.70.0 |

## Matériel

- 1 carte STeaMi
- 1 câble USB de données (micro-USB pour une STeaMi V1a ou V1b, USB-C pour une V1c). Attention : un câble qui ne sert qu'à charger un téléphone ne fonctionnera pas.
- 1 ordinateur avec le navigateur Chrome, Edge ou un autre navigateur basé sur Chromium, pour le bouton « Essayer sur la carte »
- Un éditeur : Thonny (voir la fiche [Thonny : Prise en main de MicroPython](/ressources/inovmicro-exao/t03-decouverte-thonny)) ou tout autre éditeur MicroPython, Vittascience pour les blocs (voir la fiche [Prendre en main la STeaMi sur l'éditeur Vittascience](/ressources/inovmicro-exao/t05-vittascience)), ou l'Arduino IDE avec la [bibliothèque STeaMi](https://wiki.steami.cc/docs/software/arduino/installation)

</div>
<img src="/img/ressources/inovmicro-exao/i10-texte-oled/icone.png" alt="Écran de la STeaMi affichant du texte" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />
</div>

---

## De quoi parle-t-on ?

Un réveil numérique indique l'heure sur une table de chevet. Un thermomètre de salon affiche la température de la pièce. Une montre connectée montre le nombre de pas ou un court message sur un cadran rond. Dans chacun de ces objets, un petit écran rend visibles des informations calculées en interne.

Sur une carte électronique comme la STeaMi, les calculs et les **variables** (les cases mémoire dans lesquelles un programme stocke des valeurs qui peuvent changer) restent invisibles tant qu'on ne les affiche pas. L'écran intégré à la carte permet de suivre en direct la valeur d'un capteur, le résultat d'un calcul ou l'état d'un programme.

Cette activité présente comment composer et afficher du texte sur l'écran de la STeaMi à l'aide du module `steami`.

---

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de :

- **Expliquer** comment l'image est préparée en mémoire tampon (*framebuffer*) avant d'apparaître à l'écran avec `show()`
- **Positionner** du texte à l'écran à l'aide des neuf ancres cardinales (`'N'`, `'S'`, `'CENTER'`...) ou de coordonnées en pixels
- **Hiérarchiser** un affichage avec un titre, un texte agrandi, un sous-titre ou des couleurs
- **Animer** l'écran en boucle pour suivre une position ou l'état d'un bouton
- **Transposer** cette mise en page pour concevoir l'affichage d'un autre projet, comme une station météo ou un compteur de score

---

## Étape 1 : Construire

Sur la STeaMi, l'écran est intégré à la carte : aucun câblage externe n'est nécessaire.

### 1. Brancher la carte

Relier la STeaMi à l'ordinateur avec son câble USB de données (micro-USB pour une V1a ou V1b, USB-C pour une V1c). Le module `steami` est déjà présent dans MicroPython sur la carte : aucune bibliothèque supplémentaire n'est à installer.

### 2. Repérer la géométrie de l'écran

Sur la STeaMi V1c, l'écran est **rond**, en couleur (TFT), et s'inscrit dans un carré de **240 × 240 pixels**. L'origine `(0, 0)` se trouve en haut à gauche du carré, l'axe horizontal va vers la droite et l'axe vertical vers le bas, jusqu'au coin `(239, 239)` en bas à droite. Comme l'écran est circulaire, les quatre coins du carré ne sont pas visibles. Sur les révisions V1a et V1b, l'écran mesure 128 × 128 pixels et affiche en niveaux de gris.

Pour placer du texte sans calculer de coordonnées en pixels, le module `steami` propose **neuf ancres** qui fonctionnent sur toutes les révisions de la carte : les quatre points cardinaux (`'N'`, `'S'`, `'E'`, `'W'`), les quatre diagonales (`'NE'`, `'NW'`, `'SE'`, `'SW'`) et le centre (`'CENTER'`).

<figure style={{textAlign: 'center', margin: '1.5rem auto'}}>
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 260" width="280" height="280" role="img" aria-label="Schéma des neuf ancres dans l'écran rond 240 par 240 pixels">
    <rect x="30" y="30" width="200" height="200" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.55" />
    <circle cx="130" cy="130" r="100" fill="none" stroke="currentColor" strokeWidth="1.8" />
    <line x1="30" y1="130" x2="230" y2="130" stroke="currentColor" strokeWidth="0.6" strokeDasharray="3 3" opacity="0.25" />
    <line x1="130" y1="30" x2="130" y2="230" stroke="currentColor" strokeWidth="0.6" strokeDasharray="3 3" opacity="0.25" />
    <circle cx="30" cy="30" r="2.5" fill="currentColor" />
    <text x="30" y="21" textAnchor="start" fontFamily="monospace" fontSize="10" fill="currentColor">(0, 0)</text>
    <circle cx="230" cy="230" r="2.5" fill="currentColor" />
    <text x="230" y="247" textAnchor="end" fontFamily="monospace" fontSize="10" fill="currentColor">(239, 239)</text>
    <text x="130" y="50" textAnchor="middle" fontFamily="monospace" fontSize="11" fontWeight="bold" fill="currentColor">'N'</text>
    <text x="130" y="218" textAnchor="middle" fontFamily="monospace" fontSize="11" fontWeight="bold" fill="currentColor">'S'</text>
    <text x="52" y="134" textAnchor="middle" fontFamily="monospace" fontSize="11" fontWeight="bold" fill="currentColor">'W'</text>
    <text x="208" y="134" textAnchor="middle" fontFamily="monospace" fontSize="11" fontWeight="bold" fill="currentColor">'E'</text>
    <text x="83" y="83" textAnchor="middle" fontFamily="monospace" fontSize="10" fill="currentColor">'NW'</text>
    <text x="177" y="83" textAnchor="middle" fontFamily="monospace" fontSize="10" fill="currentColor">'NE'</text>
    <text x="83" y="184" textAnchor="middle" fontFamily="monospace" fontSize="10" fill="currentColor">'SW'</text>
    <text x="177" y="184" textAnchor="middle" fontFamily="monospace" fontSize="10" fill="currentColor">'SE'</text>
    <text x="130" y="134" textAnchor="middle" fontFamily="monospace" fontSize="11" fontWeight="bold" fill="currentColor">'CENTER'</text>
  </svg>
  <figcaption style={{fontStyle: 'italic', marginTop: '0.5rem'}}>
    L'écran rond de la STeaMi V1c inscrit dans son repère 240 × 240 pixels, avec les neuf ancres utilisables dans <code>ecran.text(texte, at=...)</code>.
  </figcaption>
</figure>

| Ancre | Position à l'écran |
| --- | --- |
| `'N'` / `'S'` | Haut / bas de l'écran, centré horizontalement |
| `'E'` / `'W'` | Droite / gauche, centré verticalement |
| `'NE'`, `'NW'`, `'SE'`, `'SW'` | Diagonales, dans la zone visible |
| `'CENTER'` | Centre de l'écran |
| `(x, y)` | Coordonnées exactes en pixels (origine en haut à gauche) |

Avec `at='N'`, le texte est centré en haut ; avec `at='E'`, il est aligné à droite et centré verticalement ; avec `at='CENTER'`, il est centré dans les deux directions. On évite ainsi d'avoir à mesurer la largeur du texte pour l'aligner.

---

## Étape 2 : Programmer

Ce programme prépare une image unique en mémoire : le titre « Hello World » en haut, un cœur `<3` au centre et une ligne de tirets en bas. Il l'envoie ensuite d'un seul coup vers l'écran. Sans boucle, l'affichage reste fixe jusqu'au programme suivant.

Dans l'onglet MicroPython, le bouton « Simuler » lance le programme sur une carte affichée dans la page, sans rien brancher. Le bouton « Essayer sur la carte » exécute le programme MicroPython dans la mémoire de la carte, sans l'enregistrer ; pour qu'il démarre à chaque allumage, l'enregistrer sur la carte sous le nom `main.py` depuis l'éditeur.

<Tabs groupId="langage" defaultValue="micropython">
<TabItem value="blocs" label="Blocs">

<Blocs sample="inovmicro/i10-texte-ecran" alt="Programme en blocs Vittascience qui initialise l'écran, efface l'affichage, place le titre Hello World en haut, le symbole <3 au centre et une ligne de tirets en bas, puis actualise l'écran." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/inovmicro/i10-texte-ecran/main.py simuler consigne="Regarder l'écran : un titre, un cœur et une ligne de tirets."
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/inovmicro/i10-texte-ecran/i10-texte-ecran.ino
```

<EssayerExemple id="inovmicro/i10-texte-ecran" source="sample" />

</TabItem>
</Tabs>

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '280px'}}>
  <img src="/img/ressources/inovmicro-exao/i10-texte-oled/i10-texte.png" alt="Écran rond de la STeaMi V1c : Hello World en haut, un cœur écrit avec les caractères inférieur et 3 au centre, une ligne de tirets en bas" style={{width: '100%', height: 'auto'}} />
  <figcaption>Ce qu'affiche une STeaMi V1c.</figcaption>
</figure>

### Fonctionnement du programme

- `from steami import Screen` importe la classe qui pilote l'écran intégré.
- `ecran = Screen()` puis `ecran.begin()` initialisent l'écran, quelle que soit la révision de la carte.
- `ecran.clear()` efface l'image en préparation pour repartir sur un fond noir.
- `ecran.title('Hello World')` place un titre centré en haut. Le raccourci `ecran.subtitle('...')` permet de même d'afficher un sous-titre en bas.
- `ecran.text('<3', at='CENTER')` et `ecran.text('------------', at='S')` placent du texte à l'ancre choisie. Cette fonction accepte aussi les arguments optionnels `scale` (facteur d'agrandissement) et `color` (en important `GREEN`, `RED`, `YELLOW` ou `BLUE` depuis `steami_screen`). Sur la STeaMi V1c, l'écran affiche ces couleurs ; sur les V1a et V1b, elles deviennent des niveaux de gris.
- `ecran.show()` transfère enfin l'image préparée vers l'écran.

En Arduino, les mêmes appels se trouvent dans `setup()` avec un objet `SteamiScreen ecran;` et les ancres `SteamiAt::CENTER` et `SteamiAt::S`, tandis que `loop()` reste vide.

:::info[Étape indispensable : `ecran.show()`]

On peut imaginer l'écran de la STeaMi comme un tableau noir caché derrière un rideau. Les fonctions `ecran.clear()`, `ecran.title()` et `ecran.text()` dessinent sur ce tableau, mais rien ne change à l'écran tant qu'on n'a pas appelé `ecran.show()`. À ce moment, le rideau s'ouvre et toute l'image apparaît d'un coup.

Cette zone de mémoire dans laquelle on prépare l'image avant de l'envoyer à l'écran s'appelle un **tampon d'image** (ou *framebuffer* en anglais).
:::

---

## Étape 3 : Améliorer

Quatre défis, à réaliser dans l'ordre en partant du programme de l'étape 2.

### Défi 1 : Afficher le cœur en grand

<img src="/img/ressources/inovmicro-exao/i10-texte-oled/08-icone-defi-1-coeur.png" alt="Icône agrandissement" style={{float: 'right', width: '80px', height: '80px', marginLeft: '1rem', marginBottom: '0.5rem'}} />

La fonction `ecran.text()` accepte un paramètre `scale` qui agrandit le texte : avec `scale=3`, chaque pixel d'un caractère devient un carré de 3 × 3 pixels. Dans le programme de l'étape 2, remplacer la ligne du cœur par `ecran.text('<3', at='CENTER', scale=3)`. Jusqu'à quelle valeur de `scale` le texte tient-il encore dans l'écran ? Vous pouvez aussi colorer le cœur en ajoutant `from steami_screen import RED` en haut du programme puis `color=RED` dans `ecran.text()`.

### Défi 2 : Animation à La Linea

<img src="/img/ressources/inovmicro-exao/i10-texte-oled/09-icone-defi-2-linea.png" alt="Icône La Linea" style={{float: 'right', width: '80px', height: '80px', marginLeft: '1rem', marginBottom: '0.5rem'}} />

À l'aide d'une boucle `while True`, faire avancer de gauche à droite un personnage minimaliste formé des caractères `|_`. On utilise `ecran.width` pour revenir au bord gauche quelle que soit la taille de l'écran et `ecran.center[1]` pour placer le personnage au milieu en hauteur. Ne pas oublier `ecran.clear()` au début de chaque image pour effacer la position précédente.

```python norun
from time import sleep_ms
from steami import Screen

ecran = Screen()
ecran.begin()

x = 0
y = ecran.center[1]
while True:
    ecran.clear()
    ecran.text('|_', at=(x, y))
    ecran.show()
    x = (x + 4) % ecran.width
    sleep_ms(100)
```

### Défi 3 : État du bouton A

<img src="/img/ressources/inovmicro-exao/i10-texte-oled/10-icone-defi-3-bouton.png" alt="Icône bouton" style={{float: 'right', width: '80px', height: '80px', marginLeft: '1rem', marginBottom: '0.5rem'}} />

Afficher en temps réel si le bouton A de la STeaMi est pressé ou non, par exemple avec `ecran.title('A : ON')` ou `ecran.title('A : OFF')`. Pour lire le bouton, importer `Buttons` depuis `steami`, créer `boutons = Buttons()`, appeler `boutons.begin()`, puis tester `boutons.is_pressed('A')` dans une boucle `while True`.

Que se passe-t-il si l'on met une pause longue (`sleep_ms(1000)`) dans la boucle ? Comment rendre l'affichage plus réactif ? *(Indice : raccourcir le délai entre deux lectures.)*

### Défi 4 : Tableau de bord capteurs

<img src="/img/ressources/inovmicro-exao/i10-texte-oled/11-icone-defi-4-dashboard.png" alt="Icône tableau de bord" style={{float: 'right', width: '80px', height: '80px', marginLeft: '1rem', marginBottom: '0.5rem'}} />

Afficher simultanément plusieurs valeurs en répartissant les textes sur l'écran uniquement avec les ancres (`'NW'`, `'NE'`, `'W'`, `'E'`, `'S'`). Le programme ci-dessous anime d'abord des valeurs simulées pour mettre au point la mise en page.

```python norun
from math import sin
from time import sleep_ms
from steami import Screen

ecran = Screen()
ecran.begin()

t = 0
while True:
    # Valeurs simulées, à remplacer ensuite par les mesures réelles
    temp = 22 + 3 * sin(t / 5)
    humi = 50 + 10 * sin(t / 7)
    accel_z = sin(t / 3)

    ecran.clear()
    ecran.title('Capteurs')
    ecran.text(f'T:{temp:.1f}°C', at='W')
    ecran.text(f'H:{humi:.0f}%', at='E')
    ecran.text(f'Z:{accel_z:+.2f} g', at='S')
    ecran.show()

    t += 1
    sleep_ms(500)
```

Une fois la mise en page validée, remplacer les valeurs simulées par les vraies mesures des capteurs intégrés à la STeaMi : `Temperature` (`read()` en °C), `Humidity` (`from steami import Humidity`, `read()` en %) et `Accelerometer` (`x, y, z = accelerometre.read()` en g), chacun initialisé avec `.begin()`.

---

## Aller plus loin

### Pour comprendre

- **[OLED (Wikipédia)](https://fr.wikipedia.org/wiki/Diode_%C3%A9lectroluminescente_organique)** : la technologie d'écran utilisée sur les STeaMi V1a et V1b (la V1c dispose d'un écran TFT en couleur). Chaque pixel y émet sa propre lumière, sans rétroéclairage, ce qui donne des noirs profonds et une faible consommation lorsque peu de pixels sont allumés.
- **[Pixel art (Wikipédia)](https://fr.wikipedia.org/wiki/Pixel_art)** : histoire et esthétique du dessin en pixels, des premiers jeux vidéo aux installations contemporaines.
- **[Mémoire d'image (Wikipédia)](https://fr.wikipedia.org/wiki/M%C3%A9moire_d%27image)** : la mémoire tampon (*framebuffer*) dans laquelle une image est préparée avant d'être envoyée à l'écran, utilisée dans les processeurs graphiques comme dans les navigateurs web.

### Pour s'inspirer

- **[Jenny Holzer, Survival Series (Centre Pompidou)](https://www.centrepompidou.fr/fr/ressources/oeuvre/c888Bex)** : depuis Times Square en 1982, l'artiste crée des œuvres composées de messages lumineux qui interrogent la société, programmés pour défiler sur des panneaux LED.
- **[Pixel Revival : quand l'esthétique 8-bit redéfinit les codes du design graphique (Étapes)](https://www.etapes.com/2025/04/18/pixel-revival-quand-lesthetique-8-bit-redefinit-les-codes-du-design-graphique/)** : comment la contrainte du pixel, autrefois subie, est devenue une esthétique revendiquée dans le design contemporain.
- **[Susan Kare et les icônes du Macintosh (Wikipédia)](https://fr.wikipedia.org/wiki/Susan_Kare)** : la graphiste qui a dessiné les premières icônes du Macintosh en 1984 sur une grille de 16 × 16 pixels.

---

_Cette fiche fait partie du projet [I-Novmicro #2 : Action EXAO](/projets/inovmicro-exao). Adaptée du projet [Let's STEAM](/projets/lets-steam) (fiche [`r1as10-ecran-oled`](/ressources/lets-steam/r1as10-ecran-oled)) sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr). Informations basées sur la [documentation officielle STeaMi](https://wiki.steami.cc/)._
