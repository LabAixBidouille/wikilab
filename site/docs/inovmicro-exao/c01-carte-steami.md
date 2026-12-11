---
id: c01-carte-steami
title: Repérer la STeaMi dans le kit cybersécurité
sidebar_label: "1. Repérer la STeaMi"
sidebar_position: 21
---

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2rem', marginBottom: '1.5rem'}}>

<div style={{flex: 1}}>

# Repérer la STeaMi dans le kit cybersécurité

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--primary">Sciences</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--info">Écran</span>
  <span className="badge badge--info">Boutons</span>
  <span className="badge badge--info">Buzzer</span>
  <span className="badge badge--info">Radio</span>
  <span className="badge badge--info">Cybersécurité</span>
  <span className="badge badge--warning">MicroPython</span>
</div>

| Projet        | Durée  | Difficulté | Âge       | Logiciel STeaMi testé |
| ------------- | ------ | ---------- | --------- | --------------------- |
| I-Novmicro #2 | 30 min | Débutant   | 11-99 ans | 0.70.0                |

## Matériel

- 1 carte STeaMi par élève, ou 3 cartes par équipe pour la suite du kit
- 1 câble USB de données (micro-USB pour une STeaMi V1a ou V1b, USB-C pour une V1c). Attention : un câble qui ne sert qu'à charger un téléphone ne fonctionnera pas.
- 1 ordinateur avec le navigateur Chrome, Edge ou un autre navigateur basé sur Chromium
- 1 étiquette autocollante par carte et un feutre

</div>

<img src="/img/ressources/inovmicro-exao/c01-carte-steami/icone.png" alt="Puce électronique bleue entourée de ses broches, avec un cœur jaune et rouge" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

## De quoi parle-t-on ?

Avant une partie de jeu vidéo, on prend la manette en main : quel bouton fait sauter, lequel ouvre le menu. Avant de conduire une voiture inconnue, on cherche les phares et le klaxon. La STeaMi demande le même petit tour avant de s'en servir.

Dans les activités du kit, une équipe espionne une conversation, casse un mot de passe ou fabrique un faux certificat. Chaque rôle est tenu par une carte : un client, un serveur, une carte malveillante. Presque tout repose sur quelques éléments de la carte : l'écran qui montre ce qui se passe, les boutons qui déclenchent les actions, le connecteur de bord qui accueille le servomoteur et la radio par laquelle les cartes se parlent.

Cette fiche fait repérer ces éléments sur une photo, puis sur la vraie carte. Elle se termine par deux petits programmes déjà écrits, lancés d'un clic : le premier affiche le nom radio de la carte, le second fait sonner son buzzer. La présentation complète de la carte, capteurs compris, se trouve dans [Découvrir la carte STeaMi](/ressources/inovmicro-exao/decouverte-steami).

:::info[Source du kit]
Le kit reprend les activités du livret de Vittascience écrit pour la carte micro:bit. Les scénarios restent les mêmes, seuls changent les éléments de la carte qui les font fonctionner.
:::

### Glossaire

- **Buzzer** : un petit haut-parleur qui produit des sons simples, des bips ou des notes.
- **Connecteur de bord** : la bande dorée en bas de la carte, où l'on branche des accessoires avec des pinces crocodile ou une carte d'extension.
- **Antenne** : la piste du circuit qui envoie et capte les ondes radio.
- **Nom radio** : le nom que la carte donne à sa radio, de la forme `STeaMi-XXXX`. Il change d'une carte à l'autre.

---

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de :

- **Repérer** sur la carte l'écran, les boutons A et B, le buzzer, la LED, le connecteur de bord et l'antenne radio.
- **Reconnaître** sa carte parmi celles de l'équipe grâce à son nom radio.
- **Vérifier** que l'écran, un bouton et le buzzer répondent, en lançant un programme déjà écrit.
- **Expliquer** pourquoi la radio de la carte est l'élément central du kit.
- **Imaginer** à quoi servirait chaque élément de la carte dans un scénario d'espionnage de votre invention.

---

## Étape 1 : Repérer les éléments utiles

La photo montre les deux faces d'une STeaMi V1c. Les numéros ne marquent que les éléments dont le kit se sert. Prendre sa carte en main et retrouver chaque numéro dessus, en la retournant pour la face arrière.

