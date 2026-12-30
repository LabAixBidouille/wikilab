---
id: r1as07-musique
title: "Composer une mélodie"
sidebar_label: "Composer une mélodie"
sidebar_position: 7
---

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem', marginBottom: '1.5rem'}}>

<div style={{flex: 1}}>

# Composer une mélodie

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--primary">Arts</span>
  <span className="badge badge--primary">Musique</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--info">Buzzer</span>
  <span className="badge badge--info">Fonction</span>
  <span className="badge badge--warning">MakeCode</span>
</div>

| Projet | Durée | Difficulté | Âge |
|---|---|---|---|
| Let's STEAM | 30 minutes | Avancé | 11-15 ans |

## Matériel

- 1 carte programmable STeaMi
- 1 câble USB-C qui transporte les données
- 1 ordinateur avec Chrome ou Edge
- Aucun montage : le bouton A et le buzzer sont sur la carte

## Prérequis

- [Utiliser des boutons-poussoirs](/ressources/lets-steam/r1as03-boutons)
- [Envoyer des messages en code Morse](/ressources/lets-steam/r1as06-morse)

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.5rem'}}>
<PdfLink href="https://makecode.steami.cc/docs/static/letssteam/LS_R1AS07_Music_FR_STeaMi.pdf">Télécharger en PDF</PdfLink>
<PdfLink href="https://www.canva.com/design/DAHfJFpoCcU/_7y653B7hAICcjAmDZV50Q/view?mode=preview" color="#7d2ae8">Modifier dans Canva</PdfLink>
</div>

Le bouton Canva ouvre un modèle : chaque enseignant·e modifie sa propre copie, avec un compte Canva.

</div>

<img src="/img/ressources/lets-steam/r1as07-musique/icone.svg" alt="Une note de musique" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

:::info[Fiche mise à jour pour la carte STeaMi]

