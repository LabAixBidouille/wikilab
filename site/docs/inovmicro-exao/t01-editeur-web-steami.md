---
id: t01-editeur-web-steami
title: "Prendre en main la STeaMi sur l'éditeur STeaMi Python"
sidebar_label: 'STeaMi Python'
sidebar_position: 1
---

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2rem', marginBottom: '1.5rem'}}>

<div style={{flex: 1}}>

# Prendre en main la STeaMi sur l'éditeur STeaMi Python

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--primary">Sciences</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--info">LED</span>
  <span className="badge badge--info">Boutons</span>
  <span className="badge badge--warning">MicroPython</span>
  <span className="badge badge--secondary">STeaMi Python</span>
</div>

| Projet        | Durée  | Difficulté | Âge       | Logiciel STeaMi testé |
| ------------- | ------ | ---------- | --------- | --------------------- |
| I-Novmicro #2 | 40 min | Débutant   | 11-99 ans | 0.70.0                |

## Matériel

- 1 carte STeaMi
- 1 câble USB de données (micro-USB pour une STeaMi V1a ou V1b, USB-C pour une V1c). Attention : un câble qui ne sert qu'à charger un téléphone ne fonctionnera pas.
- 1 ordinateur avec le navigateur Chrome, Edge ou un autre navigateur basé sur Chromium

</div>

<img src="/img/ressources/inovmicro-exao/t01-editeur-web-steami/icone.svg" alt="Logo de la STeaMi : un visage souriant dans un casque rond noir et jaune" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

## De quoi parle-t-on ?

Dans une télécommande, une machine à laver ou une manette de jeu, un petit programme attend qu'on appuie sur un bouton, puis réagit. Quelqu'un l'a écrit sur un ordinateur, l'a essayé, corrigé, puis copié dans l'appareil, qui s'en sert depuis sans ordinateur.

Cette fiche suit le même chemin avec la STeaMi et **STeaMi Python**, un éditeur qui s'ouvre dans une page web, sans installation ni compte. Le langage est MicroPython, une version de Python adaptée aux cartes électroniques. Le programme change la couleur de la LED selon le bouton appuyé : l'essayer, le modifier, y corriger une erreur, puis l'enregistrer sur la carte.

:::info[Composants intégrés, rien à câbler]
La LED RGB et les boutons A et B sont déjà soudés sur la STeaMi. Aucun montage n'est nécessaire.
:::

### Glossaire

- **Essayer** : lancer le programme sans l'enregistrer sur la carte.
- **Envoyer** : enregistrer le programme dans la carte, qui le relance à chaque allumage.
- **Console** : la zone de texte où s'affiche ce que la carte écrit pour l'ordinateur.
- **Projet** : le programme et les fichiers qui l'accompagnent.
- **Simulateur** : une carte dessinée à l'écran, qui exécute le programme sans vraie carte.

---

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de :

- **Relier** la carte à l'éditeur et y lancer un programme.
- **Distinguer** essayer un programme et l'enregistrer sur la carte.
- **Modifier** un programme existant et vérifier l'effet de chaque changement.
- **Corriger** une erreur à partir du message de la console.
- **Conserver** son travail dans un fichier ou le partager par un lien.
- **Transposer** la démarche essayer, observer, corriger à un autre programme ou à un autre éditeur.

---

## Étape 1 : Ouvrir l'éditeur

Ouvrir https://python.steami.cc dans Chrome, Edge ou un autre navigateur basé sur Chromium. Firefox et Safari permettent d'écrire un programme, mais pas de le lancer sur la carte : ils ne savent pas lui parler par le câble USB.

Les numéros de la capture repèrent les parties de l'écran.

![L'éditeur STeaMi Python avec 16 pastilles numérotées : dans la barre du haut, le nom du projet, quatre icônes pour les projets, le choix Simulateur ou Carte, les boutons Essayer, Arrêter et Envoyer, l'état de la carte, l'aide et les panneaux ; à gauche les fichiers, les exemples et la référence ; au centre le code ; en bas la console, les courbes et l'analyseur logique ; à droite le simulateur](/img/ressources/inovmicro-exao/t01-editeur-web-steami/interface.webp)

