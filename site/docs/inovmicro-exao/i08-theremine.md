---
id: i08-theremine
title: Fabriquer un thérémine
sidebar_label: "8. Fabriquer un thérémine"
sidebar_position: 8
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import EssayerExemple from '@site/src/components/EssayerExemple';

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2rem', marginBottom: '1.5rem'}}>
<div style={{flex: 1}}>
# Fabriquer un thérémine

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--primary">Musique</span>
  <span className="badge badge--primary">Sciences</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--info">Capteur de distance</span>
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
<img src="/img/ressources/inovmicro-exao/i08-theremine/icone.png" alt="Thérémine sur la STeaMi" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />
</div>

---

## De quoi parle-t-on ?

Un robinet qui déclenche l'eau dès que vous passez les mains dessous, une porte automatique qui s'ouvre à votre approche, ou le radar de recul d'une voiture qui accélère ses bips à mesure qu'un obstacle se rapproche : tous ces objets détectent une distance sans aucun contact physique.

Le [thérémine](https://fr.wikipedia.org/wiki/Th%C3%A9r%C3%A9mine) applique cette idée à la musique. Présenté en 1920 par le physicien russe Léon Thérémine puis breveté aux États-Unis en 1928, cet instrument électronique utilise deux antennes pour repérer la position des mains : l'une règle la hauteur du son, l'autre le volume. Sur la STeaMi, un **capteur de distance** (référence VL53L1X) mesure l'éloignement de la main devant la carte, et le **buzzer** joue une note plus ou moins aiguë selon cette mesure.

:::info[Aux origines de la musique électronique]

Quand Léon Thérémine présente son instrument à Moscou en 1920, la radio débute à peine, le synthétiseur n'existe pas encore et tous les instruments se jouent par contact (cordes, touches, souffle). Faire sortir une mélodie d'un boîtier en déplaçant les mains dans le vide semble alors relever du tour de magie.

Son brevet déposé aux États-Unis en 1928 et ses tournées en Europe puis outre-Atlantique font connaître l'instrument. On l'entend dans les bandes-son de films fantastiques des années 1940-1950 (*Spellbound*, *The Day the Earth Stood Still*), puis sur scène avec Led Zeppelin. Dans *Good Vibrations* (1966), les Beach Boys emploient un instrument voisin au son très proche, l'électro-thérémine. Premier instrument joué en concert sans contact physique, le thérémine ouvre la voie aux synthétiseurs, échantillonneurs et contrôleurs gestuels d'aujourd'hui.

:::

---

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de :

- **Situer** le thérémine, présenté en 1920 par Léon Thérémine, dans l'histoire de la musique électronique.
- **Expliquer** comment le capteur VL53L1X mesure une distance par temps de vol et comment le buzzer électromagnétique produit un son.
- **Convertir** une mesure de distance en fréquence sonore à l'aide d'une fonction proportionnelle (`map_val`).
- **Modifier** un programme pour changer la plage musicale, quantifier les notes sur une gamme ou afficher la distance sur l'écran.
- **Transposer** la mesure de distance sans contact à un autre usage, comme un radar de recul ou un indicateur lumineux.

---

## Étape 1 : Construire

Aucun montage n'est nécessaire : le capteur de distance et le buzzer sont déjà soudés sur la STeaMi. Branchez simplement la carte à l'ordinateur avec le câble USB de données pour tester chaque composant.

### Mesurer une distance avec le capteur VL53L1X

Quand vous approchez la main de la carte, le capteur VL53L1X envoie un faisceau laser infrarouge invisible et mesure le temps mis par la lumière pour revenir après réflexion. On appelle ce principe la mesure par **temps de vol** (souvent abrégée en **ToF**, pour *Time of Flight*). À partir de ce temps et de la vitesse de la lumière, le capteur calcule la distance en millimètres.

:::info[Temps de vol lumineux et ultrasons]
Les capteurs à ultrasons mesurent aussi une distance par temps de vol, mais avec des ondes sonores (environ 340 m/s dans l'air). Le VL53L1X utilise la lumière (environ 300 000 km/s), ce qui permet des mesures rapides. Dans cette activité, le programme exploite les distances comprises entre 50 mm et 500 mm.
:::

Avec la bibliothèque `steami`, `capteur.read()` renvoie la distance en millimètres, ou `-1` si aucun obstacle n'est détecté. Lancez cet exemple et déplacez votre main devant la carte pour observer les valeurs :

```python run
from time import sleep_ms
from steami import Distance

capteur = Distance()

for _ in range(10):
    distance = capteur.read()
    print(distance, 'mm')
    sleep_ms(300)
```

### Produire un son continu avec le buzzer

Le buzzer de la STeaMi est soudé au centre de la face arrière de la carte. C'est un **transducteur électromagnétique passif** : une petite bobine attire puis relâche une fine membrane, comme un haut-parleur miniature. Plus les allers-retours par seconde (la **fréquence**, en hertz) sont nombreux, plus la note est aiguë.

La fonction `tone(frequence)` appelée sans durée maintient la note jusqu'à l'appel suivant (qui change sa hauteur sans coupure) ou jusqu'à `no_tone()`, qui coupe le son :

```python run
from time import sleep_ms
from steami import no_tone, tone

tone(440)
sleep_ms(500)
tone(660)
sleep_ms(500)
tone(880)
sleep_ms(500)
no_tone()
```

:::info[Signal PWM et rapport cyclique]
En interne, `tone()` pilote le buzzer par un signal **PWM** (*Pulse Width Modulation*, ou modulation de largeur d'impulsion) qui alterne très vite entre deux états : tension coupée et tension appliquée. La part du temps passé sous tension s'appelle le **rapport cyclique**. À 50 %, le signal est symétrique et fait vibrer la membrane à la fréquence demandée ; à 0 %, la tension reste coupée et le buzzer se tait.
:::

### Convertir une distance en fréquence

La distance utile va de 50 à 500 mm, tandis que la fréquence voulue va de 440 à 880 Hz. La fonction `map_val()` effectue cette conversion proportionnelle (une règle de trois) :

```python run
def map_val(val, in_min, in_max, out_min, out_max):
    """Convertit val de la plage [in_min, in_max] vers [out_min, out_max]."""
    rapport = (val - in_min) / (in_max - in_min)
    return int(out_min + rapport * (out_max - out_min))


for distance in (50, 275, 500):
    print(distance, 'mm ->', map_val(distance, 50, 500, 440, 880), 'Hz')
```

:::info[Fréquences et octave]
Les fréquences 440 Hz et 880 Hz ne sont pas choisies au hasard : 880 = 2 x 440, ce qui correspond exactement à **une octave**, du La 4 au La 5.
:::

---

## Étape 2 : Programmer

Le programme mesure la distance de la main en continu. Quand elle se trouve entre 50 mm et 500 mm, il calcule la fréquence correspondante (entre 440 Hz et 880 Hz) et la joue sur le buzzer ; hors de cette plage, le son est coupé.

Le bouton « Essayer sur la carte » exécute le programme MicroPython dans la mémoire de la carte, sans l'enregistrer ; pour qu'il démarre à chaque allumage, enregistrez-le sur la carte sous le nom `main.py` depuis votre éditeur.

<Tabs groupId="langage" defaultValue="micropython">
<TabItem value="blocs" label="Blocs">

<Blocs sample="inovmicro/i08-theremine" alt="Programme en blocs Vittascience qui définit les bornes de distance (50 à 500 mm) et de fréquence (440 à 880 Hz) ainsi que la fonction map_val. Dans une boucle infinie avec arrêt propre du son, il lit la distance de la main, joue la fréquence correspondante sur le buzzer dans la plage de jeu ou coupe le son en dehors." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/inovmicro/i08-theremine/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/inovmicro/i08-theremine/i08-theremine.ino
```

<EssayerExemple id="inovmicro/i08-theremine" source="sample" />

</TabItem>
</Tabs>

### Fonctionnement du programme

- **Bornes de jeu** : `DIST_MIN` (50 mm), `DIST_MAX` (500 mm), `FREQ_MIN` (440 Hz) et `FREQ_MAX` (880 Hz) fixent les limites de distance et de hauteur de note.
- **Mesure** : `capteur = Distance()` prépare le capteur, puis `distance = capteur.read()` lit la distance à chaque tour de boucle (ou renvoie `-1` si rien n'est détecté, valeur exclue du test suivant).
- **Conversion et son** : si `DIST_MIN <= distance <= DIST_MAX`, `map_val()` calcule `frequence` et `tone(frequence)` met à jour la note sans l'interrompre. Une main proche donne une fréquence basse (son grave vers 440 Hz) ; en l'éloignant, le son monte vers 880 Hz. Hors plage, `no_tone()` coupe le buzzer.
- **Cadence et arrêt propre** : `sleep_ms(30)` espace légèrement les mesures. Le bloc `try: ... finally: no_tone()` coupe le son quand vous arrêtez le programme (Ctrl-C dans l'éditeur), pour éviter qu'une note ne continue à sonner.

En Arduino, le capteur est un objet `SteamiDistance` initialisé par `capteur.begin()` dans `setup()`, la fonction intégrée `map()` remplace `map_val()`, et `tone(SPEAKER, frequence)` et `noTone(SPEAKER)` commandent le buzzer dans `loop()`.

:::info[Du geste au son]

Cette courte boucle transforme un mouvement de la main en son continu, sans corde à pincer ni touche à enfoncer : `capteur.read()` saisit une grandeur physique, `map_val()` la traduit en fréquence musicale et `tone()` la rend audible.

Les constantes `DIST_MIN`, `DIST_MAX`, `FREQ_MIN` et `FREQ_MAX` jouent le rôle de **réglages de jeu** : elles déterminent la sensibilité de l'instrument, à adapter selon vos gestes et votre oreille.

:::

---

## Étape 3 : Améliorer

Trois pistes pour faire évoluer votre instrument.

### 1. Étendre la plage musicale

Modifiez `FREQ_MIN` et `FREQ_MAX` en haut du programme pour couvrir plusieurs octaves. En doublant la fréquence à chaque octave, la plage de 220 Hz à 1760 Hz couvre trois octaves. Le buzzer électromagnétique de la STeaMi résonne vers 2500 Hz : il sonne plus fort autour de cette fréquence et plus faible dans le grave.

```python norun
FREQ_MIN = 220   # Hz : La 3, une octave sous La 4
FREQ_MAX = 1760  # Hz : La 6, une octave au-dessus de La 5
```

### 2. Quantifier les notes

Entre 440 Hz et 880 Hz, il existe une infinité de fréquences. La musique tonale découpe cette octave en douze demi-tons, parmi lesquels une **gamme majeure** retient sept notes (voir la fiche [Composer une mélodie](/ressources/inovmicro-exao/i07-musique) pour le détail sur l'octave).

Pour l'instant, votre thérémine joue en *glissando* continu, comme un violon : le son glisse avec la main et peut tomber entre deux notes. Un piano, au contraire, produit des notes discrètes. **Quantifier** la fréquence revient à arrondir chaque mesure à la note la plus proche de la gamme. Ajoutez `GAMME` et `quantifier()` avant la boucle `while True:`, puis remplacez le calcul de `frequence` dans le bloc `if DIST_MIN <= distance <= DIST_MAX:` :

```python norun
# Gamme de La majeur en Hz (La, Si, Do#, Ré, Mi, Fa#, Sol#, La)
GAMME = [440, 494, 554, 587, 659, 740, 831, 880]


def quantifier(frequence, gamme):
    """Retourne la note de la gamme la plus proche de frequence."""
    return min(gamme, key=lambda note: abs(note - frequence))


# Dans la boucle, à la place du calcul de frequence :
frequence_brute = map_val(distance, DIST_MIN, DIST_MAX, GAMME[0], GAMME[-1])
frequence = quantifier(frequence_brute, GAMME)
tone(frequence)
```

### 3. Afficher la distance sur l'écran

Ce programme complet utilise la classe `Screen` pour afficher la distance mesurée en millimètres (ou `--` hors plage) ainsi qu'une barre de progression. Comme le rafraîchissement de l'écran prend du temps, le programme ne redessine l'affichage que toutes les 100 ms au plus (`AFFICHAGE_MS = 100`, vérifié avec `ticks_ms()` et `ticks_diff()`). Malgré cette précaution, la note suit la main un peu moins vite que dans la version sans écran. Le bouton « Simuler » permet de l'essayer sur une carte affichée dans la page, sans rien brancher.

```python file=.external/micropython-steami-sample/examples/inovmicro/i08-theremine-ecran/main.py simuler consigne="Activer le son, puis bouger le curseur Distance entre 50 et 500 mm : la note change."
```

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '320px'}}>
  <video src="/img/ressources/inovmicro-exao/i08-theremine/theremine-ecran.webm" autoPlay loop muted playsInline aria-label="Vidéo d'une STeaMi V1c. L'écran affiche Distance, puis 60, 200 et 450 mm avec une barre de plus en plus remplie, puis deux tirets et une barre vide quand la main sort de la plage de jeu." style={{width: '100%', height: 'auto'}} />
  <figcaption>La distance de la main et la barre, puis « -- » hors de la plage de jeu.</figcaption>
</figure>

---

## Aller plus loin

### Pour comprendre

- **[Thérémine (Wikipédia)](https://fr.wikipedia.org/wiki/Th%C3%A9r%C3%A9mine)** : histoire de l'instrument présenté en 1920 par Léon Thérémine et breveté en 1928, fonctionnement de ses deux antennes capacitives et place dans la musique électronique.
- **[Temps de vol (Wikipédia)](https://fr.wikipedia.org/wiki/Cam%C3%A9ra_temps_de_vol)** : le principe physique derrière le VL53L1X. Comment mesurer une distance grâce à la vitesse de la lumière, et comment cette technologie est utilisée dans les téléphones (mise au point automatique, déverrouillage facial) et les véhicules autonomes (LIDAR).
- **[Modulation de largeur d'impulsion (Wikipédia)](https://fr.wikipedia.org/wiki/Modulation_de_largeur_d%27impulsion)** : comment un signal numérique à deux états peut produire un son audible, régler la vitesse d'un moteur ou faire varier la luminosité d'une LED.
- **[Électroaimant (Wikipédia)](https://fr.wikipedia.org/wiki/%C3%89lectroaimant)** : le principe physique qui permet au buzzer électromagnétique de la carte de faire vibrer sa membrane.

### Pour s'inspirer

- **[Clara Rockmore](https://fr.wikipedia.org/wiki/Clara_Rockmore)** : violoniste devenue première grande virtuose du thérémine dans les années 1930. Ses concerts ont montré que cet instrument sans contact pouvait interpréter Bach et Tchaïkovski avec expressivité.
- **[Theremin Hero](https://www.thereminhero.com/)** : compositeur contemporain qui mêle thérémine, jeu vidéo rétro et pop électronique.
- **[Capteur de distance à anneau LED (Instructables)](https://www.instructables.com/LED-Ring-Distance-Sensor/)** : un capteur de distance qui pilote un anneau de LED. Le même principe que le thérémine (associer une distance à une sortie), appliqué à la lumière au lieu du son.

---

_Cette fiche fait partie du projet [I-Novmicro #2 : Action EXAO](/projets/inovmicro-exao). Adaptée du projet [Let's STEAM](/projets/lets-steam) (fiche [`r1as08-theremine`](/ressources/lets-steam/r1as08-theremine)) sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
