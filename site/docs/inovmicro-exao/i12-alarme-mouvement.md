---
id: i12-alarme-mouvement
title: Créer une alarme de mouvement
sidebar_label: "12. Alarme de mouvement"
sidebar_position: 12
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import EssayerExemple from '@site/src/components/EssayerExemple';

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2rem', marginBottom: '1.5rem'}}>

<div style={{flex: 1}}>

# Créer une alarme de mouvement

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--primary">Sciences</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--info">Accéléromètre</span>
  <span className="badge badge--info">Proximité</span>
  <span className="badge badge--warning">MicroPython</span>
  <span className="badge badge--secondary">Vittascience</span>
  <span className="badge badge--secondary">Arduino</span>
</div>

| Projet        | Durée  | Difficulté | Âge       | Logiciel STeaMi testé |
| ------------- | ------ | ---------- | --------- | --------------------- |
| I-Novmicro #2 | 10 min | Débutant   | 11-99 ans | 0.70.0                |

## Matériel et Montage

- 1 carte STeaMi
- 1 câble USB de données (micro-USB pour une STeaMi V1a ou V1b, USB-C pour une V1c). Attention : un câble qui ne sert qu'à charger un téléphone ne fonctionnera pas.
- 1 ordinateur avec le navigateur Chrome, Edge ou un autre navigateur basé sur Chromium, pour le bouton « Essayer sur la carte »
- Un éditeur : Thonny (voir la fiche [Thonny : Prise en main de MicroPython](/ressources/inovmicro-exao/t03-decouverte-thonny)) ou tout autre éditeur MicroPython, Vittascience pour les blocs (voir la fiche [Prendre en main la STeaMi sur l'éditeur Vittascience](/ressources/inovmicro-exao/t05-vittascience)), ou l'Arduino IDE avec la [bibliothèque STeaMi](https://wiki.steami.cc/docs/software/arduino/installation)

</div>

<img src="/img/ressources/inovmicro-exao/i12-alarme-mouvement/icone.svg" alt="Alarme de mouvement" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

## De quoi parle-t-on ?

Une porte de garage s'ouvre dès qu'une voiture approche. Un escalier mécanique se met en marche au moment où un passant s'avance. La sirène d'un commerce retentit la nuit dès qu'une silhouette traverse la pièce. Dans chaque situation, un **capteur de mouvement** a repéré un changement et déclenché une action.

La STeaMi intègre deux capteurs capables de détecter un mouvement de deux manières complémentaires :

- **L'accéléromètre** mesure les accélérations subies par la carte. Il repère si quelqu'un soulève, déplace ou secoue la STeaMi.
- **Le capteur de proximité** repère un objet qui s'approche devant la face avant de la carte, comme une main qui passe à courte distance.

Dans cette activité, vous allez combiner ces deux capteurs pour réaliser une alarme à double surveillance : la carte sonne si on la déplace ou si un objet s'approche à moins de 20 cm. Le bouton **MENU** permet d'armer ou de désarmer l'alarme, comme sur un boîtier d'alarme domestique.

:::info[Capteurs intégrés, rien à câbler]
L'accéléromètre et le capteur de proximité sont déjà soudés sur la STeaMi. Aucun branchement extérieur n'est nécessaire : le programme les interroge directement. Consultez les fiches [Fabriquer un thérémine](/ressources/inovmicro-exao/i08-theremine) et [Mesurer l'inclinaison avec l'accéléromètre](/ressources/inovmicro-exao/i09-inclinaison-accelerometre) pour explorer chaque capteur séparément.
:::

---

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de :

- **Expliquer** comment fonctionne une alarme de mouvement et citer des objets du quotidien qui reposent sur ce principe.
- **Combiner** deux capteurs complémentaires (accéléromètre et capteur de proximité) dans un même programme.
- **Détecter** une variation entre deux mesures successives plutôt qu'un seuil fixe sur une mesure isolée.
- **Utiliser** un bouton poussoir et une variable booléenne (`True`/`False`) pour basculer entre deux états (alarme armée ou désarmée).
- **Transposer** cette logique à d'autres usages : antivol pour sac, avertisseur d'ouverture de tiroir ou détecteur de chute.

---

## Étape 1 : Construire

Les deux capteurs et le buzzer sont intégrés à la STeaMi : la construction consiste uniquement à les repérer et à brancher la carte.

### Repérer les deux capteurs sur la STeaMi

- **L'accéléromètre** se trouve sur la **face arrière** de la carte (du côté opposé à l'écran). Il mesure les accélérations sur trois axes : la pesanteur quand la carte reste immobile, et les mouvements dès qu'elle est déplacée ou inclinée.
- **Le capteur de proximité** se trouve sur la **face avant**, à côté de l'écran. Il détecte la présence d'un objet placé devant la carte.

<div style={{display: 'flex', flexDirection: 'row', gap: '1rem', justifyContent: 'center', alignItems: 'flex-start', marginBottom: '1rem', flexWrap: 'wrap'}}>
    <figure style={{textAlign: 'center', margin: '0', flex: '1', minWidth: '200px'}}>
        <img
            src="/img/ressources/inovmicro-exao/i12-alarme-mouvement/accelerometre.png"
            alt="Emplacement de l'accéléromètre sur la face arrière de la STeaMi"
            style={{maxWidth: '450px', width: '100%', height: 'auto', borderRadius: '8px', border: '1px solid #eee', boxShadow: '0 2px 8px rgba(0,0,0,0.05)'}}
        />
        <figcaption style={{fontStyle: 'italic', marginTop: '0.5rem'}}>
            L'accéléromètre sur la face arrière de la STeaMi.
        </figcaption>
    </figure>
    <figure style={{textAlign: 'center', margin: '0', flex: '1', minWidth: '200px'}}>
        <img
            src="/img/ressources/inovmicro-exao/i12-alarme-mouvement/mouvement.png"
            alt="Emplacement du capteur de proximité sur la face avant de la STeaMi"
            style={{maxWidth: '450px', width: '100%', height: 'auto', borderRadius: '8px', border: '1px solid #eee', boxShadow: '0 2px 8px rgba(0,0,0,0.05)'}}
        />
        <figcaption style={{fontStyle: 'italic', marginTop: '0.5rem'}}>
            Le capteur de proximité sur la face avant de la STeaMi.
        </figcaption>
    </figure>
</div>

### Le bouton MENU et le branchement

En plus des boutons **A** et **B**, la STeaMi dispose d'un bouton **MENU**. Il sert ici d'interrupteur logique : un appui arme l'alarme, un nouvel appui la désarme.

Reliez la STeaMi à l'ordinateur avec un câble USB de données. Vous pourrez ensuite tester le programme directement depuis cette page ou l'ouvrir dans votre éditeur.

---

## Étape 2 : Programmer

Le programme attend un appui sur le bouton **MENU** pour armer ou désarmer l'alarme, puis marque une pause d'une seconde pour vous laisser retirer la main. Une fois l'alarme armée, il surveille la carte toutes les 200 ms : si un objet se trouve à moins de 200 mm devant la face avant ou si l'accélération varie de plus de 0,3 g entre deux mesures, le buzzer sonne et la console indique la raison du déclenchement.

### Composants utilisés

| Composant                               | Nom dans le programme | Rôle                                                  |
| --------------------------------------- | --------------------- | ----------------------------------------------------- |
| Accéléromètre                           | `accelerometre`       | Mesure les variations d'accélération sur trois axes   |
| Capteur de proximité                    | `proximite`           | Détecte un objet à moins de 200 mm devant la carte    |
| Bouton MENU                             | `boutons`             | Arme ou désarme l'alarme à chaque appui               |
| Buzzer (transducteur électromagnétique) | `tone` et `no_tone`   | Émet le signal sonore d'alerte puis le coupe à l'arrêt |

### Programme

Dans l'onglet MicroPython, le bouton « Simuler » lance le programme sur une carte affichée dans la page, sans rien brancher. Le bouton « Essayer sur la carte » exécute le programme MicroPython dans la mémoire de la carte, sans l'enregistrer ; pour qu'il démarre à chaque allumage, enregistrez-le sur la carte sous le nom `main.py` depuis votre éditeur.

<Tabs groupId="langage" defaultValue="micropython">
<TabItem value="blocs" label="Blocs">

<Blocs sample="inovmicro/i12-alarme-mouvement" alt="Programme en blocs définissant la fonction sonner_alarme, puis répétant dans une boucle infinie le basculement de l'alarme avec le bouton MENU suivi d'une pause de 1000 ms, le calcul de la variation d'accélération sur les trois axes et le déclenchement de l'alarme en cas de présence à moins de 200 mm ou de mouvement supérieur à 0,3 g." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/inovmicro/i12-alarme-mouvement/main.py simuler consigne="Appuyer sur MENU pour armer l'alarme, attendre une seconde, puis baisser Distance sous 200 mm."
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/inovmicro/i12-alarme-mouvement/i12-alarme-mouvement.ino
```

<EssayerExemple id="inovmicro/i12-alarme-mouvement" source="sample" />

</TabItem>
</Tabs>

Une fois le programme lancé, appuyez sur **MENU** pour armer l'alarme, retirez la main, puis testez-la en approchant la main devant l'écran ou en bougeant la carte.

### Fonctionnement du programme

Le programme MicroPython s'organise en trois étapes :

- **Réglages et initialisation** : les constantes en haut du fichier fixent les seuils (`DISTANCE_ALERTE = 200` mm, `SEUIL_MOUVEMENT = 0.3` g), le son (`FREQUENCE_ALARME = 2000` Hz pendant `DUREE_ALARME_MS = 500` ms) et les temps d'attente (`DELAI_ARMEMENT_MS = 1000` ms, `PAUSE_MS = 200` ms). Les objets `accelerometre`, `boutons` et `proximite` sont créés puis démarrés avec `.begin()`.
- **Fonction `sonner_alarme(raison)`** : affiche la cause de l'alerte dans la console (`print(raison)`), lance une note avec `tone(FREQUENCE_ALARME, DUREE_ALARME_MS)`, puis attend la fin du bip avec `sleep_ms(DUREE_ALARME_MS)` car `tone` rend la main immédiatement.
- **Boucle de surveillance (`try ... finally`)** :
  - `boutons.was_pressed('MENU')` détecte un appui unique, inverse la variable booléenne `alarme_armee`, remet `premiere_mesure = True`, affiche l'état dans la console et attend une seconde (`sleep_ms(DELAI_ARMEMENT_MS)`).
  - `x, y, z = accelerometre.read()` relève l'accélération en g sur les trois axes. Si `premiere_mesure` vaut `True`, cette mesure sert uniquement de référence (`variation = 0.0`). Aux tours suivants, `variation` additionne les écarts absolus sur chaque axe par rapport à `x_avant`, `y_avant` et `z_avant`.
  - Quand `alarme_armee` vaut `True`, le programme appelle `proximite.is_near(DISTANCE_ALERTE)` (qui renvoie `False` s'il n'y a aucun objet devant la carte) puis vérifie `variation > SEUIL_MOUVEMENT`. En cas d'alerte, `sonner_alarme` précise `'Présence détectée !'` ou `'Mouvement détecté !'`.
  - Le bloc `finally: no_tone()` coupe le buzzer proprement lorsque vous arrêtez le programme (Ctrl-C dans l'éditeur).

En Arduino, l'initialisation est placée dans `setup()` (avec `Serial.begin(115200)` pour la console série), la boucle dans `loop()`, `accelerometre.read()` renvoie une structure `SteamiVector` (`mesure.x`, `mesure.y`, `mesure.z`) et `tone()` prend la broche `SPEAKER` en premier argument.

:::info[Pourquoi comparer deux mesures plutôt qu'un seuil sur la norme ?]
Même lorsque la STeaMi est parfaitement immobile sur une table, la pesanteur s'exerce en permanence sur l'accéléromètre : la norme de l'accélération vaut toujours environ 1 g. De plus, si l'on incline lentement la carte, la répartition sur les trois axes (`x`, `y`, `z`) change alors que la norme totale reste proche de 1 g.

Comparer deux mesures consécutives axe par axe permet d'ignorer la pesanteur constante tout en repérant aussi bien un déplacement brusque qu'une rotation. Un sismographe fonctionne de la même façon : il enregistre les variations par rapport à l'état précédent plutôt que la position du sol.
:::

:::info[Éviter les fausses alarmes à l'armement]
Trois précautions rendent l'alarme fiable au moment où vous appuyez sur **MENU** :

- `boutons.was_pressed('MENU')` ne compte un appui qu'une seule fois, même si le contact électrique rebondit brièvement ou si votre doigt reste appuyé.
- La pause `sleep_ms(DELAI_ARMEMENT_MS)` laisse une seconde pour retirer votre main devant le capteur de proximité.
- La variable `premiere_mesure` ignore la première lecture de l'accéléromètre juste après l'armement afin d'en faire la nouvelle référence.

Enfin, lorsqu'aucun objet ne se trouve devant la face avant, `proximite.is_near(DISTANCE_ALERTE)` répond `False` : aucune fausse alarme ne se déclenche dans le vide.
:::

---

## Étape 3 : Améliorer

Quatre pistes pour faire évoluer le programme.

### 1. Détecter une secousse franche avec `is_shaken`

En plus de la variation entre deux mesures, l'accéléromètre propose la méthode `is_shaken(1.5)` pour repérer un choc ou une secousse franche (seuil en g). Vous pouvez l'ajouter comme troisième condition dans le bloc `if alarme_armee:` :

```python norun
        if alarme_armee:
            if proximite.is_near(DISTANCE_ALERTE):
                sonner_alarme('Présence détectée !')
            elif accelerometre.is_shaken(1.5):
                sonner_alarme('Secousse détectée !')
            elif variation > SEUIL_MOUVEMENT:
                sonner_alarme('Mouvement détecté !')
```

Vous pouvez aussi remplacer le test sur `variation` par `accelerometre.is_shaken(1.5)` si vous souhaitez une alarme moins sensible aux petits déplacements.

### 2. Allonger le délai d'armement avec un compte à rebours

Le programme attend actuellement une seconde après l'appui sur **MENU**. Sur une alarme de maison, un délai de plusieurs secondes laisse le temps de quitter la pièce. Remplacez le bloc `if alarme_armee:` situé dans `if boutons.was_pressed('MENU'):` par un compte à rebours sonore de 5 secondes :

```python norun
            if alarme_armee:
                print('Armement dans 5 secondes...')
                for seconde in range(5, 0, -1):
                    print(seconde)
                    tone(880, 100)
                    sleep_ms(1000)
                print('Alarme ARMÉE')
            else:
                print('Alarme DÉSARMÉE')
                sleep_ms(DELAI_ARMEMENT_MS)
```

### 3. Ajouter une alerte visuelle avec la LED

Faire clignoter la LED multicolore de la STeaMi en rouge pendant l'alarme complète le signal sonore et rend l'alerte perceptible par les personnes sourdes ou malentendantes. Voir la fiche [Faire clignoter une LED](/ressources/inovmicro-exao/i01-led). Ajoutez `Led` aux importations, créez l'objet `led` et complétez `sonner_alarme` (pensez aussi à ajouter `led.off()` dans le bloc `finally:`) :

```python norun
from steami import Accelerometer, Buttons, Led, Proximity, no_tone, tone

led = Led()


def sonner_alarme(raison):
    print(raison)
    led.on(Led.RED)
    tone(FREQUENCE_ALARME, DUREE_ALARME_MS)
    sleep_ms(DUREE_ALARME_MS)
    led.off(Led.RED)
```

### 4. Afficher l'état sur l'écran

Pour ne plus dépendre de la console, affichez l'état de l'alarme en grand sur l'écran : « ARMÉE » en rouge ou « DÉSARMÉE » en vert. Voir la fiche [Afficher du texte sur l'écran](/ressources/inovmicro-exao/i10-texte-oled). Ajoutez cette fonction puis appelez `afficher_etat(alarme_armee)` au démarrage et après chaque appui sur **MENU** :

```python norun
from steami import Screen
from steami_screen import GREEN, RED

ecran = Screen()
ecran.begin()


def afficher_etat(armee):
    ecran.clear()
    ecran.title('Alarme')
    if armee:
        ecran.text('ARMÉE', at='CENTER', scale=2, color=RED)
    else:
        ecran.text('DÉSARMÉE', at='CENTER', scale=2, color=GREEN)
    ecran.show()
```

---

## Aller plus loin

### Pour comprendre

- **[Détection de mouvement (Wikipédia)](https://fr.wikipedia.org/wiki/D%C3%A9tecteur_de_mouvement)** : les différentes technologies employées pour détecter un mouvement (infrarouge passif, micro-ondes, ultrasons, analyse d'image) et leurs limites respectives.
- **[Filtrer les rebonds d'un bouton (documentation Arduino, en anglais)](https://docs.arduino.cc/built-in-examples/digital/Debounce/)** : pourquoi un bouton mécanique produit plusieurs impulsions brèves lors d'un seul appui, un phénomène que `was_pressed()` filtre automatiquement sur la STeaMi.
- **[Système d'alarme (Wikipédia)](https://fr.wikipedia.org/wiki/Syst%C3%A8me_d%27alarme)** : architecture générale d'une alarme complète (capteurs, centrale, sirène, transmission), dont cette activité reproduit les principes de base sur une seule carte.

### Pour s'inspirer

- **[Système d'alarme domestique avec Raspberry Pi (Hackster.io)](https://www.hackster.io/news/build-your-own-home-security-system-with-a-raspberry-pi-d76db17a51d3)** : un système complet avec notifications sur téléphone (en anglais), fondé sur la même logique de détection.
- **[Capteur de chute pour personne âgée (Hackster.io)](https://www.hackster.io/iotpush/wearable-fall-detection-iot-d23a1d)** : un dispositif porté (en anglais) qui applique la détection de variation accélérométrique au repérage d'une chute brutale.

---

_Cette fiche fait partie du projet [I-Novmicro #2 : Action EXAO](/projets/inovmicro-exao). Adaptée du projet [Let's STEAM](/projets/lets-steam) (fiche [`r1as12-detecteur-mouvement`](/ressources/lets-steam/r1as12-detecteur-mouvement)) sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._
