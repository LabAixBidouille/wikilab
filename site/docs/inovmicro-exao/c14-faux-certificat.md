---
id: c14-faux-certificat
title: Usurper l'identité du serveur avec un faux certificat
sidebar_label: "14. Usurper avec un faux certificat"
sidebar_position: 34
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import EssayerExemple from '@site/src/components/EssayerExemple';

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2rem', marginBottom: '1.5rem'}}>

<div style={{flex: 1}}>

# Usurper l'identité du serveur avec un faux certificat

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Mathématiques</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--info">Radio</span>
  <span className="badge badge--info">Cybersécurité</span>
  <span className="badge badge--info">Boutons</span>
  <span className="badge badge--warning">MicroPython</span>
  <span className="badge badge--secondary">Vittascience</span>
  <span className="badge badge--secondary">Arduino</span>
</div>

| Projet        | Durée  | Difficulté | Âge       | Logiciel STeaMi testé |
| ------------- | ------ | ---------- | --------- | --------------------- |
| I-Novmicro #2 | 60 min | Avancé     | 11-99 ans | 0.70.0                |

## Matériel

- 3 cartes STeaMi : un client, un serveur et une carte malveillante (celle de l'attaque)
- 1 câble USB de données par carte (micro-USB pour une STeaMi V1a ou V1b, USB-C pour une V1c). Attention : un câble qui ne sert qu'à charger un téléphone ne fonctionnera pas.
- 1 ordinateur avec le navigateur Chrome, Edge ou un autre navigateur basé sur Chromium
- Un éditeur : Vittascience pour les blocs et MicroPython (voir la fiche [Ouvrir l'éditeur Vittascience pour le kit cybersécurité](/ressources/inovmicro-exao/c02-editeur-vittascience)), ou l'Arduino IDE, installé et configuré comme dans la page [Installer l'Arduino IDE](https://wiki.steami.cc/docs/software/arduino/outils/arduino-ide), avec la [bibliothèque STeaMi](https://wiki.steami.cc/docs/software/arduino/installation)

</div>

<img src="/img/ressources/inovmicro-exao/c14-faux-certificat/icone.png" alt="Deux masques de théâtre, l'un bleu et l'autre jaune" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

## De quoi parle-t-on ?

Un agent à l'entrée d'un bâtiment demande un badge. Sur le badge, un nom et une photo : le badge relie une identité à une personne. Si l'agent laisse entrer toute personne qui lui tend un badge, sans regarder qui l'a délivré, un faux badge fait aussi bien l'affaire.

Dans la fiche précédente, le client a reçu la clé publique du serveur, sans pouvoir être sûr qu'elle venait de lui. Ici, le serveur envoie un **certificat** : un petit paquet qui relie un nom, `SRV`, à une clé publique. Le client le garde et s'en sert pour chiffrer. Mais personne ne vérifie qui a fabriqué ce certificat. Une troisième carte, Mallory, s'en sert : elle envoie son propre certificat, avec sa propre clé publique, sous le même nom `SRV`.

La fiche se joue à trois cartes, toutes dans le même groupe radio : Alice, le client, Bob, le serveur, et Mallory, la carte malveillante. À la fin, le mot de passe que le client croyait confier à Bob défile sur l'écran de Mallory.

:::info[Composants intégrés, rien à câbler]
L'écran, les boutons et la radio sont déjà sur la STeaMi. Aucun montage à faire : on programme directement.
:::

### Glossaire

- **Certificat** : un message qui contient un nom et une clé publique. Il sert à dire : cette clé appartient à ce nom.
- **Usurper une identité** : se faire passer pour quelqu'un d'autre.
- **Carte malveillante** : la carte de l'attaquante, ici Mallory.
- **Rafale** : une série de messages envoyés les uns après les autres. Ici, Mallory envoie son certificat dix fois de suite.
- **Séparer le texte** : couper un texte en morceaux, à chaque fois qu'un caractère donné apparaît (ici le point-virgule).

---

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de :

- **Décrire** le contenu d'un certificat : un nom et une clé publique.
- **Programmer** un serveur qui envoie son certificat et un client qui le garde, en le lisant sans exécuter de texte.
- **Montrer** qu'un client qui garde le premier certificat reçu, sans vérifier, peut être trompé par une carte malveillante.
- **Expliquer** pourquoi le chiffrement ne protège rien quand la clé n'est pas celle du bon destinataire.
- **Transposer** l'attaque à d'autres situations où un faux se fait passer pour un vrai, comme un faux site ou un faux message.

---

## Étape 1 : Comprendre le certificat

### Le format du certificat

Le certificat du serveur est un texte : `SRV;n e`. Il se lit dans l'ordre :

| Morceau | Rôle                                                                       |
| ------- | -------------------------------------------------------------------------- |
| `SRV`   | l'identité du serveur, un nom court                                        |
| `;`     | le séparateur                                                              |
| `n e`   | la clé publique : les deux nombres `n` et `e`, séparés par une espace      |

Pour le lire, le client sépare le texte au point-virgule, puis convertit le deuxième morceau en clé avec « convertir le texte en clé », comme à la fiche précédente.

### Les requêtes

Les requêtes de la fiche précédente changent de nom. Un préfixe dit qui parle : `C` pour le client, `S` pour le serveur.

| Requête                   | Envoyée par   | Contenu                                                          |
| ------------------------- | ------------- | ---------------------------------------------------------------- |
| `CCERTIFICAT`             | le client     | la clé publique du client, pour demander le certificat           |
| `SCERTIFICAT`             | le serveur    | le certificat du serveur                                         |
| `CMDP_SET`, `CMDP_GET`    | le client     | comme avant, chiffrées avec la clé du certificat                 |
| `SMDP_SET`, `SMDP_GET`    | le serveur    | comme avant, chiffrées avec la clé du client                     |

Le serveur envoie son certificat quand il reçoit `CCERTIFICAT`. Le client ne garde que le premier `SCERTIFICAT` qu'il reçoit et ne le remplace plus.

### L'attaque de Mallory

Les messages radio partent vers toutes les cartes du groupe. Mallory se comporte comme le serveur, avec ses propres clés, et se fait passer pour lui :

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '800px'}}>
  <img src="/img/ressources/inovmicro-exao/c14-faux-certificat/faux-certificat.svg" alt="Trois cartes : Alice, le client, Mallory, encadrée de rouge, et Bob, le vrai serveur. Mallory envoie dix fois de suite, au démarrage, SCERTIFICAT = SRV;28199 65537 à Alice. Le certificat du vrai serveur, SCERTIFICAT = SRV;20413 65537, arrive après, en pointillés verts. Alice garde le premier certificat reçu, SRV;28199 65537, la clé de Mallory. Mallory a sa propre paire de clés : publique (28199, 65537), privée (28199, 11249). Le certificat de Bob est ignoré, car le client en a déjà un." style={{width: '100%', height: 'auto'}} />
  <figcaption>Quand la rafale de Mallory arrive la première, le client garde son certificat et ignore celui du vrai serveur.</figcaption>
</figure>

1. au démarrage, elle envoie dix fois de suite son certificat `SCERTIFICAT` ;
2. elle répond aussi à chaque `CCERTIFICAT` ;
3. quand le client lui envoie `CMDP_SET`, chiffré avec la clé de Mallory, elle le déchiffre avec sa clé privée et fait défiler le mot de passe sur son écran.

Le vrai serveur reçoit le même message, mais il est chiffré pour Mallory : il ne le comprend pas.

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '800px'}}>
  <img src="/img/ressources/inovmicro-exao/c14-faux-certificat/mot-de-passe-vole.svg" alt="Alice envoie, après un appui sur le bouton A, un message chiffré avec la clé du certificat gardé, celle de Mallory : le nom 23592 13009 18386 6481 6716 20251 16199 19673, qui est CMDP_SET, et la valeur 25127 17638 14589 10573 4623 25127 25127 25088, qui est saucisse. Mallory déchiffre avec sa clé privée (28199, 11249) et saucisse défile sur son écran. Elle répond SMDP_SET, chiffré pour Alice, qui croit avoir parlé à Bob et fait défiler MDP SAUVEGARDE. Bob reçoit le même message chiffré pour Mallory : il ne le comprend pas." style={{width: '100%', height: 'auto'}} />
  <figcaption>Le message chiffré pour Mallory est lu par Mallory, et le client ne voit aucune différence.</figcaption>
