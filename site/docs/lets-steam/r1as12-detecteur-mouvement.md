---
id: r1as12-detecteur-mouvement
title: "Créer une alarme de mouvement"
sidebar_label: "Créer une alarme de mouvement"
sidebar_position: 12
---

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem', marginBottom: '1.5rem'}}>

<div style={{flex: 1}}>

# Créer une alarme de mouvement

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--info">Accéléromètre</span>
  <span className="badge badge--info">Capteur de distance</span>
  <span className="badge badge--info">Événement</span>
  <span className="badge badge--warning">MakeCode</span>
</div>

| Projet | Durée | Difficulté | Âge |
|---|---|---|---|
| Let's STEAM | 30 minutes | Intermédiaire | 11-15 ans |

## Matériel

- 1 carte programmable STeaMi
- 1 câble USB-C qui transporte les données
- 1 ordinateur avec Chrome ou Edge
- 1 petite boîte en carton, de moins de 9 cm de haut
- Aucun montage : les capteurs sont sur la carte

## Prérequis

- [Fabriquer un thérémine](/ressources/lets-steam/r1as08-theremine)
- [Mesurer l'inclinaison avec l'accéléromètre](/ressources/lets-steam/r1as09-accelerometre)

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.5rem'}}>
<PdfLink href="https://makecode.steami.cc/docs/static/letssteam/LS_R1AS12_Alarm_FR_STeaMi.pdf">Télécharger en PDF</PdfLink>
<PdfLink href="https://www.canva.com/design/DAHfJVSLqcU/2DOqqvqUpWctLWcygdD86w/view?mode=preview" color="#7d2ae8">Modifier dans Canva</PdfLink>
</div>

Le bouton Canva ouvre un modèle : chaque enseignant·e modifie sa propre copie, avec un compte Canva.

</div>

<img src="/img/ressources/lets-steam/r1as12-detecteur-mouvement/icone.svg" alt="Un détecteur de mouvement" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

:::info[Fiche mise à jour pour la carte STeaMi]

