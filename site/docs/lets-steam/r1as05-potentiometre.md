---
id: r1as05-potentiometre
title: "Contrôler avec un potentiomètre"
sidebar_label: "Contrôler avec un potentiomètre"
sidebar_position: 5
---

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem', marginBottom: '1.5rem'}}>

<div style={{flex: 1}}>

# Contrôler avec un potentiomètre

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--info">Potentiomètre</span>
  <span className="badge badge--info">Jacdac</span>
  <span className="badge badge--info">Écran</span>
  <span className="badge badge--warning">MakeCode</span>
</div>

| Projet | Durée | Difficulté | Âge |
|---|---|---|---|
| Let's STEAM | 20 minutes | Intermédiaire | 11-15 ans |

## Matériel

- 1 carte programmable STeaMi
- 1 câble USB-C qui transporte les données
- 1 ordinateur avec Chrome ou Edge
- 1 module potentiomètre Jacdac (« Slider ») et son câble

## Prérequis

- [Faire clignoter une LED](/ressources/lets-steam/r1as01-led)
- [Mesurer la lumière ambiante avec MakeCode](/ressources/lets-steam/r1as04-capteur-lumiere)

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.5rem'}}>
<PdfLink href="https://makecode.steami.cc/docs/static/letssteam/LS_R1AS05_Potentiometer_FR_STeaMi.pdf">Télécharger en PDF</PdfLink>
<PdfLink href="https://www.canva.com/design/DAHfI8lvzgM/LRJ8eTHeWknMs51Le4dq7Q/view?mode=preview" color="#7d2ae8">Modifier dans Canva</PdfLink>
</div>

Le bouton Canva ouvre un modèle : chaque enseignant·e modifie sa propre copie, avec un compte Canva.

</div>

<img src="/img/ressources/lets-steam/r1as05-potentiometre/icone.webp" alt="Le module potentiomètre à curseur" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

:::info[Fiche mise à jour pour la carte STeaMi]