</figure>

Dans le programme du client, rien ne dit qui a envoyé le certificat. C'est la faille de la fiche.

### Les blocs de cette fiche

| Bloc                                         | Ce qu'il fait                                                              |
| -------------------------------------------- | -------------------------------------------------------------------------- |
| <Bloc type="text_split" /> | Coupe un texte en morceaux et rend la liste des morceaux.                  |
| <Bloc type="communication_steami_keyFromText" /> | Relit un texte pour refaire la clé. Refuse tout ce qui n'est pas une clé.  |
| <Bloc type="controls_repeat" /> | Refait les blocs qui sont dedans 10 fois de suite.                         |
| <Bloc type="communication_serialWrite" /> | Écrit un texte dans la console de l'ordinateur.                            |

---

## Étape 2 : Écrire le client, le serveur et Mallory

Les programmes de départ du client et du serveur sont ceux de la fiche précédente : chaque carte échange sa clé avec `CLE`, sans certificat. Celui de Mallory est le serveur de la correction, déjà écrit.

Pour le serveur :

1. construire le certificat, `SRV;` suivi des deux nombres de la clé publique séparés par une espace ;
2. à la réception de `CCERTIFICAT`, ranger la clé du client et répondre par `SCERTIFICAT` avec le certificat ;
3. ajouter le préfixe `S` aux réponses `SMDP_SET` et `SMDP_GET`, et le préfixe `C` aux requêtes reçues.

