---
id: r1as01-led
title: "Faire clignoter une LED"
sidebar_label: "Faire clignoter une LED"
sidebar_position: 1
---

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem', marginBottom: '1.5rem'}}>

<div style={{flex: 1}}>

# Faire clignoter une LED

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--info">LED</span>
  <span className="badge badge--info">Boucle</span>
  <span className="badge badge--warning">MakeCode</span>
</div>

| Projet | Durée | Difficulté | Âge |
|---|---|---|---|
| Let's STEAM | 15 minutes | Débutant | 11-15 ans |

## Matériel

- 1 carte programmable STeaMi
- 1 câble USB-C qui transporte les données
- 1 ordinateur avec Chrome ou Edge
- Aucun montage : la LED est sur la carte

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.5rem'}}>
<PdfLink href="https://makecode.steami.cc/docs/static/letssteam/LS_R1AS01_LED_FR_STeaMi.pdf">Télécharger en PDF</PdfLink>
<PdfLink href="https://www.canva.com/design/DAHfItb6H-M/h9CEFDepAH1O_IIIz51jBQ/view?mode=preview" color="#7d2ae8">Modifier dans Canva</PdfLink>
</div>

Le bouton Canva ouvre un modèle : chaque enseignant·e modifie sa propre copie, avec un compte Canva.

</div>

<img src="/img/ressources/lets-steam/r1as01-led/icone.png" alt="Une LED rouge" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

:::info[Fiche mise à jour pour la carte STeaMi]

