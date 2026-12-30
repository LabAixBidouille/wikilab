---
id: c05-ecoute
title: Écouter une conversation radio
sidebar_label: "5. Écouter une conversation"
sidebar_position: 25
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import EssayerExemple from '@site/src/components/EssayerExemple';

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2rem', marginBottom: '1.5rem'}}>

<div style={{flex: 1}}>

# Écouter une conversation radio

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--info">Radio</span>
  <span className="badge badge--info">Cybersécurité</span>
  <span className="badge badge--warning">MicroPython</span>
  <span className="badge badge--secondary">Vittascience</span>
  <span className="badge badge--secondary">Arduino</span>
</div>

| Projet        | Durée  | Difficulté | Âge       | Logiciel STeaMi testé |
| ------------- | ------ | ---------- | --------- | --------------------- |
| I-Novmicro #2 | 30 min | Débutant   | 11-99 ans | 0.70.0                |

## Matériel

- 3 cartes STeaMi : le client et le serveur de la fiche [Interroger un serveur par radio](/ressources/inovmicro-exao/c04-messages-en-clair), et une carte qui écoute
- 1 câble USB de données (micro-USB pour une STeaMi V1a ou V1b, USB-C pour une V1c). Attention : un câble qui ne sert qu'à charger un téléphone ne fonctionnera pas.
- 1 ordinateur avec le navigateur Chrome, Edge ou un autre navigateur basé sur Chromium
- Un éditeur : Vittascience pour les blocs et MicroPython (voir la fiche [Ouvrir l'éditeur Vittascience pour le kit cybersécurité](/ressources/inovmicro-exao/c02-editeur-vittascience)), ou l'Arduino IDE, installé et configuré comme dans la page [Installer l'Arduino IDE](https://wiki.steami.cc/docs/software/arduino/outils/arduino-ide), avec la [bibliothèque STeaMi](https://wiki.steami.cc/docs/software/arduino/installation)

</div>

<img src="/img/ressources/inovmicro-exao/c05-ecoute/icone.png" alt="Oreille accompagnée d'une bulle de message jaune" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

## De quoi parle-t-on ?

Dans un wagon, on entend sans le vouloir la conversation téléphonique du voisin. Une carte postale peut être lue par le facteur, par le voisin de palier, par toute personne qui la tient. Sur le réseau wifi gratuit d'une gare, un utilisateur mal intentionné peut lire ce que les autres envoient si leurs échanges ne sont pas protégés. Un talkie-walkie d'enfant est capté par tous les autres talkies-walkies réglés sur le même canal, y compris celui du voisin.

La radio fonctionne ainsi : un message part dans l'air et toute carte du même groupe le reçoit, destinataire ou non. Cette fiche en tire la conséquence. Une troisième carte, placée à côté du client et du serveur de la fiche précédente, **écoute** leur conversation sans rien envoyer et affiche ce qui s'y dit. Aucun mot de passe forcé, aucune intrusion : il suffit d'être dans le même groupe radio.

On parle d'**écoute passive** : celui qui écoute ne modifie rien et ne laisse aucune trace dans l'échange. Les cartes qui discutent n'ont aucun moyen de savoir qu'une autre écoute.

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '800px'}}>
  <img src="/img/ressources/inovmicro-exao/c05-ecoute/ecoute-passive.svg" alt="Le client envoie au serveur demande_solde = abcdef, le serveur répond reponse_solde = cent vingt cinq. Une troisième carte, la carte malveillante, est dans le même groupe : des flèches en pointillés montrent qu'elle capte les deux messages. Elle n'envoie rien et ne laisse aucune trace." style={{width: '100%', height: 'auto'}} />
  <figcaption>L'écoute passive : la carte malveillante reçoit tout l'échange sans y prendre part.</figcaption>
</figure>

:::info[Composants intégrés, rien à câbler]
L'écran et la radio sont déjà sur la STeaMi. Aucun montage à faire : on programme directement.
:::

### Glossaire

- **Écoute passive** : lire des messages sans les modifier ni en envoyer.
- **Console** : la zone de texte de l'ordinateur où la carte écrit des messages, utile pour suivre ce que fait un programme.
- **Texte** : une suite de caractères, que l'on peut assembler avec d'autres pour en faire un seul (par exemple un identifiant, deux-points, puis un solde).

---

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de :

- **Expliquer** pourquoi une carte du même groupe radio reçoit tous les messages, même ceux qui ne lui sont pas destinés.
- **Programmer** une carte qui écoute et qui affiche chaque message reçu.
- **Reconstituer** une information utile à partir de deux messages (l'identifiant de la demande et le solde de la réponse).
- **Lire** le même programme en blocs, en MicroPython et en Arduino.
- **Repérer** des situations de la vie courante où des échanges non protégés peuvent être lus.

---

## Étape 1 : Comprendre l'écoute

La carte qui écoute n'envoie rien. Elle fait deux choses.

1. **Afficher tout ce qu'elle entend.** Pour chaque message reçu, elle écrit dans la console le nom puis la valeur, sous la forme `nom : valeur`. Avec les cartes de la fiche précédente, un échange donne ainsi deux lignes : la demande (`demande_solde : abcdef`) et la réponse (`reponse_solde : cent vingt cinq`).
2. **Rassembler l'essentiel.** Elle retient l'identifiant de la dernière demande. Quand la réponse arrive, elle compose un texte `identifiant : solde`, l'écrit dans la console et le fait défiler sur son écran. Elle sait donc qui a interrogé la banque et combien il y a sur son compte.

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '800px'}}>
  <img src="/img/ressources/inovmicro-exao/c05-ecoute/reconstitution.svg" alt="La carte qui écoute capte demande_solde = abcdef et écrit demande_solde : abcdef dans la console, puis range abcdef dans la variable identifiant. Elle capte ensuite reponse_solde = cent vingt cinq, l'écrit dans la console et range cent vingt cinq dans la variable solde. À la réponse, elle compose abcdef : cent vingt cinq, qui défile sur son écran et s'écrit dans la console." style={{width: '100%', height: 'auto'}} />
  <figcaption>Deux messages en clair suffisent : l'identifiant vient de la demande, le solde de la réponse.</figcaption>