Pour le client :

1. au démarrage, envoyer `CCERTIFICAT` avec la clé publique du client, au lieu de `CLE` ;
2. à la réception de `SCERTIFICAT`, garder le certificat s'il n'y en a pas déjà un : le séparer au point-virgule, convertir le deuxième morceau en clé, garder le nom ;
3. écrire le certificat reçu dans la console ;
4. ajouter les préfixes `C` et `S` aux requêtes.

Pour Mallory : le programme de départ est le serveur de la correction (`CCERTIFICAT`, `SCERTIFICAT`, certificat déjà construit), sous le titre `Malveillante`. Il reste à :

1. envoyer dix fois `SCERTIFICAT` avec son certificat, au démarrage ;
2. faire défiler le mot de passe volé quand `CMDP_SET` arrive.

Pour se débloquer : le certificat est un texte, pas une liste ; envoyer le certificat avec le même nom de requête `SCERTIFICAT` que le serveur ; le client garde le premier certificat reçu et ne le remplace pas ; afficher le contenu dans la console ; vérifier que les trois cartes sont dans le même groupe radio.

### Le client, version de départ

<Tabs groupId="langage" defaultValue="blocs">
<TabItem value="blocs" label="Blocs">

<Blocs sample="kit-cyber/ch14-client-depart" alt="Programme de départ du client, celui de la fiche précédente. Au démarrage : la radio est configurée sur le groupe 0, une paire de clés RSA de 8 bits est générée et rangée dans cle_publique et cle_privee, cle_serveur vaut 0, mdp vaut saucisse, l'écran affiche le titre Client, le nom Bluetooth de la carte et l'activité radio, et la carte envoie la valeur CLE avec la clé publique convertie en texte. En boucle : si le bouton A a été appuyé et que cle_serveur est différent de 0, la carte envoie MDP_SET chiffré et le mot de passe chiffré avec la clé du serveur ; de même pour le bouton B avec MDP_GET ; si une valeur est reçue, le nom CLE fait ranger la clé du serveur, et tout autre nom est déchiffré avec la clé privée dans un bloc essayer : MDP_SET fait défiler MDP SAUVEGARDE, MDP_GET fait défiler le contenu déchiffré ; une courte attente termine chaque tour." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/kit-cyber/ch14-client-depart/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