<figure style={{ margin: '1rem auto', textAlign: 'center' }}>
  <img src="/img/ressources/inovmicro-exao/c01-carte-steami/carte-v1c-reperes.webp" alt="Photo des deux faces d'une STeaMi V1c avec des repères jaunes numérotés. Face avant : 1 l'écran rond, 2 le bouton A, 3 le bouton B, 4 la LED RGB, 5 le petit contact P10 du connecteur de bord, entre les anneaux 1 et 2, 6 l'anneau 3V, 7 l'anneau GND. Face arrière : 8 le port USB, 9 la zone de l'antenne radio en haut, 10 le buzzer au centre, 11 le bouton Reset à sa droite." style={{ maxWidth: '100%', height: 'auto', margin: '0 auto' }} />
  <figcaption style={{ margin: 0 }}>Photos : <a href="https://wiki.steami.cc/docs/hardware">wiki STeaMi</a>, licence <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.fr">CC BY-SA 4.0</a>, repères ajoutés.</figcaption>
</figure>

| N°  | Élément                     | À quoi il sert dans le kit                                                                                     |
| --- | --------------------------- | -------------------------------------------------------------------------------------------------------------- |
| 1   | Écran rond                  | Affiche le rôle de la carte, son nom radio et les messages reçus, qui défilent au milieu.                      |
| 2   | Bouton A                    | Déclenche l'action principale : envoyer un message, une requête, un mot de passe.                              |
| 3   | Bouton B                    | Déclenche une seconde action dans certains programmes.                                                         |
| 4   | LED RGB                     | Une lumière qui change de couleur. Les programmes du kit ne s'en servent pas, mais elle peut servir de signal. |
| 5   | Contact P10                 | Le petit contact du milieu, entre les anneaux 1 et 2 : il commande le servomoteur (fil jaune).                 |
| 6   | Anneau 3V                   | Alimente le servomoteur (fil rouge).                                                                           |
| 7   | Anneau GND                  | La masse, le retour du courant (fil noir du servomoteur).                                                      |
| 8   | Port USB                    | Relie la carte à l'ordinateur : il l'alimente et transporte les programmes.                                    |
| 9   | Antenne radio               | La zone de l'antenne (pistes gravées sur la carte). Elle envoie et capte les messages radio des autres cartes. |
| 10  | Buzzer                      | Joue des bips et des notes.                                                                                    |
| 11  | Bouton Reset (redémarrage)  | Redémarre la carte et relance le programme qu'elle contient.                                                   |

Les anneaux 6 et 7 sont voisins sur la bande dorée : ne jamais les relier par un fil ou une pince, cela met l'alimentation de la carte en court-circuit. Le servomoteur ne sert qu'à partir de la partie III du kit.

La carte a d'autres boutons (MENU et une croix de direction sous l'écran) et de nombreux capteurs. Le kit ne s'en sert pas.

:::info[Sur une STeaMi V1a ou V1b]
Les éléments sont les mêmes. L'écran, rond lui aussi, affiche 128 x 128 pixels en niveaux de gris, au lieu de 240 x 240 pixels en couleur sur la V1c, et le port USB est un micro-USB.
:::

---

## Étape 2 : Comparer avec la micro:bit du livret

Le livret d'origine présente la micro:bit avec le même genre de schéma. Le tableau montre ce qui la remplace sur la STeaMi.

| Dans le livret (micro:bit)  | Sur la STeaMi                                                                                    |
| --------------------------- | ------------------------------------------------------------------------------------------------ |
| Matrice de 25 LED           | Un écran rond qui affiche du texte entier, en couleur sur la V1c                                 |
| Boutons A et B              | Boutons A et B, au même usage                                                                    |
| Connecteur pour accessoires | Connecteur de bord au même format, le servomoteur se branche sur P10 au lieu de P0               |
| Radio et Bluetooth          | Radio Bluetooth Low Energy, qui diffuse les messages à toutes les cartes à portée                |
| Buzzer, bouton reset        | Buzzer et bouton Reset, sur la face arrière                                                      |

La différence la plus visible est l'écran : il affiche le message reçu en entier et le fait défiler, là où la micro:bit le fait passer lettre par lettre sur sa matrice de LED.

---

## Étape 3 : Faire connaissance avec sa carte

Deux programmes déjà écrits suffisent pour vérifier que la carte répond. Le bouton **Essayer sur la carte**, au-dessus de chaque programme, l'envoie sur la carte par le câble USB et le lance aussitôt, sans rien enregistrer : la carte doit rester branchée. Il n'y a rien à écrire. Les programmes sont en MicroPython, une version de Python adaptée aux cartes électroniques, mais il n'est pas nécessaire de les lire pour l'instant.

