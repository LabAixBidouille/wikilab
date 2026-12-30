---
id: r1as09-accelerometre
title: "Mesurer l'inclinaison avec l'accéléromètre"
sidebar_label: "Mesurer l'inclinaison avec l'accéléromètre"
sidebar_position: 9
---

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem', marginBottom: '1.5rem'}}>

<div style={{flex: 1}}>

# Mesurer l'inclinaison avec l'accéléromètre

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--primary">Sciences</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--info">Accéléromètre</span>
  <span className="badge badge--info">LED</span>
  <span className="badge badge--info">Écran</span>
  <span className="badge badge--warning">MakeCode</span>
</div>

| Projet | Durée | Difficulté | Âge |
|---|---|---|---|
| Let's STEAM | 30 minutes | Avancé | 11-15 ans |

## Matériel

- 1 carte programmable STeaMi
- 1 câble USB-C qui transporte les données
- 1 ordinateur avec Chrome ou Edge
- Aucun montage : le capteur et la LED sont sur la carte

## Prérequis

- [Faire clignoter une LED](/ressources/lets-steam/r1as01-led)
- [Utiliser des boutons-poussoirs](/ressources/lets-steam/r1as03-boutons)

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.5rem'}}>
<PdfLink href="https://makecode.steami.cc/docs/static/letssteam/LS_R1AS09_Tilt_FR_STeaMi.pdf">Télécharger en PDF</PdfLink>
<PdfLink href="https://www.canva.com/design/DAHfJTeV4Mg/5sSc_yVucK04G2nfrF4JTw/view?mode=preview" color="#7d2ae8">Modifier dans Canva</PdfLink>
</div>

Le bouton Canva ouvre un modèle : chaque enseignant·e modifie sa propre copie, avec un compte Canva.

</div>

<img src="/img/ressources/lets-steam/r1as09-accelerometre/icone.png" alt="Les deux batteurs et la bille d'un flipper" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

:::info[Fiche mise à jour pour la carte STeaMi]