Il n'y a pas de programme de départ en Arduino. Partir du croquis du client de la fiche précédente et passer aux certificats. La correction se trouve plus bas.

</TabItem>
</Tabs>

### Le serveur, version de départ

<Tabs groupId="langage" defaultValue="blocs">
<TabItem value="blocs" label="Blocs">

<Blocs sample="kit-cyber/ch14-serveur-depart" alt="Programme de départ du serveur, celui de la fiche précédente. Au démarrage : la radio est configurée sur le groupe 0, une paire de clés RSA de 8 bits est générée et rangée dans cle_publique et cle_privee, cle_client et mdp_client valent 0, puis l'écran affiche le titre Serveur, le nom Bluetooth de la carte et l'activité radio. En boucle : si une valeur est reçue, le nom CLE fait ranger la clé du client et envoyer la clé publique du serveur ; tout autre nom est écrit dans la console tel qu'il est reçu, puis déchiffré avec la clé privée dans un bloc essayer et écrit en clair, et MDP_SET et MDP_GET sont traités comme à la fiche précédente ; une courte attente termine chaque tour." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/kit-cyber/ch14-serveur-depart/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

Il n'y a pas de programme de départ en Arduino. Partir du croquis du serveur de la fiche précédente et passer aux certificats. La correction se trouve plus bas.

</TabItem>
</Tabs>

### La carte malveillante, version de départ

<Tabs groupId="langage" defaultValue="blocs">
<TabItem value="blocs" label="Blocs">

<Blocs sample="kit-cyber/ch14-malveillante-depart" alt="Programme de départ de la carte malveillante, le serveur de la correction sous le titre Malveillante. Au démarrage : la radio est configurée sur le groupe 0, une paire de clés RSA de 8 bits est générée et rangée dans cle_publique et cle_privee, la variable certificat reçoit le texte SRV, un point-virgule, les deux nombres de la clé publique séparés par une espace, cle_client et mdp_client valent 0, puis l'écran affiche le titre Malveillante, le nom Bluetooth de la carte et l'activité radio. En boucle : si une valeur est reçue dont le nom est CCERTIFICAT, la clé du client est rangée et la carte envoie la valeur SCERTIFICAT avec son certificat ; tout autre nom est déchiffré avec la clé privée dans un bloc essayer : CMDP_SET fait ranger le mot de passe déchiffré et répondre SMDP_SET, CMDP_GET fait répondre SMDP_GET avec le mot de passe gardé ; une courte attente termine chaque tour." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/kit-cyber/ch14-malveillante-depart/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

Il n'y a pas de programme de départ en Arduino. Partir du croquis du serveur de la correction et le renommer en carte malveillante. La correction se trouve plus bas.

</TabItem>
</Tabs>

---

## Étape 3 : La correction

### Le client

<Tabs groupId="langage" defaultValue="blocs">
<TabItem value="blocs" label="Blocs">

