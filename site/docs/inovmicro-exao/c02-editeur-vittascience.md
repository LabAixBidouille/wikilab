---
id: c02-editeur-vittascience
title: Ouvrir l'éditeur Vittascience pour le kit cybersécurité
sidebar_label: "2. Ouvrir l'éditeur Vittascience"
sidebar_position: 22
---

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2rem', marginBottom: '1.5rem'}}>

<div style={{flex: 1}}>

# Ouvrir l'éditeur Vittascience pour le kit cybersécurité

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--primary">Sciences</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--info">Écran</span>
  <span className="badge badge--info">Radio</span>
  <span className="badge badge--info">Cybersécurité</span>
  <span className="badge badge--warning">MicroPython</span>
  <span className="badge badge--secondary">Vittascience</span>
</div>

| Projet        | Durée  | Difficulté | Âge       | Logiciel STeaMi testé |
| ------------- | ------ | ---------- | --------- | --------------------- |
| I-Novmicro #2 | 45 min | Débutant   | 11-99 ans | 0.70.0                |

## Matériel

- 1 carte STeaMi
- 1 câble USB de données (micro-USB pour une STeaMi V1a ou V1b, USB-C pour une V1c). Attention : un câble qui ne sert qu'à charger un téléphone ne fonctionnera pas.
- 1 ordinateur avec le navigateur Chrome, Edge ou un autre navigateur basé sur Chromium

</div>

<img src="/img/ressources/inovmicro-exao/c02-editeur-vittascience/icone.png" alt="Fenêtre de programmation rouge avec des chevrons de code et des lignes colorées" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

## De quoi parle-t-on ?

Un traitement de texte sert à écrire une lettre, un logiciel de montage à couper une vidéo. Pour écrire les programmes du kit, il faut aussi un outil : un éditeur. Vittascience en est un, qui s'ouvre dans une page web. On y assemble des blocs à la souris, comme des pièces de puzzle, l'éditeur en déduit le code MicroPython (une version de Python adaptée aux cartes électroniques), et un bouton l'envoie sur la carte par le câble USB.

Cette fiche fait le tour de l'éditeur préparé pour la STeaMi : où sont les blocs du kit, comment voir le code, essayer un programme sans carte, l'envoyer sur la carte et le garder. Elle se termine par un petit programme à construire soi-même, qui affiche le nom radio de la carte. L'installation de MicroPython et le premier programme sont détaillés dans la fiche [Prendre en main la STeaMi sur l'éditeur Vittascience](/ressources/inovmicro-exao/t05-vittascience).

### Glossaire

- **Bloc** : une instruction toute prête, à glisser dans le programme.
- **Téléverser** : envoyer le programme de l'ordinateur vers la carte.
- **Simulateur** : une carte dessinée dans la page, qui exécute le programme sans vraie carte.
- **Console** : la zone de texte où s'affiche ce que la carte écrit pour l'ordinateur.

---

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de :

- **Ouvrir** l'éditeur Vittascience de la STeaMi et le relier à la carte.
- **Retrouver** dans la boîte à outils les blocs du kit : écran, boutons, radio, chiffrement.
- **Distinguer** les trois façons d'afficher un programme : blocs, blocs et texte côte à côte, texte seul.
- **Choisir** entre le test dans le simulateur et le téléversement sur la carte, en sachant ce que le simulateur ne reproduit pas.
- **Construire** un premier programme en blocs, l'essayer dans le simulateur puis sur la carte.
- **Imaginer** un autre programme du kit à assembler en blocs, en repérant d'avance les blocs dont il aurait besoin.

---

## Étape 1 : Ouvrir l'éditeur

Ouvrir https://vittascience.steami.cc/steami/ dans Chrome, Edge ou un autre navigateur basé sur Chromium. Firefox et Safari affichent l'éditeur et le simulateur, mais ils ne savent pas parler à la carte par le câble USB : impossible d'y téléverser un programme.

Rien n'est à installer sur l'ordinateur. La page s'ouvre sur l'espace de travail, prêt à recevoir des blocs.

Chaque programme du kit, dans les fiches suivantes, a aussi un lien **Vittascience**, après « Ouvrir dans » : il ouvre le programme dans cet éditeur. C'est le moyen le plus simple de partir d'un programme prêt à l'emploi.

---

## Étape 2 : Faire le tour de l'écran

L'éditeur tient en une page. Les numéros de la capture repèrent ses parties.

