---
id: c00-kit-cybersecurite
title: Kit cybersécurité avec la STeaMi
sidebar_label: "Kit cybersécurité"
sidebar_position: 20
---

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2rem', marginBottom: '1.5rem'}}>

<div style={{flex: 1}}>

# Kit cybersécurité avec la STeaMi

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--primary">Sciences</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--info">Radio</span>
  <span className="badge badge--info">Cybersécurité</span>
  <span className="badge badge--info">Servomoteur</span>
  <span className="badge badge--warning">Vittascience</span>
  <span className="badge badge--warning">MicroPython</span>
  <span className="badge badge--warning">Arduino</span>
</div>

| Projet        | Durée              | Difficulté | Âge       | Logiciel STeaMi testé |
| ------------- | ------------------ | ---------- | --------- | --------------------- |
| I-Novmicro #2 | Plusieurs séances  | Progressive | 11-99 ans | 0.70.0                |

## Matériel

- 3 cartes STeaMi par équipe (V1b ou V1c), reliées chacune à un ordinateur ou à une alimentation USB
- 1 câble USB de données par carte (micro-USB pour une STeaMi V1a ou V1b, USB-C pour une V1c)
- 1 ordinateur avec un navigateur récent pour l'éditeur Vittascience
- 1 servomoteur à 3 fils par équipe, pour la partie III (rouge sur 3V, noir sur GND, jaune sur P10). P10 est un petit contact du connecteur de bord, trop étroit pour une pince crocodile : le relier par une carte d'extension du connecteur de bord compatible micro:bit, qui ressort les broches

</div>

<img src="/img/ressources/inovmicro-exao/c00-kit-cybersecurite/icone.png" alt="Bouclier bleu orné d'un cadenas jaune fermé" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

## De quoi parle-t-on ?

Le kit montre comment des messages peuvent être écoutés, devinés, détournés ou falsifiés, et comment s'en protéger. Chaque partie raconte une attaque, puis la parade qui lui répond : lire une conversation en clair, la chiffrer, casser un mot de passe, le protéger, injecter du code, vérifier l'identité de son interlocuteur.

Tout se joue par radio entre des cartes STeaMi. Une équipe reçoit **trois cartes** qui tiennent chacune un rôle : un client, un serveur et, selon l'activité, une carte malveillante ou une autorité de certification. Aucune carte n'est reliée à une autre par un fil, ce qui rend l'espionnage possible : toutes les cartes à portée entendent tout.

Pour que les équipes d'une même salle ne se parlent pas par erreur, **chaque équipe choisit son propre groupe radio**, un numéro de 0 à 255 réglé de la même façon sur ses trois cartes. Les cartes d'un même groupe s'entendent, celles de deux groupes différents s'ignorent.

Le support radio de la STeaMi est issu du projet [Magnetics](/projets/magnetics), financé par le ministère de l'Éducation nationale dans le cadre du dispositif Edu-up.

Chaque programme existe dans trois langages, au choix de l'élève ou de l'enseignant·e :

- **les blocs** de l'éditeur Vittascience, pour commencer sans écrire de code ;
- **MicroPython**, le même programme à lire et à modifier ;
- **Arduino**, pour celles et ceux qui programment la carte en C++.

Dans chaque fiche, le bouton « Essayer sur la carte » envoie le programme du rôle sur la carte branchée : en MicroPython il s'exécute dans la mémoire de la carte sans être enregistré, en Arduino il est installé sur la carte et y reste.

:::info[Source du kit]
Le kit reprend les activités du livret de Vittascience écrit pour la carte micro:bit. Les scénarios, les rôles et les noms des requêtes restent ceux du livret. Seul ce que la carte impose change : radio Bluetooth Low Energy, écran rond, servomoteur sur la broche P10.
:::

---

## Objectifs d'apprentissage

À la fin de la série, l'élève sera capable de :

- **Expliquer** pourquoi un message envoyé par radio peut être lu par toute carte à portée.
- **Chiffrer** un message avec une clé de César et **déchiffrer** celui d'une autre équipe.
- **Comparer** un mot de passe transmis en clair, deviné par dictionnaire, puis protégé par un hachage.
- **Reconnaître** ce qu'est une injection de code et **filtrer** les entrées d'un programme.
- **Décrire** le rôle d'un certificat et d'une autorité de certification.
- **Associer** une attaque à la bonne protection.

---

## Les parcours