<Blocs sample="kit-cyber/ch14-client" alt="Programme en blocs du client qui garde le premier certificat reçu. Au démarrage : la radio est configurée sur le groupe 0, une paire de clés RSA de 8 bits est générée et rangée dans cle_publique et cle_privee, certificat_serveur et nom_serveur sont vides, cle_serveur vaut 0, mdp vaut saucisse, l'écran affiche le titre Client, le nom Bluetooth de la carte et l'activité radio, et la carte envoie la valeur CCERTIFICAT avec la clé publique convertie en texte. En boucle : si le bouton A a été appuyé et que cle_serveur est différent de 0, la carte envoie CMDP_SET chiffré et le mot de passe chiffré avec la clé du serveur ; de même pour le bouton B avec CMDP_GET ; si une valeur est reçue dont le nom est SCERTIFICAT et que certificat_serveur est vide, la valeur est séparée au point-virgule dans la liste morceaux, et, dans un bloc essayer, cle_serveur reçoit le deuxième morceau converti en clé, nom_serveur le premier morceau, certificat_serveur la valeur, et le certificat est écrit dans la console ; tout autre nom est déchiffré avec la clé privée dans un bloc essayer : SMDP_SET fait défiler MDP SAUVEGARDE, SMDP_GET fait défiler le contenu déchiffré ; une courte attente termine chaque tour." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/kit-cyber/ch14-client/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/kit-cyber/ch14-client/ch14-client.ino
```

<EssayerExemple id="kit-cyber/ch14-client" source="sample" />

</TabItem>
</Tabs>

### Le serveur

<Tabs groupId="langage" defaultValue="blocs">
<TabItem value="blocs" label="Blocs">

<Blocs sample="kit-cyber/ch14-serveur" alt="Programme en blocs du serveur qui envoie un certificat. Au démarrage : la radio est configurée sur le groupe 0, une paire de clés RSA de 8 bits est générée et rangée dans cle_publique et cle_privee, la variable certificat reçoit le texte SRV, un point-virgule, les deux nombres de la clé publique séparés par une espace, cle_client et mdp_client valent 0, puis l'écran affiche le titre Serveur, le nom Bluetooth de la carte et l'activité radio. En boucle : si une valeur est reçue dont le nom est CCERTIFICAT, la clé du client est rangée et la carte envoie la valeur SCERTIFICAT avec le certificat ; tout autre nom est déchiffré avec la clé privée dans un bloc essayer : CMDP_SET fait ranger le mot de passe déchiffré et répondre SMDP_SET avec le texte a, CMDP_GET fait répondre SMDP_GET avec le mot de passe gardé, chiffrés avec la clé du client ; une courte attente termine chaque tour." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/kit-cyber/ch14-serveur/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/kit-cyber/ch14-serveur/ch14-serveur.ino
```

<EssayerExemple id="kit-cyber/ch14-serveur" source="sample" />

</TabItem>
</Tabs>

### La carte malveillante

<Tabs groupId="langage" defaultValue="blocs">
<TabItem value="blocs" label="Blocs">

