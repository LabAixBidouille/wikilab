---
id: c15-autorite-de-certification
title: Faire signer les certificats par une autorité de confiance
sidebar_label: "15. Faire signer les certificats"
sidebar_position: 35
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import EssayerExemple from '@site/src/components/EssayerExemple';

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2rem', marginBottom: '1.5rem'}}>

<div style={{flex: 1}}>

# Faire signer les certificats par une autorité de confiance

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
| I-Novmicro #2 | 90 min | Avancé     | 11-99 ans | 0.70.0                |

## Matériel

- 3 cartes STeaMi : une autorité de certification, un serveur et un client. L'autorité est ensuite reprogrammée en carte malveillante.
- 1 câble USB de données par carte (micro-USB pour une STeaMi V1a ou V1b, USB-C pour une V1c). Attention : un câble qui ne sert qu'à charger un téléphone ne fonctionnera pas.
- 1 ordinateur avec le navigateur Chrome, Edge ou un autre navigateur basé sur Chromium
- Un éditeur : Vittascience pour les blocs et MicroPython (voir la fiche [Ouvrir l'éditeur Vittascience pour le kit cybersécurité](/ressources/inovmicro-exao/c02-editeur-vittascience)), ou l'Arduino IDE, installé et configuré comme dans la page [Installer l'Arduino IDE](https://wiki.steami.cc/docs/software/arduino/outils/arduino-ide), avec la [bibliothèque STeaMi](https://wiki.steami.cc/docs/software/arduino/installation)

</div>

<img src="/img/ressources/inovmicro-exao/c15-autorite-de-certification/icone.png" alt="Certificat vert d'eau avec un sceau rouge et un ruban jaune" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

## De quoi parle-t-on ?

Une carte d'identité n'est pas fabriquée par son propriétaire : elle est délivrée par la préfecture, un organisme que tout le monde reconnaît, avec un tampon que personne d'autre ne peut imiter. Le contrôleur ne connaît pas toutes les personnes de France, mais il connaît le tampon.

Dans la fiche précédente, le client acceptait n'importe quel certificat, et Mallory en a profité. Ici, on ajoute un quatrième rôle : une **autorité de certification**, que le livret appelle Trent, un tiers en qui tout le monde a confiance. Le serveur lui demande de **signer** son certificat. Le client, lui, connaît d'avance la clé publique de l'autorité, comme le contrôleur connaît le tampon : il n'accepte qu'un certificat signé par elle.

La signature utilise les deux clés de la fiche [Échanger des messages chiffrés avec des clés publiques](/ressources/inovmicro-exao/c13-messages-chiffres-rsa), mais à l'envers. L'autorité chiffre l'identité du serveur avec sa clé **privée**. N'importe qui la déchiffre avec la clé **publique** de l'autorité, et ce qui sort est le nom attendu. Seule l'autorité sait fabriquer une signature qui passe ce contrôle.

:::info[Composants intégrés, rien à câbler]
L'écran, les boutons et la radio sont déjà sur la STeaMi. Aucun montage à faire : on programme directement.
:::

### Glossaire

- **Autorité de certification** : un tiers de confiance qui signe les certificats.
- **Signature** : ici, l'identité du serveur chiffrée avec la clé privée de l'autorité. Tout le monde peut la vérifier avec sa clé publique.
- **Certificat signé** : un certificat auquel on a ajouté la signature de l'autorité.
- **Mot de passe partagé** : un secret que le serveur et l'autorité connaissent déjà, pour que l'autorité sache à qui elle signe.
- **Rejeu** : renvoyer un message déjà vu, pour s'en servir à la place de son auteur.

---

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de :

- **Décrire** le rôle d'une autorité de certification et d'un certificat signé.
- **Faire signer** le certificat d'un serveur par une carte autorité, avec un mot de passe partagé.
- **Programmer** un client qui vérifie la signature et refuse un certificat qui n'est pas signé.
- **Constater** qu'une carte malveillante n'arrive plus à se faire passer pour le serveur.
- **Discuter** de ce que la signature couvre, et de ce qu'un attaquant pourrait encore en faire.

---

## Étape 1 : Comprendre la signature

### Les trois rôles

| Carte             | Rôle                                                                                      |
| ----------------- | ----------------------------------------------------------------------------------------- |
| Autorité (CA)     | Signe les certificats des serveurs qui lui présentent le bon mot de passe.                |
| Serveur           | Demande la signature de son certificat, puis n'envoie plus que le certificat signé.       |
| Client            | Connaît la clé publique de l'autorité. N'accepte que les certificats bien signés.         |

La paire de clés de l'autorité est écrite dans les programmes, et non tirée au hasard à chaque démarrage : la clé publique de l'autorité est la même dans le client et dans la carte de l'autorité. Sans cela, le client n'aurait rien pour reconnaître la signature.

### Les requêtes

| Requête       | Envoyée par   | Contenu                                                                                |
| ------------- | ------------- | -------------------------------------------------------------------------------------- |
| `CVALIDER`    | le serveur    | `SRV;n e;mot de passe` : le certificat du serveur suivi du mot de passe `saucisse`     |
| `SVALIDER`    | l'autorité    | `SRV;n e;signature` si le mot de passe est bon, sinon `validation echouee`             |

Le certificat signé est un texte plat : l'identité `SRV`, la clé publique en deux nombres, puis la signature, qui est une suite de nombres séparés par des espaces. Le client le sépare au point-virgule en trois morceaux.

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '800px'}}>
  <img src="/img/ressources/inovmicro-exao/c15-autorite-de-certification/signature-autorite.svg" alt="Le serveur, à gauche, envoie à l'autorité, à droite, CVALIDER = SRV;20413 65537;saucisse : son certificat et le mot de passe partagé. L'autorité chiffre SRV avec sa clé privée (50429, 46793), ce qui donne la signature 27530 41047 14252, et répond SVALIDER = SRV;20413 65537;27530 41047 14252. Le serveur n'envoie plus aux clients que ce certificat signé. Si le mot de passe est faux, la réponse est SVALIDER = validation echouee." style={{width: '100%', height: 'auto'}} />
  <figcaption>Le serveur présente son certificat et le mot de passe, l'autorité renvoie le certificat avec sa signature.</figcaption>
</figure>

### Ce que fait le client

1. Il sépare le certificat en trois morceaux.
2. Il déchiffre la signature (le dernier morceau) avec la clé publique de l'autorité.
3. Si le résultat est `SRV`, il accepte : il garde la clé du serveur et le certificat.
4. Sinon, il refuse : le motif s'écrit dans la console, l'écran affiche seulement `Refuse`, et la carte attend un autre certificat.

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '800px'}}>
  <img src="/img/ressources/inovmicro-exao/c15-autorite-de-certification/verification-client.svg" alt="Deux certificats coupés au point-virgule. Celui du vrai serveur a trois morceaux : l'identité SRV, la clé publique 20413 65537 et la signature 27530 41047 14252. Le client déchiffre la signature avec la clé publique de l'autorité, 50429 65537, et obtient SRV : le certificat est accepté. Celui de Mallory n'a que deux morceaux, SRV et 28199 65537, sans signature : il est refusé, l'écran affiche Refuse et le client attend un autre certificat. La clé publique de l'autorité est écrite dans le client : elle ne vient pas de la radio." style={{width: '100%', height: 'auto'}} />
  <figcaption>Le client déchiffre la signature avec la clé de l'autorité : SRV est accepté, un certificat sans signature est refusé.</figcaption>
