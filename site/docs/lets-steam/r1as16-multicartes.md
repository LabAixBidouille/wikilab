---
id: r1as16-multicartes
title: "Créer une station météo à plusieurs cartes"
sidebar_label: "Créer une station météo à plusieurs cartes"
sidebar_position: 16
---

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem', marginBottom: '1.5rem'}}>

<div style={{flex: 1}}>

# Créer une station météo à plusieurs cartes

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--primary">Sciences</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--info">Radio</span>
  <span className="badge badge--info">Capteurs</span>
  <span className="badge badge--info">Écran</span>
  <span className="badge badge--warning">MakeCode</span>
</div>

| Projet | Durée | Difficulté | Âge |
|---|---|---|---|
| Let's STEAM | 50 minutes | Avancé | 11-15 ans |

## Matériel

- 1 carte programmable STeaMi
- 1 câble USB-C qui transporte les données
- 1 ordinateur avec Chrome ou Edge
- 1 à 3 autres cartes STeaMi, avec leurs câbles
- 1 batterie par carte, pour les éloigner (facultatif)

## Prérequis

- [Collecter des données avec MakeCode](/ressources/lets-steam/r1as15-collecte-donnees)

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.5rem'}}>
<PdfLink href="https://makecode.steami.cc/docs/static/letssteam/LS_R1AS16_Multi_Board_FR_STeaMi.pdf">Télécharger en PDF</PdfLink>
<PdfLink href="https://www.canva.com/design/DAHfJkEKWHk/ac3NnCR_pZsx3C2c2rZP3Q/view?mode=preview" color="#7d2ae8">Modifier dans Canva</PdfLink>
</div>

Le bouton Canva ouvre un modèle : chaque enseignant·e modifie sa propre copie, avec un compte Canva.

</div>

<img src="/img/ressources/lets-steam/r1as16-multicartes/icone.webp" alt="Des ondes radio" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

:::info[Fiche mise à jour pour la carte STeaMi]