Cette fiche est la mise à jour, pour la carte **STeaMi**, de la fiche historique du projet Let's STEAM. La première version utilisait la carte STM32 IoT Node, dont l'éditeur MakeCode va être arrêté. Les programmes se créent maintenant sur [makecode.steami.cc](https://makecode.steami.cc/).

:::

:::info[Version STeaMi / MicroPython]

Cette activité existe aussi en **MicroPython**, pour la même carte, dans le projet I-Novmicro : [Composer une mélodie](/ressources/inovmicro-exao/i07-musique).

:::

## De quoi parle-t-on ?

Les premières consoles de jeu avaient une petite puce pour jouer de la musique, avec des sons électroniques très simples. Ce style s'appelle aujourd'hui la musique 8 bits, ou *chiptune*. Le buzzer de la carte est encore plus simple : il joue une seule note à la fois.

Vous allez lui faire jouer « Korobeïniki », une chanson russe de 1861 devenue célèbre avec le jeu Tetris.

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de...

- **Jouer** une mélodie avec le buzzer de la carte
- **Traduire** une partition en programme
- **Faire le lien** entre une note et sa fréquence, entre le tempo et la durée
- **Ranger** des blocs dans une fonction pour les réutiliser
- **Adapter** le programme à un autre air

---

## Étape 1 - Construire

### 1. Repérer le bouton A et le buzzer

Pas de montage : tout est déjà sur la carte STeaMi. Le bouton A (1) lance la mélodie. Le buzzer (2) la joue. Il est au dos de la carte : la retourner pour le voir.

<img src="/img/ressources/lets-steam/r1as07-musique/carte.webp" alt="1 bouton A : jouer la mélodie, 2 buzzer, au dos de la carte" style={{width: '420px', maxWidth: '100%', height: 'auto'}} />

### 2. Connecter la carte à l'ordinateur

Brancher la carte à l'ordinateur avec le câble USB-C (le connecteur est en haut de la carte). Un nouveau lecteur, **STEAMI**, apparaît sur l'ordinateur.

:::info[Attention : sauvegarder ses fichiers]

MakeCode remplace le programme présent sur la carte et efface ses fichiers. Les copier avant s'ils doivent servir.

:::

### 3. Ouvrir MakeCode

Avec Chrome ou Edge, aller sur [makecode.steami.cc](https://makecode.steami.cc/). Sur la page d'accueil, cliquer sur **Nouveau projet** et lui donner un nom parlant, par exemple « Mélodie ».

### 4. Programmer la carte

Assembler les blocs de l'étape 2, « Programmer », et les essayer sur la carte simulée, à gauche de l'écran. La première fois, ouvrir le menu `...` à droite de **Télécharger**, choisir **Connecter l'appareil** et suivre les étapes. Cliquer ensuite sur **Télécharger** : le programme est prêt !

Avec un autre navigateur, choisir **Télécharger en tant que fichier**, puis glisser le fichier sur le lecteur STEAMI.

### 5. Exécuter, modifier, jouer

Le programme démarre dès qu'il est arrivé sur la carte, puis à chaque mise sous tension. Pour le relancer, appuyer sur le bouton **RESET**, au dos de la carte.

Appuyer sur A : la mélodie dure environ 7 secondes. Changer ensuite le tempo de 140 à 200. Que devient la mélodie ?

---

## Étape 2 - Programmer

Dans la catégorie **Fonctions**, créer `phrase1` et `phrase2`. Dans la catégorie **Son**, prendre « jouer la note », « silence » et « régler le tempo ». Le bloc « si » est dans **Logique**, « le bouton A est appuyé » dans **Boutons**.

<img src="/img/ressources/lets-steam/r1as07-musique/musique.webp" alt="Le programme : deux fonctions, une par phrase, appelées quand le bouton A est appuyé" style={{width: '860px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>Le même programme en JavaScript</summary>

```javascript
function phrase1() {
    music.playTone(659, music.beat(BeatFraction.Whole))
    music.playTone(494, music.beat(BeatFraction.Half))
    music.playTone(523, music.beat(BeatFraction.Half))
    music.playTone(587, music.beat(BeatFraction.Whole))
    music.playTone(523, music.beat(BeatFraction.Half))
    music.playTone(494, music.beat(BeatFraction.Half))
    music.playTone(440, music.beat(BeatFraction.Whole))
    music.playTone(440, music.beat(BeatFraction.Half))
    music.playTone(523, music.beat(BeatFraction.Half))
    music.playTone(659, music.beat(BeatFraction.Whole))
    music.playTone(587, music.beat(BeatFraction.Half))
    music.playTone(523, music.beat(BeatFraction.Half))
}
function phrase2() {
    music.playTone(494, music.beat(BeatFraction.Whole))
    music.rest(music.beat(BeatFraction.Half))
    music.playTone(523, music.beat(BeatFraction.Half))
    music.playTone(587, music.beat(BeatFraction.Whole))
    music.playTone(659, music.beat(BeatFraction.Whole))
    music.playTone(523, music.beat(BeatFraction.Whole))
    music.playTone(440, music.beat(BeatFraction.Whole))
    music.playTone(440, music.beat(BeatFraction.Whole))
    music.rest(music.beat(BeatFraction.Whole))
}
music.setTempo(140)
forever(function () {
    if (buttons.check(BoardButton.A, ButtonState.IsPressed)) {
        phrase1()
        phrase2()
    }
})
```

</details>

### Comment cela fonctionne-t-il ?

Une note, c'est une hauteur (mi, si, do...) et une durée, comptée en temps. Le bloc « jouer la note » attend la fin de la note avant de passer au bloc suivant : les notes se jouent donc une par une, de haut en bas.

La mélodie a deux phrases. Chacune a sa **fonction** : un morceau de programme qui porte un nom. Le bloc « appel phrase1 » joue toute la première phrase. Le programme principal reste court, et une phrase peut se rejouer sans recopier ses notes.

La boucle regarde sans arrêt si le bouton A est appuyé. Pendant la mélodie, elle est occupée : un nouvel appui ne compte pas. Et si l'on garde le doigt sur A, la mélodie recommence.

### Lire une partition

Voici la mélodie du programme. Une partition se lit de gauche à droite. Plus une note est placée haut sur les cinq lignes, plus elle est aiguë. Sa forme donne sa durée. Chaque note de la partition devient un bloc « jouer la note ».

<img src="/img/ressources/lets-steam/r1as07-musique/partition.webp" alt="La partition des deux phrases de Korobeïniki, avec le nom des notes" style={{width: '860px', maxWidth: '100%', height: 'auto'}} />

### Choisir la note

Dans le bloc, cliquer sur le nom de la note : un piano s'ouvre. Les notes de la mélodie sont en rose ci-dessous. MakeCode remplace la note par un nombre, sa fréquence en hertz (Hz). Quand la fréquence double, la note garde le même nom, une octave plus haut : 440 Hz pour le la médium, 880 Hz pour le la aigu.

<img src="/img/ressources/lets-steam/r1as07-musique/clavier.webp" alt="Deux octaves de piano, avec la fréquence de chaque note ; celles de la mélodie sont en rose" style={{width: '860px', maxWidth: '100%', height: 'auto'}} />

### Choisir la durée

L'unité est le temps, le battement régulier que l'on marque avec le pied. La noire dure un temps, la croche un demi-temps. Une croche seule porte un crochet ; deux croches qui se suivent sont souvent reliées par une barre.

<img src="/img/ressources/lets-steam/r1as07-musique/durees.webp" alt="Ronde 4 temps, blanche 2 temps, noire 1 temps, croche 1/2 temps, double croche 1/4 de temps, avec leurs silences" style={{width: '460px', maxWidth: '100%', height: 'auto'}} />

Le **tempo** donne la vitesse, en battements par minute (bpm). À 140 bpm, un temps dure 60 000 ÷ 140, soit environ 429 ms. Augmenter le tempo : toute la mélodie accélère, sans changer une seule note.

Un silence se compte comme une note. Dans `phrase2`, un demi-temps de silence suit le premier si, et un temps de silence termine la phrase.

---

## Étape 3 - Améliorer

1. **Jouer un autre air** : l'Hymne à la joie de Beethoven, l'hymne européen. Voici son début. Toutes ses notes sont dans l'octave médium, et le tempo est de 120 bpm. Comparer avec le bloc « jouer l'air Hymne à la joie ».

   <img src="/img/ressources/lets-steam/r1as07-musique/partition-hymne.webp" alt="La partition du début de l'Hymne à la joie" style={{width: '800px', maxWidth: '100%', height: 'auto'}} />

2. **Accélérer à chaque tour**, comme dans le jeu : après « appel phrase2 », ajouter « changer le tempo de 20 bpm ». En gardant le doigt sur A, la mélodie va de plus en plus vite. Le bouton RESET remet le tempo à 140.
3. **Lancer la musique sans toucher la carte** : remplacer « le bouton A est appuyé » par « objet à moins de 100 mm ». Le capteur de distance de la carte détecte la main, et la mélodie démarre quand on l'approche.

---

:::info[Notes pour l'enseignant·e]

**Une séance possible de 30 minutes**

- 5 min : taper dans les mains le rythme de la mélodie, puis repérer les deux phrases.
- 15 min : créer les deux fonctions. Un élève lit la partition, l'autre place les blocs, puis on échange.
- 10 min : écouter sur la carte simulée, corriger, télécharger, puis changer le tempo.

Les améliorations demandent une vingtaine de minutes de plus.

**Si cela ne marche pas**

- **Aucun son** : les fonctions existent, mais les blocs « appel » manquent dans la boucle.
- **Une note sonne faux** : vérifier l'octave, médium ou aigu, puis la durée.
- **La mélodie recommence toute seule** : le doigt est resté sur A, ou la main devant le capteur.

:::

<details>
<summary>Réponses et corrigés</summary>

- À 200 bpm, la mélodie est plus rapide, mais ses notes ne changent pas. Ses 16 temps durent 4,8 secondes, contre 6,9 secondes à 140 bpm.
- **Pourquoi des fonctions ?** Pour rejouer une phrase, un seul bloc suffit. Et une note fausse se corrige à un seul endroit.
- **Pourquoi le tempo revient-il à 140 après RESET ?** Le programme repart du début, avec « régler le tempo ».

Le début de l'Hymne à la joie : mi, mi, fa, sol, sol, fa, mi, ré, do, do, ré, mi, puis mi, un demi-temps de silence, ré un demi-temps et ré deux temps. Toutes les autres notes durent un temps.

<img src="/img/ressources/lets-steam/r1as07-musique/02-hymne.webp" alt="Le début de l'Hymne à la joie en blocs" style={{width: '440px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>L'Hymne à la joie en JavaScript</summary>

```javascript
music.setTempo(120)
music.playTone(330, music.beat(BeatFraction.Whole))
music.playTone(330, music.beat(BeatFraction.Whole))
music.playTone(349, music.beat(BeatFraction.Whole))
music.playTone(392, music.beat(BeatFraction.Whole))
music.playTone(392, music.beat(BeatFraction.Whole))
music.playTone(349, music.beat(BeatFraction.Whole))
music.playTone(330, music.beat(BeatFraction.Whole))
music.playTone(294, music.beat(BeatFraction.Whole))
music.playTone(262, music.beat(BeatFraction.Whole))
music.playTone(262, music.beat(BeatFraction.Whole))
music.playTone(294, music.beat(BeatFraction.Whole))
music.playTone(330, music.beat(BeatFraction.Whole))
music.playTone(330, music.beat(BeatFraction.Whole))
music.rest(music.beat(BeatFraction.Half))
music.playTone(294, music.beat(BeatFraction.Half))
music.playTone(294, music.beat(BeatFraction.Double))
```

</details>

</details>

---

## Aller plus loin

### Pour comprendre

- **Note de musique** : les noms des notes, leur hauteur et leur durée. https://fr.wikipedia.org/wiki/Note_de_musique
- **Korobeïniki** : la chanson d'origine, un colporteur et sa marchandise. https://fr.wikipedia.org/wiki/Korobeïniki

### Pour s'inspirer

- **Chiptune** : l'histoire de la musique des consoles et des ordinateurs 8 bits. https://fr.wikipedia.org/wiki/Chiptune
- **Du son en blocs** : d'autres idées pour le buzzer, sur le [wiki STeaMi](https://wiki.steami.cc/docs/software/blocs/apprendre/premiers-programmes/son/).
- **La suite du parcours** : [Fabriquer un thérémine](/ressources/lets-steam/r1as08-theremine), un instrument qui se joue sans le toucher.

---

*Cette fiche fait partie du projet [Let's STEAM](/projets/lets-steam), financé par le programme Erasmus+. Elle a été adaptée en 2026 à la carte STeaMi. Contenu sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr).*
