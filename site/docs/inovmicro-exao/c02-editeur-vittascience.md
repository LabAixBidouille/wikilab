---
id: c02-editeur-vittascience
title: Ouvrir l'éditeur Vittascience pour le kit cybersécurité
sidebar_label: "Ouvrir l'éditeur Vittascience pour le kit cybersécurité"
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
  <span className="badge badge--info">Radio</span>
  <span className="badge badge--info">Cybersécurité</span>
  <span className="badge badge--warning">MicroPython</span>
  <span className="badge badge--secondary">Vittascience</span>
</div>

| Projet        | Durée  | Difficulté | Âge       | Logiciel STeaMi testé |
| ------------- | ------ | ---------- | --------- | --------------------- |
| I-Novmicro #2 | 20 min | Débutant   | 11-99 ans | 0.70.0                |

## Matériel

- 1 carte STeaMi
- 1 câble USB de données (micro-USB pour la STeaMi V1, USB-C pour la STeaMi V2). Attention : un câble qui ne sert qu'à charger un téléphone ne fonctionnera pas.
- 1 ordinateur avec le navigateur Chrome, Edge ou un autre navigateur basé sur Chromium

</div>

<img src="/img/ressources/inovmicro-exao/c02-editeur-vittascience/icone.png" alt="Fenêtre de programmation rouge avec des chevrons de code et des lignes colorées" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

## De quoi parle-t-on ?

Pour jouer les activités du kit, il faut écrire des programmes, les envoyer sur la carte et regarder ce qu'ils font. Vittascience est l'éditeur qui permet tout cela dans une page web : on assemble des blocs à la souris, l'éditeur en déduit le code MicroPython, et un bouton l'envoie sur la carte par le câble USB.

Cette fiche présente ce dont le kit a besoin dans l'éditeur. L'installation et le premier programme sont détaillés dans la fiche [Prendre en main la STeaMi sur l'éditeur Vittascience](/ressources/inovmicro-exao/t05-vittascience), à suivre avant celle-ci si l'éditeur est nouveau pour vous.

---

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de :

- **Ouvrir** l'éditeur Vittascience de la STeaMi et le relier à la carte.
- **Distinguer** les trois façons d'afficher un programme : blocs, blocs et texte côte à côte, texte seul.
- **Retrouver** les blocs de radio dans la boîte à outils.
- **Choisir** entre le test dans le simulateur et le téléversement sur la carte.
- **Imaginer** un autre programme du kit à assembler en blocs, en repérant d'avance les blocs dont il aurait besoin.

---

## Étape 1 : Ouvrir l'éditeur

Ouvrir l'éditeur dans Chrome, Edge ou un autre navigateur basé sur Chromium : les autres navigateurs ne peuvent pas parler à la carte par le câble USB. Un compte n'est pas nécessaire. Il sert seulement à sauvegarder ses projets en ligne et à les partager.

Chaque programme du kit, dans les fiches suivantes, a un bouton **Ouvrir dans Vittascience** : il ouvre le programme dans l'éditeur de la STeaMi, à l'adresse https://vittascience.steami.cc/steami/. C'est le moyen le plus simple de partir d'un programme prêt à l'emploi.

Brancher ensuite la carte à l'ordinateur et autoriser l'accès au port quand le navigateur le demande, comme dans la fiche [Prendre en main la STeaMi sur l'éditeur Vittascience](/ressources/inovmicro-exao/t05-vittascience).

---

## Étape 2 : Repérer les commandes

Le kit se sert de ces commandes :

- **Téléverser** envoie le programme sur la carte par le câble USB. Le câble doit être un câble de données.
- Le choix du **mode** affiche le programme en blocs, en blocs et en texte à la fois, ou en texte seul. Les mêmes programmes existent dans les trois présentations.
- Le **simulateur** exécute le programme sans carte. Il ne simule qu'une seule carte : pour la radio, il faut de vraies cartes.
- La **console** affiche les messages que le programme écrit pour l'ordinateur.
- Les boutons d'**annulation**, de **sauvegarde** et d'**ouverture** d'un projet servent comme dans n'importe quel éditeur.

---

## Étape 3 : Trouver les blocs de radio

Dans la boîte à outils, la catégorie **Communication** contient une sous-catégorie **Radio intégrée**. C'est là que se trouvent les blocs d'envoi et de réception des messages, présentés dans la fiche [Envoyer un premier message par radio](/ressources/inovmicro-exao/c03-premier-programme-radio).

:::info[Notes pour l'enseignant·e]

- Le livret d'origine parle d'un navigateur Chromium et d'un simulateur qui teste un programme sans carte. Sur la STeaMi, le simulateur ne reproduit pas plusieurs cartes qui se parlent : une séance de radio demande de vraies cartes, au moins deux.
- Les blocs de radio de la STeaMi diffèrent de ceux de la micro:bit : un seul réglage, le groupe, remplace le canal, la puissance et la taille des données du livret.
- Si le bouton Téléverser reste grisé ou si la carte n'apparaît pas, la page [Dépanner la STeaMi](/ressources/inovmicro-exao/depannage) regroupe les causes les plus fréquentes.

:::

---

## Aller plus loin

### Pour comprendre

- **[Scratch (Wikipédia)](https://fr.wikipedia.org/wiki/Scratch_(langage))** : le langage à blocs le plus connu à l'école, qui montre que des blocs assemblés décrivent un vrai programme.

### Pour s'inspirer

- **[Prendre en main la STeaMi sur l'éditeur Vittascience](/ressources/inovmicro-exao/t05-vittascience)** : l'installation et le premier programme, étape par étape.
- **[Repérer la STeaMi dans le kit cybersécurité](/ressources/inovmicro-exao/c01-carte-steami)** : la carte, son écran, ses boutons et sa radio.
- **[Vittascience](https://fr.vittascience.com/)** : les autres cartes et les autres kits de la plateforme, avec des ressources pour la classe.
- **[SecNumacadémie](https://secnumacademie.gouv.fr/)** : le cours en ligne gratuit de l'ANSSI sur la sécurité numérique.

### Pour approfondir

- **[Blockly](https://developers.google.com/blockly)** : la bibliothèque libre sur laquelle repose l'éditeur par blocs.

---

_Cette fiche fait partie du projet [I-Novmicro #2 : Action EXAO](/projets/inovmicro-exao). Informations basées sur la [documentation officielle STeaMi](https://wiki.steami.cc/)._

_Adapté du livret *Kit cybersécurité* de Vittascience (A. Escriva, P. Flores), licence [CC BY-NC-SA](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.fr), disponible sur [le site de Vittascience](https://fr.vittascience.com/). Modifications : découverte de l'éditeur réécrite pour la STeaMi et ses blocs de radio à la place de la micro:bit._
