---
id: r1as15-collecte-donnees
title: "Collecter des données avec MakeCode"
sidebar_label: "Collecter des données avec MakeCode"
sidebar_position: 15
---

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem', marginBottom: '1.5rem'}}>

<div style={{flex: 1}}>

# Collecter des données avec MakeCode

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--primary">Sciences</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--info">Capteur de température</span>
  <span className="badge badge--info">Capteur d'humidité</span>
  <span className="badge badge--info">Graphique</span>
  <span className="badge badge--warning">MakeCode</span>
</div>

| Projet | Durée | Difficulté | Âge |
|---|---|---|---|
| Let's STEAM | 50 minutes | Avancé | 11-15 ans |

## Matériel

- 1 carte programmable STeaMi
- 1 câble USB-C qui transporte les données
- 1 ordinateur avec Chrome ou Edge
- 1 tableur, comme LibreOffice Calc
- 1 batterie, pour mesurer loin de l'ordinateur (facultatif)

## Prérequis

- [Mesurer la lumière ambiante avec MakeCode](/ressources/lets-steam/r1as04-capteur-lumiere)

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.5rem'}}>
<PdfLink href="https://makecode.steami.cc/docs/static/letssteam/LS_R1AS15_Datalogger_FR_STeaMi.pdf">Télécharger en PDF</PdfLink>
<PdfLink href="https://www.canva.com/design/DAHfJsZVmkg/89nesvcgim4PXljBFIQ2xA/view?mode=preview" color="#7d2ae8">Modifier dans Canva</PdfLink>
</div>

Le bouton Canva ouvre un modèle : chaque enseignant·e modifie sa propre copie, avec un compte Canva.

</div>

<img src="/img/ressources/lets-steam/r1as15-collecte-donnees/icone.svg" alt="Une base de données" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

:::info[Fiche mise à jour pour la carte STeaMi]