![L'éditeur Vittascience de la STeaMi, avec 18 pastilles numérotées : en haut les boutons Annuler et Rétablir, Ouvrir et Enregistrer le projet, Téléverser et son menu, plein écran, paramètres, les trois modes et le simulateur ; à gauche la recherche et les catégories de blocs ; au centre l'espace de travail avec un programme, le sac à dos, les outils de zoom et la corbeille ; en bas la console, ses boutons, la zone de message et les boutons Exporter, Variables, Fichiers et REPL](/img/ressources/inovmicro-exao/c02-editeur-vittascience/interface.webp)

_Capture : [wiki STeaMi](https://wiki.steami.cc/docs/software/blocs/outils/), licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._

Le kit se sert surtout de ces parties :

| N°   | Partie                        | À quoi elle sert                                                                       |
| ---- | ----------------------------- | -------------------------------------------------------------------------------------- |
| 1    | **Annuler**, **Rétablir**     | Revenir sur la dernière modification des blocs, ou la refaire.                         |
| 2    | **Ouvrir**, **Enregistrer**   | Rouvrir un projet gardé sur l'ordinateur, ou y enregistrer celui-ci.                   |
| 3    | **Téléverser**                | Envoyer le programme sur la carte (étape 6).                                           |
| 4    | Menu de **Téléverser**        | Télécharger le programme sur l'ordinateur, installer MicroPython, libérer la carte.    |
| 7    | **Modes**                     | Afficher les blocs, le code, ou les deux (étape 4).                                    |
| 8    | **Démarrer le simulateur**    | Essayer le programme sans carte (étape 5).                                             |
| 9    | **Rechercher**                | Trouver un bloc en tapant un mot de son nom.                                           |
| 10   | **Catégories**                | La boîte à outils : les blocs rangés par catégories (étape 3).                         |
| 11   | **Espace de travail**         | Là où le programme s'assemble.                                                         |
| 14   | **Corbeille**                 | Supprimer un bloc en l'y glissant.                                                     |
| 15   | **Console**                   | Lire ce que la carte écrit (étape 7).                                                  |

À l'ouverture, l'espace de travail contient déjà deux blocs verts (la capture les montre ici avec le premier programme du wiki STeaMi). **Au démarrage** exécute ses blocs une seule fois, quand la carte s'allume. **Répéter indéfiniment** les exécute en boucle, sans fin. Un bloc posé à côté, sans être emboîté dans l'un des deux, ne fait rien.

---

## Étape 3 : Trouver les blocs du kit

Un clic sur une catégorie de la boîte à outils déplie ses blocs. La petite flèche à droite d'une catégorie ouvre ses sous-catégories. Les blocs propres à la carte sont dans les sous-catégories **STeaMi**. Le kit pioche dans ces rangements :

| Catégorie › sous-catégorie     | Blocs du kit                                                                       | Partie du kit |
| ------------------------------ | ---------------------------------------------------------------------------------- | ------------- |
| Affichage › STeaMi             | <Bloc type="display_steami_clearOledScreen" /> <Bloc type="display_steami_showTitle" /> <Bloc type="display_steami_showSubtitle" /> <Bloc type="display_steami_scrollText" /> | toutes        |
| Entrées/Sorties › STeaMi       | <Bloc type="io_steami_getButtonState" /> | toutes        |
| Actionneurs › Musique          | <Bloc type="actuators_steami_tone" /> | toutes        |
| Communication › Radio | <Bloc type="communication_steami_radioConfig" /> <Bloc type="communication_steami_radioSendString" /> <Bloc type="communication_steami_onRadioDataReceived" /> | toutes        |
| Communication › Bluetooth      | <Bloc type="communication_steami_bleGetName" /> | toutes        |
| Texte › Chiffrement            | <Bloc type="text_caesar_cipher" /> | II            |
| Actionneurs › Moteurs          | <Bloc type="actuators_steami_setJacdacServoAngle" /> | III           |
| Texte › Chiffrement (clés RSA) | <Bloc type="math_RSA_generate_keys" /> <Bloc type="math_RSA_cipher_message" /> <Bloc type="math_RSA_decipher_message" /> | V             |

Pour trouver un bloc sans connaître sa catégorie, taper un mot de son nom dans **Rechercher** (9) : la boîte à outils ne garde que les catégories où il apparaît.

La forme d'un bloc dit où il se place. Un bloc avec une encoche en haut et une languette en bas, comme <Bloc type="display_steami_clearOledScreen" />, est une instruction : il s'empile avec les autres. Un bloc arrondi aux deux bouts, comme <Bloc type="communication_steami_bleGetName" />, donne une valeur : il se glisse dans le trou d'un autre bloc.

---

## Étape 4 : Passer des blocs au code

Trois boutons, en haut à droite, choisissent ce que montre l'éditeur.

![Le mode hybride de l'éditeur : (1) le bouton Mode blocs, (2) Mode hybride, actif, (3) Mode code ; (4) les blocs à gauche, (5) le code MicroPython correspondant à droite](/img/ressources/inovmicro-exao/c02-editeur-vittascience/mode-hybride.webp)

_Capture : [wiki STeaMi](https://wiki.steami.cc/docs/software/blocs/outils/modes), licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._

- **Mode blocs** (1) : les blocs seuls. C'est le mode du kit.
- **Mode hybride** (2) : les blocs (4) et, à côté, le code MicroPython qu'ils produisent (5). Chaque bloc posé ou modifié change aussitôt le texte. Le bloc **Répéter indéfiniment** devient `while True:`.
- **Mode code** (3) : le texte seul, modifiable au clavier. En revenant aux blocs, l'éditeur traduit le texte en blocs.

Le mode hybride est le plus simple pour faire le lien entre les deux : les fiches du kit montrent chaque programme en blocs et en MicroPython.

---

## Étape 5 : Essayer sans carte avec le simulateur

Le bouton **Démarrer le simulateur** (8), le triangle en haut à droite, ouvre une carte dessinée qui exécute le programme. Il fonctionne dans tous les navigateurs, puisqu'il ne passe pas par le câble USB.

![Le simulateur de l'éditeur : (1) la carte STeaMi dessinée, dont l'écran affiche Bonjour et 20.0 °C ; (2) le choix de la révision, V1c ; (3) Lecture, (4) Pause, (5) Recharger, (6) Débogage, (7) Variables, (8) Plein écran ; (9) le module Température avec son curseur ; (10) réduire le panneau, (11) mode câblage, (12) décrire l'état de la carte](/img/ressources/inovmicro-exao/c02-editeur-vittascience/simulateur.webp)

_Capture : [wiki STeaMi](https://wiki.steami.cc/docs/software/blocs/outils/simulateur), licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._

Le simulateur sert à vérifier vite ce qu'affiche l'écran, avant de téléverser. Le bouton **Débogage** (6) ralentit le programme et met en évidence le bloc en cours : pratique pour comprendre l'ordre dans lequel les blocs s'exécutent.

:::info[Ce que le simulateur ne fait pas]
Le simulateur reproduit une seule carte, seule sur les ondes. Les messages des blocs **[Radio]** partent dans le vide et aucun message n'arrive : pour la radio, il faut de vraies cartes, au moins deux.
:::

---

## Étape 6 : Téléverser sur la carte

1. Brancher la carte à l'ordinateur avec le câble USB.
2. Cliquer sur **Téléverser** (3). La première fois, le navigateur ouvre une fenêtre qui liste les ports : choisir **STeaMi CMSIS-DAP**, puis **Connexion**.

   <img src="/img/ressources/inovmicro-exao/c02-editeur-vittascience/choix-port.webp" alt="Fenêtre du navigateur « vittascience.steami.cc tente de se connecter à un port de série » : la liste contient STeaMi CMSIS-DAP, avec les boutons Annuler et Connexion" style={{width: '100%', maxWidth: '340px', height: 'auto'}} />

   _Capture : [wiki STeaMi](https://wiki.steami.cc/docs/software/blocs/premier-essai), licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._

3. Si la carte n'a pas MicroPython, ou une version trop ancienne, une fenêtre propose de l'installer. Accepter et ne pas débrancher la carte pendant l'installation, qui dure moins d'une minute.
4. La console affiche « Programme python envoyé avec succès dans la carte ! » et le programme démarre.

L'éditeur enregistre le programme dans la carte, dans un fichier nommé `main.py`. Il continue après la fermeture de la page et repart à chaque fois que la carte est alimentée, même sans ordinateur. Pour l'arrêter, téléverser un autre programme.

Si aucune carte n'apparaît dans la fenêtre, le câble ne transporte peut-être pas les données, ou un autre logiciel tient déjà la carte : voir [Dépanner la STeaMi](/ressources/inovmicro-exao/depannage).

---

## Étape 7 : Lire la console

La console (15), sous l'espace de travail, affiche ce que la carte écrit pour l'ordinateur : les messages de l'éditeur pendant le téléversement, ce qu'écrit le bloc **écrire dans la console**, et les erreurs. Une erreur arrête le programme et s'affiche en anglais, sur quelques lignes qui finissent par le nom de l'erreur.

Dans le kit, la console sert surtout à surveiller un programme sans encombrer l'écran de la carte : par exemple, afficher chaque message reçu pour comprendre pourquoi un mot de passe est refusé.

---

## Étape 8 : Garder son programme

Le bouton **Enregistrer le projet** (2), la disquette, demande un nom, puis télécharge un fichier `.py` qui contient le programme et ses blocs. **Ouvrir un projet**, le dossier juste à côté, le rouvre plus tard, sur cet ordinateur ou sur un autre. Le fichier se partage avec un camarade, par exemple par la messagerie de l'établissement.

La petite flèche à droite de **Téléverser** (4) ouvre un menu.

<img src="/img/ressources/inovmicro-exao/c02-editeur-vittascience/menu-televerser.webp" alt="Le menu de Téléverser : Télécharger .py, Installer MicroPython, Télécharger .bin et Déconnecter" style={{width: '100%', maxWidth: '340px', height: 'auto'}} />

_Capture : [wiki STeaMi](https://wiki.steami.cc/docs/software/blocs/outils/televerser), licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._

- **Télécharger .py** enregistre le même fichier que la disquette.
- **Déconnecter** libère la carte, pour qu'un autre outil puisse s'en servir.

Le programme téléversé reste aussi dans la carte : le bouton **Fichiers**, sous la console, ouvre son fichier `main.py`.

---

## Étape 9 : Construire un premier programme

Dans le kit, chaque carte affiche son rôle en titre et son nom radio en dessous, pour que l'équipe sache qui est qui. Construire ce premier écran.

1. Dans **Au démarrage**, empiler ces blocs de la catégorie **Affichage › STeaMi** : <Bloc type="display_steami_clearOledScreen" />, <Bloc type="display_steami_showTitle" />, <Bloc type="display_steami_showSubtitle" />, <Bloc type="display_steami_refreshScreen" />.
2. Dans le bloc **afficher le titre**, remplacer le texte par le nom de l'équipe ou le rôle de la carte, par exemple « Serveur ». L'écran est petit : préférer un mot court.
3. Dans le trou du bloc **afficher le sous-titre**, glisser le bloc <Bloc type="communication_steami_bleGetName" />, de la catégorie **Communication › Bluetooth**.
4. Démarrer le simulateur : l'écran dessiné affiche le titre et un nom radio fictif, le même pour toutes les cartes simulées.
5. Téléverser sur la carte : l'écran affiche le titre et le vrai nom radio de la carte, celui noté sur l'étiquette dans la fiche [Repérer la STeaMi dans le kit cybersécurité](/ressources/inovmicro-exao/c01-carte-steami).
6. Passer en mode hybride et retrouver la ligne de code produite par chaque bloc.

Sans **actualiser l'écran**, rien n'apparaît : les blocs **afficher** préparent l'image, et ce bloc l'affiche d'un coup.

<details>
<summary>Voir la solution</summary>

Le premier programme radio du kit commence par le même écran. Sa partie **Au démarrage** règle aussi le groupe radio, puis efface l'écran, dessine le titre « Premier programme » et le nom radio de la carte, et actualise l'écran. Sa partie **Répéter indéfiniment** est le sujet de la fiche suivante.

<Blocs sample="kit-cyber/ch03-premier-programme" alt="Programme en blocs. Au démarrage : le message prend la valeur Bonjour !, la radio est configurée sur le groupe 0, puis l'écran est effacé, le titre Premier programme et le nom Bluetooth de la carte sont dessinés, l'écran est actualisé et l'activité radio est affichée. En boucle : si le bouton A a été appuyé, la carte envoie le message par radio ; si une chaîne est reçue, elle défile sur l'écran ; une courte attente termine chaque tour." />

Le lien « Ouvrir dans Vittascience » ouvre ces blocs dans l'éditeur, pour les comparer à ceux de votre programme.

</details>

### Pour aller plus loin

- Ajouter un bloc **jouer … Hz pendant … ms** (Actionneurs › Musique) à la fin de **Au démarrage**, pour que la carte bipe quand elle est prête.
- Dans **Répéter indéfiniment**, faire défiler un texte quand le bouton A a été appuyé (bloc **si ... alors** de la catégorie **Logique**).
- Choisir un programme du kit, par exemple le client de la fiche [Interroger un serveur par radio](/ressources/inovmicro-exao/c04-messages-en-clair), et deviner, avant de l'ouvrir, dans quelles catégories se trouvent ses blocs.

:::info[Notes pour l'enseignant·e]

- Le livret d'origine parle d'un navigateur Chromium et d'un simulateur qui teste un programme sans carte. Sur la STeaMi, le simulateur ne fait pas circuler les messages radio entre cartes : une séance de radio demande de vraies cartes, au moins deux.
- Les blocs de radio de la STeaMi diffèrent de ceux de la micro:bit : un seul réglage, le groupe, remplace le canal, la puissance et la taille des données du livret.
- Le livret conseille un compte Vittascience pour sauvegarder et partager les projets. L'éditeur de la STeaMi n'en demande pas : le programme se garde avec **Télécharger .py**, ou reste dans la carte. Prévoir un dossier partagé si les élèves doivent reprendre leur travail d'une séance à l'autre.
- Le premier téléversement sur une carte sans MicroPython l'installe. L'installation efface les fichiers enregistrés sur la carte.
- Si le bouton Téléverser reste sans effet ou si la carte n'apparaît pas, la page [Dépanner la STeaMi](/ressources/inovmicro-exao/depannage) regroupe les causes les plus fréquentes. Sous Linux, une règle d'accès au port USB est nécessaire : voir [Linux : accès à la carte](https://wiki.steami.cc/docs/software/preparer/linux-udev) sur le wiki STeaMi.
- Le nom radio affiché par le bloc **[Bluetooth] nom par défaut de la carte** est le même que celui de la fiche précédente : il identifie la carte d'une séance à l'autre. Dans la version actuelle du simulateur, la carte simulée affiche toujours `STeaMi-0000`.

:::

---

## Aller plus loin

### Pour comprendre

- **[Scratch (Wikipédia)](https://fr.wikipedia.org/wiki/Scratch_(langage))** : le langage à blocs le plus connu à l'école, qui montre que des blocs assemblés décrivent un vrai programme.
- **[Environnement de développement (Wikipédia)](https://fr.wikipedia.org/wiki/Environnement_de_d%C3%A9veloppement)** : les logiciels qui réunissent l'éditeur, le test et l'envoi d'un programme, comme Vittascience.

### Pour s'inspirer

- **[Prendre en main la STeaMi sur l'éditeur Vittascience](/ressources/inovmicro-exao/t05-vittascience)** : l'installation et le premier programme, étape par étape.
- **[Repérer la STeaMi dans le kit cybersécurité](/ressources/inovmicro-exao/c01-carte-steami)** : la carte, son écran, ses boutons et sa radio.
- **[Envoyer un premier message par radio](/ressources/inovmicro-exao/c03-premier-programme-radio)** : la fiche suivante, qui complète le programme de l'étape 9.
- **[Wiki STeaMi : utiliser Vittascience](https://wiki.steami.cc/docs/software/blocs/outils/)** : chaque partie de l'éditeur en détail, d'où viennent les captures de cette fiche.
- **[Vittascience](https://fr.vittascience.com/)** : les autres cartes et les autres kits de la plateforme, avec des ressources pour la classe.
- **[SecNumacadémie](https://secnumacademie.gouv.fr/)** : le cours en ligne gratuit de l'ANSSI sur la sécurité numérique.

### Pour approfondir

- **[Blockly](https://developers.google.com/blockly)** : la bibliothèque libre sur laquelle repose l'éditeur par blocs.

---

_Cette fiche fait partie du projet [I-Novmicro #2 : Action EXAO](/projets/inovmicro-exao). Informations basées sur la [documentation officielle STeaMi](https://wiki.steami.cc/). Captures de l'éditeur : [wiki STeaMi](https://wiki.steami.cc/docs/software/blocs/outils/), licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._

_Adapté du livret *Kit cybersécurité* de Vittascience (A. Escriva, P. Flores), licence [CC BY-NC-SA](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.fr), disponible sur [le site de Vittascience](https://fr.vittascience.com/). Modifications : découverte de l'éditeur réécrite pour la STeaMi, avec un tour de l'interface en captures (tirées du wiki STeaMi), les blocs du kit par catégorie, les limites du simulateur, la sauvegarde sans compte et un premier programme à construire (titre et nom radio)._
