---
id: r1as08-theremine
title: "Fabriquer un thérémine"
sidebar_label: "Fabriquer un thérémine"
sidebar_position: 8
---

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem', marginBottom: '1.5rem'}}>

<div style={{flex: 1}}>

# Fabriquer un thérémine

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--primary">Arts</span>
  <span className="badge badge--primary">Musique</span>
  <span className="badge badge--primary">Sciences</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--info">Capteur de distance</span>
  <span className="badge badge--info">Buzzer</span>
  <span className="badge badge--warning">MakeCode</span>
</div>

| Projet | Durée | Difficulté | Âge |
|---|---|---|---|
| Let's STEAM | 30 minutes | Avancé | 11-15 ans |

## Matériel

- 1 carte programmable STeaMi
- 1 câble USB-C qui transporte les données
- 1 ordinateur avec Chrome ou Edge
- Aucun montage : le capteur et le buzzer sont sur la carte
- En option, pour l'étape 3 : 1 module potentiomètre Jacdac et son câble

## Prérequis

- [Mesurer la lumière ambiante avec MakeCode](/ressources/lets-steam/r1as04-capteur-lumiere)
- [Envoyer des messages en code Morse](/ressources/lets-steam/r1as06-morse)

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.5rem'}}>
<PdfLink href="https://makecode.steami.cc/docs/static/letssteam/LS_R1AS08_Theremin_FR_STeaMi.pdf">Télécharger en PDF</PdfLink>
<PdfLink href="https://www.canva.com/design/DAHfJL1F86k/4DU992hbr13BFKFjFjE16g/view?mode=preview" color="#7d2ae8">Modifier dans Canva</PdfLink>
</div>

Le bouton Canva ouvre un modèle : chaque enseignant·e modifie sa propre copie, avec un compte Canva.

</div>

<img src="/img/ressources/lets-steam/r1as08-theremine/icone.png" alt="Un vaisseau spatial, clin d'œil au générique de Star Trek" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

:::info[Fiche mise à jour pour la carte STeaMi]