Cette fiche est la mise à jour, pour la carte **STeaMi**, de la fiche historique du projet Let's STEAM. La première version utilisait la carte STM32 IoT Node, dont l'éditeur MakeCode va être arrêté. Les programmes se créent maintenant sur [makecode.steami.cc](https://makecode.steami.cc/).

:::

:::info[Version STeaMi / MicroPython]

Cette activité existe aussi en **MicroPython**, pour la même carte, dans le projet I-Novmicro : [Faire clignoter une LED](/ressources/inovmicro-exao/i01-led).

:::

## De quoi parle-t-on ?

Le voyant d'un chargeur, la veilleuse d'un téléviseur, le feu arrière d'un vélo : la plupart de ces lumières sont des LED. Une LED (en anglais *light-emitting diode*, diode électroluminescente) est un composant électronique qui produit de la lumière quand un courant la traverse. Elle sert à éclairer, ou à dire quelque chose : la batterie est vide, la machine est allumée.

Celle de la STeaMi est juste au-dessus du bouton MENU. Elle est reliée au microcontrôleur, le petit ordinateur de la carte. Quand le programme fait passer le courant, la LED s'allume ; quand il le coupe, elle s'éteint. Dans cette activité de prise en main, vous allez écrire votre premier programme : la faire clignoter.

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de...

- **Assembler** des blocs pour écrire un premier programme dans MakeCode
- **Essayer** un programme sur la carte simulée, puis l'envoyer sur la vraie carte
- **Commander** la LED de la carte
- **Expliquer** à quoi servent les pauses dans un clignotement
- **Imaginer** d'autres signaux lumineux : feu tricolore, SOS

---

## Étape 1 - Construire

### 1. Connecter la carte à l'ordinateur

Brancher la carte à l'ordinateur avec le câble USB-C (le connecteur est en haut de la carte). Un nouveau lecteur, **STEAMI**, apparaît sur l'ordinateur.

:::info[Attention : sauvegarder ses fichiers]

MakeCode remplace le programme présent sur la carte et efface ses fichiers. Les copier avant s'ils doivent servir.

:::

### 2. Ouvrir MakeCode

Avec Chrome ou Edge, aller sur [makecode.steami.cc](https://makecode.steami.cc/). Cliquer sur **Nouveau projet**, lui donner un nom parlant, par exemple « Clignotant », puis cliquer sur **Créer**.

À gauche, une carte simulée essaie le programme. Au milieu, les catégories rangent les blocs par couleur. À droite, on assemble les blocs.

### 3. Assembler les blocs

**Trouver la boucle infinie.** La LED doit clignoter sans fin : ses blocs vont dans « répéter indéfiniment ». Ce bloc est déjà dans un nouveau projet, à côté de « au démarrage », qui restera vide. Il se trouve aussi dans la catégorie **Boucles**.

<img src="/img/ressources/lets-steam/r1as01-led/nouveau-projet.webp" alt="Un nouveau projet dans MakeCode, avec les blocs au démarrage et répéter indéfiniment" style={{width: '760px', maxWidth: '100%', height: 'auto'}} />

**Allumer la LED.** Ouvrir la catégorie **LED** et faire glisser le bloc « allumer la LED en rouge » à l'intérieur de « répéter indéfiniment ». Sur la carte simulée, la LED s'allume aussitôt. Le petit menu du bloc permet de choisir une autre couleur.

<img src="/img/ressources/lets-steam/r1as01-led/categorie-led.webp" alt="La catégorie LED et le bloc allumer la LED en rouge" style={{width: '760px', maxWidth: '100%', height: 'auto'}} />

**Créer le clignotement.** Dans la catégorie **Boucles**, prendre le bloc « pause » et le placer sous « allumer la LED en rouge ». Le régler sur 500 ms : 500 millisecondes font une demi-seconde.

<img src="/img/ressources/lets-steam/r1as01-led/categorie-boucles.webp" alt="La catégorie Boucles et le bloc pause" style={{width: '760px', maxWidth: '100%', height: 'auto'}} />

Dans la catégorie **LED**, prendre « éteindre la LED » et le placer sous la pause. Ajouter dessous une deuxième pause de 500 ms. Sans elle, la LED se rallumerait aussitôt et on ne la verrait pas s'éteindre.

:::info[Gagner du temps]

Pour copier un bloc déjà réglé, faire un clic droit dessus, puis choisir **Dupliquer**.

:::

Sur la carte simulée, la LED reste allumée une demi-seconde, puis éteinte une demi-seconde, et recommence sans fin.

<img src="/img/ressources/lets-steam/r1as01-led/programme-termine.webp" alt="Le programme terminé : la LED clignote sur la carte simulée" style={{width: '760px', maxWidth: '100%', height: 'auto'}} />

### 4. Programmer la carte

La première fois, ouvrir le menu `...` à droite de **Télécharger**, choisir **Connecter l'appareil** et suivre les étapes. Cliquer ensuite sur **Télécharger** : le programme est copié sur la carte et la LED se met à clignoter.

Avec un autre navigateur, choisir **Télécharger en tant que fichier**, puis glisser le fichier sur le lecteur STEAMI.

### 5. Exécuter, modifier, s'amuser

Le programme démarre dès qu'il est arrivé sur la carte, puis à chaque mise sous tension. Pour le relancer, appuyer sur le bouton **RESET**, au dos de la carte.

Changer maintenant les durées : que se passe-t-il avec 100 ms ? avec 2 000 ms ? Essayer aussi deux pauses différentes, puis une autre couleur. À chaque essai, cliquer de nouveau sur **Télécharger**.

---

## Étape 2 - Programmer

<img src="/img/ressources/lets-steam/r1as01-led/clignoter.webp" alt="Répéter indéfiniment : allumer la LED en rouge, pause 500 ms, éteindre la LED, pause 500 ms" style={{width: '273px', maxWidth: '100%', height: 'auto'}} />

### Comment cela fonctionne-t-il ?

La carte exécute les blocs de haut en bas, puis recommence. MakeCode sait aussi montrer ce programme sous forme de texte, en JavaScript : il suffit de cliquer sur **JavaScript**, en haut de l'écran.

```javascript
forever(function () {
    leds.setLedRGB(AllColors.Red)
    pause(500)
    leds.setLedRGBOff()
    pause(500)
})
```

- `forever` correspond à « répéter indéfiniment » : la carte exécute les instructions entre accolades, puis recommence.
- `setLedRGB` allume la LED dans la couleur choisie.
- `pause` attend le nombre de millisecondes indiqué.
- `setLedRGBOff` éteint la LED.

:::info[Copier un programme dans MakeCode]

Dans toutes les fiches, le code JavaScript peut se coller dans l'éditeur : cliquer sur **JavaScript**, coller, puis revenir à **Blocs**. Les blocs apparaissent assemblés.

:::

---

## Étape 3 - Améliorer

1. **Créer un feu tricolore** : vert pendant 3 secondes, jaune (pour l'orange) pendant 1 seconde, puis rouge pendant 3 secondes. Il suffit de trois couleurs et de trois pauses.
2. **Lancer un SOS en Morse** : trois éclats courts, trois longs, trois courts, puis une longue pause. La fiche [Envoyer des messages en code Morse](/ressources/lets-steam/r1as06-morse) apprend à envoyer d'autres messages.

---

:::info[Notes pour l'enseignant·e]

**Une séance possible de 15 minutes**

- 3 min : brancher la carte et ouvrir MakeCode. Un groupe déjà prêt aide ses voisins.
- 7 min : assembler les blocs, regarder la carte simulée, puis télécharger le programme.
- 5 min : changer les durées. Avant chaque essai, demander : « Que va faire la LED ? »

Les améliorations demandent une dizaine de minutes de plus.

**Si cela ne marche pas**

- **La LED reste allumée** : il manque la seconde pause, ou le bloc « éteindre la LED ».
- **Rien ne change sur la carte** : le nouveau programme n'a pas été téléchargé.
- **Un élève est sensible aux flashs** : garder des pauses de 200 ms ou plus.

:::

<details>
<summary>Réponses et corrigés</summary>

- Avec 100 ms, la LED s'allume 5 fois par seconde. Avec 2 000 ms, un cycle complet dure 4 secondes.
- Avec deux pauses différentes, la première règle le temps allumé, la seconde le temps éteint.
- Sans la seconde pause, la LED semble toujours allumée : elle se rallume trop vite pour nos yeux.

Le feu tricolore :

```javascript
forever(function () {
    leds.setLedRGB(AllColors.Green)
    pause(3000)
    leds.setLedRGB(AllColors.Yellow)
    pause(1000)
    leds.setLedRGB(AllColors.Red)
    pause(3000)
})
```

Le SOS, avec une fonction qui évite de répéter les mêmes blocs :

```javascript
function flash(ms: number) {
    leds.setLedRGB(AllColors.White)
    pause(ms)
    leds.setLedRGBOff()
    pause(200)
}
forever(function () {
    for (let i = 0; i < 3; i++) {
        flash(200)
    }
    pause(400)
    for (let i = 0; i < 3; i++) {
        flash(600)
    }
    pause(400)
    for (let i = 0; i < 3; i++) {
        flash(200)
    }
    pause(1200)
})
```

La pause de 1 200 ms sépare deux messages.

</details>

---

## Aller plus loin

### Pour comprendre

- **Diode électroluminescente** : l'histoire des LED, leur fonctionnement et leurs couleurs. https://fr.wikipedia.org/wiki/Diode_électroluminescente
- **Courant électrique** : ce qui se déplace dans un circuit et comment on le mesure. https://fr.wikipedia.org/wiki/Courant_électrique

### Pour s'inspirer

- **La LED en blocs** : d'autres programmes pour la LED de la carte, sur le [wiki STeaMi](https://wiki.steami.cc/docs/software/blocs/apprendre/premiers-programmes/led/).
- **La suite du parcours** : [Utiliser des boutons-poussoirs](/ressources/lets-steam/r1as03-boutons), pour que la LED réponde à un geste.

---

*Cette fiche fait partie du projet [Let's STEAM](/projets/lets-steam), financé par le programme Erasmus+. Elle a été adaptée en 2026 à la carte STeaMi. Contenu sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr).*