Préparer la carte :

1. Brancher la carte à l'ordinateur avec le câble USB. L'écran s'allume.
2. Ouvrir cette page dans Chrome ou Edge. Fermer les autres onglets ou logiciels qui utilisent la carte, par exemple l'éditeur Vittascience.
3. Au premier clic sur **Essayer sur la carte**, le navigateur demande quel appareil utiliser : choisir la carte STeaMi. Si la carte n'a pas MicroPython, le bouton propose de l'installer.

### Lire le nom radio de la carte

Ce programme est le premier programme radio du kit. Au démarrage, il affiche le titre « Premier programme » et, en bas de l'écran, le nom radio de la carte.

```python file=.external/micropython-steami-sample/examples/kit-cyber/ch03-premier-programme/main.py
```

<figure style={{ margin: '1rem auto', textAlign: 'center', maxWidth: '280px' }}>
  <img src="/img/ressources/inovmicro-exao/c03-premier-programme-radio/demarrage.png" alt="Écran rond d'une STeaMi V1c : le titre Premier programme en haut, le nom radio STeaMi-39FA en bas" style={{ maxWidth: '100%', height: 'auto', margin: '0 auto' }} />
  <figcaption style={{ margin: 0 }}>Le nom radio, ici STeaMi-39FA, change d'une carte à l'autre.</figcaption>
</figure>

1. Lancer le programme avec **Essayer sur la carte**.
2. Lire le nom affiché en bas de l'écran, par exemple `STeaMi-39FA`.
3. L'écrire sur une étiquette et la coller au dos de la carte, sans couvrir l'antenne ni le buzzer.

Dans les activités suivantes, ce nom permet de savoir quelle carte est le client, laquelle est le serveur, et de repérer une carte qui ne devrait pas être là. Si deux cartes de la table font tourner ce programme, un appui sur le bouton A de l'une fait défiler « Bonjour ! » sur l'écran de l'autre : c'est l'objet de la fiche [Envoyer un premier message par radio](/ressources/inovmicro-exao/c03-premier-programme-radio).

### Faire sonner le buzzer

Ce programme joue une note tant que le bouton A reste enfoncé. Il ne s'arrête pas tout seul : le bouton **Arrêter**, qui apparaît pendant qu'il tourne, l'interrompt.

```python file=.external/micropython-steami-sample/examples/io/jouer-son/main.py
```