</figure>

### Les blocs de cette fiche

| Bloc                                            | Ce qu'il fait                                                                    |
| ----------------------------------------------- | -------------------------------------------------------------------------------- |
| <Bloc type="text_split" /> | Coupe un texte en morceaux, ici au point-virgule.                                |
| <Bloc type="text_steami_getKeyFromText" /> | Relit un texte pour refaire la clé. Refuse tout ce qui n'est pas une clé.        |
| <Bloc type="math_RSA_cipher_message" /> | Pour signer : chiffre l'identité avec la clé privée de l'autorité.               |
| <Bloc type="math_RSA_decipher_message" /> | Pour vérifier : déchiffre la signature avec la clé publique de l'autorité.       |
| <Bloc type="display_steami_scrollText" /> | Fait défiler un texte sur l'écran de la carte.                                   |

---

## Étape 2 : Écrire l'autorité de certification

Il n'y a pas de programme de départ pour l'autorité (les exercices du livret sont des squelettes vides). Le travail consiste à :

1. écrire dans le programme la paire de clés de l'autorité, la même clé publique que celle du client, et le mot de passe `saucisse` ;
2. afficher le titre `CA` et le nom radio de la carte ;
3. à la réception d'une requête `CVALIDER`, séparer la valeur au point-virgule en identité, clé et mot de passe ;
4. si le mot de passe est le bon, répondre par une requête `SVALIDER` qui contient l'identité, la clé et la signature, séparées par des points-virgules, et faire défiler `certificat signe : SRV` sur l'écran ;
5. sinon, répondre `SVALIDER` avec `validation echouee` et faire défiler ce texte sur l'écran.

