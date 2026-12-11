---
id: c01-carte-steami
title: Repérer la STeaMi dans le kit cybersécurité
sidebar_label: 'Repérer la STeaMi dans le kit cybersécurité'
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
  <span className="badge badge--info">Radio</span>
  <span className="badge badge--info">Cybersécurité</span>
</div>

| Projet        | Durée  | Difficulté | Âge       | Logiciel STeaMi testé |
| ------------- | ------ | ---------- | --------- | --------------------- |
| I-Novmicro #2 | 15 min | Débutant   | 11-99 ans | 0.70.0                |

## Matériel

- 1 carte STeaMi par élève, ou 3 cartes par équipe pour la suite du kit
- 1 câble USB de données (micro-USB pour la STeaMi V1, USB-C pour la STeaMi V2). Attention : un câble qui ne sert qu'à charger un téléphone ne fonctionnera pas.
- 1 ordinateur

</div>

<img src="/img/ressources/inovmicro-exao/c01-carte-steami/icone.png" alt="Puce électronique bleue entourée de ses broches, avec un cœur jaune et rouge" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

## De quoi parle-t-on ?

Dans les activités du kit, une équipe espionne une conversation, casse un mot de passe ou fabrique un faux certificat. Chaque rôle est tenu par une carte : un client, un serveur, une carte malveillante. Avant de jouer, il faut savoir reconnaître ce que la carte offre, car presque tout le kit repose sur ses éléments d'interaction : l'écran qui affiche ce qui se passe, les boutons qui déclenchent les actions, le connecteur de bord qui accueille le servomoteur et la radio par laquelle les cartes se parlent.

Cette fiche sert de repérage. Elle ne remplace pas la présentation complète de la carte, qui se trouve dans [Découvrir la carte STeaMi](/ressources/inovmicro-exao/decouverte-steami).

:::info[Source du kit]
Le kit reprend les activités du livret de Vittascience écrit pour la carte micro:bit. Les scénarios restent les mêmes, seuls changent les éléments de la carte qui les font fonctionner.
:::

---

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de :

- **Repérer** sur la carte l'écran, les boutons et le connecteur de bord.
- **Comparer** la STeaMi à la micro:bit présentée dans le livret d'origine.
- **Expliquer** pourquoi la radio de la carte est l'élément central du kit.
- **Distinguer** ce que fait un groupe radio : les cartes d'un même groupe s'entendent, les autres s'ignorent.
- **Imaginer** à quoi servirait chaque élément de la carte dans un scénario d'espionnage de votre invention.

---

## Étape 1 : Repérer les éléments utiles

Brancher la carte à l'ordinateur avec son câble USB : elle démarre et son écran s'allume.

Le tableau montre ce que le livret utilise sur la micro:bit et ce qui le remplace sur la STeaMi.

| Dans le livret (micro:bit)            | Sur la STeaMi                                                                                           |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Matrice de 25 LED                     | Un écran rond, en couleur (240 x 240) sur la V1c, monochrome (128 x 128) sur la V1a et la V1b           |
| Boutons A et B                        | Boutons A et B, plus MENU et quatre boutons de direction (haut, bas, gauche, droite)                    |
| Connecteur pour accessoires           | Connecteur de bord compatible micro:bit, qui accueille le servomoteur des parties suivantes             |
| Radio                                 | Radio Bluetooth Low Energy, qui diffuse les messages à toutes les cartes à portée                      |

La différence la plus visible est l'écran : il affiche du texte entier et fait défiler les messages reçus, là où la micro:bit les fait passer lettre par lettre sur sa matrice de LED.

Les capteurs de la carte (accéléromètre, magnétomètre, température...) ne servent pas dans le kit. Ils sont présentés dans la fiche [Découvrir la carte STeaMi](/ressources/inovmicro-exao/decouverte-steami).

---

## Étape 2 : Comprendre le rôle de la radio

La radio est ce qui rend le kit possible : deux cartes qui ne sont reliées par aucun fil s'envoient des messages. Toutes les cartes à portée entendent tout, comme des élèves dans une salle où quelqu'un parle fort. C'est utile pour une activité sur l'espionnage : une carte malveillante n'a rien à faire de spécial pour écouter.

Pour ne pas se mélanger avec la table voisine, chaque équipe choisit un **groupe radio**, un numéro de 0 à 255. Les cartes d'un même groupe s'entendent, celles de deux groupes différents s'ignorent. La fiche [Envoyer un premier message par radio](/ressources/inovmicro-exao/c03-premier-programme-radio) explique comment le choisir.

:::info[Notes pour l'enseignant·e]

- La carte ne peut pas émettre et écouter en même temps. Un envoi bloque la carte quelques secondes, ce qui rend les échanges plus lents que sur une micro:bit : le kit est prévu pour cette cadence.
- Le kit vise les cartes V1b et V1c de série. Les cartes dont la puce n'a que 256 Kio de mémoire flash ne peuvent pas recevoir MicroPython, donc ni le parcours MicroPython ni le parcours en blocs.
- Deux cartes suffisent pour le premier programme du kit. Les fiches suivantes demandent trois cartes par équipe.

:::

---

## Aller plus loin

### Pour comprendre

- **[Microcontrôleur (Wikipédia)](https://fr.wikipedia.org/wiki/Microcontr%C3%B4leur)** : le petit ordinateur qui pilote la carte, avec son processeur, sa mémoire et ses entrées-sorties.
- **[Bluetooth à basse consommation (Wikipédia)](https://fr.wikipedia.org/wiki/Bluetooth_%C3%A0_basse_consommation)** : la famille de radio que la STeaMi utilise pour envoyer ses messages.
- **[Micro:bit (Wikipédia)](https://fr.wikipedia.org/wiki/Micro:bit)** : la carte d'origine du livret, créée pour l'école au Royaume-Uni.

### Pour s'inspirer

- **[Découvrir la carte STeaMi](/ressources/inovmicro-exao/decouverte-steami)** : tous les composants de la carte, capteurs compris.
- **[Prendre en main la STeaMi sur l'éditeur Vittascience](/ressources/inovmicro-exao/t05-vittascience)** : installer l'éditeur et téléverser un premier programme.
- **[Dépanner la STeaMi](/ressources/inovmicro-exao/depannage)** : câble, port série, programme qui ne démarre pas.
- **[Cybermalveillance.gouv.fr](https://www.cybermalveillance.gouv.fr/)** : le dispositif public d'aide aux victimes d'attaques informatiques, avec des fiches pratiques pour tous les âges.

---

_Cette fiche fait partie du projet [I-Novmicro #2 : Action EXAO](/projets/inovmicro-exao). Informations basées sur la [documentation officielle STeaMi](https://wiki.steami.cc/)._

_Adapté du livret *Kit cybersécurité* de Vittascience (A. Escriva, P. Flores), licence [CC BY-NC-SA](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.fr), disponible sur [le site de Vittascience](https://fr.vittascience.com/). Modifications : présentation réécrite pour la carte STeaMi à la place de la micro:bit._