Cette fiche est la mise à jour, pour la carte **STeaMi**, de la fiche historique du projet Let's STEAM. La première version utilisait la carte STM32 IoT Node, dont l'éditeur MakeCode va être arrêté. Les programmes se créent maintenant sur [makecode.steami.cc](https://makecode.steami.cc/).

:::

:::info[Version STeaMi / MicroPython]

Cette activité existe aussi en **MicroPython**, pour la même carte, dans le projet I-Novmicro : [Mesurer l'inclinaison avec l'accéléromètre](/ressources/inovmicro-exao/i09-inclinaison-accelerometre).

:::

## De quoi parle-t-on ?

Au flipper, certains joueurs poussent la machine pour sauver la bille. Un capteur surveille : au premier coup trop fort, l'écran affiche « TILT » et la partie s'arrête. Un téléphone, lui, sait dans quel sens on le tient et fait tourner l'image.

La carte STeaMi peut jouer ces deux rôles grâce à son **accéléromètre**. Ce capteur mesure les secousses, et aussi la pesanteur qui attire tout vers le sol. La LED montrera d'abord dans quel sens la carte est posée. Vous fabriquerez ensuite l'anti-triche du flipper.

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de...

- **Lire** l'accélération sur chacun des trois axes de la carte
- **Expliquer** pourquoi une carte immobile mesure 1 g
- **Détecter** une secousse et une chute libre
- **Régler** un seuil par des essais
- **Imaginer** un jeu ou un objet qui réagit au mouvement

---

## Étape 1 - Construire

### 1. Repérer le capteur et la LED

Pas de montage : tout est déjà sur la carte STeaMi. L'accéléromètre (1) est une puce de 3 mm, au dos de la carte. La LED (2) est sur la face avant, sous l'écran. Elle peut prendre plusieurs couleurs.

<img src="/img/ressources/lets-steam/r1as09-accelerometre/carte.webp" alt="1 accéléromètre, au dos de la carte, 2 LED, face avant" style={{width: '420px', maxWidth: '100%', height: 'auto'}} />

### 2. Connecter la carte à l'ordinateur

Brancher la carte à l'ordinateur avec le câble USB-C (le connecteur est en haut de la carte). Un nouveau lecteur, **STEAMI**, apparaît sur l'ordinateur.

:::info[Attention : sauvegarder ses fichiers]

MakeCode remplace le programme présent sur la carte et efface ses fichiers. Les copier avant s'ils doivent servir.

:::

### 3. Ouvrir MakeCode

Avec Chrome ou Edge, aller sur [makecode.steami.cc](https://makecode.steami.cc/). Sur la page d'accueil, cliquer sur **Nouveau projet** et lui donner un nom parlant, par exemple « Inclinaison ».

### 4. Programmer la carte

Assembler les blocs de l'étape 2, « Programmer », et les essayer sur la carte simulée, à gauche de l'écran. La première fois, ouvrir le menu `...` à droite de **Télécharger**, choisir **Connecter l'appareil** et suivre les étapes. Cliquer ensuite sur **Télécharger** : le programme est prêt !

Avec un autre navigateur, choisir **Télécharger en tant que fichier**, puis glisser le fichier sur le lecteur STEAMI.

### 5. Exécuter, modifier, jouer

Le programme démarre dès qu'il est arrivé sur la carte, puis à chaque mise sous tension. Pour le relancer, appuyer sur le bouton **RESET**, au dos de la carte.

Poser la carte à plat : la LED est rouge. La mettre debout : elle devient verte. La tourner sur le côté : elle devient bleue.

---

## Étape 2 - Programmer

### Montrer le sens de la carte

Dans la catégorie **Logique**, prendre « si ... sinon » et cliquer deux fois sur **+** pour ajouter « sinon si ». Le bloc « valeur absolue de » est dans **Maths**, « accélération (g) » dans **Capteurs**, « allumer la LED » et « éteindre la LED » dans **LED**.

<img src="/img/ressources/lets-steam/r1as09-accelerometre/01-inclinaison.webp" alt="La couleur de la LED dépend de l'axe dont l'accélération dépasse 0,7 g" style={{width: '700px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>Le même programme en JavaScript</summary>

```javascript
forever(function () {
    if (Math.abs(sensors.acceleration(BoardAxis.X)) > 0.7) {
        leds.setLedRGB(AllColors.Green)
    } else if (Math.abs(sensors.acceleration(BoardAxis.Y)) > 0.7) {
        leds.setLedRGB(AllColors.Blue)
    } else if (Math.abs(sensors.acceleration(BoardAxis.Z)) > 0.7) {
        leds.setLedRGB(AllColors.Red)
    } else {
        leds.setLedRGBOff()
    }
    pause(100)
})
```

</details>

L'accéléromètre mesure selon trois directions, les **axes** : x dans la longueur de la carte, y dans sa largeur, z entre l'écran et le dos. Le programme cherche l'axe tourné vers le sol et donne sa couleur à la LED. Il recommence environ dix fois par seconde. Avec une pause de 2 000 ms, la LED réagirait en retard : essayer !

<img src="/img/ressources/lets-steam/r1as09-accelerometre/axes.webp" alt="Axe x : carte debout, LED verte. Axe y : carte sur le côté, LED bleue. Axe z : carte à plat, LED rouge" style={{width: '380px', maxWidth: '100%', height: 'auto'}} />

### Lire l'accélération

L'unité est le **g** : 1 g est l'effet de la pesanteur sur Terre (9,8 m/s²). Une carte immobile mesure donc 1 g, partagé entre les trois axes. À plat, écran vers le haut, x et y sont proches de 0 et z vaut environ -1. Retournée, z vaut environ +1. Le bloc « valeur absolue » enlève le signe : -1 devient 1. Un seul test suffit alors pour les deux sens.

:::info[Pourquoi 0,7 ?]

Quand la carte penche, la pesanteur se partage entre les axes. Penchée à 45°, elle mesure environ 0,7 g sur deux axes à la fois. Ce seuil marque donc le milieu : au-delà, un seul axe l'emporte. Tenir la carte en équilibre sur un coin : aucun axe n'atteint 0,7 g et la LED s'éteint.

:::

:::info[Le saviez-vous ?]

Dans les montagnes russes, le corps ressent plusieurs g en bas d'une descente : il paraît bien plus lourd. En haut d'une bosse, c'est l'inverse : on se sent presque flotter. L'accéléromètre de la carte mesure ce genre de variations.

:::

### Fabriquer l'anti-triche du flipper

Créer un nouveau projet, nommé par exemple « Flipper ». Le bloc « afficher le texte » est dans **Écran** : cliquer sur **+** pour choisir la place (au centre) et la taille 3. Le bloc « jouer ... Hz pendant » est dans **Son**. Pour l'accélération, remplacer x par « intensité ».

<img src="/img/ressources/lets-steam/r1as09-accelerometre/02-flipper.webp" alt="Si l'intensité dépasse 1,3 g, afficher TILT !, jouer un son grave, attendre et effacer l'écran" style={{width: '560px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>Le même programme en JavaScript</summary>

```javascript
forever(function () {
    if (sensors.acceleration(BoardAxis.Strength) > 1.3) {
        screen.text("TILT !", ScreenPlace.Center, 3)
        music.tone(220, 500)
        pause(2000)
        screen.clear()
    }
})
```

</details>

<img src="/img/ressources/lets-steam/r1as09-accelerometre/tilt.webp" alt="La carte affiche TILT !" style={{width: '230px', maxWidth: '100%', height: 'auto'}} />

L'**intensité** réunit les trois axes en un seul nombre. Elle ne dépend pas de la position : une carte immobile donne toujours environ 1 g. Un coup fait monter ce nombre pendant un court instant. S'il dépasse 1,3 g, la carte affiche « TILT ! », joue un son grave pendant une demi-seconde, puis efface l'écran.

<img src="/img/ressources/lets-steam/r1as09-accelerometre/force.webp" alt="Une carte en chute libre mesure presque 0 g, immobile 1 g, secouée 2 g ou plus ; le seuil est à 1,3 g" style={{width: '760px', maxWidth: '100%', height: 'auto'}} />

**Régler le seuil.** Poser la carte sur une table et pousser la table. Rien ne se passe ? Baisser le seuil, par exemple à 1,1. « TILT ! » s'affiche tout seul ? Le monter. Tous les capteurs d'alarme se règlent ainsi : trop sensible, l'alarme sonne pour rien ; pas assez, elle laisse passer les tricheurs.

**Jouer.** Poser la carte sur un plateau, avec une bille à côté. À tour de rôle, faire rouler la bille jusqu'à un but en inclinant doucement le plateau. Si « TILT ! » s'affiche, le tour est perdu.

---

## Étape 3 - Améliorer

1. **Trouver le côté** : sans « valeur absolue », le signe dit de quel côté la carte penche. Si y est plus grand que 0,7, le bord droit est en bas ; si y est plus petit que -0,7, c'est le bord gauche. Afficher « droite » ou « gauche » à l'écran.
2. **Détecter une chute libre** : pendant une chute, la force totale tombe presque à 0 g. Avec le bloc « quand la carte est en chute libre », jouer un son aigu. Lâcher la carte de 30 cm, au-dessus d'un coussin épais.
3. **Fabriquer un dé** : avec le bloc « quand la carte est secouée », effacer l'écran, puis afficher une valeur au hasard de 1 à 6. Le bloc réagit au-delà de 2 g : il faut secouer franchement.

---

:::info[Notes pour l'enseignant·e]

**Une séance possible de 30 minutes**

- 5 min : tourner un téléphone, l'image suit. Comment sait-il où est le bas ?
- 10 min : assembler le premier programme, puis prévoir la couleur de la LED avant chaque position.
- 15 min : fabriquer l'anti-triche, régler le seuil et jouer avec le plateau et la bille.

Les améliorations demandent une vingtaine de minutes de plus. Pour la chute libre, un seul élève lâche la carte, sans câble, avec une batterie et au-dessus d'un coussin épais.

**Si cela ne marche pas**

- **La LED reste éteinte** : la carte est penchée entre deux positions, ou le seuil n'est pas 0,7 mais 7.
- **« TILT ! » s'affiche sans arrêt** : le seuil est trop proche de 1 g, la valeur d'une carte immobile.
- **Le dé ne réagit pas** : secouer plus franchement, au-delà de 2 g.

:::

<details>
<summary>Réponses et corrigés</summary>

- Avec une pause de 2 000 ms, la LED ne change que toutes les deux secondes : un mouvement rapide passe inaperçu.
- **Pourquoi 1 g sans bouger ?** Le capteur sent la table qui porte la carte. En chute libre, plus rien ne la porte : la mesure tombe presque à 0.
- **Quel seuil pour le flipper ?** Souvent entre 1,1 et 1,3 g. Il dépend de la table : chaque groupe cherche le sien.
- **Pourquoi ne pas mesurer seulement x ?** Un coup peut venir de tous les côtés. L'intensité les voit tous.

Ces blocs vont chacun dans un nouveau projet : les anciens effaceraient l'écran ou changeraient la LED en même temps.

<img src="/img/ressources/lets-steam/r1as09-accelerometre/03-orientation.webp" alt="Afficher droite ou gauche selon le signe de l'accélération sur y" style={{width: '560px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>Le côté en JavaScript</summary>

```javascript
forever(function () {
    screen.clear()
    if (sensors.acceleration(BoardAxis.Y) > 0.7) {
        screen.text("droite", ScreenPlace.Center, 2)
    } else if (sensors.acceleration(BoardAxis.Y) < -0.7) {
        screen.text("gauche", ScreenPlace.Center, 2)
    }
    pause(100)
})
```

</details>

<img src="/img/ressources/lets-steam/r1as09-accelerometre/04-chute.webp" alt="Quand la carte est en chute libre, jouer un son aigu" style={{width: '355px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>La chute libre en JavaScript</summary>

```javascript
sensors.onMove(BoardMove.Falling, function () {
    music.tone(880, 500)
})
```

</details>

<img src="/img/ressources/lets-steam/r1as09-accelerometre/05-secousse.webp" alt="Quand la carte est secouée, afficher un nombre au hasard de 1 à 6" style={{width: '541px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>Le dé en JavaScript</summary>

```javascript
sensors.onMove(BoardMove.Shaken, function () {
    screen.clear()
    screen.value(Math.randomRange(1, 6))
})
```

</details>

</details>

---

## Aller plus loin

### Pour comprendre

- **Accéléromètre** : comment une puce sent les mouvements, et où on la trouve. https://fr.wikipedia.org/wiki/Accéléromètre
- **Apesanteur** : pourquoi les astronautes flottent, comme la carte pendant sa chute. https://fr.wikipedia.org/wiki/Apesanteur

### Pour s'inspirer

- **Flipper** : l'histoire de la machine et de son système anti-triche. https://fr.wikipedia.org/wiki/Flipper
- **Mesurer l'inclinaison** : la même activité et d'autres idées, sur le [wiki STeaMi](https://wiki.steami.cc/docs/software/blocs/apprendre/mesurer/inclinaison/).
- **La suite du parcours** : [Créer une alarme de mouvement](/ressources/lets-steam/r1as12-detecteur-mouvement).

---

*Cette fiche fait partie du projet [Let's STEAM](/projets/lets-steam), financé par le programme Erasmus+. Elle a été adaptée en 2026 à la carte STeaMi. Contenu sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr).*
