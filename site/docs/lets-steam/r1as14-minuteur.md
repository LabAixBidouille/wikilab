---
id: r1as14-minuteur
title: "Fabriquer un minuteur à œufs électronique"
sidebar_label: "Fabriquer un minuteur à œufs électronique"
sidebar_position: 14
---

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem', marginBottom: '1.5rem'}}>

<div style={{flex: 1}}>

# Fabriquer un minuteur à œufs électronique

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--info">Servomoteur</span>
  <span className="badge badge--info">Jacdac</span>
  <span className="badge badge--info">Chronomètre</span>
  <span className="badge badge--warning">MakeCode</span>
</div>

| Projet | Durée | Difficulté | Âge |
|---|---|---|---|
| Let's STEAM | 60 minutes | Avancé | 11-15 ans |

## Matériel

- 1 carte programmable STeaMi
- 1 câble USB-C qui transporte les données
- 1 ordinateur avec Chrome ou Edge
- 1 module Jacdac « Servo » et 1 servomoteur SG-90
- 1 module Jacdac « Power », son chargeur et 2 câbles Jacdac
- Du carton, un bâton léger, des ciseaux et du ruban adhésif

## Prérequis

- [Animer avec un servomoteur](/ressources/lets-steam/r1as13-servomoteurs)

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.5rem'}}>
<PdfLink href="https://makecode.steami.cc/docs/static/letssteam/LS_R1AS14_Egg_Timer_FR_STeaMi.pdf">Télécharger en PDF</PdfLink>
<PdfLink href="https://www.canva.com/design/DAHfJjKRNH4/nTnC_crsq84J3f8epu3QLQ/view?mode=preview" color="#7d2ae8">Modifier dans Canva</PdfLink>
</div>

Le bouton Canva ouvre un modèle : chaque enseignant·e modifie sa propre copie, avec un compte Canva.

</div>

<img src="/img/ressources/lets-steam/r1as14-minuteur/icone.svg" alt="Un œuf au plat" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

:::info[Fiche mise à jour pour la carte STeaMi]