La signature est l'identité chiffrée avec la clé privée de l'autorité.

Pour se débloquer : recopier exactement la paire de clés et le mot de passe, le même que celui du serveur ; la clé privée sert à signer, la clé publique sert à vérifier ; la carte ne traite que les requêtes dont le nom est `CVALIDER`.

### L'autorité de certification

<Tabs groupId="langage" defaultValue="blocs">
<TabItem value="blocs" label="Blocs">

Cette carte n'a pas de version en blocs : utiliser l'onglet MicroPython, que l'éditeur Vittascience envoie à la carte, ou l'onglet Arduino. Les blocs du tableau de l'étape 1 (séparer le texte, chiffrer) montrent comment l'autorité fonctionne. Le serveur et le client, plus bas, ont leurs blocs.

</TabItem>
<TabItem value="micropython" label="MicroPython">

Le bouton « Essayer sur la carte » exécute le programme dans la mémoire de la carte, sans l'enregistrer.

```python file=.external/micropython-steami-sample/examples/kit-cyber/ch15-ca/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/kit-cyber/ch15-ca/ch15-ca.ino
```

<EssayerExemple id="kit-cyber/ch15-ca" source="sample" />

</TabItem>
</Tabs>

---

## Étape 3 : Écrire le serveur et le client

Les programmes de départ sont ceux de la fiche précédente.

Pour le serveur : au démarrage, envoyer à l'autorité une requête `CVALIDER` avec son certificat, un point-virgule et le mot de passe `saucisse`. Quand la réponse `SVALIDER` arrive, si ce n'est pas `validation echouee`, remplacer le certificat par la valeur reçue : c'est ce certificat signé qu'il enverra désormais aux clients.

Pour le client : la clé publique de l'autorité est déjà écrite en dur, dans `cle_CA`. À la réception de `SCERTIFICAT`, séparer le certificat au point-virgule, déchiffrer le dernier morceau avec la clé de l'autorité, et n'accepter le certificat que si le résultat est `SRV`. Sinon, écrire le motif dans la console et afficher le titre `Refuse`.

Pour se débloquer : le client déchiffre la signature avec la clé **publique** de l'autorité ; un certificat sans signature n'a pas de troisième morceau, donc il est refusé ; entourer la vérification d'un bloc « essayer » pour qu'un certificat mal formé soit refusé aussi.

### Le serveur, version de départ

<Tabs groupId="langage" defaultValue="blocs">
<TabItem value="blocs" label="Blocs">

<Blocs sample="kit-cyber/ch15-serveur-depart" alt="Programme de départ du serveur, celui de la fiche précédente, sans signature. Au démarrage : la radio est configurée sur le groupe 0, une paire de clés RSA de 8 bits est générée et rangée dans cle_publique et cle_privee, la variable certificat reçoit le texte SRV, un point-virgule, les deux nombres de la clé publique séparés par une espace, cle_client et mdp_client valent 0, puis l'écran affiche le titre Serveur, le nom Bluetooth de la carte et l'activité radio. En boucle : si une valeur est reçue dont le nom est CCERTIFICAT, la clé du client est rangée et la carte envoie la valeur SCERTIFICAT avec le certificat ; tout autre nom est déchiffré avec la clé privée dans un bloc essayer : CMDP_SET fait ranger le mot de passe déchiffré et répondre SMDP_SET, CMDP_GET fait répondre SMDP_GET avec le mot de passe gardé ; une courte attente termine chaque tour." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/kit-cyber/ch15-serveur-depart/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