Cette fiche est la mise à jour, pour la carte **STeaMi**, de la fiche historique du projet Let's STEAM. La première version utilisait la carte STM32 IoT Node, dont l'éditeur MakeCode va être arrêté. Les programmes se créent maintenant sur [makecode.steami.cc](https://makecode.steami.cc/).

:::

:::info[Version STeaMi / MicroPython]

Cette activité existe aussi en **MicroPython**, pour la même carte, dans le projet I-Novmicro : [Collecter des données avec la STeaMi](/ressources/inovmicro-exao/i15-collecter-donnees).

:::

## De quoi parle-t-on ?

Un thermomètre donne un nombre : 23 °C. Mais ce nombre monte-t-il ? À quelle vitesse ? Depuis quand ? Pour le savoir, il faut mesurer souvent et tout noter.

Les scientifiques confient ce travail à un **enregistreur de données** : il équipe les ballons météo, les bouées en mer et les ruches connectées. Votre carte va en devenir un. Elle mesurera la température et l'humidité, tracera des courbes, puis écrira un fichier pour le tableur.

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de...

- **Formuler** une hypothèse avant de mesurer
- **Choisir** un rythme de mesure adapté au phénomène
- **Interpréter** une courbe
- **Enregistrer** des mesures dans un fichier et tracer un graphique
- **Imaginer** une enquête à mener avec les capteurs de la carte

---

## Étape 1 - Construire

### 1. Connecter la carte à l'ordinateur

Brancher la carte à l'ordinateur avec le câble USB-C (le connecteur est en haut de la carte). Un nouveau lecteur, **STEAMI**, apparaît sur l'ordinateur.

:::info[Attention : sauvegarder ses fichiers]

MakeCode remplace le programme présent sur la carte et efface ses fichiers. Les copier avant s'ils doivent servir.

:::

### 2. Ouvrir MakeCode

Avec Chrome ou Edge, aller sur [makecode.steami.cc](https://makecode.steami.cc/). Sur la page d'accueil, cliquer sur **Nouveau projet** et lui donner un nom parlant, par exemple « Collecter ».

### 3. Repérer le capteur

Il est à droite de l'écran (3). Il n'y a rien à brancher : la carte sait déjà le lire. On peut souffler dessus, mais pas le mouiller.

<img src="/img/ressources/lets-steam/r1as15-collecte-donnees/capteur-et-courbe.webp" alt="3 le capteur de la carte ; une seule mesure donne un point, beaucoup de mesures donnent une courbe" style={{width: '420px', maxWidth: '100%', height: 'auto'}} />

### 4. Choisir une question

Que devient l'air de la classe quand on ouvre la fenêtre ? Fait-il plus humide après la récréation ?

:::hypothese

Écrire votre réponse avant de mesurer : c'est votre hypothèse. Les mesures diront si elle est juste.

:::

### 5. Choisir le rythme

Un souffle dure quelques secondes : il faut une mesure par seconde. L'air d'une classe change lentement : une mesure par minute suffit. Trop peu de mesures cachent un événement, trop de mesures donnent un fichier difficile à lire.

---

## Étape 2 - Programmer

### Regarder les mesures en direct

Le bloc « toutes les ... ms » est dans **Boucles**. Le bloc « envoyer au graphique », dans **Données**, envoie à l'ordinateur un nom et un nombre. MakeCode trace une courbe pour chaque nom.

<img src="/img/ressources/lets-steam/r1as15-collecte-donnees/01-courbes.webp" alt="Toutes les 1000 ms, envoyer au graphique la température et l'humidité" style={{width: '566px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>Le même programme en JavaScript</summary>

```javascript
loops.everyInterval(1000, function () {
    console.logValue("temperature", sensors.temperature())
    console.logValue("humidite", sensors.humidity())
})
```

</details>

« toutes les 1000 ms » fait une mesure par seconde, tant que la carte est allumée. Les noms, sans accent, deviennent les titres des courbes.

**Voir les courbes.** Cliquer sur **Afficher données**, sous la carte simulée. Faire glisser les deux curseurs : les courbes suivent. La flèche bleue enregistre les mesures dans un fichier, la pile de feuilles les copie.

<img src="/img/ressources/lets-steam/r1as15-collecte-donnees/courbes-makecode.webp" alt="Les deux courbes dans MakeCode, à côté de la carte simulée" style={{width: '760px', maxWidth: '100%', height: 'auto'}} />

**Mesurer pour de vrai.** Télécharger le programme. Un second bouton **Afficher données** apparaît, celui de la vraie carte. Souffler doucement sur le capteur pendant cinq secondes, puis attendre sans rien toucher.

**Lire une courbe.** Quelle courbe réagit la première ? Laquelle bouge le plus ? Combien de temps faut-il pour revenir au départ ? Le souffle humain est chaud, mais surtout très humide.

:::info[Mesure et réalité : ne pas conclure trop vite]

La température lue dépasse d'environ 5 degrés celle de la pièce, car la carte chauffe un peu en marchant. Pour suivre une variation, ce n'est pas gênant : l'écart reste presque le même. Notre mesure est utile pour explorer, pas pour certifier.

:::

### Enregistrer sans l'ordinateur

Cette fois, la carte écrit les mesures dans sa propre mémoire. Créer un second projet et la variable `enregistrement`. Le bouton B prépare un fichier vide, le bouton A démarre et arrête les mesures.

<img src="/img/ressources/lets-steam/r1as15-collecte-donnees/enregistreur.webp" alt="B vide le fichier et écrit les titres, A démarre ou arrête, une ligne est ajoutée toutes les 10 secondes" style={{width: '860px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>Le même programme en JavaScript</summary>

```javascript
let enregistrement = false
usbFile.setName("MESURES", "CSV")
buttons.onEvent(BoardButton.B, ButtonEvent.Pressed, function () {
    usbFile.clear()
    usbFile.writeLine("temps;temperature;humidite")
})
buttons.onEvent(BoardButton.A, ButtonEvent.Pressed, function () {
    enregistrement = !(enregistrement)
    if (enregistrement) {
        leds.setLedRGB(AllColors.Green)
    } else {
        leds.setLedRGBOff()
    }
})
loops.everyInterval(10000, function () {
    if (enregistrement) {
        usbFile.writeLine("" + Math.round(loops.stopwatch()) + ";" + sensors.temperature() + ";" + sensors.humidity())
    }
})
```

</details>

`enregistrement` vaut vrai ou faux, et « non » le fait changer à chaque appui sur A. Toutes les 10 secondes, si la LED est verte, la carte ajoute une ligne : le temps, la température et l'humidité, séparés par des points-virgules.

### Récupérer le fichier

<img src="/img/ressources/lets-steam/r1as15-collecte-donnees/etapes-fichier.webp" alt="1 enregistrer avec B puis A, 2 redémarrer en débranchant tout, 3 copier MESURES.CSV, 4 tracer dans un tableur" style={{width: '760px', maxWidth: '100%', height: 'auto'}} />

1. Appuyer sur A : la LED s'éteint.
2. Débrancher le câble **et** la batterie, puis rebrancher la carte.
3. Ouvrir le lecteur STEAMI et copier `MESURES.CSV` sur l'ordinateur.

:::info[Attention : le bouton B efface tout]

B prépare un fichier vide : il efface toutes les mesures déjà enregistrées.

:::

### Ouvrir le fichier dans un tableur

Avec LibreOffice Calc, choisir le séparateur **point-virgule** et la langue **Anglais (USA)**, car la carte écrit 24.1 et non 24,1. Sélectionner ensuite les colonnes et insérer un graphique de type **XY (dispersion)**.

---

## Étape 3 - Améliorer

1. **Emporter la carte** : avec une batterie, mesurer dans la cour, dans un placard ou dans un réfrigérateur. Une mesure par minute suffit pour une matinée.
2. **Comparer deux séances** : mesurer la classe fenêtres fermées, puis ouvertes. Placer les deux courbes sur un même graphique : que voit-on de plus ?
3. **Essorer la carte !** Que ressent une carte qui tourne dans une essoreuse à salade ? Enregistrer l'accélération, avec une carte bien calée dans un torchon.

---

:::info[Notes pour l'enseignant·e]

**Une séance possible de 50 minutes**

- 10 min : poser une question, écrire une hypothèse, choisir le rythme des mesures.
- 15 min : tracer les courbes en direct, souffler sur le capteur, décrire ce que l'on voit.
- 15 min : programmer l'enregistreur, puis mesurer pendant cinq minutes.
- 10 min : copier le fichier, tracer le graphique, revenir à l'hypothèse.

**Si cela ne marche pas**

- **`MESURES.CSV` n'apparaît pas** : la carte ne s'est pas éteinte. Débrancher aussi la batterie.
- **Le graphique est vide ou étrange** : le tableur a lu du texte. Recommencer l'ouverture en Anglais (USA).
- **Aucune ligne dans le fichier** : la LED doit être verte pendant les mesures.

:::

<details>
<summary>Réponses et corrigés</summary>

**Le souffle** : l'humidité réagit vite et fortement, la température un peu, puis tout revient lentement au départ.

**À quoi ressemble le fichier ?** Voici un exemple, avec une mesure toutes les 10 secondes. La première colonne compte les secondes. Peu après 20 secondes, quelqu'un souffle sur le capteur : l'humidité monte, puis redescend.

<img src="/img/ressources/lets-steam/r1as15-collecte-donnees/exemple-fichier.webp" alt="Un exemple de fichier MESURES.CSV et la courbe d'humidité" style={{width: '760px', maxWidth: '100%', height: 'auto'}} />

**L'expérience de l'essoreuse.** Au repos, la carte ressent 1 g : c'est la pesanteur. Quand elle tourne, l'accélération augmente. Tester d'abord ce programme en secouant la carte :

<img src="/img/ressources/lets-steam/r1as15-collecte-donnees/03-essoreuse.webp" alt="Toutes les 100 ms, envoyer au graphique l'intensité de l'accélération" style={{width: '618px', maxWidth: '100%', height: 'auto'}} />

<details>
<summary>La force en JavaScript</summary>

```javascript
loops.everyInterval(100, function () {
    console.logValue("force", sensors.acceleration(BoardAxis.Strength))
})
```

</details>

Placer ensuite le bloc « accélération intensité » dans l'enregistreur, à la place de la température, avec une mesure toutes les 1000 ms. Le capteur ne dépasse pas 2 g sur chaque axe : au-delà, la courbe devient plate. Tourner doucement.

</details>

---

## Aller plus loin

### Pour comprendre

- **Enregistreur de données** : où l'on s'en sert, des musées aux camions frigorifiques. https://fr.wikipedia.org/wiki/Enregistreur_de_données
- **Fichier CSV** : un format très simple, que presque tous les logiciels savent lire. https://fr.wikipedia.org/wiki/Comma-separated_values

### Pour s'inspirer

- **Station météorologique** : comment les météorologues mesurent, jour et nuit. https://fr.wikipedia.org/wiki/Station_météorologique
- **Collecter des données** : la même activité et d'autres idées, sur le [wiki STeaMi](https://wiki.steami.cc/docs/software/blocs/apprendre/mesurer/collecter-donnees/).
- **Mesurer à plusieurs** : la suite du parcours, [Créer une station météo à plusieurs cartes](/ressources/lets-steam/r1as16-multicartes), relie quatre cartes par radio.
- **D'autres enquêtes à mener** : les fiches du projet [SteamCity](/projets/steamcity).

---

*Cette fiche fait partie du projet [Let's STEAM](/projets/lets-steam), financé par le programme Erasmus+. Elle a été adaptée en 2026 à la carte STeaMi. Contenu sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr).*
