---
id: r1as06-morse
title: "Envoyer des messages en code Morse"
sidebar_label: "Envoyer des messages en code Morse"
sidebar_position: 6
---

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem', marginBottom: '1.5rem'}}>

<div style={{flex: 1}}>

# Envoyer des messages en code Morse

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--info">Buzzer</span>
  <span className="badge badge--info">Boutons</span>
  <span className="badge badge--info">Code Morse</span>
  <span className="badge badge--warning">MakeCode</span>
</div>

| Projet | Durée | Difficulté | Âge |
|---|---|---|---|
| Let's STEAM | 30 minutes | Intermédiaire | 11-15 ans |

## Matériel

- 1 carte programmable STeaMi
- 1 câble USB-C qui transporte les données
- 1 ordinateur avec Chrome ou Edge
- Aucun montage : les boutons et le buzzer sont sur la carte
- En option, pour le décodeur de l'étape 3 : 1 deuxième carte STeaMi

## Prérequis

- [Faire clignoter une LED](/ressources/lets-steam/r1as01-led)
- [Utiliser des boutons-poussoirs](/ressources/lets-steam/r1as03-boutons)

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.5rem'}}>
<PdfLink href="https://makecode.steami.cc/docs/static/letssteam/LS_R1AS06_Morse_FR_STeaMi.pdf">Télécharger en PDF</PdfLink>
<PdfLink href="https://www.canva.com/design/DAHfJB1P_UM/x9JyFAVYQdcruXBK4il8_w/view?mode=preview" color="#7d2ae8">Modifier dans Canva</PdfLink>
</div>

Le bouton Canva ouvre un modèle : chaque enseignant·e modifie sa propre copie, avec un compte Canva.

</div>

<img src="/img/ressources/lets-steam/r1as06-morse/icone.svg" alt="Un manipulateur Morse" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

:::info[Fiche mise à jour pour la carte STeaMi]