Il n'y a pas de programme de départ en Arduino. Partir du croquis du serveur de la fiche précédente et ajouter la demande de signature. La correction se trouve plus bas.

</TabItem>
</Tabs>

### Le client, version de départ

<Tabs groupId="langage" defaultValue="blocs">
<TabItem value="blocs" label="Blocs">

<Blocs sample="kit-cyber/ch15-client-depart" alt="Programme de départ du client, celui de la fiche précédente, avec la clé publique de l'autorité écrite en dur. Au démarrage : la radio est configurée sur le groupe 0, une paire de clés RSA de 8 bits est générée et rangée dans cle_publique et cle_privee, certificat_serveur et nom_serveur sont vides, cle_serveur vaut 0, mdp vaut saucisse, cle_CA est la liste 50429 et 65537, l'écran affiche le titre Client, le nom Bluetooth de la carte et l'activité radio, et la carte envoie la valeur CCERTIFICAT avec la clé publique convertie en texte. En boucle : les boutons A et B envoient CMDP_SET et CMDP_GET chiffrés avec la clé du serveur si elle est arrivée ; si une valeur est reçue dont le nom est SCERTIFICAT et que certificat_serveur est vide, le certificat est séparé au point-virgule et le client garde la clé et le nom sans rien vérifier ; tout autre nom est déchiffré avec la clé privée : SMDP_SET fait défiler MDP SAUVEGARDE, SMDP_GET fait défiler le contenu déchiffré ; une courte attente termine chaque tour." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/kit-cyber/ch15-client-depart/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

Il n'y a pas de programme de départ en Arduino. Partir du croquis du client de la fiche précédente et ajouter la vérification de la signature. La correction se trouve plus bas.

</TabItem>
</Tabs>

---

## Étape 4 : La correction

### Le serveur

<Tabs groupId="langage" defaultValue="blocs">
<TabItem value="blocs" label="Blocs">

<Blocs sample="kit-cyber/ch15-serveur" alt="Programme en blocs du serveur qui fait signer son certificat. Au démarrage : la radio est configurée sur le groupe 0, une paire de clés RSA de 8 bits est générée et rangée dans cle_publique et cle_privee, la variable certificat reçoit le texte SRV, un point-virgule, les deux nombres de la clé publique séparés par une espace, mdp_CA vaut saucisse, cle_client et mdp_client valent 0, l'écran affiche le titre Serveur, le nom Bluetooth de la carte et l'activité radio, et la carte envoie la valeur CVALIDER avec le certificat, un point-virgule et mdp_CA. En boucle : si une valeur est reçue, le nom CCERTIFICAT fait ranger la clé du client et envoyer SCERTIFICAT avec le certificat ; le nom SVALIDER, si la valeur n'est pas validation echouee, remplace certificat par la valeur reçue ; tout autre nom est déchiffré avec la clé privée dans un bloc essayer : CMDP_SET fait ranger le mot de passe déchiffré et répondre SMDP_SET, CMDP_GET fait répondre SMDP_GET avec le mot de passe gardé ; une courte attente termine chaque tour." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/kit-cyber/ch15-serveur/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/kit-cyber/ch15-serveur/ch15-serveur.ino
```

<EssayerExemple id="kit-cyber/ch15-serveur" source="sample" />

</TabItem>
</Tabs>

### Le client

<Tabs groupId="langage" defaultValue="blocs">
<TabItem value="blocs" label="Blocs">

<Blocs sample="kit-cyber/ch15-client" alt="Programme en blocs du client qui vérifie la signature du certificat. Au démarrage : la radio est configurée sur le groupe 0, une paire de clés RSA de 8 bits est générée et rangée dans cle_publique et cle_privee, certificat_serveur et nom_serveur sont vides, cle_serveur vaut 0, mdp vaut saucisse, cle_CA est la liste 50429 et 65537, l'écran affiche le titre Client, le nom Bluetooth de la carte et l'activité radio, et la carte envoie la valeur CCERTIFICAT avec la clé publique convertie en texte. En boucle : les boutons A et B envoient CMDP_SET et CMDP_GET chiffrés avec la clé du serveur si elle est arrivée ; si une valeur est reçue dont le nom est SCERTIFICAT et que certificat_serveur est vide, le certificat est séparé au point-virgule dans morceaux ; dans un bloc essayer, la clé lue est le deuxième morceau converti en clé et nom_serveur est le troisième morceau déchiffré avec la clé de l'autorité ; si nom_serveur vaut SRV, le client garde le certificat et la clé, écrit certificat valide dans la console et fait défiler certificat serveur valide ; sinon il écrit certificat refuse dans la console, efface l'écran sous l'icône de la radio et affiche le titre Refuse ; tout autre nom est déchiffré avec la clé privée : SMDP_SET fait défiler MDP SAUVEGARDE, SMDP_GET fait défiler le contenu déchiffré ; une courte attente termine chaque tour." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/kit-cyber/ch15-client/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/kit-cyber/ch15-client/ch15-client.ino
```