Cette fiche est la mise à jour, pour la carte **STeaMi**, de la fiche historique du projet Let's STEAM. La première version utilisait la carte STM32 IoT Node, dont l'éditeur MakeCode va être arrêté. Les programmes se créent maintenant sur [makecode.steami.cc](https://makecode.steami.cc/).

:::

:::info[Version STeaMi / MicroPython]

Cette activité existe aussi en **MicroPython**, pour la même carte, dans le projet I-Novmicro : [Fabriquer un minuteur électronique](/ressources/inovmicro-exao/i14-minuteur-electronique).

:::

## De quoi parle-t-on ?

Un œuf à la coque trop cuit, et les mouillettes n'ont plus rien à tremper ! Pour réussir, beaucoup de cuisiniers suivent la règle 3-6-9 : 3 minutes pour un œuf à la coque, 6 minutes pour un œuf mollet, 9 minutes pour un œuf dur. On compte à partir du moment où l'œuf plonge dans l'eau bouillante.

Vous allez fabriquer un minuteur qui connaît ces trois cuissons. Un cadran en carton, une aiguille et un servomoteur montrent le temps qui reste, puis la carte sonne.

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de...

- **Construire** un objet qui montre une mesure
- **Convertir** un temps en angle
- **Utiliser** un chronomètre plutôt qu'une suite de pauses
- **Prévoir** par le calcul ce que l'aiguille va montrer
- **Adapter** le minuteur à un autre usage que la cuisine

---

## Étape 1 - Construire

### 1. Refaire le montage du servomoteur

Reprendre le montage de la fiche [Animer avec un servomoteur](/ressources/lets-steam/r1as13-servomoteurs) : relier la carte au module Power, puis au module Servo. Brancher le servomoteur sur la sortie **S1** et le chargeur sur le module Power. Sur [makecode.steami.cc](https://makecode.steami.cc/), créer un projet et ajouter l'extension **jacdac-servo**.

### 2. Découper le cadran

:::tip[**Ressource imprimable incluse dans le PDF.**]

- Le cadran à découper, sur la dernière page. Imprimer cette page à 100 %, sans l'ajuster : le cadran mesure alors 16 cm de large.

:::

<img src="/img/ressources/lets-steam/r1as14-minuteur/cadran.webp" alt="Le cadran à découper, gradué de 0 à 9 minutes" style={{width: '500px', maxWidth: '100%', height: 'auto'}} />

Découper le cadran et le coller sur un carton rigide (2). Percer un trou au centre de la cible, juste assez large pour l'axe du servomoteur.

### 3. Fixer le servomoteur

Passer l'axe dans le trou, par-derrière. Tenir le moteur avec du ruban adhésif (3). L'axe doit dépasser devant et tourner sans frotter contre le carton.

### 4. Programmer la carte

Assembler le premier programme de l'étape 2, l'essayer sur la carte simulée, puis cliquer sur **Télécharger**. L'axe se place tout seul sur l'angle 0. Attendre qu'il s'arrête.

### 5. Poser l'aiguille

Coller un bâton léger, de moins de 7 cm, sur un des bras livrés avec le servomoteur. Enfoncer ce bras sur l'axe pour que l'aiguille montre le 0 (5). Ne pas tourner l'axe à la main : cela peut abîmer les engrenages. Si l'aiguille est mal placée, retirer le bras et le poser de nouveau.

<img src="/img/ressources/lets-steam/r1as14-minuteur/bricolage.webp" alt="Trois étapes du bricolage : 2 coller le cadran et percer un trou, 3 scotcher le moteur derrière, 5 poser l'aiguille sur le 0" style={{width: '400px', maxWidth: '100%', height: 'auto'}} />

---

## Étape 2 - Programmer

### Lancer trois minutes

Le minuteur retient deux nombres : `duree`, le temps choisi en secondes, et `reste`, le temps qui manque avant la fin. Créer ces deux variables, puis assembler le programme. Le bouton A lance trois minutes.

<img src="/img/ressources/lets-steam/r1as14-minuteur/demarrage.webp" alt="Au démarrage, tourner le servo à 0. Le bouton A met duree à 180 et démarre le chronomètre" style={{width: '690px', maxWidth: '100%', height: 'auto'}} />

<img src="/img/ressources/lets-steam/r1as14-minuteur/boucle.webp" alt="La boucle calcule le temps restant et tourne le servo à reste divisé par 3" style={{width: '712px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>Le même programme en JavaScript</summary>

```javascript
let duree = 0
let reste = 0
modules.servo1.setAngle(0)
buttons.onEvent(BoardButton.A, ButtonEvent.Pressed, function () {
    duree = 180
    loops.startStopwatch()
})
forever(function () {
    reste = Math.max(duree - loops.stopwatch(), 0)
    modules.servo1.setAngle(reste / 3)
    pause(100)
})
```

</details>

<img src="/img/ressources/lets-steam/r1as14-minuteur/trois-cuissons.webp" alt="L'aiguille montre le temps qui reste : 60 degrés pour 3 minutes, 120 pour 6 minutes, 180 pour 9 minutes" style={{width: '760px', maxWidth: '100%', height: 'auto'}} />

À chaque tour de boucle, la carte enlève à `duree` le temps déjà compté par le chronomètre. Le cadran va de 0 à 9 minutes, soit 540 secondes pour 180 degrés. Un degré vaut donc 3 secondes : voilà pourquoi on divise par 3. « max » empêche le reste de passer sous 0.

**Essayer sans attendre.** Remplacer 180 par 30 : l'aiguille part de 10 degrés et revient à 0 en une demi-minute. Sur la carte simulée, cliquer sur **ADD SIMULATORS** pour voir le servomoteur. Remettre ensuite 180.

:::info[Pourquoi un chronomètre ?]

On pourrait répéter 180 fois une « pause » d'une seconde. Mais les autres blocs prennent aussi un peu de temps : ces petits retards s'ajoutent, et l'œuf cuirait trop longtemps. Le chronomètre, lui, compte les secondes tout seul, pendant que le programme fait autre chose.

:::

### Trois cuissons et une sonnerie

Garder « au démarrage » et le bouton A. Ajouter le bouton B pour 6 minutes et le bouton MENU pour 9 minutes.

<img src="/img/ressources/lets-steam/r1as14-minuteur/boutons.webp" alt="Le bouton B met duree à 360, le bouton MENU à 540" style={{width: '745px', maxWidth: '100%', height: 'auto'}} />

Remplacer enfin la boucle par celle-ci : elle joue un air quand le temps est écoulé.

<img src="/img/ressources/lets-steam/r1as14-minuteur/boucle-sonnerie.webp" alt="La boucle tourne le servo pendant la cuisson, puis joue l'air alarme quand le reste vaut 0" style={{width: '728px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>Le programme complet en JavaScript</summary>

```javascript
let duree = 0
let reste = 0
modules.servo1.setAngle(0)
buttons.onEvent(BoardButton.A, ButtonEvent.Pressed, function () {
    duree = 180
    loops.startStopwatch()
})
buttons.onEvent(BoardButton.B, ButtonEvent.Pressed, function () {
    duree = 360
    loops.startStopwatch()
})
buttons.onEvent(BoardButton.Menu, ButtonEvent.Pressed, function () {
    duree = 540
    loops.startStopwatch()
})
forever(function () {
    if (duree > 0) {
        reste = Math.max(duree - loops.stopwatch(), 0)
        modules.servo1.setAngle(reste / 3)
        if (reste == 0) {
            duree = 0
            music.playTune(Tune.Alarm)
        }
    }
    pause(100)
})
```

</details>

Quand `duree` dépasse 0, une cuisson est en cours. Sinon, la carte attend sans rien faire. À la fin, `duree` revient à 0. Ainsi, l'air n'est joué qu'une seule fois.

:::info[Attention : l'eau bouillante]

Un adulte s'occupe de la casserole. La carte, les modules et les fils restent loin de l'eau et de la plaque de cuisson.

:::

**Faire cuire un œuf.** Plonger l'œuf dans l'eau bouillante et appuyer aussitôt sur le bouton.

**Essayer, puis expliquer.** Lancer une cuisson avec A. Une minute plus tard, appuyer sur B : que fait l'aiguille ? Chercher dans le programme le bloc qui explique ce que l'on voit.

**Prévoir avant d'essayer.** Deux minutes après un appui sur B, combien de minutes reste-t-il ? Quel est alors l'angle de l'aiguille ? Faire le calcul, puis vérifier sur la carte simulée.

:::info[Le saviez-vous ?]

Avant les horloges, on mesurait le temps avec ce qui s'écoule : du sable dans un sablier, de l'eau dans une clepsydre. Notre minuteur fait comme eux : il montre ce qui reste.

:::

---

## Étape 3 - Améliorer

1. **Régler la durée** : un gros œuf, ou un œuf qui sort du réfrigérateur, demande plus de temps. Avec la croix directionnelle, ajouter 30 secondes à `duree`, ou les retirer.
2. **Sonner jusqu'à ce qu'on vienne** : dans une cuisine bruyante, un seul air ne suffit pas. Le répéter et faire clignoter la LED tant que personne n'appuie sur un bouton.
3. **Étalonner le minuteur** : le comparer trois fois au chronomètre d'un téléphone, sur 9 minutes. L'aiguille arrive-t-elle sur 0 au bon moment ? Noter les écarts et calculer leur moyenne.

---

:::info[Notes pour l'enseignant·e]

**Une séance possible de 60 minutes**

- 10 min : refaire le montage du servomoteur et vérifier que l'axe tourne.
- 15 min : découper le cadran, percer le carton, fixer le servomoteur.
- 20 min : écrire le premier programme, l'essayer, puis poser l'aiguille.
- 15 min : ajouter les trois cuissons et la sonnerie, comparer les minuteurs.

**Si cela ne marche pas**

- **L'aiguille va à l'envers** : écrire 180 au démarrage et 180 - reste / 3 dans la boucle.
- **L'aiguille est décalée** : relancer la carte, attendre l'arrêt, puis replacer le bras sur l'axe.

:::

<details>
<summary>Réponses et corrigés</summary>

- Deux minutes après B, il reste 4 minutes : 240 / 3 = 80 degrés.
- Un appui sur B pendant une cuisson fait repartir le chronomètre : l'aiguille saute sur 6 minutes.

Pour aller plus vite, ce programme court montre aussi les minutes et les secondes à l'écran. Il démarre tout seul, pour trois minutes.

<img src="/img/ressources/lets-steam/r1as14-minuteur/03-ecran.webp" alt="Le temps restant à l'écran, en minutes et en secondes" style={{width: '860px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>Le temps à l'écran en JavaScript</summary>

```javascript
let duree = 180
let reste = 0
forever(function () {
    reste = Math.max(duree - loops.stopwatch(), 0)
    modules.servo1.setAngle(reste / 3)
    screen.clear()
    screen.value(Math.trunc(reste / 60), "min")
    screen.subtitle("" + Math.trunc(reste % 60) + " s")
    pause(500)
})
```

</details>

</details>

---

## Aller plus loin

### Pour comprendre

- **Minuteur** : des ressorts aux applications, tous les objets qui comptent à rebours. https://fr.wikipedia.org/wiki/Minuteur
- **Sablier** : mesurer le temps avec du sable, en cuisine comme sur les bateaux. https://fr.wikipedia.org/wiki/Sablier

### Pour s'inspirer

- **Œuf à la coque** : l'histoire et la recette d'une cuisson de trois minutes. https://fr.wikipedia.org/wiki/Œuf_à_la_coque
- **Technique Pomodoro** : découper son travail avec un minuteur de cuisine en forme de tomate. https://fr.wikipedia.org/wiki/Technique_Pomodoro
- **La suite du parcours** : [Collecter des données avec MakeCode](/ressources/lets-steam/r1as15-collecte-donnees).

---

*Cette fiche fait partie du projet [Let's STEAM](/projets/lets-steam), financé par le programme Erasmus+. Elle a été adaptée en 2026 à la carte STeaMi. Contenu sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr).*