1. Lancer le programme avec **Essayer sur la carte**.
2. Appuyer sur le bouton A et le garder enfoncé : le buzzer joue un la (440 Hz, le son de la tonalité d'un téléphone fixe). Relâcher : le son s'arrête.
3. Appuyer sur le bouton B : il ne se passe rien, le programme ne le regarde pas.

---

## Étape 4 : Comprendre le rôle de la radio

La radio est ce qui rend le kit possible : deux cartes qui ne sont reliées par aucun fil s'envoient des messages par l'antenne repérée à l'étape 1. Toutes les cartes à portée entendent tout, comme des élèves dans une salle où quelqu'un parle fort. C'est utile pour une activité sur l'espionnage : une carte malveillante n'a rien à faire de spécial pour écouter.

Pour ne pas se mélanger avec la table voisine, chaque équipe choisit un **groupe radio**, un numéro de 0 à 255. Les cartes d'un même groupe s'entendent, celles de deux groupes différents s'ignorent. La fiche [Envoyer un premier message par radio](/ressources/inovmicro-exao/c03-premier-programme-radio) explique comment le choisir.

### Pour réfléchir

- Le message part de l'antenne de la carte. Qui peut l'entendre dans la salle ?
- Le nom radio s'affiche en clair sur l'écran. Suffit-il pour être sûr qu'un message vient bien de cette carte ?
- Pour chaque élément du tableau de l'étape 1, imaginer son rôle dans un scénario d'espionnage : un bouton pour déclencher une écoute, le buzzer pour avertir qu'un message suspect arrive...

:::info[Notes pour l'enseignant·e]

- « Essayer sur la carte » exécute le programme dans la mémoire de la carte sans l'enregistrer : au débranchement ou après un appui sur Reset, la carte reprend le programme qu'elle avait avant. Ce bouton demande Chrome ou Edge, comme l'éditeur Vittascience, et il ne fonctionne pas si un autre onglet ou logiciel tient déjà la carte.
- Le nom radio `STeaMi-XXXX` est tiré de l'adresse de la carte : il ne change pas d'une séance à l'autre. Une étiquette collée au dos évite les confusions quand trois cartes d'une équipe sont posées côte à côte. Si le nom reste vide, la radio de la carte n'a pas sa pile radio, le programme qui la pilote : voir [La pile radio](https://wiki.steami.cc/docs/software/preparer/pile-radio) sur le wiki STeaMi.
- La carte ne peut pas émettre et écouter en même temps. Un envoi bloque la carte quelques secondes, ce qui rend les échanges plus lents que sur une micro:bit : le kit est prévu pour cette cadence.
- Le kit vise les cartes V1b et V1c de série. Les cartes dont la puce n'a que 256 Kio de mémoire flash ne peuvent pas recevoir MicroPython, donc ni le parcours MicroPython ni le parcours en blocs.
- Le contact P10 fait partie des petits contacts du connecteur, trop rapprochés pour une pince crocodile : le relier au servomoteur par une carte d'extension pour micro:bit, qui ressort les broches. Le servomoteur arrive dans la partie III.
- Réponses à « Pour réfléchir » : toutes les cartes du même groupe radio, à portée, entendent le message. Le nom radio n'est pas une preuve d'identité : la partie V du kit montre comment une carte malveillante se fait passer pour le serveur avec un faux certificat, puis comment une autorité de confiance l'en empêche.

:::

---

## Aller plus loin

### Pour comprendre

- **[Microcontrôleur (Wikipédia)](https://fr.wikipedia.org/wiki/Microcontr%C3%B4leur)** : le petit ordinateur qui pilote la carte, avec son processeur, sa mémoire et ses entrées-sorties.
- **[Bluetooth à basse consommation (Wikipédia)](https://fr.wikipedia.org/wiki/Bluetooth_%C3%A0_basse_consommation)** : la famille de radio que la STeaMi utilise pour envoyer ses messages.
- **[Antenne (Wikipédia)](https://fr.wikipedia.org/wiki/Antenne_radio%C3%A9lectrique)** : comment une simple piste de métal envoie et capte des ondes radio.
- **[Micro:bit (Wikipédia)](https://fr.wikipedia.org/wiki/Micro:bit)** : la carte d'origine du livret, créée pour l'école au Royaume-Uni.

### Pour s'inspirer

- **[Découvrir la carte STeaMi](/ressources/inovmicro-exao/decouverte-steami)** : tous les composants de la carte, capteurs compris.
- **[Ouvrir l'éditeur Vittascience pour le kit cybersécurité](/ressources/inovmicro-exao/c02-editeur-vittascience)** : la fiche suivante, pour écrire ses propres programmes en blocs.
- **[Prendre en main la STeaMi sur l'éditeur Vittascience](/ressources/inovmicro-exao/t05-vittascience)** : installer l'éditeur et téléverser un premier programme.
- **[Composer une mélodie](/ressources/inovmicro-exao/i07-musique)** : aller plus loin avec le buzzer.
- **[Dépanner la STeaMi](/ressources/inovmicro-exao/depannage)** : câble, port série, programme qui ne démarre pas.
- **[Wiki STeaMi : la carte](https://wiki.steami.cc/docs/hardware)** : la documentation complète de la carte, d'où viennent les photos de cette fiche.
- **[Cybermalveillance.gouv.fr](https://www.cybermalveillance.gouv.fr/)** : le dispositif public d'aide aux victimes d'attaques informatiques, avec des fiches pratiques pour tous les âges.

---

_Cette fiche fait partie du projet [I-Novmicro #2 : Action EXAO](/projets/inovmicro-exao). Informations basées sur la [documentation officielle STeaMi](https://wiki.steami.cc/). Photos de la carte : [wiki STeaMi](https://wiki.steami.cc/docs/hardware), licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._

_Adapté du livret *Kit cybersécurité* de Vittascience (A. Escriva, P. Flores), licence [CC BY-NC-SA](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.fr), disponible sur [le site de Vittascience](https://fr.vittascience.com/). Modifications : présentation réécrite pour la carte STeaMi à la place de la micro:bit, avec une photo annotée des deux faces de la carte (tirée du wiki STeaMi) et deux programmes à essayer sur la carte (nom radio et buzzer)._