</figure>

### Les blocs nouveaux

| Bloc                                              | Ce qu'il fait                                                                                   |
| ------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| <Bloc type="communication_steami_onRadioValueReceived" /> | Exécute ses instructions à chaque message reçu. Le nom et la valeur sont rangés dans deux variables. |
| <Bloc type="communication_serialWrite" /> | Écrit un texte dans la console de l'ordinateur.                                                 |
| <Bloc type="text_join" /> | Assemble plusieurs morceaux de texte en un seul.                                                |
| <Bloc type="variables_set" /> | Range une valeur dans une variable pour la retrouver plus tard.                                 |

---

## Étape 2 : Programmer la carte qui écoute

Le programme est le même quel que soit le langage des deux autres cartes. Au démarrage, la carte règle son groupe radio et affiche son titre « Malveillante » et son nom radio. Ensuite, en boucle, pour chaque message reçu :

1. écrire `nom : valeur` dans la console ;
2. si le nom est `demande_solde`, ranger la valeur dans la variable `identifiant` ;
3. si le nom est `reponse_solde`, ranger la valeur dans la variable `solde`, composer `identifiant : solde`, l'écrire dans la console et le faire défiler sur l'écran.

Pour trouver la solution sans aide, essayer d'écrire ce programme avant d'ouvrir la correction.

**Correction**

<Tabs groupId="langage" defaultValue="blocs">
<TabItem value="blocs" label="Blocs">

<Blocs sample="kit-cyber/ch05-malveillante" alt="Programme en blocs de la carte malveillante. Au démarrage : la radio est configurée sur le groupe 0, les variables solde et identifiant sont vides, puis l'écran affiche le titre Malveillante, le nom Bluetooth de la carte et l'activité radio. En boucle : si une valeur est reçue, son nom, deux-points et sa valeur sont écrits dans la console ; si le nom est demande_solde, la valeur est rangée dans la variable identifiant ; si le nom est reponse_solde, la valeur est rangée dans la variable solde, un texte composé de l'identifiant, de deux-points et du solde est écrit dans la console et défile sur l'écran ; une courte attente termine chaque tour." />

Dans Vittascience, la console se trouve sous l'éditeur : la carte qui écoute doit rester branchée à l'ordinateur pour que les messages s'y affichent.

</TabItem>
<TabItem value="micropython" label="MicroPython">

Le bouton « Essayer sur la carte » exécute le programme dans la mémoire de la carte, sans l'enregistrer. Ce que le programme écrit avec `print` s'affiche dans la console de la page.

