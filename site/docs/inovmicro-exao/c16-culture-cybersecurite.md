---
id: c16-culture-cybersecurite
title: Culture et métiers de la cybersécurité
sidebar_label: 'Culture et métiers de la cybersécurité'
sidebar_position: 40
---

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2rem', marginBottom: '1.5rem'}}>

<div style={{flex: 1}}>

# Culture et métiers de la cybersécurité

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--primary">Éducation civique</span>
  <span className="badge badge--info">SteaMi</span>
  <span className="badge badge--info">Radio</span>
  <span className="badge badge--info">Cybersécurité</span>
</div>

| Projet        | Durée  | Difficulté | Âge       | Logiciel STeaMi testé |
| ------------- | ------ | ---------- | --------- | --------------------- |
| I-Novmicro #2 | 45 min | Débutant   | 11-99 ans | sans objet            |

## Matériel

- Aucun : cette fiche se lit et se discute, sans carte ni ordinateur de programmation
- Les cartes et les programmes des fiches précédentes restent utiles pour retrouver une situation vécue, mais ne sont pas nécessaires

</div>

<img src="/img/ressources/inovmicro-exao/c16-culture-cybersecurite/icone.png" alt="Bulle de message contenant des points et des tirets (icône provisoire, la même que celle de la fiche Chiffrer un message avec le chiffre de César)" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

## De quoi parle-t-on ?

Une serrure, un coffre-fort ou un cadenas ne servent à rien si la clé reste sur la porte, si le code est écrit sur un post-it ou si personne ne vérifie qui se présente. La cybersécurité obéit à la même logique : les outils comptent, les habitudes de ceux qui s'en servent comptent autant. Et derrière chaque attaque jouée avec les cartes, il y a des personnes dont le métier est justement de la repérer, de la reproduire pour mieux la bloquer, ou de réparer après coup.

Cette fiche termine la série. Elle ne contient aucun programme. Elle rassemble trois choses :

- un **lexique** des mots rencontrés dans le kit, chacun rattaché à la fiche où il sert ;
- six **métiers** de la cybersécurité, avec ce qu'ils font et comment y accéder ;
- des **bonnes pratiques** de tous les jours, reliées à ce que les cartes ont montré.

:::info[Une fiche à parcourir, pas à apprendre]
Le lexique se consulte au fil des activités, quand un mot manque. Les métiers et les bonnes pratiques se lisent d'une traite en fin de série, puis se discutent en classe.
:::

---

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de :

- **Retrouver** le sens d'un mot du kit (certificat, injection, sniffing) et la fiche où il a été utilisé.
- **Décrire** ce que font au moins trois métiers de la cybersécurité.
- **Situer** les formations qui y mènent, du BTS au master.
- **Associer** chaque bonne pratique à l'attaque du kit qu'elle empêche.
- **Appliquer** deux ou trois de ces pratiques à ses propres comptes et appareils.

---

## Lexique

Les termes sont rangés par ordre alphabétique. Quand le terme est joué dans une fiche déjà publiée, un lien y renvoie. Les autres termes arrivent avec les parties III et V.