La série suit les six parties du livret. Chaque ligne indique les chapitres, le niveau de difficulté et les fiches.

| Partie                                       | Chapitres      | Difficulté                          | Fiches                      |
| -------------------------------------------- | -------------- | ----------------------------------- | --------------------------- |
| I. Découverte du matériel et de Vittascience | 1 à 3          | 1 étoile sur 3                      | c01, c02, c03               |
| II. Écoute des communications                | 4 à 6          | 1 étoile sur 3                      | c04, c05, c06               |
| III. Cassage de mots de passe                | 7 à 9          | 1,5 étoile sur 3                    | [c07](/ressources/inovmicro-exao/c07-coffre-fort-radio), [c08](/ressources/inovmicro-exao/c08-attaque-dictionnaire), [c09](/ressources/inovmicro-exao/c09-hachage-mots-de-passe) |
| IV. Injection de code                        | 10 à 12        | environ 2 étoiles sur 3 (estimation) | c10, c11, c12               |
| V. Certificats et tiers de confiance         | 13 à 15        | environ 3 étoiles sur 3 (estimation) | [c13](/ressources/inovmicro-exao/c13-messages-chiffres-rsa), [c14](/ressources/inovmicro-exao/c14-faux-certificat), [c15](/ressources/inovmicro-exao/c15-autorite-de-certification) |
| VI. Culture et métiers de la cybersécurité   | sans programme | à lire et à discuter                | [c16](/ressources/inovmicro-exao/c16-culture-cybersecurite) |

### Outil d'observation transversal

- **[Écouteur radio](/ressources/inovmicro-exao/ecouteur-radio)** : observer en direct tous les messages radio qui circulent entre les cartes de la salle (avec une carte sonde branchée en USB), filtrer par groupe et déplier les trames brutes, pendant n'importe quelle séance du kit.

### Partie I : découverte du matériel et de Vittascience