Cette fiche est la mise à jour, pour la carte **STeaMi**, de la fiche historique sur les projets multicartes, écrite avec le projet Magnetics. La première version utilisait la carte STM32 IoT Node et une extension MakeCode. La carte STeaMi a sa propre radio et ses propres blocs : il n'y a plus d'extension à installer. Les programmes se créent sur [makecode.steami.cc](https://makecode.steami.cc/).

:::

:::info[Version STeaMi / MicroPython]

Cette activité existe aussi en **MicroPython**, pour la même carte, dans le projet I-Novmicro : [Créer une station météo à plusieurs cartes](/ressources/inovmicro-exao/i16-station-meteo-radio).

:::

## De quoi parle-t-on ?

Une station météo ne travaille jamais seule : des milliers de stations envoient leurs mesures, et c'est en les réunissant qu'on prévoit le temps.

Dans cette activité, chaque équipe programme une carte. Trois cartes mesurent, une quatrième rassemble et affiche tout. Les messages passent par radio, sans fil. Aucune équipe ne peut réussir sans les autres !

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de...

- **Envoyer** et **recevoir** des mesures par radio
- **Répartir** un travail entre plusieurs cartes
- **Expliquer** ce que contient un message : un groupe, un nom et une valeur
- **Justifier** une pause au hasard entre deux envois
- **Chercher** la portée de la radio et la cause d'une panne

---

## Étape 1 - Construire

### 1. Se répartir les rôles

Former des groupes de quatre équipes : température, humidité, pression et collectrice. Chaque équipe a une carte et un ordinateur. Sur le schéma, trois cartes émettrices (3) mesurent et envoient, la carte collectrice (4) écoute et affiche.

<img src="/img/ressources/lets-steam/r1as16-multicartes/station.webp" alt="3 trois cartes émettrices envoient temp = 21, hum = 45 et pres = 1013 ; 4 une carte collectrice affiche 21 °C, 45 % et 1013 hPa" style={{width: '380px', maxWidth: '100%', height: 'auto'}} />

Avec deux cartes seulement : une émettrice et une collectrice.

### 2. Choisir un numéro de groupe radio

Prendre un nombre de 0 à 255, le même pour les quatre cartes. Deux groupes voisins prennent deux numéros différents : sinon, leurs messages se mélangent.

### 3. Se mettre d'accord sur les mots

Les mesures s'appellent `temp`, `hum` et `pres`. Les écrire au tableau : si une équipe écrit `Temp` avec une majuscule, la collectrice ne la comprendra pas.

### 4. Connecter la carte à l'ordinateur

Brancher la carte à l'ordinateur avec le câble USB-C (le connecteur est en haut de la carte). Un nouveau lecteur, **STEAMI**, apparaît sur l'ordinateur.

:::info[Attention : sauvegarder ses fichiers]

MakeCode remplace le programme présent sur la carte et efface ses fichiers. Les copier avant s'ils doivent servir.

:::

Il n'y a rien d'autre à brancher : le capteur et la radio sont déjà sur la carte.

### 5. Ouvrir MakeCode

Avec Chrome ou Edge, aller sur [makecode.steami.cc](https://makecode.steami.cc/). Sur la page d'accueil, cliquer sur **Nouveau projet** et lui donner un nom parlant, par exemple « Emettrice ». L'équipe collectrice choisit plutôt « Collectrice ».

---

## Étape 2 - Programmer

### Programmer une carte émettrice

Voici le programme de l'équipe température. Remplacer 1 par le numéro du groupe.

<img src="/img/ressources/lets-steam/r1as16-multicartes/emettrice.webp" alt="Au démarrage, choisir le groupe radio 1 ; répéter indéfiniment : envoyer par radio la valeur temp, égale à la température arrondie, puis attendre entre 4000 et 6000 ms" style={{width: '765px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>Le même programme en JavaScript</summary>

```javascript
radio.setGroup(1)
forever(function () {
    radio.sendValue("temp", Math.round(sensors.temperature()))
    pause(randint(4000, 6000))
})
```

</details>

**Et les deux autres équipes ?**

| Équipe | Nom à envoyer | Bloc de mesure |
|---|---|---|
| Température | `temp` | température (°C) |
| Humidité | `hum` | humidité relative (%) |
| Pression | `pres` | pression (hPa) |

**Que contient un message ?** Un groupe, un nom et une valeur. Le nom dit de quoi on parle : 45, est-ce une température ou une humidité ? Le bloc « arrondi » enlève les chiffres après la virgule.

<img src="/img/ressources/lets-steam/r1as16-multicartes/messages.webp" alt="Trois messages : groupe 1, nom temp, valeur 21 ; groupe 1, nom hum, valeur 45 ; groupe 1, nom pres, valeur 1013" style={{width: '640px', maxWidth: '100%', height: 'auto'}} />

**Pourquoi une pause au hasard ?** Envoyer un message prend environ une demi-seconde. Si deux cartes parlent en même temps, un message peut se perdre. Avec des pauses toutes identiques, elles se gêneraient à chaque fois. Le hasard les décale.

<img src="/img/ressources/lets-steam/r1as16-multicartes/pauses.webp" alt="Sur une ligne du temps, les envois de température, d'humidité et de pression tombent à des moments différents" style={{width: '640px', maxWidth: '100%', height: 'auto'}} />

**Une carte peut-elle parler et écouter ?** Pas en même temps : pendant qu'elle envoie, elle n'entend rien. C'est pour cela que la collectrice se contente d'écouter.

### Programmer la carte collectrice

Créer trois variables : `temperature`, `humidite` et `pression`. Dans « quand la radio reçoit », faire glisser **nom** et **valeur** à leur place.

<img src="/img/ressources/lets-steam/r1as16-multicartes/collectrice.webp" alt="Quand la radio reçoit nom et valeur, ranger la valeur dans temperature, humidite ou pression selon le nom, puis effacer l'écran et afficher les trois mesures" style={{width: '860px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>Le même programme en JavaScript</summary>

```javascript
let temperature = 0
let humidite = 0
let pression = 0
radio.setGroup(1)
radio.onReceivedValue(function (name, value) {
    if (name == "temp") {
        temperature = value
    } else if (name == "hum") {
        humidite = value
    } else if (name == "pres") {
        pression = value
    }
    screen.clear()
    screen.text("" + temperature + " °C", ScreenPlace.Top, 2)
    screen.text("" + humidite + " %", ScreenPlace.Center, 2)
    screen.text("" + pression + " hPa", ScreenPlace.Bottom, 2)
})
```

</details>

À chaque message, la carte regarde le nom, range la valeur dans la bonne variable, puis efface l'écran et réécrit tout. Les variables gardent la dernière mesure de chaque équipe.

### Essayer sans deuxième carte

Sous la carte simulée, un champ joue le rôle de l'autre carte. Écrire `temp=21` et cliquer sur le bouton à sa droite. Continuer avec `hum=45`, puis `pres=1013`.

### Faire parler deux cartes simulées

Avant de passer aux vraies cartes, l'émettrice et la collectrice peuvent se parler sur un seul ordinateur. L'adresse [makecode.steami.cc/multi](https://makecode.steami.cc/multi) affiche deux éditeurs côte à côte.

1. Ouvrir le programme « Emettrice » à gauche et « Collectrice » à droite, avec le même numéro de groupe. Les programmes faits sur cet ordinateur sont dans « Mes projets ». Pour un essai immédiat, [ouvrir les deux programmes déjà prêts](https://makecode.steami.cc/multi#project:XQAAgABSCAAAAAAAAAA9iImmlGSt1R++5KOWvb8V7D+g6fr7hinanvT8aifKy46gVhwSO+41TiuNWACTNC4eoUAM6wOVav6q69uKfFwcFr3qiEtkCVUarh0LvtzetTbEByr3qQxgFhVokXRAdMQCk0uTXE2lE/wbxYyGDRchgBY2VhRqAiKl/aAVk342Bw8qpjN8ayrBDlmW9uz81ecQ8ZZBLSe1ZpBumMpclWyLibv81/RN2Q7GqIhUXYUSO2FneXZ3664ab6/fZ7orC7SondunsXss7lhvXyWu4OqgeYt3dkJfhKlVDbAG5kMk1CiP9bqWZV/CxFzFqG1/60vPcrdTKg3V7cJs88flaY+alx4dsBqiNvALcNi9124bDTIXBPmH5UV4Mo7mdQ34dsEpRxoNLgQQe0vPE/hl/Z0f6mzdy6VMQaYeuVYK6HF0oMWCuy0t9k9z6xJ/cwtQl6clch+N/h503cKcDgCGmQzYOfO+YpieBdiseDFrEj3FveO5S4rGVtbplaT1/7ZKbWGFyQjbQD/W8+F0sRrrlMsBX7rvwUtw1+ncyCMHNGCBbkIczLMRtWaOHNua2m6j0EDxFBKdz++p8Je9kkpnS/UNTU8WBsdEBWazPtiuDLMOtZD5cwChy0mjG2sPN3qmvwe2UGA/PGXZA2DAToo9VmkRi6lZMrsGxg/IOd7+JWirlJaFUWmAQG9FlILfM2MzhV4A1DU10ltBF9RvdxcXzP8NrvzPmwY2krCjjEyfEk/LQfOK+uzUyaoc6wul4c/j+XTfs7DOncWRlSUf+ijj0+ZGjDcpOgHM67W4dmZ9VFS+AWby+t+G84/WJF4QVh8swtA8DCqzUx954DD+d//WYRpGqBsdjFPtMzg4fxVti4UyW3ZByu0jsFSNErCEQDtES2KbQOic1pGfgN15qAqXWXBRFkfGo9GJjYfDHqb4esVpCrkCimtAVcY6MOaD1Y05lgSqRRmTSYxtIz/mFMMsKxhN4k4cvcv0Yf13plhU4e5PHYpPOhq6nS2ahGucY5M/TSyO2uQqMov2lKAx2bmGkJM08ICngY7Vp3a7xUmfha9uYEwlnOi+NYKJUbXntGX/aK8/AA==:|:project:XQAAgADGHgAAAAAAAAA9iImmlGSt1R++5KOWvb8V7D+g6fr7hinanvT8aifKy46gVhwSO+41TiuNWACTNC4eoUAM6wOVav6q69uKfFwcFr3qiEtkCVUarh0LvtzetTbEByr3qQxgFhVokXRAdMQCk0uTXE2lE/wbxYyGDRchgBY2VhRqAiKl/aAVk342Bw8qpjN8ayrBDlmW9uz81ecQ8ZZBLSe1ZpBumMpclWyLibv81/RN2Q7GqIhUXYUSO2FneXZ3664ab6/fYjdhZq2Y/Lp0JG9rBP8mlXQpY5FHzD0ewTNe1j3fhpKuhQABnQRcZe11wREDNsdJ57w57SyNJ+MF7sIV7Ve7C+0Wh5u7eMoJTPOb9Bk4qHiYMpotmAH4wn29TnpcAvHJ5YgNOZmoGFPj9daS+ybOviefhJI8zOBRhe+HCaT4mqLzD8eTLT/B8Wjc3M6jojTiVPvZWlTvp2Z+8wjCQ+9lnuXRP2chD6PaT3QzzlnhxQgNMteTk87dJAePtrMiVRXED6Mqz0wLY4QtsXsOuAlJCriZ2d76xNEdOrmTwziWJ5n3CNkkz2EnbtBcs1Nvv8OBzyy/ntKYClM3hgLpep1WF7FKsBIk8XXp8ixBo9p/8XoBaMfF0OukGyssCyjJyQeOr/e9h70LQu/cT4OkoKNUP7hEcHtNgMDHz6cotmtr+Pz8tvp3Y+tEHh18SbybGTgKODyTV5C+nLG4au8mWuNjgr7QYPWBKFqqUztMe0B7rp4kqzkdM3D6R7EZUyndhwtAg+d7U7aj3Gb4LHU7l7MN7Miww38+aCysEWhBZcyn+E2IE1mSsLGJ+ViyAqeYtKwvsZ7XO7/L2VkbYIkuzWbDedLUi8K5X2A+amvGTjxJrD2aQZc6m4pXb/FEJOxUIvkdBDAVEN2ElaxBboyxV1dU/WYh6Xig0V1s2vCe/tdgPo3QmwHPDfKW1NOS7XlDU49kzCl/COHCbiaFcyNTcZMusPPZDgNv1wS1lx4ZI/mqCKBFJWmnfUHNr3ElSWhdukrRZEUgm0bg6OnQK+wU+jYFp4fxHdJ5JIQ0w7ApXqWFjrtcPDNcZdkUebtoSZDGmI69X/t/98uSqv7Yg0p0VcLtV26Ube6t0pumAWqdnIp4EmoUBUy3S7k/PbZEmFS0w4wTSFyHVzL35TnMVyz9PIxscDjklI9YLFQfpR7nkyc65SkRHH5WdWjtCU2BeWRzArcqsZb1dSQFEDjEn9F+yfFhZ+0rLN7L80tQXkWmQb8Nfab21v/vJS+ffL9Y2l+S3hngSmTQaT2ctaZLYIs3Rxh5CuZ3acoyxq6v5vBYVvqpoaOD0IBfoSof/XJKt9G++ej91FCQEWGU712Jpx2X7pkl4u8JbkUM7hT/8vg2nZiDC/lQolggxqkjS9VdoW0uRCqFXhKxw2uDEHLbYIHvwbqX2gIMuH3VdjjggOgxcrbRMFcSW9pU4R0I4NHBv7FOqpPnCjSLs72uHigoScBnM3+KGma+X/cu6FfFdWKWc+EofOjdiRB/F7uhPXJ79cStaWGAHi5ceTqQBDZMb2JPEsxb7+FcWWIm5pwFklGSwd9z8S8Gx/YWV2/WmRF3pYUj6cGE5Ho9yY9ZdKbLS70jQiUFMe/LgxyKoOw/awB+AXHxjY3MlhwIq2wP5WBWylAQFs8k+Hbvn3mE+dlTxZriscn5PJZ/9mdKYMoCcnOyVQUpiZUh0/RovLq1nOVf9jhfhYNF7YYcAYVkmdlDYrGlap1PyebhHL29mM0xE/P/8rbN+Q==).
2. Cliquer sur **Lancer en plein écran**, sous chaque carte simulée. Si le bouton n'apparaît pas, réduire l'affichage avec `Ctrl` et `-`.
3. Déplacer le curseur de température de l'émettrice : quelques secondes plus tard, la collectrice affiche la nouvelle valeur.

<img src="/img/ressources/lets-steam/r1as16-multicartes/deux-cartes.webp" alt="À gauche, la carte simulée émettrice mesure 22 °C ; à droite, la carte simulée collectrice affiche 22 °C, 0 % et 0 hPa" style={{width: '765px', maxWidth: '100%', height: 'auto'}} />

L'humidité et la pression restent à zéro : le simulateur ne montre que deux cartes à la fois. Remplacer l'émettrice par celle d'une autre équipe pour essayer une autre mesure. La page [Plusieurs cartes](https://wiki.steami.cc/docs/software/blocs/outils/makecode/plusieurs-cartes) du wiki STeaMi donne plus de détails.

### Réunir la station

Chaque équipe envoie son programme sur sa carte. La première fois, ouvrir le menu `...` à droite de **Télécharger**, choisir **Connecter l'appareil** et suivre les étapes. Cliquer ensuite sur **Télécharger** : les trois mesures arrivent en quelques secondes sur l'écran de la collectrice.

Avec un autre navigateur, choisir **Télécharger en tant que fichier**, puis glisser le fichier sur le lecteur STEAMI.

Un zéro reste affiché ? C'est que cette équipe n'a pas encore été entendue.

### Chercher la limite

Éloigner une émettrice, alimentée par une batterie. Passer derrière une porte, puis derrière un mur. À quelle distance les messages n'arrivent-ils plus ?

---

## Étape 3 - Améliorer

1. **Tracer les courbes de toute la station** : branchée à l'ordinateur, la collectrice peut envoyer chaque mesure reçue au graphique, comme dans la fiche [Collecter des données avec MakeCode](/ressources/lets-steam/r1as15-collecte-donnees).
2. **Repérer une panne** : si plus rien n'arrive pendant 20 secondes, la LED de la collectrice devient rouge.
3. **Sortir la station** : placer une émettrice dehors, à l'abri de la pluie et du soleil, et une autre dans la classe. Il faut deux noms différents !

---

:::info[Notes pour l'enseignant·e]

**Une séance possible de 50 minutes**

- 10 min : répartir les rôles, choisir le groupe et les noms, les écrire au tableau.
- 20 min : programmer chaque carte. Au simulateur, la collectrice s'essaie seule, puis avec une émettrice dans un second éditeur.
- 10 min : réunir la station, chercher les pannes ensemble.
- 10 min : mesurer la portée, puis comparer les résultats des groupes.

**Si cela ne marche pas**

- **Rien n'arrive** : vérifier que le numéro de groupe est le même sur toutes les cartes.
- **Une seule mesure manque** : comparer le nom, lettre par lettre, dans les deux programmes.
- **Les valeurs changent sans raison** : un autre groupe utilise le même numéro.

**Et le secret ?** Les messages ne sont pas chiffrés : toute carte réglée sur ce groupe les entend. On n'envoie donc rien de personnel.

:::

<details>
<summary>Réponses et corrigés</summary>

**Les courbes de la station.** `nom` et `valeur` suffisent : une seule ligne trace toutes les courbes.

<img src="/img/ressources/lets-steam/r1as16-multicartes/courbes.webp" alt="Quand la radio reçoit nom et valeur, envoyer au graphique nom = valeur" style={{width: '535px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>Les courbes en JavaScript</summary>

```javascript
radio.setGroup(1)
radio.onReceivedValue(function (name, value) {
    console.logValue(name, value)
})
```

</details>

**La LED d'alerte.** Ces blocs sont à ajouter au programme de la collectrice. Le chronomètre repart de zéro à chaque message. S'il dépasse 20 secondes, c'est que plus personne ne parle.

<img src="/img/ressources/lets-steam/r1as16-multicartes/alerte.webp" alt="Le chronomètre repart à chaque message reçu ; s'il dépasse 20 secondes, la LED s'allume en rouge" style={{width: '580px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>L'alerte en JavaScript</summary>

```javascript
radio.setGroup(1)
loops.startStopwatch()
radio.onReceivedValue(function (name, value) {
    loops.startStopwatch()
    leds.setLedRGBOff()
})
forever(function () {
    if (loops.stopwatch() > 20) {
        leds.setLedRGB(AllColors.Red)
    }
    pause(500)
})
```

</details>

</details>

---

## Aller plus loin

### Pour comprendre

- **Réseau de capteurs sans fil** : surveiller une forêt, un volcan ou un pont. https://fr.wikipedia.org/wiki/Réseau_de_capteurs_sans_fil
- **Hedy Lamarr** : actrice et inventrice de la radio qui saute de fréquence en fréquence. https://fr.wikipedia.org/wiki/Hedy_Lamarr
- **Station météorologique** : quels instruments, et où les placer ? https://fr.wikipedia.org/wiki/Station_météorologique

### Pour s'inspirer

- **Messages radio** : d'autres exemples, sur le [wiki STeaMi](https://wiki.steami.cc/docs/software/blocs/explorer/radio/messages-radio/).
- **Améliorer l'affichage de la station** : reprendre les idées de la fiche [Afficher un thermomètre très lisible](/ressources/lets-steam/r1as11-thermometre).

---

*Cette fiche fait partie du projet [Let's STEAM](/projets/lets-steam), financé par le programme Erasmus+. Elle a été adaptée en 2026 à la carte STeaMi. Contenu sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr).*

*La radio de la carte STeaMi est issue du projet [Magnetics](/projets/magnetics), financé par le ministère de l'Éducation nationale dans le cadre du dispositif Edu-up.*