Cette fiche est la mise à jour, pour la carte **STeaMi**, de la fiche historique du projet Let's STEAM. La première version utilisait la carte STM32 IoT Node, dont l'éditeur MakeCode va être arrêté. Les programmes se créent maintenant sur [makecode.steami.cc](https://makecode.steami.cc/).

:::

:::info[Version STeaMi / MicroPython]

Cette activité existe aussi en **MicroPython**, pour la même carte, dans le projet I-Novmicro : [Code Morse](/ressources/inovmicro-exao/i06-code-morse).

:::

## De quoi parle-t-on ?

Avant le téléphone, un message traversait un océan avec deux signaux seulement : un court, le **point**, et un long, le **trait**. C'est le code Morse. Des radioamateurs l'emploient encore aujourd'hui, et le SOS est connu dans le monde entier.

Pour l'envoyer, un buzzer suffit. Des fours à micro-ondes aux réveils, on en trouve partout. À l'intérieur, une fine membrane vibre. Le nombre de vibrations par seconde s'appelle la **fréquence** et se mesure en hertz (Hz) : notre oreille entend les sons entre 20 et 20 000 Hz environ. Ici, deux boutons et le buzzer de la carte vont vous servir à communiquer en Morse.

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de...

- **Produire** un son avec deux boutons et le buzzer de la carte
- **Expliquer** ce que changent la fréquence et la durée d'un son
- **Communiquer** un mot court en code Morse
- **Respecter** un rythme pour être compris
- **Adapter** un message à une personne qui n'entend pas
- **Expliquer** comment une machine reconnaît une lettre à partir de sons

---

## Étape 1 - Construire

### 1. Repérer les boutons et le buzzer

Pas de montage : tout est déjà sur la carte STeaMi.

<img src="/img/ressources/lets-steam/r1as06-morse/carte.webp" alt="Les deux faces de la carte : 1 bouton A, 2 bouton B, 3 buzzer au dos" style={{width: '420px', maxWidth: '100%', height: 'auto'}} />

1. **Bouton A** : envoie un point
2. **Bouton B** : envoie un trait
3. **Buzzer** : au dos de la carte, à retourner pour le voir

### 2. Connecter la carte à l'ordinateur

Brancher la carte à l'ordinateur avec le câble USB-C (le connecteur est en haut de la carte). Un nouveau lecteur, **STEAMI**, apparaît sur l'ordinateur.

:::info[Attention : sauvegarder ses fichiers]

MakeCode remplace le programme présent sur la carte et efface ses fichiers. Les copier avant s'ils doivent servir.

:::

### 3. Ouvrir MakeCode

Avec Chrome ou Edge, aller sur [makecode.steami.cc](https://makecode.steami.cc/). Sur la page d'accueil, cliquer sur **Nouveau projet** et lui donner un nom parlant, par exemple « Morse ».

### 4. Programmer la carte

Assembler les blocs de l'étape 2, « Programmer », et les essayer sur la carte simulée, à gauche de l'écran. La première fois, ouvrir le menu `...` à droite de **Télécharger**, choisir **Connecter l'appareil** et suivre les étapes. Cliquer ensuite sur **Télécharger** : le programme est prêt !

Avec un autre navigateur, choisir **Télécharger en tant que fichier**, puis glisser le fichier sur le lecteur STEAMI.

### 5. Exécuter, modifier, jouer

Le programme démarre dès qu'il est arrivé sur la carte, puis à chaque mise sous tension. Pour le relancer, appuyer sur le bouton **RESET**, au dos de la carte.

Appuyer sur A, puis sur B : la différence de durée s'entend-elle ? Changer ensuite la fréquence de 440 Hz. Le son devient-il plus grave ou plus aigu ?

---

## Étape 2 - Programmer

Dans la catégorie **Boutons**, prendre deux fois « quand le bouton A est appuyé » et choisir B dans le second. Dans la catégorie **Son**, glisser « jouer 440 Hz pendant 100 ms » dans chacun, puis remplacer 100 par 300 pour le bouton B.

<img src="/img/ressources/lets-steam/r1as06-morse/01-morse.webp" alt="Le bouton A joue 440 Hz pendant 100 ms, le bouton B pendant 300 ms" style={{width: '726px', maxWidth: '100%', height: 'auto'}} />

```javascript
buttons.onEvent(BoardButton.A, ButtonEvent.Pressed, function () {
    music.tone(440, 100)
})
buttons.onEvent(BoardButton.B, ButtonEvent.Pressed, function () {
    music.tone(440, 300)
})
```

### Comment cela fonctionne-t-il ?

Le programme réagit à deux événements : un appui sur A, un appui sur B. Chaque fois, `music.tone` joue un son avec deux nombres :

- **440** est la fréquence en hertz, donc la hauteur du son. C'est un la, la note qui sert à accorder les instruments ;
- **100 ou 300** est la durée en millisecondes. Un trait dure trois fois plus longtemps qu'un point.

### Communiquer en Morse

Chaque lettre a son code, à lire dans le tableau : E s'écrit avec un seul point, O avec trois traits.

<img src="/img/ressources/lets-steam/r1as06-morse/code-morse.webp" alt="Le code Morse international, lettres et chiffres" style={{width: '560px', maxWidth: '100%', height: 'auto'}} />

Le rythme compte aussi. Laisser un silence d'un point entre deux signaux, de trois points entre deux lettres et de sept points entre deux mots. Voici OUI :

<img src="/img/ressources/lets-steam/r1as06-morse/rythme.webp" alt="Le mot OUI en Morse, avec un silence de 300 ms entre deux lettres" style={{width: '560px', maxWidth: '100%', height: 'auto'}} />

Envoyer maintenant SOS, le signal de détresse, à quelqu'un qui a le tableau : trois points, trois traits, trois points, enchaînés comme une seule lettre.

---

## Étape 3 - Améliorer

1. **Montrer aussi le signal aux personnes malentendantes** : dans chaque événement, placer « allumer la LED en rouge » avant le son. Après le son, ajouter une pause de la même durée (100 ou 300 ms), puis « éteindre la LED ».
2. **Écrire le message à l'écran** : créer une variable `message`. À chaque appui, lui ajouter un point ou un tiret avec « concaténation » (catégorie **Texte**), effacer l'écran, puis l'afficher avec « afficher le texte ». Le bas de la croix directionnelle peut vider la variable et l'écran.
3. **Lancer un SOS automatique avec le bouton MENU** : « répéter 3 fois » un point et une pause de 200 ms, puis 3 fois un trait et une pause de 400 ms, puis de nouveau 3 points. La pause commence en même temps que le son : elle compte donc la durée du signal, plus 100 ms de silence.
4. **Faire décoder le message par une deuxième carte** : la première envoie, la seconde écoute avec son microphone et affiche la lettre. Le programme est donné ci-dessous.

### Une carte qui comprend le Morse

Il faut deux cartes. La première garde le programme de l'étape 2 : c'est l'**émettrice**. La seconde reçoit le programme suivant : c'est la **réceptrice**.

Au démarrage, la réceptrice mesure le bruit de la pièce :

<img src="/img/ressources/lets-steam/r1as06-morse/05a-depart.webp" alt="Au démarrage, la carte attend une seconde de silence, puis ajoute 15 dB au bruit de la pièce" style={{width: '414px', maxWidth: '100%', height: 'auto'}} />

Ensuite, elle mesure la durée de chaque son et cherche la lettre :

<img src="/img/ressources/lets-steam/r1as06-morse/05b-boucle.webp" alt="La carte mesure la durée du son, range un point ou un trait, puis affiche la lettre après une seconde de silence" style={{width: '848px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>Le décodeur en JavaScript</summary>

```javascript
let debut = 0
let duree = 0
let fin = 0
let signes = ""
let place = 1
let lettres = "??ETIANMSURWDKGOHVF?L?PJBXCYZQ??"
screen.text("Silence...")
pause(1000)
let seuil = sensors.soundLevel() + 15
sensors.setSoundWindow(20)
screen.clear()
screen.text("J'écoute")
forever(function () {
    debut = control.millis()
    while (sensors.soundLevel() > seuil) {
        pause(10)
    }
    duree = control.millis() - debut
    if (duree > 30) {
        if (duree < 200) {
            signes = signes + "."
            place = place * 2
        } else {
            signes = signes + "-"
            place = place * 2 + 1
        }
        fin = control.millis()
        screen.clear()
        screen.text(signes, ScreenPlace.Center, 2)
    } else if (place > 1 && control.millis() - fin > 1000) {
        screen.clear()
        screen.title(signes)
        screen.text(lettres.charAt(Math.min(place, 31)), ScreenPlace.Center, 5)
        signes = ""
        place = 1
    }
    pause(10)
})
```

</details>

1. Poser les deux cartes l'une à côté de l'autre.
2. Allumer la réceptrice et se taire pendant une seconde. Elle affiche « J'écoute ».
3. Sur l'émettrice, appuyer sur A, puis sur B. La réceptrice affiche un point et un trait.
4. Attendre. Après une seconde de silence, la lettre A apparaît en grand.

<img src="/img/ressources/lets-steam/r1as06-morse/lettre.webp" alt="L'écran de la réceptrice : un point, un trait et la lettre A" style={{width: '190px', maxWidth: '100%', height: 'auto'}} />

Envoyer ensuite un mot, en comptant deux secondes entre les lettres. La carte est moins rapide qu'une oreille entraînée !

### Comment la carte reconnaît-elle un point ou un trait ?

Tout son qui dépasse le bruit de la pièce de 15 décibels (dB) compte comme un signal. La carte mesure sa durée :

| Durée du son | Ce que la carte comprend |
| --- | --- |
| 30 ms ou moins | un bruit, ignoré |
| entre 30 et 200 ms | un point |
| 200 ms ou plus | un trait |

Un silence de plus d'une seconde termine la lettre.

### Comment trouve-t-elle la lettre ?

Les lettres sont rangées dans un arbre. On part du sommet : à gauche pour un point, à droite pour un trait. Pour un point puis un trait, on arrive à A.

<img src="/img/ressources/lets-steam/r1as06-morse/arbre-morse.webp" alt="L'arbre du Morse : chaque lettre a un numéro de place, et le chemin vers A passe par les places 1, 2 et 5" style={{width: '740px', maxWidth: '100%', height: 'auto'}} />

La carte ne voit pas ce dessin. Elle calcule le numéro de la place :

- pour un **point**, elle double la place ;
- pour un **trait**, elle double la place et ajoute 1.

Pour A, 1 devient 2, puis 2 × 2 + 1 = 5. Elle lit alors la lettre à la place 5 du texte `lettres`, en comptant à partir de 0.

**À vous de calculer** : à quelle place arrive-t-on avec un trait, un point et un trait ? Quelle est cette lettre ?

La carte connaît les lettres de A à Z, sans les chiffres. Pour un code inconnu, elle affiche « ? ».

---

:::info[Notes pour l'enseignant·e]

**Une séance possible de 30 minutes**

- 5 min : envoyer une lettre en frappant sur la table, un coup court, un coup long. Est-ce facile à comprendre ?
- 10 min : assembler les deux événements, les essayer sur la carte simulée, puis télécharger.
- 15 min : par deux, dos à dos, l'un envoie un mot de trois lettres, l'autre le décode avec le tableau. Puis on échange.

Les trois premières améliorations demandent une vingtaine de minutes de plus. Pour le décodeur, prévoir deux cartes par groupe et une séance à part.

**Si cela ne marche pas**

- **A et B font le même son** : les deux événements ont gardé la même durée.
- **Le SOS automatique est un son continu** : les pauses manquent, ou sont plus courtes que les sons.
- **La salle devient trop bruyante** : baisser le son avec « régler le volume à », dans la catégorie **Son**, ou n'utiliser que la LED.
- **Le décodeur affiche des signes tout seul** : la pièce est plus bruyante qu'au démarrage. Appuyer sur RESET et refaire la seconde de silence, ou augmenter 15.
- **Le décodeur n'entend rien** : rapprocher les cartes et appuyer sur RESET, dans le silence. Sinon, diminuer 15.
- **Le décodeur affiche « ? » pour SOS** : c'est normal. SOS s'envoie comme une seule lettre, que la carte ne connaît pas. Pour lire S, O, S, attendre deux secondes entre les lettres.
- **Plusieurs groupes dans la même salle** : chaque réceptrice entend aussi les voisins. Éloigner les groupes ou les faire passer tour à tour.
- **Sur la carte simulée** : le curseur du microphone remplace le son. Le geste est plus lent : remplacer 200 par 600, par exemple.

:::

<details>
<summary>Réponses et corrigés</summary>

- Une fréquence plus grande que 440 Hz donne un son plus aigu ; une fréquence plus petite, un son plus grave.
- **Pourquoi des silences ?** Sans eux, on ne sait plus où finit une lettre : deux E de suite ressemblent à un I.
- **Pourquoi E est-il si court ?** C'est la lettre la plus fréquente en anglais : le code fait gagner du temps.
- **Trait, point, trait** : 1, 3, 6, puis 13. À la place 13 se trouve K.
- **Pourquoi 200 ms ?** C'est le milieu entre un point (100 ms) et un trait (300 ms).
- **Pourquoi pas les chiffres ?** Ils ont cinq signes : l'arbre aurait un étage de plus, et le texte serait deux fois plus long.

Le signal lumineux :

<img src="/img/ressources/lets-steam/r1as06-morse/02-led.webp" alt="Chaque bouton allume la LED, joue le son, attend, puis éteint la LED" style={{width: '726px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>Le signal lumineux en JavaScript</summary>

```javascript
buttons.onEvent(BoardButton.A, ButtonEvent.Pressed, function () {
    leds.setLedRGB(AllColors.Red)
    music.tone(440, 100)
    pause(100)
    leds.setLedRGBOff()
})
buttons.onEvent(BoardButton.B, ButtonEvent.Pressed, function () {
    leds.setLedRGB(AllColors.Red)
    music.tone(440, 300)
    pause(300)
    leds.setLedRGBOff()
})
```

</details>

Le message à l'écran :

<img src="/img/ressources/lets-steam/r1as06-morse/03-ecran.webp" alt="Chaque appui ajoute un point ou un tiret au message affiché" style={{width: '860px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>Le message à l'écran en JavaScript</summary>

```javascript
let message = ""
buttons.onEvent(BoardButton.A, ButtonEvent.Pressed, function () {
    music.tone(440, 100)
    message = message + "."
    screen.clear()
    screen.text(message, ScreenPlace.Center, 2)
})
buttons.onEvent(BoardButton.B, ButtonEvent.Pressed, function () {
    music.tone(440, 300)
    message = message + "-"
    screen.clear()
    screen.text(message, ScreenPlace.Center, 2)
})
buttons.onEvent(BoardButton.Down, ButtonEvent.Pressed, function () {
    message = ""
    screen.clear()
})
```

</details>

Le SOS automatique :

<img src="/img/ressources/lets-steam/r1as06-morse/04-sos.webp" alt="Trois points, trois traits, trois points" style={{width: '400px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>Le SOS en JavaScript</summary>

```javascript
buttons.onEvent(BoardButton.Menu, ButtonEvent.Pressed, function () {
    for (let index = 0; index < 3; index++) {
        music.tone(440, 100)
        pause(200)
    }
    for (let index = 0; index < 3; index++) {
        music.tone(440, 300)
        pause(400)
    }
    for (let index = 0; index < 3; index++) {
        music.tone(440, 100)
        pause(200)
    }
})
```

</details>

</details>

---

## Aller plus loin

### Pour comprendre

- **Code Morse international** : son histoire, ses règles et le tableau complet, avec les accents et la ponctuation. https://fr.wikipedia.org/wiki/Code_Morse_international
- **Son** : d'où viennent les sons, comment ils se propagent et comment nous les entendons. https://fr.wikipedia.org/wiki/Son_(physique)

### Pour s'inspirer

- **SOS** : pourquoi ces trois lettres-là ? https://fr.wikipedia.org/wiki/SOS
- **Radioamateur** : parler avec des inconnus à l'autre bout du monde, sans Internet. https://fr.wikipedia.org/wiki/Radioamateur
- **La suite du parcours** : [Composer une mélodie](/ressources/lets-steam/r1as07-musique), puis [Fabriquer un thérémine](/ressources/lets-steam/r1as08-theremine).

---

*Cette fiche fait partie du projet [Let's STEAM](/projets/lets-steam), financé par le programme Erasmus+. Elle a été adaptée en 2026 à la carte STeaMi. Contenu sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr).*