Cette fiche est la mise à jour, pour la carte **STeaMi**, de la fiche historique du projet Let's STEAM. La première version utilisait la carte STM32 IoT Node, dont l'éditeur MakeCode va être arrêté. Les programmes se créent maintenant sur [makecode.steami.cc](https://makecode.steami.cc/).

:::

:::info[Version STeaMi / MicroPython]

Cette activité existe aussi en **MicroPython**, pour la même carte, dans le projet I-Novmicro : [Fabriquer un thérémine](/ressources/inovmicro-exao/i08-theremine).

:::

## De quoi parle-t-on ?

Peut-on jouer d'un instrument sans le toucher ? Oui, avec un thérémine. Le physicien russe Léon Thérémine l'a inventé en 1920. Deux antennes sentent la position des mains : l'une règle la hauteur du son, l'autre le volume. Votre version utilise une seule main, qui règle la hauteur : elle monte et descend au-dessus de la carte, et sa distance choisit la note.

:::info[Et le vaisseau en haut de la page ?]

Beaucoup croient entendre un thérémine dans le générique de *Star Trek* (1966). C'est en fait la voix d'une chanteuse, la soprano Loulie Jean Norman, mêlée aux instruments.

:::

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de...

- **Mesurer** une distance avec le capteur de la carte
- **Expliquer** comment un capteur mesure une distance avec de la lumière
- **Transformer** une distance en note, avec le bloc « convertir »
- **Réunir** deux conditions avec « et »
- **Détourner** un capteur pour en faire un instrument

---

## Étape 1 - Construire

### 1. Repérer le capteur et le buzzer

Pas de montage : tout est déjà sur la carte STeaMi. Le capteur de distance (1), à droite de l'écran, mesure la distance de la main. Le buzzer (2) joue la note. Il est au dos de la carte : la retourner pour le voir.

<img src="/img/ressources/lets-steam/r1as08-theremine/carte.webp" alt="1 capteur de distance, face avant, 2 buzzer, au dos de la carte" style={{width: '420px', maxWidth: '100%', height: 'auto'}} />

### 2. Connecter la carte à l'ordinateur

Brancher la carte à l'ordinateur avec le câble USB-C (le connecteur est en haut de la carte). Un nouveau lecteur, **STEAMI**, apparaît sur l'ordinateur.

:::info[Attention : sauvegarder ses fichiers]

MakeCode remplace le programme présent sur la carte et efface ses fichiers. Les copier avant s'ils doivent servir.

:::

### 3. Ouvrir MakeCode

Avec Chrome ou Edge, aller sur [makecode.steami.cc](https://makecode.steami.cc/). Sur la page d'accueil, cliquer sur **Nouveau projet** et lui donner un nom parlant, par exemple « Thérémine ».

### 4. Programmer la carte

Assembler les blocs de l'étape 2, « Programmer », et les essayer sur la carte simulée, à gauche de l'écran. La première fois, ouvrir le menu `...` à droite de **Télécharger**, choisir **Connecter l'appareil** et suivre les étapes. Cliquer ensuite sur **Télécharger** : le programme est prêt !

Avec un autre navigateur, choisir **Télécharger en tant que fichier**, puis glisser le fichier sur le lecteur STEAMI.

### 5. Exécuter, modifier, jouer

Le programme démarre dès qu'il est arrivé sur la carte, puis à chaque mise sous tension. Pour le relancer, appuyer sur le bouton **RESET**, au dos de la carte.

Poser la carte à plat, écran vers le haut. Placer la main à 40 cm au-dessus du capteur, puis descendre : le son devient plus grave. Retirer la main : silence.

---

## Étape 2 - Programmer

Dans la catégorie **Variables**, créer `distance` et `note`. Dans la catégorie **Capteurs**, prendre « distance (mm) ». Le bloc « convertir » est dans **Maths**, « si ... sinon » et « et » dans **Logique**, « jouer la note ... sans fin » et « arrêter le son » dans **Son**.

<img src="/img/ressources/lets-steam/r1as08-theremine/01-theremine.webp" alt="Si la distance est entre 50 et 500 mm, la convertir en note de 440 à 880 Hz et la jouer ; sinon arrêter le son" style={{width: '860px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>Le même programme en JavaScript</summary>

```javascript
let distance = 0
let note = 0
forever(function () {
    distance = sensors.distance(DistanceUnit.Millimeters)
    if (distance > 50 && distance < 500) {
        note = Math.map(distance, 50, 500, 440, 880)
        music.ringTone(note)
    } else {
        music.stopAllSounds()
    }
})
```

</details>

### Comment cela fonctionne-t-il ?

Le programme utilise deux variables : `distance` garde la mesure du capteur, `note` garde la fréquence à jouer. La seconde n'est pas obligatoire, mais chaque étape se lit mieux.

La boucle recommence sans arrêt : mesurer, convertir, jouer. Le bloc « jouer la note ... sans fin » n'attend pas la fin du son. La note suit donc la main.

### Mesurer la distance

Le capteur envoie une lumière infrarouge, invisible pour nos yeux. Elle rebondit sur la main et revient. Le capteur mesure la durée du trajet et en déduit la distance. Pour une main à 50 cm, l'aller-retour dure environ 3 milliardièmes de seconde !

<img src="/img/ressources/lets-steam/r1as08-theremine/temps-de-vol.webp" alt="La lumière part du capteur, rebondit sur la main et revient : trajet plus long, main plus loin" style={{width: '760px', maxWidth: '100%', height: 'auto'}} />

Le bloc « distance (mm) » donne le résultat en millimètres : 10 mm font 1 cm. S'il n'y a rien devant le capteur, il donne -1.

### Choisir la zone de jeu

Le son joue seulement si la main est dans la zone : la distance doit être plus grande que 50 **et** plus petite que 500. Les deux conditions doivent être vraies en même temps. Sinon, « arrêter le son » fait le silence. Ce test écarte aussi le -1 que donne le capteur quand il ne voit rien.

### Convertir la distance en fréquence

Une distance n'est pas une note. Le bloc « convertir » fait passer un nombre d'un intervalle à un autre, en gardant les proportions. Au milieu de la zone, à 275 mm, la note est donc au milieu elle aussi, à 660 Hz. Il lui faut cinq valeurs :

- `distance` : la valeur à convertir ;
- **50 et 500** : le début et la fin de la zone de jeu, en millimètres (l'intervalle de départ) ;
- **440 et 880** : la note la plus grave et la note la plus aiguë, en hertz (l'intervalle d'arrivée).

:::info[Pourquoi 440 et 880 ?]

Quand la fréquence double, la note garde le même nom, une octave plus haut. De 440 à 880 Hz, le thérémine couvre une octave entière, d'un la au la suivant. Entre deux notes, le son glisse sans s'arrêter : c'est ce qui rend le chant du thérémine si étrange.

:::

### Jouer un air

Le schéma donne la place de chaque note. Poser une règle debout à côté de la carte et chercher le do, le ré, puis le mi.

<img src="/img/ressources/lets-steam/r1as08-theremine/regle.webp" alt="La place de chaque note entre 50 et 500 mm" style={{width: '760px', maxWidth: '100%', height: 'auto'}} />

Essayer ensuite le début d'« Au clair de la lune » : do do do ré mi ré, do mi ré ré do. La mesure varie de quelques millimètres : corriger à l'oreille, comme les musiciens.

### Jouer comme sur un vrai thérémine

Sur le vrai instrument, c'est l'inverse : plus la main approche de l'antenne, plus le son est aigu. Dans le bloc « convertir », échanger 440 et 880. Que devient le son quand la main descend ?

---

## Étape 3 - Améliorer

1. **Ajouter des octaves** : dans « convertir », remplacer 440 par 220 et 880 par 1760. Le thérémine couvre trois octaves, mais les notes sont plus serrées. Pour les espacer, remplacer aussi 500 par 800, aux deux endroits du programme.
2. **Régler le volume avec un curseur Jacdac** : c'est la seconde antenne du thérémine. Ajouter l'extension `jacdac-potentiometer` (fiche [Contrôler avec un potentiomètre](/ressources/lets-steam/r1as05-potentiometre)). Au début de la boucle, placer « régler le volume à », puis « position du potentiomètre 1 (%) ».
3. **Afficher la fréquence** : après « jouer la note », ajouter « effacer l'écran », « afficher la jauge » de 440 à 880, puis « afficher la valeur » avec l'arrondi de la note et l'unité Hz. Quelle note joue-t-on ?

---

:::info[Notes pour l'enseignant·e]

**Une séance possible de 30 minutes**

- 5 min : écouter un morceau de Clara Rockmore. Comment peut-on jouer sans toucher l'instrument ?
- 12 min : assembler les blocs, puis déplacer le curseur de distance de la carte simulée.
- 13 min : télécharger, trouver les notes avec une règle et jouer le début d'« Au clair de la lune ».

Les améliorations demandent une vingtaine de minutes de plus.

**Si cela ne marche pas**

- **Aucun son** : la main est trop près, trop loin ou à côté du capteur. Afficher la distance pour vérifier.
- **Le son ne s'arrête jamais** : le bloc « arrêter le son » manque dans « sinon », ou un objet reste devant le capteur.
- **La note tremble** : c'est normal, la mesure varie de quelques millimètres. Garder la main plate et immobile.

:::

<details>
<summary>Réponses et corrigés</summary>

- Avec 440 et 880 échangés, le son devient plus aigu quand la main descend, comme sur le vrai instrument.
- **À quelle hauteur sont les notes ?** Environ 13,5 cm pour do, 20 cm pour ré, 27 cm pour mi, 31 cm pour fa et 40 cm pour sol.
- **Pourquoi les notes sont-elles de plus en plus écartées ?** Pour monter d'un ton, il faut ajouter plus de hertz dans l'aigu que dans le grave.
- **Trois octaves plus espacées** : changer quatre nombres, 220 et 1760 dans « convertir », et 800 dans la condition et dans « convertir ».

Le volume avec un curseur Jacdac :

<img src="/img/ressources/lets-steam/r1as08-theremine/03-volume.webp" alt="Le volume suit la position du potentiomètre" style={{width: '860px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>Le volume en JavaScript</summary>

```javascript
let distance = 0
let note = 0
forever(function () {
    music.setVolume(modules.potentiometer1.position())
    distance = sensors.distance(DistanceUnit.Millimeters)
    if (distance > 50 && distance < 500) {
        note = Math.map(distance, 50, 500, 440, 880)
        music.ringTone(note)
    } else {
        music.stopAllSounds()
    }
})
```

</details>

La fréquence à l'écran :

<img src="/img/ressources/lets-steam/r1as08-theremine/04-ecran.webp" alt="La jauge et la valeur affichent la fréquence jouée" style={{width: '860px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>La fréquence à l'écran en JavaScript</summary>

```javascript
let distance = 0
let note = 0
forever(function () {
    distance = sensors.distance(DistanceUnit.Millimeters)
    if (distance > 50 && distance < 500) {
        note = Math.map(distance, 50, 500, 440, 880)
        music.ringTone(note)
        screen.clear()
        screen.gauge(note, 440, 880)
        screen.value(Math.round(note), "Hz")
    } else {
        music.stopAllSounds()
    }
})
```

</details>

</details>

---

## Aller plus loin

### Pour comprendre

- **Thérémine** : l'histoire de l'instrument de Léon Thérémine et de ses deux antennes. https://fr.wikipedia.org/wiki/Thérémine
- **Caméra temps de vol** : mesurer la distance de toute une scène avec de la lumière. https://fr.wikipedia.org/wiki/Caméra_temps_de_vol

### Pour s'inspirer

- **Clara Rockmore** : la musicienne qui a fait du thérémine un instrument de concert. https://fr.wikipedia.org/wiki/Clara_Rockmore
- **La suite du parcours** : [Créer une alarme de mouvement](/ressources/lets-steam/r1as12-detecteur-mouvement), où le même capteur garde un trésor.

---

*Cette fiche fait partie du projet [Let's STEAM](/projets/lets-steam), financé par le programme Erasmus+. Elle a été adaptée en 2026 à la carte STeaMi. Contenu sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr).*