<EssayerExemple id="kit-cyber/ch15-client" source="sample" />

</TabItem>
</Tabs>

### Fonctionnement des programmes

- Le serveur envoie sa demande `CVALIDER` au démarrage : l'autorité doit donc être lancée avant lui.
- L'autorité compare le mot de passe. S'il est bon, elle répond le certificat signé. Avec la paire de clés des programmes, la signature de `SRV` est toujours `27530 41047 14252`.
- Le serveur remplace son certificat par le certificat signé et n'envoie plus que celui-là. Si l'autorité répond `validation echouee`, il garde son certificat sans signature, que le client refusera.
- Le client envoie `CCERTIFICAT` une seule fois, au démarrage : il doit donc être lancé une fois la signature faite, sinon il reçoit un certificat qui n'est pas encore signé et le refuse.
- Un certificat refusé laisse le client en attente : un bon certificat reçu plus tard sera accepté. L'écran ne fait que changer de titre : un défilement long ferait manquer le bon certificat.
- Un certificat mal formé est refusé de la même façon.
- Le reste est le client de la fiche précédente : bouton A pour `CMDP_SET`, bouton B pour `CMDP_GET`.

---

## Étape 5 : Tester avec trois cartes, puis avec Mallory

### Avec l'autorité

1. Mettre un programme par carte : l'autorité, le serveur et le client. Choisir le langage de chaque carte.
   - Avec Vittascience, téléverser chaque programme en l'enregistrant sous le nom `main.py`, comme dans la fiche [Prendre en main la STeaMi sur l'éditeur Vittascience](/ressources/inovmicro-exao/t05-vittascience) : il démarre alors dès que la carte est alimentée.
   - En MicroPython, « Essayer sur la carte » exécute le programme dans la mémoire de la carte, sans l'enregistrer : la carte doit rester branchée.
   - En Arduino, « Essayer sur la carte » installe sur la carte le programme déjà compilé, qui reste après le débranchement.
2. Vérifier que les trois cartes sont dans le même groupe radio.
3. Démarrer l'autorité, puis le serveur. L'autorité fait défiler `certificat signe : SRV` : elle a signé.
4. Patienter quelques secondes, puis démarrer le client. Il fait défiler `certificat serveur valide`. Sa console affiche `certificat valide : ...`, avec la signature à la fin.
5. Appuyer une seule fois sur le bouton A du client, puis patienter : il fait défiler `MDP SAUVEGARDE`. Puis une seule fois sur le bouton B : `saucisse`.

### Avec Mallory

L'autorité est reprogrammée en carte malveillante, parce que sa clé publique est écrite dans le client : le client n'a rien à changer. Avec quatre cartes, la carte malveillante peut jouer en même temps que l'autorité.

1. Laisser le serveur allumé, avec son certificat signé. Mettre sur la carte de l'autorité le programme de la carte malveillante de la fiche [Usurper l'identité du serveur avec un faux certificat](/ressources/inovmicro-exao/c14-faux-certificat).
2. Démarrer cette carte malveillante, puis relancer le client pendant sa rafale.
3. Le client affiche le titre `Refuse` : le certificat de Mallory n'est pas signé. Sa console en donne le motif, `certificat refuse : SRV;n e`. Le client reste en attente.
4. Quand le certificat signé du vrai serveur arrive, environ 5 s après le démarrage du client et sans attendre la fin de la rafale, le client l'accepte et fait défiler `certificat serveur valide`. Appuyer sur le bouton A : le client fait défiler `MDP SAUVEGARDE`, et, d'après le code, Mallory ne reçoit aucun mot de passe : son écran n'en affiche pas.