- [Repérer la STeaMi dans le kit cybersécurité](/ressources/inovmicro-exao/c01-carte-steami) : l'écran, les boutons, le connecteur de bord et la radio.
- [Ouvrir l'éditeur Vittascience pour le kit cybersécurité](/ressources/inovmicro-exao/c02-editeur-vittascience) : les commandes de l'éditeur et les blocs de radio.
- [Envoyer un premier message par radio](/ressources/inovmicro-exao/c03-premier-programme-radio) : un appui sur le bouton A fait parler deux cartes.

### Partie II : écoute des communications

- [Interroger un serveur par radio](/ressources/inovmicro-exao/c04-messages-en-clair) : un client interroge un serveur, sans rien cacher.
- [Écouter une conversation radio](/ressources/inovmicro-exao/c05-ecoute) : une carte malveillante écoute l'échange.
- [Chiffrer un message avec le chiffre de César](/ressources/inovmicro-exao/c06-chiffrement-cesar) : le message devient illisible pour qui n'a pas la clé.

### Partie III : cassage de mots de passe

- [Ouvrir un coffre-fort par radio avec un mot de passe](/ressources/inovmicro-exao/c07-coffre-fort-radio) : un coffre-fort à servomoteur s'ouvre avec le bon mot de passe.
- [Casser un mot de passe par dictionnaire](/ressources/inovmicro-exao/c08-attaque-dictionnaire) : une carte essaie des mots jusqu'à trouver le bon.
- [Protéger les mots de passe avec une empreinte](/ressources/inovmicro-exao/c09-hachage-mots-de-passe) : le mot de passe ne circule plus en clair.

### Partie IV : injection de code

- [Faire calculer un serveur à distance](/ressources/inovmicro-exao/c10-calculatrice-a-distance) : un serveur calcule ce que le client lui envoie.
- [Comprendre l'injection de code](/ressources/inovmicro-exao/c11-injection-de-code) : un message bien choisi fait exécuter autre chose que prévu au serveur.
- [Filtrer les entrées d'un programme](/ressources/inovmicro-exao/c12-filtrage-des-entrees) : le serveur vérifie ce qu'il accepte.

### Partie V : certificats et tiers de confiance

- [Échanger des messages chiffrés avec des clés publiques](/ressources/inovmicro-exao/c13-messages-chiffres-rsa) : deux cartes échangent des clés, puis des messages.
- [Usurper l'identité du serveur avec un faux certificat](/ressources/inovmicro-exao/c14-faux-certificat) : une carte malveillante se fait passer pour le serveur.
- [Faire signer les certificats par une autorité de confiance](/ressources/inovmicro-exao/c15-autorite-de-certification) : un tiers de confiance signe les certificats.

### Partie VI : culture et métiers de la cybersécurité

- [Culture et métiers de la cybersécurité](/ressources/inovmicro-exao/c16-culture-cybersecurite) : lexique, fiches métier et bonnes pratiques.

---

## Comment utiliser la série

1. Commencer par la partie I, qui présente la carte, l'éditeur et le groupe radio.
2. Former des équipes de trois cartes et attribuer un groupe radio à chacune.
3. Suivre les parties dans l'ordre : chacune reprend ce que la précédente a montré.
4. Terminer par la partie VI pour mettre des mots et des métiers sur ce qui a été joué.

:::info[Notes pour l'enseignant·e]

- **Un groupe radio par équipe.** Les programmes corrigés utilisent le groupe 0. Avant de jouer dans une salle partagée, changer le groupe, de 0 à 255, sur les trois cartes de chaque équipe.
- **L'envoi prend du temps.** La carte n'entend rien pendant qu'elle émet. Un envoi la bloque environ 0,8 s pour un message court, puis 0,6 s par trame en plus, et jusqu'à 3 s de plus si d'autres cartes émettent en même temps. Les programmes testent donc « le bouton a été appuyé » plutôt que « est appuyé ». Prévoir des échanges plus lents qu'avec la micro:bit.
- **Messages courts.** Les messages du kit ne dépassent pas 128 octets.
- **Pas de radio dans le simulateur.** Le simulateur de l'éditeur ne simule pas plusieurs cartes : il ne permet pas d'essayer une communication radio. Les activités se jouent avec de vraies cartes.
- **Salle à plusieurs équipes.** Le groupe radio filtre la réception, pas l'encombrement : toutes les cartes de la salle partagent le même espace radio. Avant la partie V, faire un essai dans la salle avec au moins six cartes qui émettent en même temps. Les fiches de cette partie le rappelleront.
- **Difficulté.** Le livret indique 1 étoile sur 3 pour les parties I et II et 1,5 pour la partie III. Les pages lues du livret ne donnent pas de niveau pour les parties IV et V : les niveaux de ce tableau sont une estimation d'après le contenu (exécution de code à distance, puis chiffrement à clé publique et certificats).
- **Cartes compatibles.** Le kit vise les cartes V1b et V1c de série. Une carte dont la puce n'a que 256 Kio de mémoire flash ne peut pas recevoir MicroPython, donc ni le parcours MicroPython ni celui en blocs.
- **Écart au livret.** Le servomoteur se branche sur la broche P10, et non P0 comme sur la micro:bit.

:::

---

## Aller plus loin

### Pour comprendre

- **[Cryptographie (Wikipédia)](https://fr.wikipedia.org/wiki/Cryptographie)** : l'art de protéger un message, des chiffres antiques aux clés publiques.
- **[Chiffrement par décalage (Wikipédia)](https://fr.wikipedia.org/wiki/Chiffrement_par_d%C3%A9calage)** : le chiffre de César, premier algorithme de la série.
- **[Certificat électronique (Wikipédia)](https://fr.wikipedia.org/wiki/Certificat_%C3%A9lectronique)** : ce qui prouve qu'une clé publique appartient bien à son propriétaire.

### Pour s'inspirer

- **[Découvrir la carte STeaMi](/ressources/inovmicro-exao/decouverte-steami)** : tous les composants de la carte.
- **[Dépanner la STeaMi](/ressources/inovmicro-exao/depannage)** : câble, port série, programme qui ne démarre pas.
- **[Cybermalveillance.gouv.fr](https://www.cybermalveillance.gouv.fr/)** : le dispositif public d'aide aux victimes d'attaques informatiques, avec des fiches pratiques pour tous les âges.

---

_Cette série fait partie du projet [I-Novmicro #2 : Action EXAO](/projets/inovmicro-exao). Informations basées sur la [documentation officielle STeaMi](https://wiki.steami.cc/)._

_Adapté du livret *Kit cybersécurité* de Vittascience (A. Escriva, P. Flores), licence [CC BY-NC-SA](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.fr), disponible sur [le site de Vittascience](https://fr.vittascience.com/). Modifications : parcours regroupés en fiches par partie, activités transposées de la micro:bit à la carte STeaMi (radio, écran, servomoteur sur P10) et proposées en blocs, en MicroPython et en Arduino._