```python file=.external/micropython-steami-sample/examples/kit-cyber/ch05-malveillante/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

En Arduino, la console est le moniteur série de l'Arduino IDE, réglé sur 115200 bauds.

```cpp file=.external/arduino-steami-sample/examples/kit-cyber/ch05-malveillante/ch05-malveillante.ino
```

<EssayerExemple id="kit-cyber/ch05-malveillante" source="sample" />

</TabItem>
</Tabs>

---

## Étape 3 : Écouter avec trois cartes

1. Mettre sur deux cartes les programmes de la fiche précédente : le serveur sur l'une, le client sur l'autre, dans le même groupe radio.
2. Mettre le programme de cette fiche sur la troisième carte, selon le langage choisi.
   - Avec Vittascience, téléverser le programme en l'enregistrant sous le nom `main.py`, comme dans la fiche [Prendre en main la STeaMi sur l'éditeur Vittascience](/ressources/inovmicro-exao/t05-vittascience) : il démarre alors dès que la carte est alimentée.
   - En MicroPython, « Essayer sur la carte » exécute le programme dans la mémoire de la carte, sans l'enregistrer : la carte doit rester branchée.
   - En Arduino, « Essayer sur la carte » installe sur la carte le programme déjà compilé, qui reste après le débranchement. Ouvrir ensuite le moniteur série de l'Arduino IDE pour lire les messages.
3. Vérifier que les trois cartes sont dans le même groupe : le titre « Malveillante » apparaît sur l'écran de la carte qui écoute.
4. Appuyer une fois sur le bouton A du client, puis patienter.
5. Observer la carte qui écoute : le texte composé `abcdef : cent vingt cinq` défile sur son écran, et la console affiche chaque message de l'échange en clair. Pour lire la console, la carte qui écoute doit rester branchée à l'ordinateur.

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '800px'}}>
  <video src="/img/ressources/inovmicro-exao/c05-ecoute/trois-cartes.webm" autoPlay loop muted playsInline aria-label="Vidéo de trois V1c côte à côte, le client, le serveur et la carte qui écoute, filmées pendant un même échange. Le client envoie sa demande, le serveur montre son icône radio en recevant la demande puis en répondant, et son écran ne change pas autrement. Le client fait défiler la réponse cent vingt cinq ; au même moment, la carte qui écoute fait défiler abcdef : cent vingt cinq." style={{width: '100%', height: 'auto'}} />
  <figcaption>Le client, le serveur et la carte qui écoute pendant le même échange : l'écoute ne change rien chez les deux autres.</figcaption>
</figure>

Le client n'a rien fait de différent et le serveur non plus : ils ne savent pas qu'une carte les écoute. Comme à la fiche précédente, le client et le serveur sont bloqués de 0,8 à 2 s pendant qu'ils envoient ; la carte qui écoute, elle, n'émet jamais.

:::info[Essayer un autre compte]
Changer l'identifiant du client (par exemple `ghijkl`) et refaire l'essai : le texte qui défile sur la carte qui écoute devient `ghijkl : quarante six`.
:::

### Deuxième façon d'écouter : l'écouteur radio

Les messages radio entre cartes STeaMi sont des annonces Bluetooth Low Energy publiques. Il n'est pas nécessaire d'écrire un programme ni même de connaître le numéro de groupe d'une équipe pour les observer : l'écouteur ci-dessous affiche en clair tous les messages du kit captés à portée (et ignore les autres appareils Bluetooth de la salle).

<EcouteurRadio />

:::info[Avec un téléphone]
Une application d'analyse Bluetooth sur téléphone, comme **nRF Connect**, voit exactement les mêmes annonces brutes dans l'air, sans rien programmer : repérer les annonces sans nom dont la donnée fabricant (*Manufacturer Data*) commence par l'octet `0x03`, suivi du numéro de groupe puis du texte du message en clair.
:::

Pour ouvrir cet outil en pleine largeur pendant n'importe quelle autre séance du kit : [Écouteur radio](/ressources/inovmicro-exao/ecouteur-radio).

---

## Étape 4 : Améliorer

### Pour réfléchir

- Qu'est-ce qui permet à la carte qui écoute de lire les messages ? Que faut-il changer sur elle pour qu'elle n'entende plus rien ?
- Le client et le serveur peuvent-ils savoir qu'une troisième carte les écoute ?
- Dans la vie courante, citer deux situations où un message circule de façon aussi peu protégée.
- Quelle protection mettre sur les messages pour que la carte qui écoute les voie, mais sans les comprendre ? La fiche suivante propose une réponse.

### À essayer

- Régler la carte qui écoute sur un autre groupe que celui du client et du serveur, et constater qu'elle n'affiche plus rien.
- Faire défiler seulement le solde, sans l'identifiant.
- Numéroter chaque message écouté dans la console, avec un compteur, pour garder une trace de la conversation.

Le programme Arduino de la page est déjà compilé et fixé sur le groupe 0 : pour changer le groupe en Arduino, il faut recompiler le croquis sur l'ordinateur, avec l'[Arduino IDE](https://wiki.steami.cc/docs/software/arduino/outils/arduino-ide). En blocs et en MicroPython, la modification se fait directement dans le programme.

:::info[Notes pour l'enseignant·e]

- Le programme de la carte qui écoute n'a pas de version « de départ » : la page donne la consigne puis la correction. Le livret d'origine procède en deux temps (afficher les messages, puis composer `identifiant : solde`) ; le programme fourni fait les deux.
- Cadre à rappeler aux élèves : l'écoute se fait entre les cartes de l'équipe, jamais pour lire les échanges d'autrui. Intercepter des correspondances électroniques qui ne vous sont pas destinées est une infraction (article 226-15 du Code pénal).
- Les programmes utilisent le groupe 0. Avec plusieurs équipes dans la salle, attribuer un numéro par équipe avant la séance, sur les trois cartes. Une carte réglée sur le numéro d'une autre équipe entend et affiche les échanges de cette équipe : c'est une illustration directe de la fiche, à faire remarquer ou à éviter selon l'objectif.
- Valeur vérifiée sur les cartes : la carte qui écoute écrit chaque message en clair dans la console, et fait défiler sur l'écran le texte composé, ici « cent vingt cinq » pour le compte `abcdef`.
- Réponses à « Pour réfléchir » : elle lit les messages parce qu'elle est dans le même groupe radio ; changer son groupe suffit pour qu'elle n'entende plus rien. Le client et le serveur ne reçoivent aucun signe d'une écoute passive. Exemples de la vie courante : carte postale, conversation à voix haute, wifi public, talkie-walkie. La protection attendue est le chiffrement (fiche suivante).
- Les trois langages utilisent les mêmes noms de messages et le même groupe : des cartes programmées dans des langages différents peuvent donc être mélangées (vérifié sur les cartes pour la fiche suivante).
- Pour recompiler en Arduino, la bibliothèque STeaMi doit être en version 0.75.0 ou plus récente (fonction de défilement du texte).
- **Écouteur radio intégré** : le bouton **Écouter** utilise une carte sonde branchée en USB et choisit seul la sonde : MicroPython en mémoire si la carte est en v0.72.0 ou plus récent (`Radio.sniff`), sinon la sonde Arduino précompilée, après confirmation. L'écoute par le navigateur seul (Web Bluetooth) est désactivée : ce scan, encore expérimental dans Chrome, a échoué aux essais. Les programmes de la fiche restent testés sur la version 0.70.0.
- Le simulateur ne simule pas plusieurs cartes. Cette séance demande trois vraies cartes.
- Les cartes dont la puce n'a que 256 Kio de mémoire flash ne peuvent pas recevoir MicroPython, donc ni le programme en blocs ni celui en MicroPython.

:::

---

## Aller plus loin

### Pour comprendre

- **[Renifleur de paquets (Wikipédia)](https://fr.wikipedia.org/wiki/Renifleur_de_paquets)** : un outil qui écoute ce qui passe sur un réseau, comme le fait la carte de cette fiche.
- **[Wireshark (Wikipédia)](https://fr.wikipedia.org/wiki/Wireshark)** : le logiciel le plus connu pour lire les échanges d'un réseau.
- **[Chiffrement (Wikipédia)](https://fr.wikipedia.org/wiki/Chiffrement)** : rendre un message illisible pour qui n'a pas la clé.

### Pour s'inspirer

- **[Interroger un serveur par radio](/ressources/inovmicro-exao/c04-messages-en-clair)** : le client et le serveur que cette carte écoute.
- **[Chiffrer un message avec le chiffre de César](/ressources/inovmicro-exao/c06-chiffrement-cesar)** : la suite, pour que l'écoute ne serve plus à rien.
- **[HTTPS (Wikipédia)](https://fr.wikipedia.org/wiki/HyperText_Transfer_Protocol_Secure)** : la version protégée du Web, qui chiffre les échanges et vérifie qu'ils n'ont pas été modifiés en route, une idée que la suite du kit reprend.
- **[Cybermalveillance.gouv.fr](https://www.cybermalveillance.gouv.fr/)** : conseils publics pour se protéger en ligne.

---

_Cette fiche fait partie du projet [I-Novmicro #2 : Action EXAO](/projets/inovmicro-exao). Informations basées sur la [documentation officielle STeaMi](https://wiki.steami.cc/)._

_Adapté du livret *Kit cybersécurité* de Vittascience (A. Escriva, P. Flores), licence [CC BY-NC-SA](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.fr), disponible sur [le site de Vittascience](https://fr.vittascience.com/). Modifications : écoute avec la radio de la STeaMi et son groupe radio, écran rond de la carte, console en blocs, MicroPython et moniteur série en Arduino, versions MicroPython et Arduino du programme._