Si le certificat signé n'arrive toujours pas au bout d'une vingtaine de secondes, la demande du client s'est sans doute perdue pendant la rafale. Le client ne la renvoie pas de lui-même : appuyer sur son bouton RESET pour le relancer.

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '640px'}}>
  <video src="/img/ressources/inovmicro-exao/c15-autorite-de-certification/signature.webm" autoPlay loop muted playsInline aria-label="Vidéo de deux V1c côte à côte, le serveur et l'autorité. L'autorité reçoit la demande du serveur, signe son certificat et fait défiler certificat signe : SRV ; le serveur reçoit le certificat signé." style={{width: '100%', height: 'auto'}} />
  <figcaption>L'autorité signe le certificat du serveur.</figcaption>
</figure>
<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '640px'}}>
  <video src="/img/ressources/inovmicro-exao/c15-autorite-de-certification/certificat-valide.webm" autoPlay loop muted playsInline aria-label="Vidéo de deux V1c côte à côte, le client et le serveur. Le serveur envoie son certificat signé ; le client vérifie la signature et fait défiler certificat serveur valide." style={{width: '100%', height: 'auto'}} />
  <figcaption>Le client accepte le certificat signé du vrai serveur.</figcaption>
</figure>
<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '640px'}}>
  <video src="/img/ressources/inovmicro-exao/c15-autorite-de-certification/certificat-refuse.webm" autoPlay loop muted playsInline aria-label="Vidéo de deux V1c côte à côte, le client et Mallory. Mallory envoie son certificat sans signature ; le client le refuse et affiche Refuse." style={{width: '100%', height: 'auto'}} />
  <figcaption>Le client refuse le certificat de Mallory, qui n'est pas signé.</figcaption>
</figure>

:::info[Si le client reste sur « Refuse »]
Le client ne redemande pas le certificat : s'il a été lancé avant que la signature soit faite, il a reçu un certificat sans signature. Débrancher puis rebrancher le client, une fois l'autorité et le serveur démarrés et la signature faite.
:::

Pour voir ce qui circule entre les cartes : [Écouteur radio](/ressources/inovmicro-exao/ecouteur-radio).

---

## Étape 6 : Améliorer

### Pour réfléchir

- Pourquoi la clé publique de l'autorité est-elle écrite dans le client, plutôt qu'envoyée par radio ?
- Pourquoi Mallory ne peut-elle pas fabriquer un certificat que le client accepte ?
- Le client fait confiance à l'autorité, et l'autorité fait confiance à un mot de passe. Où la confiance est-elle fragile ?
- Mallory écoute la radio et lit le certificat signé du vrai serveur. Que peut-elle essayer de faire avec ?
- La signature ne couvre que l'identité `SRV`, pas la clé. Qu'est-ce que cela change ? Que faudrait-il signer ?
- Où retrouve-t-on des autorités de certification dans la vie courante : le cadenas d'un site, une carte d'identité ?

### À essayer

- Changer le mot de passe du serveur, sans changer celui de l'autorité : observer la réponse `validation echouee` et ce que fait le client.
- Fabriquer une nouvelle paire de clés pour l'autorité avec le bloc de génération, écrire la clé publique dans le client et la clé privée dans l'autorité, puis refaire l'essai.
- Écrire, sur une feuille, ce qu'une signature devrait couvrir pour que Mallory ne puisse plus s'en servir avec sa propre clé.