<Blocs sample="kit-cyber/ch14-malveillante" alt="Programme en blocs de la carte malveillante. Au démarrage : la radio est configurée sur le groupe 0, une paire de clés RSA de 8 bits est générée et rangée dans cle_publique et cle_privee, la variable certificat reçoit le texte SRV, un point-virgule, les deux nombres de la clé publique séparés par une espace, cle_client et mdp_client valent 0, puis l'écran affiche le titre Malveillante, le nom Bluetooth de la carte et l'activité radio, et un bloc répéter 10 fois envoie la valeur SCERTIFICAT avec son certificat. En boucle : si une valeur est reçue dont le nom est CCERTIFICAT, la clé du client est rangée et la carte envoie de nouveau SCERTIFICAT ; tout autre nom est déchiffré avec la clé privée dans un bloc essayer : CMDP_SET fait ranger le mot de passe déchiffré, répondre SMDP_SET avec le texte a et faire défiler le mot de passe sur l'écran, CMDP_GET fait répondre SMDP_GET avec le mot de passe gardé ; une courte attente termine chaque tour." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/kit-cyber/ch14-malveillante/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/kit-cyber/ch14-malveillante/ch14-malveillante.ino
```

<EssayerExemple id="kit-cyber/ch14-malveillante" source="sample" />

</TabItem>
</Tabs>

### Fonctionnement des programmes

- Le certificat est un texte plat, `SRV;n e`. Aucune carte n'exécute de texte reçu pour le lire.
- Le client garde le premier certificat reçu et n'en change plus. Il ne vérifie pas qui l'a envoyé : c'est la faille.
- Le message `CMDP_SET` est chiffré avec la clé du certificat gardé. Si c'est celle de Mallory, elle le déchiffre et fait défiler le mot de passe, alors que le vrai serveur ne comprend plus rien.
- Mallory répond aussi `SMDP_SET`, chiffré avec la clé du client : le client croit avoir parlé au serveur et fait défiler `MDP SAUVEGARDE`.

---

## Étape 4 : Tester avec trois cartes

Dans cette activité, on essaie volontairement une attaque, sur les cartes de l'équipe seulement.

L'ordre de démarrage des cartes compte. Pendant qu'une carte envoie, sa radio n'écoute pas : si le client démarre pendant la rafale de Mallory, Mallory peut manquer le message de démarrage du client, qui contient sa clé publique. Elle ne peut alors ni lui répondre ni déchiffrer le mot de passe, et rien ne s'affiche. Et si le vrai serveur est déjà allumé quand le client démarre, c'est le hasard qui décide quel certificat arrive le premier. Pour que l'attaque réussisse à chaque fois, démarrer **Mallory seule**, attendre la fin de sa rafale, puis le client, et seulement ensuite le vrai serveur.

1. Mettre un programme par carte : le serveur, la carte malveillante et le client. Choisir le langage de chaque carte. Préparer le client dans l'éditeur, prêt à être envoyé, avant de lancer Mallory.
   - Avec Vittascience, téléverser chaque programme en l'enregistrant sous le nom `main.py`, comme dans la fiche [Prendre en main la STeaMi sur l'éditeur Vittascience](/ressources/inovmicro-exao/t05-vittascience) : il démarre alors dès que la carte est alimentée.
   - En MicroPython, « Essayer sur la carte » exécute le programme dans la mémoire de la carte, sans l'enregistrer : la carte doit rester branchée.
   - En Arduino, « Essayer sur la carte » installe sur la carte le programme déjà compilé, qui reste après le débranchement.
2. Vérifier que les trois cartes sont dans le même groupe radio.
3. Démarrer Mallory seule, le serveur et le client restant éteints. Attendre la fin de sa rafale : l'icône d'activité radio disparaît du haut de son écran, après 16 à 30 s.
4. Démarrer le client. Seule Mallory lui répond : le client garde son certificat.
5. Démarrer le vrai serveur, puis attendre quelques secondes et appuyer une seule fois sur le bouton A du client. Le client fait défiler `MDP SAUVEGARDE`, comme si tout s'était bien passé.
6. Regarder l'écran de Mallory : `saucisse` défile. Elle a volé le mot de passe, que le vrai serveur ne comprend pas.

<div style={{display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', margin: '1rem auto'}}>
  <figure style={{margin: 0, textAlign: 'center', flex: '0 1 280px'}}>
    <img src="/img/ressources/inovmicro-exao/c14-faux-certificat/malveillante-demarrage.png" alt="Écran rond de la carte malveillante après le démarrage : le titre Malveillante en haut, le nom radio de la carte en bas, le centre vide" style={{width: '100%', height: 'auto'}} />
    <figcaption style={{margin: 0}}>Mallory au démarrage, avant le mot de passe volé.</figcaption>
  </figure>
  <figure style={{margin: 0, textAlign: 'center', flex: '0 1 280px'}}>
    <img src="/img/ressources/inovmicro-exao/c14-faux-certificat/malveillante-vol.png" alt="Écran rond de la carte malveillante : le titre Malveillante en haut, le mot saucisse qui défile au milieu, le nom radio de la carte en bas" style={{width: '100%', height: 'auto'}} />
    <figcaption style={{margin: 0}}>Le mot de passe du client défile sur l'écran de Mallory.</figcaption>
  </figure>
</div>

:::info[Si Mallory n'a rien volé]
Le client a peut-être démarré pendant la rafale, et Mallory n'a pas reçu sa clé, ou le vrai serveur était déjà allumé et son certificat est arrivé le premier. Débrancher les trois cartes, puis recommencer dans l'ordre : Mallory seule jusqu'à la fin de sa rafale, puis le client, puis le serveur.
:::

---

## Étape 5 : Améliorer

### Pour réfléchir

- Pourquoi le client accepte-t-il le certificat de Mallory ? Que ne vérifie-t-il pas ?
- Pourquoi Mallory envoie-t-elle son certificat dix fois au démarrage, plutôt qu'une fois ?
- Le mot de passe était chiffré. Pourquoi cela n'a-t-il pas suffi ?
- Que se passe-t-il pour le vrai serveur ? Le client s'aperçoit-il de quelque chose ?
- Que faudrait-il pouvoir vérifier, sur un certificat, pour ne pas se laisser tromper ?
- Où un faux se fait-il passer pour un vrai dans la vie courante : faux site de banque, faux message d'un livreur ? Qu'est-ce qui devrait alerter ?

### À essayer

- Faire écrire dans la console du serveur son propre certificat, et le comparer avec celui que le client écrit dans sa console quand il s'est laissé tromper.
- Démarrer le client plusieurs fois après la fin de la rafale, et noter à chaque fois qui l'emporte : Mallory ou le vrai serveur.
- Écrire sur une feuille les trois vérifications qu'un client devrait faire avant de faire confiance à un certificat.

Les programmes Arduino de la page sont déjà compilés et fixés sur le groupe 0 : pour changer le groupe ou le nom de l'identité en Arduino, il faut recompiler le croquis sur l'ordinateur, avec l'[Arduino IDE](https://wiki.steami.cc/docs/software/arduino/outils/arduino-ide). En blocs et en MicroPython, la modification se fait directement dans le programme.

:::info[Notes pour l'enseignant·e]

- Les programmes utilisent le groupe 0. Avec plusieurs équipes dans la salle, attribuer un numéro de groupe par équipe avant la séance. Les programmes Arduino de la page sont précompilés sur le groupe 0 : les équipes Arduino doivent recompiler avec un groupe d'équipe.
- Attention au groupe 0 partagé : une carte malveillante dans le groupe 0 peut tromper les clients des autres équipes. Décider avant la séance si les effets entre équipes font partie de la leçon, ou jouer l'activité une équipe à la fois.
- Cette fiche a été essayée avec trois cartes. L'essai avec toute une salle, avec au moins six cartes qui émettent en même temps, n'a pas encore été fait : plusieurs équipes dans la même salle partagent la radio, et les échanges peuvent durer plus longtemps que ceux décrits ici. Ne pas promettre de durée ni de résultat pour une classe entière.
- Valeurs vérifiées sur cartes : avec Mallory démarrée seule, le client démarré après sa rafale et le serveur en dernier, le client garde le certificat de Mallory, qui fait défiler le mot de passe volé, `saucisse` ; le vrai serveur reçoit le message sans pouvoir le déchiffrer. Avec un client démarré pendant la rafale, deux essais sur trois ont réussi : le troisième a échoué sans rien afficher, car Mallory, occupée à envoyer, n'avait pas reçu la clé du client (son programme ignore alors l'erreur). Les autres réponses de cette fiche découlent du code.
- Écart au livret : l'attaque ne réussit à coup sûr que dans un ordre de démarrage précis : Mallory seule jusqu'à la fin de sa rafale (16 à 30 s), puis le client, puis le vrai serveur. Une carte qui envoie n'écoute pas, et un client démarré pendant la rafale peut ne pas être entendu de Mallory ; un serveur déjà allumé quand le client démarre fait de l'ordre d'arrivée des certificats une affaire de hasard. C'est une condition à faire respecter dans la séance, et à présenter comme telle aux élèves.
- Écart au livret : le certificat est un texte plat `SRV;n e`, lu en séparant le texte puis en convertissant le deuxième morceau en clé. Le livret écrit une liste `[nom, clé]` relue par exécution de texte, la faille des fiches sur l'injection de code. L'identité est courte (`SRV`) pour tenir dans les 128 octets.
- Écart au livret : les clés RSA sont de 8 bits (voir la fiche [Échanger des messages chiffrés avec des clés publiques](/ressources/inovmicro-exao/c13-messages-chiffres-rsa)), et le mot de passe a 10 caractères au plus.
- Écart au livret : les boutons du client ne font rien tant que la clé du serveur n'est pas arrivée. Le livret planterait à cet endroit.
- Le programme de départ de Mallory contient la correction du serveur : ne le distribuer qu'une fois le serveur des élèves écrit.
- Cadre à rappeler aux élèves : l'objectif est de comprendre l'attaque pour s'en protéger. Ne la jouer que sur les cartes de l'équipe, jamais sur le système d'autrui (articles 323-1 et suivants du Code pénal).
- Réponses à « Pour réfléchir » :
  - Il garde le premier certificat reçu, sans vérifier qui l'a envoyé ni si le certificat est authentique.
  - Les messages radio arrivent à toutes les cartes du groupe et le client garde le premier reçu : avec dix envois, le certificat de Mallory a plus de chances d'être lu en premier.
  - Le chiffrement protège le message contre les écoutes, pas contre un mauvais destinataire : chiffré avec la clé de Mallory, le message est lisible par Mallory.
  - Le vrai serveur reçoit un message qu'il ne comprend pas, et l'ignore. Le client reçoit une réponse de Mallory et ne voit aucune différence.
  - Qui a émis le certificat : il faudrait une preuve qu'un tiers de confiance l'a validé (fiche suivante).
  - Faux site, faux message : adresse bizarre, demande de mot de passe, urgence. Vérifier l'origine avant de répondre.
- Réponses à « À essayer » : si le client s'est laissé tromper, les deux certificats sont différents, `n` n'est pas le même ; le gagnant varie après la rafale ; trois vérifications possibles : le nom de l'identité, qui a signé le certificat, et si on connaît déjà la clé de ce signataire.
- Un envoi bloque la carte de 1,6 à 3 s, et jusqu'à 3 s de plus si d'autres cartes émettent. Les programmes testent « a été appuyé » : inviter à appuyer une seule fois et à patienter.
- Pour recompiler en Arduino, la bibliothèque STeaMi doit être en version 0.75.0 ou plus récente (fonction de défilement du texte).
- Le simulateur ne simule pas plusieurs cartes. Cette séance demande trois vraies cartes.
- Les cartes dont la puce n'a que 256 Kio de mémoire flash ne peuvent pas recevoir MicroPython, donc ni les programmes en blocs ni ceux en MicroPython.

:::

---

## Aller plus loin

### Pour comprendre

- **[Attaque de l'homme du milieu (Wikipédia)](https://fr.wikipedia.org/wiki/Attaque_de_l%27homme_du_milieu)** : le principe d'un intermédiaire qui se fait passer pour chacun des deux interlocuteurs.
- **[Certificat électronique (Wikipédia)](https://fr.wikipedia.org/wiki/Certificat_%C3%A9lectronique)** : ce qui relie une clé publique à son propriétaire.
- **[Usurpation d'identité (Wikipédia)](https://fr.wikipedia.org/wiki/Usurpation_d%27identit%C3%A9)** : se faire passer pour quelqu'un d'autre.

### Pour s'inspirer

- **[Faire signer les certificats par une autorité de confiance](/ressources/inovmicro-exao/c15-autorite-de-certification)** : la parade, qui permet au client de reconnaître un faux certificat.
- **[Échanger des messages chiffrés avec des clés publiques](/ressources/inovmicro-exao/c13-messages-chiffres-rsa)** : l'échange de clés dont cette fiche montre la faille.
- **[Écouter une conversation radio](/ressources/inovmicro-exao/c05-ecoute)** : une autre carte malveillante, qui écoute au lieu de se faire passer pour quelqu'un.
- **[Comprendre l'injection de code](/ressources/inovmicro-exao/c11-injection-de-code)** : une autre attaque qui détourne un serveur.
- **[Cybermalveillance.gouv.fr](https://www.cybermalveillance.gouv.fr/)** : conseils publics pour se protéger en ligne.

---

_Cette fiche fait partie du projet [I-Novmicro #2 : Action EXAO](/projets/inovmicro-exao). Informations basées sur la [documentation officielle STeaMi](https://wiki.steami.cc/)._

_Adapté du livret *Kit cybersécurité* de Vittascience (A. Escriva, P. Flores), licence [CC BY-NC-SA](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.fr), disponible sur [le site de Vittascience](https://fr.vittascience.com/). Modifications : messages radio de la STeaMi avec un groupe radio, écran rond de la carte, mot de passe volé affiché sur l'écran de Mallory à la place de la matrice de LED, certificat en texte plat `SRV;n e` au lieu d'une liste relue par exécution de texte, condition de la rafale de Mallory, clés RSA à 8 bits, versions MicroPython et Arduino des programmes, programmes de départ en blocs et en MicroPython._