- **Autorité de certification** : un tiers en qui tout le monde a confiance. Elle signe les certificats avec sa propre clé privée, ce qui permet à chacun de vérifier qu'un certificat n'a pas été fabriqué par un tiers malveillant (partie V).
- **Carte client** : la carte qui pose la question. Elle envoie une requête et attend la réponse, par exemple une opération à faire calculer (voir [Interroger un serveur par radio](/ressources/inovmicro-exao/c04-messages-en-clair) et [Faire calculer un serveur à distance](/ressources/inovmicro-exao/c10-calculatrice-a-distance)).
- **Carte malveillante** : une carte ajoutée au groupe pour s'en prendre à l'échange, en écoutant, en modifiant ou en détournant les messages (voir [Écouter une conversation radio](/ressources/inovmicro-exao/c05-ecoute) et [Comprendre l'injection de code](/ressources/inovmicro-exao/c11-injection-de-code)).
- **Carte serveur** : la carte qui répond. Elle reçoit les requêtes, fait le travail demandé et renvoie un résultat (voir [Interroger un serveur par radio](/ressources/inovmicro-exao/c04-messages-en-clair)).
- **Certificat** : un petit message qui relie un nom à une clé publique. Il sert à savoir à qui appartient la clé qu'on s'apprête à utiliser (partie V).
- **Chiffrement** : le fait de brouiller un message pour qu'il devienne illisible sans la bonne clé. Le chiffre de César décale chaque lettre d'un nombre fixe de places (voir [Chiffrer un message avec le chiffre de César](/ressources/inovmicro-exao/c06-chiffrement-cesar)).
- **Clé de chiffrement symétrique** : une clé unique, que l'expéditeur et le destinataire partagent. Elle sert à chiffrer comme à déchiffrer, comme la clé de César (voir [Chiffrer un message avec le chiffre de César](/ressources/inovmicro-exao/c06-chiffrement-cesar)).
- **Clé publique et clé privée** : deux clés qui vont ensemble. Avec RSA, celle que tout le monde connaît sert à chiffrer, celle que son propriétaire garde pour lui sert à déchiffrer (partie V).
- **Dictionnaire de mots de passe** : une liste de mots de passe courants qu'un programme essaie l'un après l'autre jusqu'à tomber sur le bon (partie III).
- **Empreinte (hash)** : le résultat d'un calcul qui transforme un texte en une courte suite de caractères. Retrouver le texte à partir de l'empreinte est très difficile, ce qui permet de ne pas stocker les mots de passe tels quels (partie III).
- **Filtrage des entrées** : le contrôle de ce que reçoit un programme avant de s'en servir, pour refuser ce qui n'est pas attendu (voir [Filtrer les entrées d'un programme](/ressources/inovmicro-exao/c12-filtrage-des-entrees)).
- **Groupe radio** : un numéro de 0 à 255, réglé sur les cartes, qui décide qui s'entend avec qui. Les cartes d'un même groupe se parlent, celles de deux groupes différents s'ignorent (voir [Envoyer un premier message par radio](/ressources/inovmicro-exao/c03-premier-programme-radio)).
- **Injection de code** : un message construit pour qu'un programme exécute autre chose que ce qu'il devait faire, parce qu'il traite un texte reçu comme une instruction (voir [Comprendre l'injection de code](/ressources/inovmicro-exao/c11-injection-de-code)).
- **Message radio** : un texte envoyé par une carte, de 128 octets au plus, que reçoivent toutes les cartes du groupe (voir [Envoyer un premier message par radio](/ressources/inovmicro-exao/c03-premier-programme-radio)).
- **Requête et réponse** : le dialogue de base entre un client et un serveur. Le client demande, le serveur renvoie un résultat (voir [Interroger un serveur par radio](/ressources/inovmicro-exao/c04-messages-en-clair)).
- **Signature numérique** : une donnée calculée avec une clé privée, que n'importe qui peut vérifier avec la clé publique correspondante. Elle prouve qui a produit un message (partie V).
- **Sniffing (écoute)** : le fait de récupérer les messages d'un groupe radio sans que les participants le sachent. Sur la STeaMi, il suffit d'une carte réglée sur le même groupe, sans rien forcer (voir [Écouter une conversation radio](/ressources/inovmicro-exao/c05-ecoute)).

:::info[Où est passé le « canal » du livret ?]
Le livret d'origine, écrit pour la carte micro:bit, parle d'un « canal et groupe radio ». La STeaMi n'a qu'un seul réglage de ce genre : le **groupe radio**, de 0 à 255. Il n'y a pas de canal à choisir.
:::

---

## Métiers de la cybersécurité

Six métiers, du plus proche du terrain au plus proche de la direction. Les formations citées sont celles du livret d'origine : plusieurs voies mènent presque toujours au même métier, et un master n'est pas toujours exigé.

### Analyste SOC

Un SOC (centre opérationnel de sécurité) est l'équipe qui surveille jour et nuit les systèmes d'une organisation. L'analyste lit les alertes, repère celles qui annoncent une vraie attaque et déclenche la réponse. C'est le métier de celui qui aurait vu passer la carte qui écoutait, dans la fiche [Écouter une conversation radio](/ressources/inovmicro-exao/c05-ecoute).

- **Compétences** : réseaux, lecture de journaux d'événements, outils de supervision (les SIEM, qui rassemblent les alertes de tous les équipements).
- **Formations** : BTS SIO option SISR, BUT Réseaux et télécommunications, licence professionnelle en cybersécurité.
- **Évolutions** : responsable de SOC, chasse aux menaces, investigation numérique, renseignement sur les menaces.

### Pentester

Le pentester (testeur d'intrusion) attaque, avec l'accord de son client, les systèmes qu'il est chargé de tester, pour trouver les failles avant qu'un vrai pirate ne le fasse. On parle de hacker éthique. C'est exactement ce que fait la carte malveillante de la fiche [Comprendre l'injection de code](/ressources/inovmicro-exao/c11-injection-de-code), mais avec une autorisation et un rapport à la fin.

- **Compétences** : systèmes d'exploitation, protocoles réseau, programmation, y compris proche de la machine.
- **Formations** : BTS SIO, BUT Informatique, école d'ingénieurs, master.
- **Évolutions** : équipe d'attaque simulée (red team), sécurité des applications, chasse aux failles contre récompense (bug bounty), sécurité du cloud.

### Ingénieur ou technicien en sécurité des systèmes

Il installe, règle et maintient les protections : pare-feu, antivirus, accès au cloud, droits des utilisateurs. Son travail est de rendre les attaques difficiles avant qu'elles n'arrivent, comme le filtre de la fiche [Filtrer les entrées d'un programme](/ressources/inovmicro-exao/c12-filtrage-des-entrees).

- **Compétences** : systèmes et réseaux, configuration d'équipements de sécurité, scripts.
- **Formations** : BTS SIO, BUT Réseaux et télécommunications, école d'ingénieurs, master.
- **Évolutions** : architecte sécurité, DevSecOps (la sécurité intégrée à la fabrication des logiciels), gestion des identités et des accès.

### RSSI

Le responsable de la sécurité des systèmes d'information fixe la stratégie de sécurité d'une organisation, veille au respect des règles (RGPD, normes ISO) et rend compte à la direction. Il organise plus qu'il ne manipule : il décide quels risques accepter, lesquels réduire et avec quel budget.

- **Compétences** : gestion des risques, droit et réglementation, communication, vision d'ensemble des systèmes.
- **Formations** : école d'ingénieurs, master en cybersécurité, le plus souvent après plusieurs années d'expérience.
- **Évolutions** : directeur de la cybersécurité, conformité et gestion des risques.

### Expert en réponse à incident et en investigation numérique

Après une cyberattaque, il arrive pour comprendre ce qui s'est passé : par où l'attaquant est entré, ce qu'il a touché, comment le chasser et comment éviter que cela recommence. Il analyse des traces, des disques et parfois des logiciels malveillants.

- **Compétences** : investigation numérique (forensique), analyse de programmes malveillants, gestion de crise, rigueur dans la conservation des preuves.
- **Formations** : BUT Informatique, master.
- **Évolutions** : responsable d'équipe de réponse à incident, membre ou animateur de cellule de crise.

### Consultant ou auditeur

Il intervient chez des clients pour auditer leur sécurité et leur conseiller des améliorations. Il vérifie que les règles annoncées sont bien appliquées, rédige un diagnostic et propose un plan d'action.

- **Compétences** : méthodes d'audit, gestion des risques, qualités d'écoute et de rédaction.
- **Formations** : BUT Informatique ou Réseaux et télécommunications, école d'ingénieurs, master en gestion des risques.
- **Évolutions** : manager, responsable d'un pôle, RSSI ou architecte.

:::info[Et les salaires ?]
Le livret d'origine donne une fourchette de salaire net par mois pour chaque métier, sans préciser l'année de ces chiffres. Les rémunérations changent vite avec le marché et l'expérience : ils ne sont donc pas repris ici. Les fiches métiers de l'ONISEP et les études de l'APEC donnent des repères à jour.
:::

---

## Bonnes pratiques

Chaque habitude ci-dessous répond à une attaque que les cartes ont fait voir. Les cartes la montrent à petite échelle, la vie courante à grande échelle.

- **Choisir de bons mots de passe.** Au moins 12 caractères, ou mieux une phrase de passe. Jamais le même mot de passe sur deux comptes. Un gestionnaire de mots de passe aide à les retenir, et la double authentification (un code en plus du mot de passe) bloque celui qui l'aurait deviné. *Dans le kit* : la partie III, avec l'attaque par dictionnaire, montre à quelle vitesse un mot de passe courant tombe.
- **Garder l'esprit critique sur Internet.** Vérifier l'adresse d'un site avant d'y saisir quoi que ce soit, se méfier des liens et des pièces jointes inattendus ou des offres trop belles. Régler les paramètres de confidentialité de ses comptes et, en cas de doute, utiliser une adresse électronique jetable. *Dans le kit* : la carte malveillante de la partie V se fait passer pour le serveur, comme un faux site se fait passer pour une vraie banque.
- **Protéger ses appareils.** Faire les mises à jour, verrouiller l'écran avec un code ou une empreinte, chiffrer les données sensibles. *Dans le kit* : [Chiffrer un message avec le chiffre de César](/ressources/inovmicro-exao/c06-chiffrement-cesar) montre qu'un message chiffré reste illisible pour qui l'intercepte.
- **Sécuriser ses connexions.** Éviter un Wi-Fi public pour les opérations sensibles, utiliser un VPN ou le partage de connexion de son téléphone. *Dans le kit* : [Écouter une conversation radio](/ressources/inovmicro-exao/c05-ecoute) rappelle qu'un réseau partagé permet à tout le monde d'écouter.
- **Se méfier des arnaques.** Ne pas donner d'informations personnelles inutiles, vérifier qui est vraiment à l'autre bout, se méfier des appels, SMS ou messages qui pressent de répondre vite. *Dans le kit* : [Comprendre l'injection de code](/ressources/inovmicro-exao/c11-injection-de-code) montre qu'un message soigneusement écrit peut faire faire à un programme (ou à une personne) ce qu'il ne devrait pas.
- **Faire des sauvegardes.** Copier régulièrement ses données importantes sur un disque externe chiffré ou dans un espace en ligne sûr, puis vérifier de temps en temps qu'on sait bien les relire. Le kit n'illustre pas cette habitude : c'est elle qui permet de s'en sortir après une attaque qui a tout effacé.
- **Acheter en ligne avec précaution.** Préférer les sites connus, vérifier le cadenas et le `https://` dans l'adresse, payer avec une carte virtuelle ou un service sécurisé. *Dans le kit* : le cadenas repose sur les certificats de la partie V.
- **Faire le ménage numérique.** Supprimer les comptes qu'on n'utilise plus, vider cookies et historique, fermer ses sessions sur un appareil partagé, et expliquer ces gestes à son entourage. *Dans le kit* : [Filtrer les entrées d'un programme](/ressources/inovmicro-exao/c12-filtrage-des-entrees) rappelle qu'on n'accepte que ce dont on a besoin.

---

:::info[Notes pour l'enseignant·e]

- **Un lexique à consulter.** Le laisser ouvert pendant les fiches plutôt que le faire apprendre. Les termes de la partie III et de la partie V seront reliés aux fiches correspondantes quand elles seront publiées.
- **Discussion en classe.** Demander à chaque élève de choisir un métier et de dire, en deux phrases, quelle fiche du kit l'a mis en situation. Une autre piste : classer les huit bonnes pratiques de la plus facile à la plus pénible à tenir, puis chercher pourquoi.
- **Salaires.** Ils ne sont pas repris du livret : ses chiffres ne sont pas datés. Si la question est posée, renvoyer vers l'ONISEP ou l'APEC pour des valeurs à jour.
- **Écart au livret.** Le livret parle de « canal et groupe radio » ; la STeaMi n'a qu'un groupe radio de 0 à 255.
- **Parcours des élèves.** Les formations listées viennent du livret. Elles ne couvrent pas toutes les voies, notamment l'apprentissage et la reconversion : à compléter avec le ou la professeur·e d'orientation.

:::

---

## Aller plus loin

### Pour comprendre

- **[Test d'intrusion (Wikipédia)](https://fr.wikipedia.org/wiki/Test_d%27intrusion)** : ce que fait un pentester, avec les méthodes et le cadre légal.
- **[Authentification forte (Wikipédia)](https://fr.wikipedia.org/wiki/Authentification_forte)** : pourquoi un second élément s'ajoute au mot de passe.
- **[Hameçonnage (Wikipédia)](https://fr.wikipedia.org/wiki/Hame%C3%A7onnage)** : la fausse page ou le faux message qui piège, et comment le reconnaître.

### Pour s'inspirer

- **[Cybermalveillance.gouv.fr](https://www.cybermalveillance.gouv.fr/)** : le dispositif public d'aide aux victimes, avec des fiches pratiques et un diagnostic en ligne.
- **[Site de l'ANSSI](https://cyber.gouv.fr/)** : l'Agence nationale de la sécurité des systèmes d'information, qui publie des guides de bonnes pratiques et des informations sur les formations et les métiers.
- **[Retour au sommaire de la série](/ressources/inovmicro-exao/c00-kit-cybersecurite)** : tous les parcours et leurs fiches.

---

_Cette fiche fait partie du projet [I-Novmicro #2 : Action EXAO](/projets/inovmicro-exao). Informations basées sur la [documentation officielle STeaMi](https://wiki.steami.cc/)._

_Adapté du livret *Kit cybersécurité* de Vittascience (A. Escriva, P. Flores), licence [CC BY-NC-SA](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.fr), disponible sur [le site de Vittascience](https://fr.vittascience.com/). Modifications : lexique reformulé et adapté à la carte STeaMi (groupe radio de 0 à 255 à la place du canal et du groupe), chaque terme relié à la fiche qui l'utilise, fiches métier reformulées sans les salaires, bonnes pratiques reliées aux fiches du kit._