Cette fiche est la mise à jour, pour la carte **STeaMi**, de la fiche historique du projet Let's STEAM. La première version utilisait la carte STM32 IoT Node, dont l'éditeur MakeCode va être arrêté. Les programmes se créent maintenant sur [makecode.steami.cc](https://makecode.steami.cc/).

:::

:::info[Version STeaMi / MicroPython]

Cette activité existe aussi en **MicroPython**, pour la même carte, dans le projet I-Novmicro : [Contrôler avec un potentiomètre](/ressources/inovmicro-exao/i05-potentiometre).

:::

## De quoi parle-t-on ?

Le volume d'une enceinte, la lumière d'une lampe à variateur, le joystick d'une manette de jeu : derrière ces réglages progressifs se cache souvent un potentiomètre.

Un potentiomètre est une résistance à trois bornes : deux bornes fixes, et un contact mobile que l'on déplace en tournant un bouton ou en faisant glisser un curseur. La position de ce contact règle la tension mesurée : c'est un diviseur de tension réglable. Vous allez l'utiliser pour régler la lumière de l'écran de la carte, comme une lampe.

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de...

- **Brancher** un potentiomètre sur la carte et lire sa position
- **Convertir** une mesure d'un intervalle vers un autre
- **Régler** la lumière de l'écran avec un curseur
- **Expliquer** comment une couleur se compose de rouge, de vert et de bleu
- **Détourner** le curseur pour régler une vitesse ou un son

---

## Étape 1 - Construire

### 1. Découvrir le module potentiomètre

Pas de montage sur breadboard : le potentiomètre est déjà soudé sur un petit module, le **Slider**. Son bouton glisse au lieu de tourner : c'est le curseur (1). Le module mesure sa position et l'envoie à la carte.

<img src="/img/ressources/lets-steam/r1as05-potentiometre/module.webp" alt="Le module potentiomètre : 1 le curseur, 2 les connecteurs Jacdac" style={{width: '460px', maxWidth: '100%', height: 'auto'}} />

:::info[Qu'est-ce que Jacdac ?]

Jacdac est une famille de modules qui se branchent tous avec le même câble. Chaque module annonce à la carte ce qu'il est : il n'y a aucune broche à choisir.

:::

### 2. Brancher le module à la carte

Enfoncer une extrémité du câble Jacdac dans le connecteur Jacdac de la carte STeaMi, et l'autre dans l'un des deux connecteurs du module (2). Ces deux connecteurs sont identiques : celui qui reste libre peut recevoir un autre module.

### 3. Connecter la carte à l'ordinateur

Brancher la carte à l'ordinateur avec le câble USB-C (le connecteur est en haut de la carte). Un nouveau lecteur, **STEAMI**, apparaît sur l'ordinateur.

:::info[Attention : sauvegarder ses fichiers]

MakeCode remplace le programme présent sur la carte et efface ses fichiers. Les copier avant s'ils doivent servir.

:::

### 4. Ouvrir MakeCode et ajouter l'extension

Avec Chrome ou Edge, aller sur [makecode.steami.cc](https://makecode.steami.cc/). Sur la page d'accueil, cliquer sur **Nouveau projet** et lui donner un nom parlant, par exemple « Lampe ».

Dans la liste des catégories, cliquer sur **Extensions**. Chercher `potentiometer`, en anglais, et choisir **jacdac-potentiometer**. Une nouvelle catégorie, **Modules**, contient maintenant les blocs du potentiomètre.

<img src="/img/ressources/lets-steam/r1as05-potentiometre/extension.webp" alt="L'extension jacdac-potentiometer dans les résultats de la recherche" style={{width: '600px', maxWidth: '100%', height: 'auto'}} />

:::info[Une extension par projet]

Une extension ajoute des blocs à MakeCode. Elle ne sert qu'au projet ouvert : il faut l'ajouter de nouveau dans un autre projet.

:::

### 5. Assembler les blocs

Placer ces blocs dans « répéter indéfiniment », dans l'ordre de l'image :

- **Variables** : créer `position` et `lumiere`, puis prendre deux fois « définir ... à » ;
- **Modules** : glisser « position du potentiomètre 1 (%) » dans le premier ;
- **Maths** : glisser « convertir » dans le second, puis la variable `position` et les nombres de l'image ;
- **Écran** : prendre « remplir l'écran en », puis « couleur rouge ... vert ... bleu » avec trois fois `lumiere` ;
- **Boucles** : prendre « pause » et la régler sur 50 ms.

<img src="/img/ressources/lets-steam/r1as05-potentiometre/01-lampe.webp" alt="Lire la position, la convertir de 0 à 100 vers 0 à 255, remplir l'écran, attendre 50 ms" style={{width: '860px', maxWidth: '100%', height: 'auto'}} />

Essayer d'abord sans la carte : sous la carte simulée, cliquer sur **ADD SIMULATORS**. Un potentiomètre simulé apparaît, avec son curseur.

<img src="/img/ressources/lets-steam/r1as05-potentiometre/exemples.webp" alt="Le but : le curseur règle la lumière de l'écran, du noir à 0 % au blanc à 100 %" style={{width: '640px', maxWidth: '100%', height: 'auto'}} />

### 6. Programmer la carte

La première fois, ouvrir le menu `...` à droite de **Télécharger**, choisir **Connecter l'appareil** et suivre les étapes. Cliquer ensuite sur **Télécharger** : le programme est prêt !

Avec un autre navigateur, choisir **Télécharger en tant que fichier**, puis glisser le fichier sur le lecteur STEAMI.

### 7. Exécuter, modifier, jouer

Faire glisser le curseur de MIN à MAX : l'écran passe du noir au blanc, avec tous les gris entre les deux. Remplacer ensuite un des trois `lumiere` par 0 : de quelle couleur devient la lampe ? À chaque essai, cliquer de nouveau sur **Télécharger**.

Le programme démarre dès qu'il est arrivé sur la carte, puis à chaque mise sous tension. Pour le relancer, appuyer sur le bouton **RESET**, au dos de la carte.

<img src="/img/ressources/lets-steam/r1as05-potentiometre/lampe.webp" alt="La lampe, curseur au milieu, sur la carte simulée" style={{width: '250px', maxWidth: '100%', height: 'auto'}} />

---

## Étape 2 - Programmer

Voici le même programme écrit en JavaScript. Pour le voir dans MakeCode, cliquer sur **JavaScript**, en haut de l'écran.

```javascript
let position = 0
let lumiere = 0
forever(function () {
    position = modules.potentiometer1.position()
    lumiere = Math.map(position, 0, 100, 0, 255)
    screen.fill(screen.rgb(lumiere, lumiere, lumiere))
    pause(50)
})
```

### Comment cela fonctionne-t-il ?

Les deux premières lignes créent les variables `position` et `lumiere`. Ensuite, la carte exécute sans fin les quatre instructions entre accolades.

- `position` demande au module où se trouve le curseur, de 0 à 100 %.
- `Math.map` convertit ce nombre : 0 reste 0, 100 devient 255, et les valeurs entre les deux suivent la même proportion.
- `screen.rgb` fabrique une couleur avec du rouge, du vert et du bleu, chacun de 0 à 255. `screen.fill` en remplit l'écran.
- `pause` attend 50 millisecondes avant de recommencer. Une pause trop longue ferait réagir la lampe par à-coups.

:::info[Du noir au blanc]

Autant de rouge que de vert et de bleu donne du blanc ou du gris. Plus les trois nombres sont grands, plus l'écran est clair : c'est ainsi que la variable `lumiere` règle la lampe.

:::

### Pourquoi convertir ?

Le potentiomètre donne un nombre de 0 à 100. L'écran, lui, attend un nombre de 0 à 255 pour chaque couleur. Sans conversion, la lampe s'arrêterait à 100 : curseur au maximum, l'écran resterait gris. Passer d'un intervalle à un autre est utile chaque fois qu'un capteur commande un écran, un moteur ou un son.

### Du curseur au nombre

Le curseur peut s'arrêter n'importe où entre ses deux extrémités : sa position est une grandeur **analogique**. Quand il se déplace, la tension sur le contact mobile du potentiomètre varie peu à peu. Le module mesure cette tension, la transforme en nombre, puis envoie ce nombre à la carte par le câble Jacdac.

---

## Étape 3 - Améliorer

1. **Inverser la lampe** : dans « convertir », remplacer « 0 à 255 » par « 255 à 0 ». L'écran est maintenant blanc quand le curseur est à 0 %. À quelle position les deux lampes, normale et inversée, sont-elles identiques ?
2. **Régler la vitesse d'un clignotant** : convertir la position en une durée, de 1000 à 100 ms. Allumer la LED de la carte, attendre cette durée, éteindre la LED, puis attendre encore la même durée.
3. **Jouer avec le son** : convertir la position en une note, de 200 à 1000 Hz, et la placer dans « jouer la note ... sans fin », dans la catégorie **Son**. Comme sur un trombone, la note glisse avec le curseur.

---

:::info[Notes pour l'enseignant·e]

**Une séance possible de 20 minutes**

- 3 min : chercher des réglages dans la vie courante, comme le volume, le four ou une lampe. Lesquels vont par crans, lesquels glissent ?
- 10 min : brancher le module, ajouter l'extension, assembler les blocs et les essayer avec le curseur simulé.
- 7 min : télécharger, régler la lampe, puis changer sa couleur.

Les améliorations demandent une vingtaine de minutes de plus.

**Si cela ne marche pas**

- **La catégorie Modules n'apparaît pas** : ajouter l'extension `jacdac-potentiometer` dans ce projet.
- **L'écran reste noir** : pousser le curseur vers MAX, puis vérifier que le câble Jacdac est bien enfoncé.
- **L'écran prend une couleur au lieu de gris** : la variable `lumiere` manque à l'une des trois places.

:::

<details>
<summary>Réponses et corrigés</summary>

- **Un des trois `lumiere` remplacé par 0** : sans rouge, la lampe devient cyan ; sans vert, magenta ; sans bleu, jaune.
- **La lampe normale et la lampe inversée** sont identiques quand le curseur est au milieu, à 50 %.
- **Et sans « convertir » ?** L'écran s'arrête à un gris sombre : il reçoit 100 au plus, alors qu'il attend 255.

Le clignotant réglable :

<img src="/img/ressources/lets-steam/r1as05-potentiometre/03-clignotant.webp" alt="La position devient une durée entre 1000 et 100 ms" style={{width: '860px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>Le clignotant en JavaScript</summary>

```javascript
let position = 0
let duree = 0
forever(function () {
    position = modules.potentiometer1.position()
    duree = Math.map(position, 0, 100, 1000, 100)
    leds.setLedRGB(AllColors.Red)
    pause(duree)
    leds.setLedRGBOff()
    pause(duree)
})
```

</details>

Le son réglable :

<img src="/img/ressources/lets-steam/r1as05-potentiometre/04-son.webp" alt="La position devient une note entre 200 et 1000 Hz" style={{width: '860px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>Le son en JavaScript</summary>

```javascript
let position = 0
let note = 0
forever(function () {
    position = modules.potentiometer1.position()
    note = Math.map(position, 0, 100, 200, 1000)
    music.ringTone(note)
    pause(50)
})
```

</details>

</details>

---

## Aller plus loin

### Pour comprendre

- **Potentiomètre** : ses différentes formes, et comment il est construit. https://fr.wikipedia.org/wiki/Potentiomètre
- **Diviseur de tension** : le montage qui transforme une position en tension. https://fr.wikipedia.org/wiki/Diviseur_de_tension

### Pour s'inspirer

- **Sans module Jacdac** : régler une LED avec un potentiomètre à trois broches sur une breadboard, sur le [wiki STeaMi](https://wiki.steami.cc/docs/software/blocs/apprendre/montages/potentiometre/).
- **Table de mixage** : des dizaines de curseurs pour équilibrer les sons d'un concert. https://fr.wikipedia.org/wiki/Table_de_mixage
- **La suite du parcours** : [Fabriquer un thérémine](/ressources/lets-steam/r1as08-theremine), où une distance devient une note.

---

*Cette fiche fait partie du projet [Let's STEAM](/projets/lets-steam), financé par le programme Erasmus+. Elle a été adaptée en 2026 à la carte STeaMi. Contenu sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr).*