_Capture : [wiki STeaMi](https://wiki.steami.cc/docs/software/micropython/outils/steami-python/), licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._

Ces parties suffisent pour commencer :

| N° | Partie | À quoi elle sert |
| --- | --- | --- |
| 9 | **Exemples**, **Référence** | Trouver un programme prêt à essayer (étape 2), ou une fonction de la carte (étape 3). |
| 12 | Le code | Lire et modifier le programme (étape 3). |
| 3 | **Simulateur / Carte** | Choisir où **Essayer** lance le programme. **Carte** est choisi dès que la carte est connectée. |
| 4 | **Essayer**, **Arrêter** | Lancer le programme, l'arrêter (le carré). |
| 5 | **Envoyer** | Enregistrer le programme sur la carte (étape 5). |
| 13 | **Console** | Lire ce que la carte écrit, dont les erreurs (étape 4). |
| 2 | Les quatre icônes | **Nouveau**, **Ouvrir**, **Enregistrer** et **Partager le lien** : garder son travail (étape 6). |

Passer la souris sur une icône affiche son nom.

---

## Étape 2 : Essayer un programme

1. Brancher la carte à l'ordinateur avec le câble USB.
2. Ouvrir l'exemple de cette fiche : https://python.steami.cc/?exemple=inovmicro/premier-programme. Il se trouve aussi dans l'onglet **Exemples**, en cherchant « premier programme ».
3. Cliquer sur **Essayer sur la carte** (1). La première fois, le navigateur demande quelle carte utiliser : la choisir dans la liste, puis cliquer sur **Connexion**.
4. Maintenir le bouton A de la carte, puis le bouton B, puis les deux ensemble. La LED devient rouge, verte, puis bleue.
5. Cliquer sur **Arrêter** : la LED s'éteint et les boutons n'ont plus d'effet.

![L'aperçu de l'exemple « Premier programme, des LED et des boutons » : (1) Essayer sur la carte, (2) Ouvrir dans un nouveau projet, (3) Fermer l'aperçu ; en dessous, le code en lecture seule](/img/ressources/inovmicro-exao/t01-editeur-web-steami/exemple.webp)

Si l'éditeur propose d'installer MicroPython, accepter et ne pas débrancher la carte pendant l'installation, qui dure moins d'une minute. Elle efface les fichiers déjà enregistrés sur la carte.

Aucune carte dans la liste ? Le câble ne transporte peut-être pas les données, ou un autre logiciel tient déjà la carte : voir [Dépanner la STeaMi](/ressources/inovmicro-exao/depannage).

### Sans carte : le simulateur

Le même programme se lance sur la carte dessinée à l'écran :

1. Cliquer sur **Ouvrir dans un nouveau projet** (2).
2. Vérifier que **Simulateur** est choisi, à gauche d'**Essayer**, puis cliquer sur **Essayer**.
3. Maintenir les boutons A et B de la carte dessinée avec la souris. La souris n'en tient qu'un à la fois : pour appuyer sur les deux ensemble, il faut deux doigts sur un écran tactile, ou la vraie carte.

Le simulateur ne remplace pas la carte partout : il ne sait pas encore mesurer une distance ni jouer un son, et l'étape 5 demande une vraie carte.

### Comprendre le programme

```python file=.external/micropython-steami-sample/examples/inovmicro/premier-programme/main.py

```

- Les lignes `from ... import ...` vont chercher de quoi piloter la LED et les boutons.
- `while True:` répète sans fin les lignes décalées en dessous : la carte surveille les boutons environ 50 fois par seconde.
- `boutons.is_pressed('A')` vaut `True` (vrai) tant que le bouton A est appuyé, et `False` (faux) sinon.
- `if` (si) et `elif` (sinon, si) choisissent quoi faire selon la situation. Ici, `if a and b:` vient en premier : placé après `elif a:`, il ne servirait jamais, car appuyer sur les deux boutons, c'est aussi appuyer sur A.
- `finally:` éteint la LED quand le programme s'arrête.

---

## Étape 3 : Modifier le programme

L'aperçu d'un exemple ne se modifie pas. Cliquer sur **Ouvrir dans un nouveau projet** (2) pour en faire une copie à soi.

1. Cliquer sur le nom du projet, en haut à gauche, et lui donner un nom facile à retrouver.
2. Dans le code, échanger `Led.RED` et `Led.GREEN`.
3. Avant de lancer le programme, prévoir ce que fera chaque bouton.
4. Cliquer sur **Essayer** et vérifier sur la carte.

Pour voir ce que lit la carte, ajouter cette ligne juste après celle qui lit le bouton B, avec le même décalage à gauche :

```python norun
        print('A:', int(a), 'B:', int(b))
```

Relancer avec **Essayer** : la console affiche `A: 0 B: 0`, et le 0 devient 1 quand un bouton est appuyé. L'onglet **Courbes**, à côté de la console, trace ces nombres au fil du temps. Chaque appui y dessine un créneau.

### Se faire aider par l'éditeur

Pendant la frappe, l'éditeur propose des noms : les flèches du clavier en choisissent un, Entrée l'écrit, Échap ferme la liste. Il propose aussi les valeurs possibles : après `leds.on(`, les couleurs de la LED. Laisser la souris sur un nom du programme, comme `is_pressed`, affiche ce qu'il fait.

Pour trouver une fonction sans connaître son nom :

1. Ouvrir l'onglet **Référence**, à gauche, et chercher un mot, par exemple « allumer » ou « distance ».
2. Placer le curseur dans le code, à l'endroit voulu, puis cliquer sur **Insérer** : l'éditeur ajoute la ligne et, s'il manque, l'import.
3. Lire le message affiché au-dessus du code : il dit ce qui a été ajouté. **Annuler** retire le tout.

---

## Étape 4 : Comprendre une erreur

Tous les programmes ont des erreurs avant de fonctionner. En provoquer une permet d'apprendre à lire le message.

1. Dans la ligne qui suit `elif a:`, retirer le `s` de `leds` pour obtenir `led.on(...)`.
2. Cliquer sur **Essayer**. Rien d'anormal : le programme démarre.
3. Appuyer sur le bouton A. Le programme s'arrête et la console affiche un message.

![Le programme arrêté sur une erreur : la console affiche « Nom inconnu : led », le conseil de vérifier l'orthographe, le bouton Voir la ligne 35 de main.py et le message d'origine en anglais ; la ligne fautive est surlignée dans le code](/img/ressources/inovmicro-exao/t01-editeur-web-steami/erreur.webp)

L'éditeur explique l'erreur en français, au-dessus du message en anglais de la carte. Le bouton **Voir la ligne** mène à l'endroit où le programme s'est arrêté. Remettre le `s`, puis essayer de nouveau.

Pourquoi l'erreur n'apparaît-elle qu'en appuyant sur A ? MicroPython ne découvre un nom inconnu qu'au moment d'exécuter la ligne. Un programme qui démarre n'est donc pas forcément juste : il faut essayer chaque situation, ici A, B, les deux ensemble et aucun.

---

## Étape 5 : Enregistrer le programme sur la carte

Jusqu'ici, le programme n'a fait que passer dans la mémoire de la carte. Appuyer sur le bouton **Reset** de la carte : les boutons A et B ne commandent plus la LED, car le programme essayé a disparu.

1. Cliquer sur **Envoyer**. Le programme est enregistré dans la carte, puis démarre.
2. Si la carte contient déjà un autre programme, une fenêtre le signale. **Télécharger d'abord** en garde une copie sur l'ordinateur ; **Remplacer et envoyer** l'efface de la carte.
3. Appuyer de nouveau sur **Reset** : cette fois, le programme repart.

<img src="/img/ressources/inovmicro-exao/t01-editeur-web-steami/remplacer.webp" alt="La fenêtre Remplacer des fichiers de la carte : la carte contient déjà un fichier main.py différent de celui du projet ; boutons Télécharger d'abord, Annuler, Remplacer et envoyer" style={{width: '100%', maxWidth: '440px', height: 'auto'}} />

_Capture : [wiki STeaMi](https://wiki.steami.cc/docs/software/micropython/outils/steami-python/carte), licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._

La carte n'a plus besoin de l'ordinateur : elle lance le programme à chaque allumage, par exemple sur batterie.

---

## Étape 6 : Garder et partager son travail

L'éditeur enregistre le projet tout seul, mais seulement dans le navigateur de cet ordinateur. Sur un ordinateur partagé, il peut disparaître. Avant de partir, choisir au moins une de ces solutions :

- **Enregistrer** télécharge le projet dans un fichier, à ranger dans son espace personnel. **Ouvrir** permet de le reprendre plus tard.
- **Partager le lien**, puis **Créer le lien**, donne un lien court à copier et à garder ailleurs que sur cet ordinateur. La personne qui l'ouvre reçoit sa propre copie : ses changements ne modifient pas l'original.

![La fenêtre Partager « Station météo » : le lien de la copie et le bouton Copier, puis les boutons Supprimer cette copie et Fermer](/img/ressources/inovmicro-exao/t01-editeur-web-steami/partager.webp)

Le lien ouvre le projet tel qu'il était au moment du partage. Toute personne qui reçoit ce lien peut le lire : ne pas y laisser de mot de passe ni de nom de famille.

### Pour aller plus loin

- Faire clignoter la LED en bleu tant que A et B sont appuyés ensemble.
- Transformer le programme en jeu de réaction : la LED s'allume après une attente, et il faut appuyer le plus vite possible.
- Afficher la distance d'un objet dans la console : chercher « distance » dans l'onglet **Référence**, insérer `read()` dans la boucle, puis ajouter un `print`.
- Ouvrir un autre exemple, prévoir ce qu'il fait en lisant son code, puis l'essayer pour vérifier.

:::info[Notes pour l'enseignant·e]

- S'il manque des cartes, une partie des groupes peut commencer avec le simulateur (étapes 2 à 4), puis passer sur la carte. Il fonctionne aussi dans Firefox.
- Avant la séance, ouvrir l'éditeur sur un ordinateur de la salle et essayer l'exemple avec une carte. Sous Linux, une règle d'accès au port USB est nécessaire : voir [Linux : accès à la carte](https://wiki.steami.cc/docs/software/preparer/linux-udev).
- Pour mettre à niveau toutes les cartes d'une classe, suivre [Préparer une série de cartes](https://wiki.steami.cc/docs/software/preparer/preparer-cartes) sur le wiki STeaMi.
- Pour distribuer un programme de départ, coller dans l'espace numérique de travail le lien obtenu avec **Partager le lien**. Chaque élève travaille alors sur sa copie. Une correction faite après coup demande un nouveau lien. Essayer un lien depuis le réseau de l'établissement avant la séance : s'il est bloqué, distribuer le fichier obtenu avec **Enregistrer**.
- L'éditeur ne demande ni compte ni nom. Un projet ne quitte l'ordinateur que si un lien est créé : il est alors chiffré avant l'envoi, et le service qui garde la copie ne peut pas la lire. La copie est gardée au moins un an après sa dernière ouverture, et se supprime depuis le navigateur qui a créé le lien. La page [Partage et données](https://python.steami.cc/partage-et-donnees.html) donne les détails.
- Prévoir en fin de séance le temps d'enregistrer les fichiers ou de créer les liens.
- Faire prévoir le résultat avant chaque essai (étape 3) : l'écart entre ce qui était prévu et ce qui est observé nourrit la discussion.
- Si plusieurs groupes partagent une carte, rappeler que **Envoyer** peut remplacer le programme du groupe précédent. **Essayer** ne modifie pas le programme enregistré.
- Les élèves qui préfèrent les blocs peuvent construire le même programme avec la fiche [Prendre en main la STeaMi sur l'éditeur Vittascience](/ressources/inovmicro-exao/t05-vittascience).

:::

---

## Aller plus loin

### Pour comprendre

- **[MicroPython (Wikipédia)](https://fr.wikipedia.org/wiki/MicroPython)** : l'histoire de cette version de Python conçue pour les petites cartes.
- **[Système embarqué (Wikipédia)](https://fr.wikipedia.org/wiki/Syst%C3%A8me_embarqu%C3%A9)** : les objets du quotidien qui contiennent un programme, sans écran ni clavier d'ordinateur.

### Pour s'inspirer

- **[Découvrir les bases de MicroPython](/ressources/inovmicro-exao/t06-bases-micropython)** : variables, conditions, boucles et fonctions, jusqu'à un jeu de pile ou face.
- **[Utiliser des boutons-poussoirs](/ressources/inovmicro-exao/i03-boutons)** : d'autres façons de réagir à un appui.
- **[MOOC FUN : Programmer un objet avec MicroPython](https://www.fun-mooc.fr/fr/cours/programmer-un-objet-avec-micropython/)** : un cours en ligne gratuit sur différentes cartes programmables.

### Pour approfondir

Le wiki STeaMi décrit chaque partie de l'éditeur :

- **[Utiliser STeaMi Python](https://wiki.steami.cc/docs/software/micropython/outils/steami-python/)** : le tour complet de l'écran et les raccourcis clavier.
- **[Le simulateur](https://wiki.steami.cc/docs/software/micropython/outils/steami-python/simulateur)** : les réglages des capteurs et ce qui n'est pas simulé.
- **[Projets et fichiers](https://wiki.steami.cc/docs/software/micropython/outils/steami-python/projets)** : plusieurs fichiers dans un projet, liens de partage à retrouver ou à supprimer.
- **[Aide et référence](https://wiki.steami.cc/docs/software/micropython/outils/steami-python/aide)** : les noms proposés pendant la frappe et l'onglet Référence.
- **[Console et erreurs](https://wiki.steami.cc/docs/software/micropython/outils/steami-python/console)** : taper des commandes et reconnaître les erreurs les plus courantes.
- **[Les courbes](https://wiki.steami.cc/docs/software/micropython/outils/steami-python/courbes)** : tracer plusieurs mesures et les ouvrir dans un tableur.
- **[L'analyseur logique](https://wiki.steami.cc/docs/software/micropython/outils/steami-python/analyseur)** : observer un signal rapide sur les broches de la carte.

---

_Cette fiche fait partie du projet [I-Novmicro #2 : Action EXAO](/projets/inovmicro-exao). Contenu sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr). Informations basées sur la [documentation officielle STeaMi](https://wiki.steami.cc/)._