Cette fiche est la mise à jour, pour la carte **STeaMi**, de la fiche historique du projet Let's STEAM. La première version utilisait la carte STM32 IoT Node, dont l'éditeur MakeCode va être arrêté. Les programmes se créent maintenant sur [makecode.steami.cc](https://makecode.steami.cc/).

:::

:::info[Version STeaMi / MicroPython]

Cette activité existe aussi en **MicroPython**, pour la même carte, dans le projet I-Novmicro : [Créer une alarme de mouvement](/ressources/inovmicro-exao/i12-alarme-mouvement).

:::

## De quoi parle-t-on ?

Comment protéger un trésor quand personne ne le surveille ? Une alarme veille à notre place : ses capteurs remarquent un changement et elle donne l'alerte.

Dans cette fiche, vous transformerez une boîte en carton en coffre protégé deux fois : la carte sonnera si l'on secoue la boîte, puis si l'on soulève son couvercle.

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de...

- **Faire réagir** un programme à une secousse et à une distance
- **Mémoriser** un état, armé ou désarmé, dans une variable
- **Expliquer** pourquoi un événement ne se produit qu'au passage d'un seuil
- **Mettre à l'épreuve** un système de protection et trouver ses faiblesses
- **Imaginer** une autre chose à surveiller avec ces capteurs

---

## Étape 1 - Construire

### 1. Repérer les capteurs et le bouton

Pas de montage : tout est déjà sur la carte STeaMi. Le capteur de distance (1) verra le couvercle. L'accéléromètre, au dos de la carte, sentira les secousses. Le bouton MENU (2) armera l'alarme et la LED (3) le montrera.

<img src="/img/ressources/lets-steam/r1as12-detecteur-mouvement/carte.webp" alt="1 capteur de distance, 2 bouton MENU, 3 LED" style={{width: '300px', maxWidth: '100%', height: 'auto'}} />

### 2. Connecter la carte à l'ordinateur

Brancher la carte à l'ordinateur avec le câble USB-C (le connecteur est en haut de la carte). Un nouveau lecteur, **STEAMI**, apparaît sur l'ordinateur.

:::info[Attention : sauvegarder ses fichiers]

MakeCode remplace le programme présent sur la carte et efface ses fichiers. Les copier avant s'ils doivent servir.

:::

### 3. Ouvrir MakeCode

Avec Chrome ou Edge, aller sur [makecode.steami.cc](https://makecode.steami.cc/). Sur la page d'accueil, cliquer sur **Nouveau projet** et lui donner un nom parlant, par exemple « Alarme ».

### 4. Programmer la carte

Assembler les blocs de l'étape 2, « Programmer », et les essayer sur la carte simulée, à gauche de l'écran. La première fois, ouvrir le menu `...` à droite de **Télécharger**, choisir **Connecter l'appareil** et suivre les étapes. Cliquer ensuite sur **Télécharger** : le programme est prêt !

Avec un autre navigateur, choisir **Télécharger en tant que fichier**, puis glisser le fichier sur le lecteur STEAMI.

### 5. Exécuter, modifier, jouer

Le programme démarre dès qu'il est arrivé sur la carte, puis à chaque mise sous tension. Pour le relancer, appuyer sur le bouton **RESET**, au dos de la carte.

Appuyer sur MENU, poser la carte, puis essayer de la prendre sans la faire sonner. Y arrive-t-on ?

---

## Étape 2 - Programmer

### Sentir les secousses

Dans **Variables**, créer la variable `alarme`. Prendre les deux blocs « quand ... » dans **Boutons** et dans **Capteurs**, le « si » et le « non » dans **Logique**. Le signe **+** du bloc « si » ajoute la branche « sinon ».

<img src="/img/ressources/lets-steam/r1as12-detecteur-mouvement/01-secousse.webp" alt="MENU arme ou désarme l'alarme et la LED le montre ; une secousse joue une note si l'alarme est armée" style={{width: '800px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>Le même programme en JavaScript</summary>

```javascript
let alarme = false
buttons.onEvent(BoardButton.Menu, ButtonEvent.Pressed, function () {
    alarme = !(alarme)
    if (alarme) {
        leds.setLedRGB(AllColors.Red)
    } else {
        leds.setLedRGBOff()
    }
})
sensors.onMove(BoardMove.Shaken, function () {
    if (alarme) {
        music.playTone(880, 1000)
    }
})
```

</details>

La variable `alarme` n'a que deux valeurs : vrai, l'alarme est armée, ou faux, elle est désarmée. Le bloc « non » donne le contraire : chaque appui sur MENU change donc l'état, et la LED le montre. Une secousse est un événement : la carte la guette toute seule. Elle sonne seulement si `alarme` est vraie.

<img src="/img/ressources/lets-steam/r1as12-detecteur-mouvement/etats.webp" alt="Désarmée : LED éteinte. MENU : armée, LED rouge. Secousse : alerte, la carte sonne une seconde" style={{width: '760px', maxWidth: '100%', height: 'auto'}} />

**Sur la carte simulée**, cliquer d'abord sur **shake the board** (secouer la carte) : rien ne se passe. Cliquer sur le bouton MENU, puis recommencer. Comment faire taire l'alarme pour de bon ?

**Sur la vraie carte**, armer l'alarme et poser la carte. Taper sur la table, soulever la carte doucement, puis d'un coup sec : quels gestes la font sonner ? Le bloc réagit quand la secousse dépasse 2 g, deux fois la pesanteur. Un voleur très lent passe inaperçu !

:::info[Le saviez-vous ?]

Le mot « alarme » vient de l'italien « all'arme ! », c'est-à-dire « aux armes ! ». C'était le cri des guetteurs quand l'ennemi approchait.

:::

### Surveiller le couvercle

La carte sent les secousses, mais un voleur délicat peut encore ouvrir la boîte. Ajouter une deuxième protection : le capteur de distance surveille le couvercle. Le nouveau bloc est dans **Capteurs** : choisir « la distance (mm) » et « dépasse », puis écrire 100.

<img src="/img/ressources/lets-steam/r1as12-detecteur-mouvement/02-coffre.webp" alt="Un troisième événement : quand la distance dépasse 100 mm, jouer une note grave si l'alarme est armée" style={{width: '860px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>Le même programme en JavaScript</summary>

```javascript
let alarme = false
buttons.onEvent(BoardButton.Menu, ButtonEvent.Pressed, function () {
    alarme = !(alarme)
    if (alarme) {
        leds.setLedRGB(AllColors.Red)
    } else {
        leds.setLedRGBOff()
    }
})
sensors.onMove(BoardMove.Shaken, function () {
    if (alarme) {
        music.playTone(880, 1000)
    }
})
sensors.onCrossing(Measure.Distance, Crossing.Above, 100, function () {
    if (alarme) {
        music.playTone(440, 3000)
    }
})
```

</details>

**Installer le coffre.** Choisir une boîte de moins de 9 cm de haut et poser la carte au fond, écran vers le haut. Laisser le câble sortir par un petit trou, ou brancher une batterie sur la carte. Appuyer sur MENU, fermer doucement, puis ouvrir : l'alarme sonne !

<img src="/img/ressources/lets-steam/r1as12-detecteur-mouvement/boite.webp" alt="Boîte fermée : le couvercle est à moins de 100 mm, silence. Boîte ouverte : plus de 100 mm, ça sonne" style={{width: '760px', maxWidth: '100%', height: 'auto'}} />

**Deux alertes, deux sons.** La secousse joue un la aigu pendant une seconde ; l'ouverture, un la médium, plus grave, pendant trois secondes. À l'oreille, on sait donc ce qui s'est passé. L'événement se produit une seule fois, quand la limite est franchie : pour une nouvelle alerte, il faut d'abord refermer la boîte.

:::info[Et les alarmes des maisons ?]

Dans les maisons, beaucoup de détecteurs de mouvement n'envoient aucun signal : ils sentent la chaleur du corps qui passe devant eux. Notre capteur, lui, envoie une lumière invisible et mesure le temps qu'elle met à revenir.

:::

---

## Étape 3 - Améliorer

1. **Sonner jusqu'au désarmement** : créer la variable `sonnerie`. Les deux événements la mettent à vrai, MENU la remet à faux. Dans « répéter indéfiniment », si `sonnerie` est vraie, jouer une note.
2. **Composer une sirène** : jouer deux notes différentes l'une après l'autre, pendant 300 ms chacune. Quelles notes s'entendent le mieux de loin, ou à travers le carton ?
3. **Laisser un délai au propriétaire** : à l'ouverture, ajouter une pause de 5 000 ms, puis vérifier encore si `alarme` est vraie avant de jouer la note. MENU a ainsi le temps de tout arrêter.

---

:::info[Notes pour l'enseignant·e]

**Une séance possible de 30 minutes**

- 5 min : chercher comment savoir qu'une boîte a été ouverte. Quels signes un capteur pourrait-il remarquer ?
- 10 min : assembler l'alarme de secousse, puis l'essayer sur la carte simulée et sur la vraie.
- 15 min : ajouter l'alarme du couvercle. Un groupe protège sa boîte, un autre tente de l'ouvrir.

Les améliorations demandent une vingtaine de minutes de plus. Prévoir une boîte de moins de 9 cm de haut par groupe.

**Si cela ne marche pas**

- **Rien ne sonne** : l'alarme n'est pas armée. Appuyer sur MENU et regarder la LED.
- **L'ouverture ne sonne qu'une fois** : c'est normal, il faut refermer la boîte avant une nouvelle alerte.
- **L'ouverture ne sonne jamais** : le couvercle est à plus de 100 mm du capteur, ou quelque chose cache le capteur.
- **L'alarme sonne à la fermeture** : poser le couvercle plus doucement.

:::

<details>
<summary>Réponses et corrigés</summary>

- **Comment faire taire l'alarme pour de bon ?** Appuyer sur MENU : `alarme` devient fausse. La note en cours va jusqu'au bout.
- **Quels gestes la font sonner ?** Les gestes secs, qui dépassent 2 g. Soulevée très lentement, la carte ne sonne pas.
- **Quelles notes s'entendent le mieux ?** Les notes aiguës, à l'air libre. Mais le carton étouffe surtout les aigus : comparer boîte ouverte et boîte fermée.
- **Pourquoi vérifier `alarme` une seconde fois après le délai ?** Le propriétaire a pu la désarmer pendant ces cinq secondes.

La sirène, jusqu'au désarmement :

<img src="/img/ressources/lets-steam/r1as12-detecteur-mouvement/03-sirene.webp" alt="Les événements mettent sonnerie à vrai, la boucle joue la sirène, MENU l'arrête" style={{width: '860px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>La sirène en JavaScript</summary>

```javascript
let alarme = false
let sonnerie = false
buttons.onEvent(BoardButton.Menu, ButtonEvent.Pressed, function () {
    alarme = !(alarme)
    sonnerie = false
    if (alarme) {
        leds.setLedRGB(AllColors.Red)
    } else {
        leds.setLedRGBOff()
    }
})
sensors.onMove(BoardMove.Shaken, function () {
    if (alarme) {
        sonnerie = true
    }
})
sensors.onCrossing(Measure.Distance, Crossing.Above, 100, function () {
    if (alarme) {
        sonnerie = true
    }
})
forever(function () {
    if (sonnerie) {
        music.playTone(880, 300)
        music.playTone(587, 300)
    }
})
```

</details>

Le délai du propriétaire :

<img src="/img/ressources/lets-steam/r1as12-detecteur-mouvement/04-delai.webp" alt="Après l'ouverture, attendre 5 secondes et vérifier de nouveau l'alarme" style={{width: '800px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>Le délai en JavaScript</summary>

```javascript
let alarme = false
buttons.onEvent(BoardButton.Menu, ButtonEvent.Pressed, function () {
    alarme = !(alarme)
    if (alarme) {
        leds.setLedRGB(AllColors.Red)
    } else {
        leds.setLedRGBOff()
    }
})
sensors.onCrossing(Measure.Distance, Crossing.Above, 100, function () {
    if (alarme) {
        pause(5000)
        if (alarme) {
            music.playTone(440, 3000)
        }
    }
})
```

</details>

</details>

---

## Aller plus loin

### Pour comprendre

- **Système d'alarme** : d'où vient l'alarme et à quoi elle sert, de la maison à la piscine. https://fr.wikipedia.org/wiki/Système_d'alarme
- **Coffre-fort** : comment on protège des objets de valeur, du Moyen Âge à aujourd'hui. https://fr.wikipedia.org/wiki/Coffre-fort

### Pour s'inspirer

- **Sismographe** : l'instrument qui guette, lui, les secousses de la Terre. https://fr.wikipedia.org/wiki/Sismographe
- **La suite du parcours** : [Animer avec un servomoteur](/ressources/lets-steam/r1as13-servomoteurs), pour fabriquer un verrou qui bouge.

---

*Cette fiche fait partie du projet [Let's STEAM](/projets/lets-steam), financé par le programme Erasmus+. Elle a été adaptée en 2026 à la carte STeaMi. Contenu sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr).*