Les programmes Arduino de la page sont déjà compilés et fixés sur le groupe 0 : pour changer le groupe, les clés ou le mot de passe en Arduino, il faut recompiler le croquis sur l'ordinateur, avec l'[Arduino IDE](https://wiki.steami.cc/docs/software/arduino/outils/arduino-ide). En blocs et en MicroPython, la modification se fait directement dans le programme.

:::info[Notes pour l'enseignant·e]

- Les programmes utilisent le groupe 0. Avec plusieurs équipes dans la salle, attribuer un numéro de groupe par équipe avant la séance. Les programmes Arduino de la page sont précompilés sur le groupe 0 : les équipes Arduino doivent recompiler avec un groupe d'équipe.
- Attention au groupe 0 partagé : les certificats et les demandes de signature d'une équipe sont entendus par les autres. Décider avant la séance si les effets entre équipes font partie de la leçon, ou jouer l'activité une équipe à la fois.
- Le serveur prend pour son certificat signé tout `SVALIDER` reçu, même celui d'une autre équipe : une raison de plus de donner à chaque équipe son groupe radio.
- Cette fiche a été essayée avec trois cartes. L'essai avec toute une salle, avec au moins six cartes qui émettent en même temps, n'a pas encore été fait : plusieurs équipes dans la même salle partagent la radio, et les échanges peuvent durer plus longtemps que ceux décrits ici. Ne pas promettre de durée ni de résultat pour une classe entière.
- Valeurs vérifiées sur cartes : l'autorité signe le certificat du serveur (la signature de `SRV` est `27530 41047 14252` avec `n` = 50429) ; avec une carte malveillante (celle de la fiche précédente) allumée en même temps que l'autorité, le serveur et le client, le client refuse son certificat sans signature (motif `certificat refuse : SRV;n e` dans la console, titre `Refuse`), puis accepte le certificat signé du vrai serveur et fait défiler `certificat serveur valide`, `MDP SAUVEGARDE` et `saucisse`. Avec l'autorité reprogrammée en Mallory, en MicroPython, le client démarré pendant la rafale (environ 15 s) a accepté le certificat du serveur avant la fin de celle-ci, six fois sur six, après trois ou quatre refus. Que l'écran de Mallory n'affiche rien découle du code. Une autorité Arduino signe le certificat d'un serveur MicroPython avec la même signature, et le client MicroPython l'accepte. Les autres réponses de cette fiche découlent du code.
- Écart au livret : le livret emploie quatre cartes : l'autorité, le serveur, le client et la carte malveillante. La fiche se joue à trois cartes : l'autorité est reprogrammée en carte malveillante après la signature, car la clé publique de l'autorité est écrite dans le client. Avec quatre cartes ou plus, la version à quatre rôles simultanés reste possible.
- Écart au livret : le certificat est un texte plat, `SRV;n e` avant la signature et `SRV;n e;signature` après, lu sans exécution de texte (le livret relit une liste). La demande à l'autorité est `SRV;n e;mot de passe`. L'identité est courte (`SRV`), les clés RSA sont de 8 bits et les messages restent sous 128 octets.
- Écart au livret : la réponse `validation echouee`, que l'autorité envoie et fait défiler quand le mot de passe est faux, est un ajout de ce portage.
- Pas de programme de départ pour l'autorité : les exercices du livret sont des squelettes vides. Montrer les corrections seulement après un essai des élèves.
- Écart au livret : un client qui refuse un certificat continue d'attendre au lieu de s'arrêter, et l'écran change seulement de titre, sans défiler, pour ne pas manquer le bon certificat. La raison du refus est dans la console.
- Pas de blocs pour l'autorité : le programme de la carte n'est pas dans les blocs vérifiés, car le code régénéré par l'éditeur diffère de celui du programme MicroPython par une ligne d'importation. L'autorité se joue donc en MicroPython, y compris dans le parcours Vittascience.
- Piste de discussion : la signature ne couvre que l'identité `SRV`, comme dans le livret. Mallory peut recopier le certificat signé du vrai serveur, remplacer la clé par la sienne, et le renvoyer : le client déchiffre la signature, trouve `SRV` et accepte la clé de Mallory. Dans les systèmes réels, la signature couvre le certificat entier, clé comprise. C'est un point à discuter avec les élèves.
- Piste de discussion : la clé privée de l'autorité est écrite dans son programme, comme la paire de clés dans le livret. Qui lit le programme de la carte peut signer ce qu'il veut. Dans la réalité, la clé privée d'une autorité est gardée dans un matériel protégé. Le mot de passe partagé simplifie aussi la vérification d'identité : une vraie autorité vérifie son demandeur autrement.
- Réponses à « Pour réfléchir » :
  - Si la clé de l'autorité arrivait par radio, Mallory pourrait envoyer la sienne : on retomberait dans la faille de la fiche précédente. La confiance de départ doit venir d'ailleurs que de la radio.
  - Elle n'a pas la clé privée de l'autorité : sans elle, elle ne sait pas fabriquer une signature qui se déchiffre en `SRV`.
  - La confiance repose sur le mot de passe, partagé en dur, et sur la clé privée de l'autorité, écrite dans le programme.
  - Elle peut renvoyer ce certificat avec sa propre clé à la place de celle du serveur : voir la note précédente.
  - La signature ne prouve pas que la clé est celle du serveur. Il faudrait signer l'identité et la clé ensemble.
  - Le cadenas d'un site dans le navigateur, une carte d'identité délivrée par la préfecture, un permis de conduire.
- Réponses à « À essayer » : avec un mot de passe différent, l'autorité répond `validation echouee`, le serveur garde son certificat sans signature et le client le refuse ; avec une nouvelle paire de clés, recopier `n` et `e` dans le client, `n` et `d` dans l'autorité ; pour la signature, signer l'identité et la clé ensemble.
- Cadre à rappeler aux élèves : l'objectif est de comprendre l'attaque pour s'en protéger. Ne la jouer que sur les cartes de l'équipe, jamais sur le système d'autrui (articles 323-1 et suivants du Code pénal).
- Un envoi bloque la carte environ 1,4 s pour un certificat, 2 s pour un certificat signé et environ 3 s pour un mot de passe chiffré (quatre ou cinq trames), et jusqu'à 3 s de plus si d'autres cartes émettent. Les programmes testent « a été appuyé » : inviter à appuyer une seule fois et à patienter.
- Pour recompiler en Arduino, la bibliothèque STeaMi doit être en version 0.75.0 ou plus récente (fonction de défilement du texte).
- Le simulateur ne simule pas plusieurs cartes. Cette séance demande trois vraies cartes.
- Les cartes dont la puce n'a que 256 Kio de mémoire flash ne peuvent pas recevoir MicroPython, donc ni les programmes en blocs ni ceux en MicroPython.

:::

---

## Aller plus loin

### Pour comprendre

- **[Autorité de certification (Wikipédia)](https://fr.wikipedia.org/wiki/Autorit%C3%A9_de_certification)** : le tiers de confiance qui signe les certificats.
- **[Signature numérique (Wikipédia)](https://fr.wikipedia.org/wiki/Signature_num%C3%A9rique)** : prouver qui est l'auteur d'un message.
- **[Infrastructure à clés publiques (Wikipédia)](https://fr.wikipedia.org/wiki/Infrastructure_%C3%A0_cl%C3%A9s_publiques)** : l'ensemble des autorités et des certificats qui font tenir la confiance sur Internet.

### Pour s'inspirer

- **[Usurper l'identité du serveur avec un faux certificat](/ressources/inovmicro-exao/c14-faux-certificat)** : l'attaque que l'autorité permet de refuser.
- **[Échanger des messages chiffrés avec des clés publiques](/ressources/inovmicro-exao/c13-messages-chiffres-rsa)** : les clés publique et privée dont la signature se sert.
- **[Culture et métiers de la cybersécurité](/ressources/inovmicro-exao/c16-culture-cybersecurite)** : le lexique des certificats et les métiers qui les gèrent.
- **[Filtrer les entrées d'un programme](/ressources/inovmicro-exao/c12-filtrage-des-entrees)** : une autre parade, qui contrôle ce que le serveur accepte.
- **[Cybermalveillance.gouv.fr](https://www.cybermalveillance.gouv.fr/)** : conseils publics pour se protéger en ligne.

---

_Cette fiche fait partie du projet [I-Novmicro #2 : Action EXAO](/projets/inovmicro-exao). Informations basées sur la [documentation officielle STeaMi](https://wiki.steami.cc/)._

_Adapté du livret *Kit cybersécurité* de Vittascience (A. Escriva, P. Flores), licence [CC BY-NC-SA](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.fr), disponible sur [le site de Vittascience](https://fr.vittascience.com/). Modifications : messages radio de la STeaMi avec un groupe radio, écran rond de la carte, jeu à trois cartes avec l'autorité reprogrammée en carte malveillante, certificat signé en texte plat `SRV;n e;signature` au lieu d'une liste relue par exécution de texte, clés RSA à 8 bits, client qui refuse un certificat et attend le bon, versions MicroPython et Arduino des programmes, programmes de départ en blocs et en MicroPython, autorité en MicroPython et en Arduino seulement._
