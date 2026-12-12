---
id: c13-messages-chiffres-rsa
title: Échanger des messages chiffrés avec des clés publiques
sidebar_label: "13. Échanger avec des clés publiques"
sidebar_position: 33
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import EssayerExemple from '@site/src/components/EssayerExemple';

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2rem', marginBottom: '1.5rem'}}>

<div style={{flex: 1}}>

# Échanger des messages chiffrés avec des clés publiques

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

- 2 cartes STeaMi : un client et un serveur
- 1 câble USB de données par carte (micro-USB pour une STeaMi V1a ou V1b, USB-C pour une V1c). Attention : un câble qui ne sert qu'à charger un téléphone ne fonctionnera pas.
- 1 ordinateur avec le navigateur Chrome, Edge ou un autre navigateur basé sur Chromium
- Un éditeur : Vittascience pour les blocs et MicroPython (voir la fiche [Ouvrir l'éditeur Vittascience pour le kit cybersécurité](/ressources/inovmicro-exao/c02-editeur-vittascience)), ou l'Arduino IDE, installé et configuré comme dans la page [Installer l'Arduino IDE](https://wiki.steami.cc/docs/software/arduino/outils/arduino-ide), avec la [bibliothèque STeaMi](https://wiki.steami.cc/docs/software/arduino/installation)

</div>

<img src="/img/ressources/inovmicro-exao/c13-messages-chiffres-rsa/icone.png" alt="Clé jaune sous une bulle de message bleue contenant des chiffres binaires" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

## De quoi parle-t-on ?

Une boîte aux lettres de rue se laisse remplir par n'importe qui : la fente est ouverte à tout le monde, mais seul le facteur qui détient la clé de la boîte peut en sortir les lettres. Avec un cadenas ouvert que l'on distribue, c'est la même idée : chacun peut le fermer sur un colis, seul son propriétaire peut le rouvrir.

Dans la fiche [Chiffrer un message avec le chiffre de César](/ressources/inovmicro-exao/c06-chiffrement-cesar), les deux cartes partageaient une même clé secrète, à se transmettre d'abord sans être entendu. Ici, chaque carte fabrique **deux clés** liées entre elles : une **clé publique**, qu'elle peut annoncer à toute la salle, et une **clé privée**, qu'elle ne montre à personne. Un message chiffré avec la clé publique ne se déchiffre qu'avec la clé privée correspondante. Cette méthode s'appelle **RSA**, du nom de ses trois inventeurs.

Dans la fiche, les deux cartes commencent par s'envoyer leur clé publique, puis le client confie un mot de passe au serveur, chiffré avec la clé publique du serveur. Une carte qui écouterait l'échange ne verrait passer que des nombres.

:::info[Composants intégrés, rien à câbler]
L'écran, les boutons et la radio sont déjà sur la STeaMi. Aucun montage à faire : on programme directement.
:::

### Glossaire

- **Clé publique** : la clé que l'on donne à tout le monde. Elle sert à chiffrer un message destiné à son propriétaire.
- **Clé privée** : la clé que son propriétaire garde pour lui. Elle sert à déchiffrer.
- **RSA** : une méthode de chiffrement à deux clés. Chaque lettre du message devient un nombre.
- **Requête** : un message radio qui a un nom (ici `CLE`, `MDP_SET`, `MDP_GET`) et une valeur.
- **Convertir le texte en clé** : lire un texte reçu par radio pour en refaire une clé, sans exécuter autre chose que cette lecture.

---

## Objectifs d'apprentissage

À la fin de cette activité, l'élève sera capable de :

- **Distinguer** la clé publique, qui se diffuse, de la clé privée, qui reste sur la carte.
- **Faire échanger** leurs clés publiques à deux cartes, puis **chiffrer** et **déchiffrer** un message avec ces clés.
- **Observer** qu'une carte qui écoute ne voit que des nombres, et pas le mot de passe.
- **Expliquer** pourquoi la clé reçue est relue avec un bloc dédié plutôt qu'en exécutant du texte, à la lumière des fiches sur l'injection de code.
- **Transposer** l'échange à un autre contenu à protéger, comme un code de casier ou un message à un ami.

---

## Étape 1 : Comprendre les clés et leur échange

### Qui fait quoi

Chaque carte, au démarrage, fabrique sa paire de clés : une clé publique de la forme `(n, e)` et une clé privée de la forme `(n, d)`. Le nombre `n` est tiré au hasard à chaque démarrage, `e` vaut toujours 65537.

Le client envoie sa clé publique au serveur dans une requête `CLE`. Le serveur ne parle pas le premier : il reste à l'écoute, et à chaque requête `CLE` il répond par une requête `CLE` qui contient sa propre clé publique. Chacun range alors la clé publique de l'autre dans une variable.

La radio n'envoie que du texte et des nombres. La clé, qui est une paire de nombres, est donc écrite en texte avant l'envoi, puis relue à l'arrivée.

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '800px'}}>
  <img src="/img/ressources/inovmicro-exao/c13-messages-chiffres-rsa/echange-cles.svg" alt="Le client à gauche envoie au serveur à droite la requête CLE = (20567, 65537), sa clé publique ; le serveur répond CLE = (20413, 65537), la sienne. Chaque carte garde sa clé privée : (20567, 19913) pour le client, (20413, 6945) pour le serveur. Les clés publiques voyagent par radio, les clés privées ne quittent jamais leur carte. Exemple calculé avec p = 131 et q = 157 pour le client, p = 137 et q = 149 pour le serveur, e vaut 65537." style={{width: '100%', height: 'auto'}} />
  <figcaption>Chaque carte annonce sa clé publique et garde sa clé privée (nombres d'un exemple : n change à chaque démarrage).</figcaption>
</figure>

### Une taille réduite pour la radio

Dans le bloc qui génère les clés, le nombre de bits est la taille de chaque nombre premier à partir duquel la clé est construite. Le kit prend 8 bits : chaque lettre chiffrée s'écrit alors avec au plus 5 chiffres, et tout message du kit tient dans 128 octets. Un mot de passe du kit a 10 caractères au plus.

### Les blocs de cette fiche

| Bloc                                       | Ce qu'il fait                                                                          |
| ------------------------------------------ | -------------------------------------------------------------------------------------- |
| <Bloc type="math_RSA_generate_keys" /> | Fabrique une liste de deux clés : la publique en premier, la privée en second.         |
| <Bloc type="lists_getIndex" /> | Sort la clé publique (élément 0) ou la clé privée (élément 1) de la liste.             |
| <Bloc type="variables_force_type" /> | Réglé sur « texte », écrit la clé en texte, pour l'envoyer par radio.                                       |
| <Bloc type="communication_steami_keyFromText" /> | Relit un texte reçu pour refaire la clé. Refuse tout ce qui n'est pas une clé.         |
| <Bloc type="math_RSA_cipher_message" /> | Transforme un texte en une suite de nombres, avec une clé publique.                    |
| <Bloc type="math_RSA_decipher_message" /> | Retrouve le texte d'origine, avec la clé privée qui correspond.                        |

Les blocs de chiffrement se trouvent dans la catégorie Maths, sous « Chiffrement ».

---

## Étape 2 : Échanger les clés

Le premier programme du client et celui du serveur font seulement l'échange. Le travail consiste à :

1. générer la paire de clés au démarrage et ranger la clé publique et la clé privée dans deux variables ;
2. côté client, envoyer au démarrage une requête `CLE` dont la valeur est la clé publique, écrite en texte ;
3. à la réception d'une requête `CLE`, relire la clé reçue avec « convertir le texte en clé » et la ranger dans une variable ;
4. côté serveur, répondre aussitôt par une requête `CLE` avec sa propre clé publique ;
5. faire défiler sur l'écran la clé reçue, pour la voir.

Pour se débloquer : la clé publique est le premier élément de la liste fabriquée, la clé privée le second ; le serveur n'envoie rien au démarrage ; vérifier que les deux cartes sont dans le même groupe radio.

### Le client qui échange les clés

<Tabs groupId="langage" defaultValue="blocs">
<TabItem value="blocs" label="Blocs">

<Blocs sample="kit-cyber/ch13-client-cles" alt="Programme en blocs du client pour l'échange de clés. Au démarrage : la radio est configurée sur le groupe 0, la variable cles reçoit une paire de clés RSA générée avec 8 bits, cle_publique prend l'élément 0 de la liste et cle_privee l'élément 1, la variable cle_serveur vaut 0, puis l'écran affiche le titre Client, le nom Bluetooth de la carte et l'activité radio, et la carte envoie la valeur CLE avec la clé publique convertie en texte. En boucle : si une valeur est reçue dont le nom est CLE, la variable cle_serveur reçoit la valeur convertie en texte puis en clé, et l'écran fait défiler le texte cle serveur recue suivi de cette clé ; une courte attente termine chaque tour." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

Le bouton « Essayer sur la carte » exécute le programme dans la mémoire de la carte, sans l'enregistrer.

```python file=.external/micropython-steami-sample/examples/kit-cyber/ch13-client-cles/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/kit-cyber/ch13-client-cles/ch13-client-cles.ino
```

<EssayerExemple id="kit-cyber/ch13-client-cles" source="sample" />

</TabItem>
</Tabs>

### Le serveur qui échange les clés

<Tabs groupId="langage" defaultValue="blocs">
<TabItem value="blocs" label="Blocs">

<Blocs sample="kit-cyber/ch13-serveur-cles" alt="Programme en blocs du serveur pour l'échange de clés. Au démarrage : la radio est configurée sur le groupe 0, la variable cles reçoit une paire de clés RSA générée avec 8 bits, cle_publique prend l'élément 0 de la liste et cle_privee l'élément 1, la variable cle_client vaut 0, puis l'écran affiche le titre Serveur, le nom Bluetooth de la carte et l'activité radio. En boucle : si une valeur est reçue dont le nom est CLE, la variable cle_client reçoit la valeur convertie en texte puis en clé, la carte envoie la valeur CLE avec sa clé publique convertie en texte, et l'écran fait défiler le texte cle client recue suivi de la clé ; une courte attente termine chaque tour." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/kit-cyber/ch13-serveur-cles/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/kit-cyber/ch13-serveur-cles/ch13-serveur-cles.ino
```

<EssayerExemple id="kit-cyber/ch13-serveur-cles" source="sample" />

</TabItem>
</Tabs>

### Fonctionnement des programmes

- Le serveur doit être démarré avant le client : la requête `CLE` du client part au démarrage, et un serveur qui n'écoute pas encore ne l'entend pas.
- Chaque carte fait défiler la clé publique de l'autre : deux nombres entre parenthèses, dont le second est toujours 65537. Le premier est différent d'une carte à l'autre.
- Une carte qui écouterait ces échanges verrait passer ces deux clés publiques, et rien de plus : elles ne servent qu'à chiffrer.
- La clé reçue est relue avec « convertir le texte en clé ». Ce bloc lit le texte lui-même et refuse tout ce qui n'est pas une clé.

---

## Étape 3 : Chiffrer le mot de passe

### Les quatre temps d'un message

Quand le client veut confier un mot de passe au serveur :

1. le client chiffre le message avec la **clé publique du serveur** ;
2. il l'envoie par radio : une carte qui écoute ne voit que des nombres ;
3. le serveur déchiffre avec **sa clé privée** ;
4. si le serveur répond, il chiffre sa réponse avec la **clé publique du client**, que le client déchiffre avec sa clé privée.

Le nom de la requête et son contenu sont chiffrés tous les deux : on ne voit pas non plus quelle action est demandée.

### Deux requêtes

| Requête   | Envoyée par             | Effet                                                                               |
| --------- | ----------------------- | ----------------------------------------------------------------------------------- |
| `MDP_SET` | le client, bouton A     | Le serveur garde le mot de passe reçu (`saucisse`) et répond `MDP_SET`.              |
| `MDP_GET` | le client, bouton B     | Le serveur renvoie le mot de passe gardé dans une requête `MDP_GET`.                 |

À la réponse `MDP_SET`, le client fait défiler `MDP SAUVEGARDE`. À la réponse `MDP_GET`, il fait défiler le mot de passe reçu.

<figure style={{margin: '1rem auto', textAlign: 'center', maxWidth: '800px'}}>
  <img src="/img/ressources/inovmicro-exao/c13-messages-chiffres-rsa/chiffrement-mdp.svg" alt="Le client envoie au serveur, après un appui sur le bouton A, un message chiffré avec la clé publique du serveur (20413, 65537) : le nom 13251 1345 15228 1495 13792 2354 13695, qui est MDP_SET, et la valeur 13636 12353 301 8694 6363 13636 13636 19730, qui est saucisse. Le serveur déchiffre avec sa clé privée (20413, 6945) et garde saucisse. Il répond avec la clé publique du client (20567, 65537) : le nom 10702 5291 4684 8087 19934 2429 10935, qui est MDP_SET, et la valeur 5736, qui est a. Le client déchiffre avec sa clé privée (20567, 19913) et affiche MDP SAUVEGARDE. Une carte qui écoute ne voit passer que des nombres." style={{width: '100%', height: 'auto'}} />
  <figcaption>Un message de bout en bout : chiffré avec la clé publique du destinataire, déchiffré avec sa clé privée (nombres d'un exemple).</figcaption>
</figure>

Le programme de départ de chaque carte est celui de l'étape 2 à peu de chose près (il ne fait pas défiler la clé reçue) : il échange déjà les clés. Il reste à écrire le reste.

Pour le client :

1. ranger le mot de passe `saucisse` dans une variable ;
2. si le bouton A a été appuyé et que la clé du serveur est arrivée, envoyer une valeur dont le nom est `MDP_SET` chiffré et dont le contenu est le mot de passe chiffré, tous deux avec la clé du serveur ;
3. de même pour le bouton B avec `MDP_GET` ;
4. à la réception d'un autre nom que `CLE`, le déchiffrer avec la clé privée du client et agir selon le résultat.

Pour le serveur :

1. déchiffrer le nom de chaque requête reçue avec la clé privée du serveur ;
2. pour `MDP_SET`, déchiffrer le contenu, le garder dans une variable et répondre `MDP_SET` ;
3. pour `MDP_GET`, répondre `MDP_GET` avec le mot de passe gardé ;
4. chiffrer chaque réponse avec la clé publique du client ;
5. écrire dans la console le nom reçu, chiffré, puis le nom en clair.

Pour se débloquer : chiffrer avec la clé publique du destinataire, déchiffrer avec sa propre clé privée ; entourer le déchiffrement d'un bloc « essayer » pour qu'un message qui ne se déchiffre pas soit ignoré ; afficher le texte chiffré et le texte déchiffré dans la console pour voir ce qui se passe.

### Le client, version de départ

<Tabs groupId="langage" defaultValue="blocs">
<TabItem value="blocs" label="Blocs">

<Blocs sample="kit-cyber/ch13-client-depart" alt="Programme de départ du client, avec l'échange de clés seulement. Au démarrage : la radio est configurée sur le groupe 0, une paire de clés RSA de 8 bits est générée et rangée dans cle_publique et cle_privee, cle_serveur vaut 0, l'écran affiche le titre Client, le nom Bluetooth de la carte et l'activité radio, et la carte envoie la valeur CLE avec la clé publique convertie en texte. En boucle : si une valeur est reçue dont le nom est CLE, cle_serveur reçoit la valeur convertie en texte puis en clé ; une courte attente termine chaque tour." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/kit-cyber/ch13-client-depart/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

Il n'y a pas de programme de départ en Arduino. Partir du croquis du client de l'échange de clés (étape 2) et ajouter les deux boutons, le chiffrement et la réception des réponses. La correction se trouve plus bas.

</TabItem>
</Tabs>

### Le serveur, version de départ

<Tabs groupId="langage" defaultValue="blocs">
<TabItem value="blocs" label="Blocs">

<Blocs sample="kit-cyber/ch13-serveur-depart" alt="Programme de départ du serveur, avec l'échange de clés seulement. Au démarrage : la radio est configurée sur le groupe 0, une paire de clés RSA de 8 bits est générée et rangée dans cle_publique et cle_privee, cle_client et mdp_client valent 0, puis l'écran affiche le titre Serveur, le nom Bluetooth de la carte et l'activité radio. En boucle : si une valeur est reçue dont le nom est CLE, cle_client reçoit la valeur convertie en texte puis en clé et la carte envoie la valeur CLE avec sa clé publique convertie en texte ; une courte attente termine chaque tour." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/kit-cyber/ch13-serveur-depart/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

Il n'y a pas de programme de départ en Arduino. Partir du croquis du serveur de l'échange de clés (étape 2) et ajouter le déchiffrement, la sauvegarde du mot de passe et les réponses chiffrées. La correction se trouve plus bas.

</TabItem>
</Tabs>

---

## Étape 4 : La correction

### Le client

<Tabs groupId="langage" defaultValue="blocs">
<TabItem value="blocs" label="Blocs">

<Blocs sample="kit-cyber/ch13-client" alt="Programme en blocs du client des messages chiffrés. Au démarrage : la radio est configurée sur le groupe 0, une paire de clés RSA de 8 bits est générée et rangée dans cle_publique et cle_privee, cle_serveur vaut 0, mdp vaut saucisse, l'écran affiche le titre Client, le nom Bluetooth de la carte et l'activité radio, et la carte envoie la valeur CLE avec la clé publique convertie en texte. En boucle : si le bouton A a été appuyé et que cle_serveur est différent de 0, la carte envoie une valeur dont le nom est MDP_SET chiffré avec la clé du serveur et dont le contenu est mdp chiffré avec la même clé ; de même pour le bouton B avec MDP_GET et le texte a ; si une valeur est reçue, le nom CLE fait ranger la clé du serveur après lecture du texte en clé, et tout autre nom est déchiffré avec la clé privée dans un bloc essayer : MDP_SET fait défiler MDP SAUVEGARDE, MDP_GET fait défiler le contenu déchiffré ; une courte attente termine chaque tour." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/kit-cyber/ch13-client/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/kit-cyber/ch13-client/ch13-client.ino
```

<EssayerExemple id="kit-cyber/ch13-client" source="sample" />

</TabItem>
</Tabs>

### Le serveur

<Tabs groupId="langage" defaultValue="blocs">
<TabItem value="blocs" label="Blocs">

<Blocs sample="kit-cyber/ch13-serveur" alt="Programme en blocs du serveur des messages chiffrés. Au démarrage : la radio est configurée sur le groupe 0, une paire de clés RSA de 8 bits est générée et rangée dans cle_publique et cle_privee, cle_client et mdp_client valent 0, puis l'écran affiche le titre Serveur, le nom Bluetooth de la carte et l'activité radio. En boucle : si une valeur est reçue, le nom CLE fait ranger la clé du client et envoyer la clé publique du serveur ; tout autre nom est écrit dans la console tel qu'il est reçu, puis déchiffré avec la clé privée dans un bloc essayer et écrit en clair. Pour MDP_SET, le contenu déchiffré est gardé dans mdp_client et la carte répond par MDP_SET et le texte a, chiffrés avec la clé du client ; pour MDP_GET, elle répond par MDP_GET et mdp_client, chiffrés avec la clé du client ; une courte attente termine chaque tour." />

</TabItem>
<TabItem value="micropython" label="MicroPython">

```python file=.external/micropython-steami-sample/examples/kit-cyber/ch13-serveur/main.py
```

</TabItem>
<TabItem value="arduino" label="Arduino">

```cpp file=.external/arduino-steami-sample/examples/kit-cyber/ch13-serveur/ch13-serveur.ino
```

<EssayerExemple id="kit-cyber/ch13-serveur" source="sample" />

</TabItem>
</Tabs>

### Fonctionnement des programmes

- Les boutons du client ne font rien tant que la clé du serveur n'est pas arrivée : sans elle, le client n'a rien avec quoi chiffrer.
- Le serveur ne répond à `MDP_GET` que s'il a reçu un `MDP_SET` avant, sinon il n'a aucun mot de passe à rendre.
- Un message qui ne se déchiffre pas est ignoré, au lieu d'arrêter la carte.
- La clé privée ne quitte jamais la carte : elle n'est écrite dans aucun message.
- Le chiffrement traite chaque caractère à part : un caractère donne toujours le même nombre avec une même clé.

---

## Étape 5 : Tester avec deux cartes

1. Mettre le serveur sur la première carte et le client sur la deuxième. Choisir le langage de chaque carte.
   - Avec Vittascience, téléverser chaque programme en l'enregistrant sous le nom `main.py`, comme dans la fiche [Prendre en main la STeaMi sur l'éditeur Vittascience](/ressources/inovmicro-exao/t05-vittascience) : il démarre alors dès que la carte est alimentée.
   - En MicroPython, « Essayer sur la carte » exécute le programme dans la mémoire de la carte, sans l'enregistrer : la carte doit rester branchée.
   - En Arduino, « Essayer sur la carte » installe sur la carte le programme déjà compilé, qui reste après le débranchement.
2. Vérifier que les deux cartes sont dans le même groupe radio.
3. Démarrer le serveur, puis le client. Patienter quelques secondes, le temps que les deux clés soient échangées : un envoi bloque la carte de 1,6 à 3 s.
4. Appuyer une seule fois sur le bouton A du client, puis patienter : le client fait défiler `MDP SAUVEGARDE`.
5. Appuyer une seule fois sur le bouton B du client, puis patienter : le client fait défiler `saucisse`.
6. Lire la console de la carte serveur : elle montre chaque message reçu en nombres (`chiffre : ...`), puis en clair (`clair : MDP_SET`, `clair : MDP_GET`). Pour lire la console, la carte serveur doit rester branchée à l'ordinateur.
7. Facultatif : régler une troisième carte sur le même groupe avec le programme d'écoute de la fiche [Écouter une conversation radio](/ressources/inovmicro-exao/c05-ecoute), puis refaire l'échange. Elle n'affiche que des nombres : ni la requête ni le mot de passe ne se lisent.

<div style={{display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', margin: '1rem auto'}}>
  <figure style={{margin: 0, textAlign: 'center', flex: '0 1 280px'}}>
    <img src="/img/ressources/inovmicro-exao/c13-messages-chiffres-rsa/client-cles-demarrage.png" alt="Écran rond du client après le démarrage : le titre Client en haut, le nom radio de la carte en bas, le centre vide" style={{width: '100%', height: 'auto'}} />
    <figcaption style={{margin: 0}}>Le client au démarrage, avant l'arrivée de la clé du serveur.</figcaption>
  </figure>
  <figure style={{margin: 0, textAlign: 'center', flex: '0 1 280px'}}>
    <img src="/img/ressources/inovmicro-exao/c13-messages-chiffres-rsa/client-sauvegarde.png" alt="Écran rond du client : le titre Client en haut, les mots MDP SAUVEGARDE au milieu, le nom radio de la carte en bas" style={{width: '100%', height: 'auto'}} />
    <figcaption style={{margin: 0}}>Après le bouton A, le serveur a gardé le mot de passe.</figcaption>
  </figure>
  <figure style={{margin: 0, textAlign: 'center', flex: '0 1 280px'}}>
    <img src="/img/ressources/inovmicro-exao/c13-messages-chiffres-rsa/client-mdp.png" alt="Écran rond du client : le titre Client en haut, le mot saucisse au milieu, le nom radio de la carte en bas" style={{width: '100%', height: 'auto'}} />
    <figcaption style={{margin: 0}}>Après le bouton B, le mot de passe revient, déchiffré par le client.</figcaption>
  </figure>
</div>

:::info[Pourquoi pas exec ?]
Dans la fiche [Faire calculer un serveur à distance](/ressources/inovmicro-exao/c10-calculatrice-a-distance), le serveur exécutait le texte reçu, et la fiche [Comprendre l'injection de code](/ressources/inovmicro-exao/c11-injection-de-code) a montré ce qu'une carte malveillante en tire. Ici, relire une clé en exécutant du texte aurait la même faille : un message `CLE` pourrait contenir autre chose qu'une clé. Le bloc « convertir le texte en clé » lit le texte lui-même et refuse ce qui n'est pas une clé.
:::

---

## Étape 6 : Améliorer

### Pour réfléchir

- Pourquoi peut-on donner sa clé publique à toute la salle sans danger ?
- Pourquoi le nom de la requête est-il chiffré lui aussi, et pas seulement le mot de passe ?
- Une troisième carte écoute l'échange. Que peut-elle faire avec les deux clés publiques qu'elle a entendues ?
- Le client est-il sûr que la clé reçue est bien celle du serveur ? Qu'est-ce qui le lui prouve ?
- Quand le client envoie deux fois `MDP_SET`, qu'observe-t-on sur les nombres envoyés ? Qu'est-ce que cela apprend à quelqu'un qui écoute ?
- Où a-t-on déjà un système avec un élément que tout le monde connaît et un autre gardé secret : un cadenas, une boîte aux lettres, une adresse de site avec cadenas dans le navigateur ?

### À essayer

- Changer le mot de passe (10 caractères au plus) et vérifier avec le bouton B que le serveur rend bien le nouveau.
- Faire écrire dans la console du client le mot de passe chiffré avant l'envoi, appuyer deux fois sur A et comparer les deux suites de nombres.
- Utiliser l'échange pour protéger un autre message : un code de casier de quatre chiffres, ou une courte phrase pour un ami.

Les programmes Arduino de la page sont déjà compilés et fixés sur le groupe 0 : pour changer le groupe ou le mot de passe en Arduino, il faut recompiler le croquis sur l'ordinateur, avec l'[Arduino IDE](https://wiki.steami.cc/docs/software/arduino/outils/arduino-ide). En blocs et en MicroPython, la modification se fait directement dans le programme.

:::info[Notes pour l'enseignant·e]

- Les programmes utilisent le groupe 0. Avec plusieurs équipes dans la salle, attribuer un numéro de groupe par équipe avant la séance. Les programmes Arduino de la page sont précompilés sur le groupe 0 : les équipes Arduino doivent recompiler avec un groupe d'équipe.
- Pas de programme de départ pour l'échange de clés (étape 2) : les exercices du livret sont des squelettes vides. Montrer les corrections seulement après un essai des élèves.
- Cette fiche a été essayée avec deux cartes. L'essai avec toute une salle, avec au moins six cartes qui émettent en même temps, n'a pas encore été fait : plusieurs équipes dans la même salle partagent la radio, et les échanges peuvent durer plus longtemps que ceux décrits ici. Ne pas promettre de durée pour une classe entière.
- Valeurs vérifiées sur cartes : chaque carte reçoit la clé publique de l'autre, avec un `n` différent d'une carte à l'autre ; `MDP_SET` et `MDP_GET`, chiffrés, sont déchiffrés par le serveur ; le client fait défiler `MDP SAUVEGARDE` puis `saucisse` ; une carte qui écoute ne voit passer que des nombres. Un serveur Arduino fonctionne avec un client MicroPython. Les autres réponses de cette fiche découlent du code.
- Écart au livret : le livret génère des clés avec des nombres premiers de 16 bits. Le message `MDP_SET` du livret, avec son nom et son mot de passe chiffrés, dépasse alors 160 octets, au-delà de la limite de 128 octets fixée pour la radio de la STeaMi (plus un message est long, plus l'envoi prend de secondes). Le kit prend 8 bits : chaque lettre chiffrée tient dans 6 octets au plus, et les messages restent sous 128 octets avec un mot de passe de 10 caractères au plus.
- Écart au livret : le livret relit la clé reçue en exécutant du texte (`exec`). Ce portage utilise « convertir le texte en clé », qui refuse tout ce qui n'est pas une clé. C'est la leçon des fiches sur l'injection de code, appliquée ici. Le livret met d'ailleurs en garde contre l'exécution de code reçu.
- Écart au livret : les boutons ne font rien tant que la clé du serveur n'est pas arrivée. Le livret planterait à cet endroit.
- Piste de discussion : avec un `n` de 16 bits au plus, un ordinateur retrouve les deux nombres premiers en une fraction de seconde, ce qui donne la clé privée. Le RSA du kit est une maquette pour comprendre la méthode. Les clés utilisées sur Internet ont plusieurs milliers de bits.
- Piste de discussion : chaque caractère est chiffré seul, donc la même lettre donne toujours le même nombre. Une personne qui écoute peut compter les nombres les plus fréquents, comme pour le chiffre de César.
- Piste de discussion : la clé publique peut circuler librement, mais rien ne prouve à qui elle appartient. C'est le sujet de la fiche [Usurper l'identité du serveur avec un faux certificat](/ressources/inovmicro-exao/c14-faux-certificat).
- Réponses à « Pour réfléchir » :
  - La clé publique ne sert qu'à chiffrer : sans la clé privée, impossible de retrouver le message.
  - Chiffrer le nom évite qu'on voie quelle action est demandée (stocker ou récupérer), et pas seulement la valeur.
  - Elle peut chiffrer pour le serveur, mais pas lire ce qui est chiffré pour lui. Elle voit des nombres.
  - Non : rien ne le prouve dans cette fiche. C'est la faille que la fiche suivante exploite.
  - Les mêmes nombres reviennent à l'identique : celui qui écoute reconnaît une répétition sans lire le mot de passe.
  - Cadenas ouvert, boîte aux lettres, cadenas du navigateur pour les sites en `https`.
- Réponses à « À essayer » : le nouveau mot de passe revient avec le bouton B ; les deux suites de nombres sont identiques ; pour le code de casier ou la phrase, remplacer la valeur du mot de passe, de 10 caractères au plus.
- Un envoi bloque la carte de 1,6 à 3 s, et jusqu'à 3 s de plus si d'autres cartes émettent. Les programmes testent « a été appuyé » : inviter à appuyer une seule fois et à patienter.
- Pour recompiler en Arduino, la bibliothèque STeaMi doit être en version 0.75.0 ou plus récente (fonction de défilement du texte).
- Le simulateur ne simule pas plusieurs cartes. Cette séance demande deux vraies cartes.
- Les cartes dont la puce n'a que 256 Kio de mémoire flash ne peuvent pas recevoir MicroPython, donc ni les programmes en blocs ni ceux en MicroPython.

:::

---

## Aller plus loin

### Pour comprendre

- **[Chiffrement asymétrique (Wikipédia)](https://fr.wikipedia.org/wiki/Cryptographie_asym%C3%A9trique)** : le principe des deux clés.
- **[Chiffrement RSA (Wikipédia)](https://fr.wikipedia.org/wiki/Chiffrement_RSA)** : la méthode utilisée dans la fiche, avec ses mathématiques.
- **[Cryptographie (Wikipédia)](https://fr.wikipedia.org/wiki/Cryptographie)** : l'art de protéger un message, des chiffres antiques aux clés publiques.

### Pour s'inspirer

- **[Usurper l'identité du serveur avec un faux certificat](/ressources/inovmicro-exao/c14-faux-certificat)** : la faille de cet échange de clés, jouée avec une carte malveillante.
- **[Chiffrer un message avec le chiffre de César](/ressources/inovmicro-exao/c06-chiffrement-cesar)** : le chiffrement à clé unique, que RSA remplace ici.
- **[Écouter une conversation radio](/ressources/inovmicro-exao/c05-ecoute)** : une carte qui écoute le même échange en clair.
- **[Comprendre l'injection de code](/ressources/inovmicro-exao/c11-injection-de-code)** : pourquoi relire une clé sans exécuter de texte.
- **[Cybermalveillance.gouv.fr](https://www.cybermalveillance.gouv.fr/)** : conseils publics pour se protéger en ligne.

---

_Cette fiche fait partie du projet [I-Novmicro #2 : Action EXAO](/projets/inovmicro-exao). Informations basées sur la [documentation officielle STeaMi](https://wiki.steami.cc/)._

_Adapté du livret *Kit cybersécurité* de Vittascience (A. Escriva, P. Flores), licence [CC BY-NC-SA](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.fr), disponible sur [le site de Vittascience](https://fr.vittascience.com/). Modifications : messages radio de la STeaMi avec un groupe radio, écran rond de la carte, clés RSA à 8 bits au lieu de 16, clé reçue relue avec « convertir le texte en clé » au lieu de l'exécution de texte, boutons inactifs avant l'arrivée de la clé du serveur, versions MicroPython et Arduino des programmes, programmes de départ en blocs et en MicroPython._
