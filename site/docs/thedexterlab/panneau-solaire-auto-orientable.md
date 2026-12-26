---
id: panneau-solaire-auto-orientable
title: Construire un panneau solaire auto-orientable
sidebar_label: "Construire un panneau solaire auto-orientable"
sidebar_position: 7
---

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2rem', marginBottom: '1.5rem'}}>

<div style={{flex: 1}}>

# Construire un panneau solaire auto-orientable

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Physique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--info">STM32 IoT Node</span>
  <span className="badge badge--info">LDR</span>
  <span className="badge badge--info">Servomoteur</span>
  <span className="badge badge--secondary">MakeCode</span>
</div>

| Projet | Durée | Difficulté | Âge |
|---|---|---|---|
| The Dexter Lab | 4-6 heures | Avancé | 13-18 ans |

**Problématique :** Comment maximiser l'apport en énergie solaire ?

## Matériel

- 1 carte programmable "STM32 IoT Node Board"
- 2 cellules photoélectriques (LDR)
- 2 résistances de 10 kΩ
- 1 breadboard
- Des câbles de connexion
- 1 câble USB - micro B

<PdfLink href="/pdf/thedexterlab/PR7-TDL_Feuille_Travail_Vierge_A3.pdf">Télécharger la feuille de travail</PdfLink>

</div>

<img src="/img/ressources/thedexterlab/panneau-solaire-auto-orientable/icone.png" alt="Panneau solaire auto-orientable" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

:::info
Un panneau solaire fonctionne en convertissant l'énergie solaire en électricité. Il est composé de cellules photovoltaïques qui capturent la lumière du soleil et la convertissent en électricité à l'aide d'un processus appelé effet photovoltaïque. L'électricité produite par les cellules est ensuite envoyée à un onduleur, qui la convertit en courant alternatif utilisable pour alimenter les appareils. Les panneaux solaires sont durables et produisent une énergie propre : on les considère comme une forme importante d'énergie renouvelable.
:::

:::info[Une version avec la carte STeaMi]
La page [Panneau orienté](https://wiki.steami.cc/docs/software/pour-la-classe/exao/panneau-oriente) du wiki STeaMi reprend cette idée avec la carte STeaMi : montage, programme prêt à lancer et exploitation des mesures. Les mesures données en exemple y sont simulées.
:::

## Déroulé de l'activité

L'objectif principal de ce protocole est de maximiser la production d'énergie solaire en suivant la trajectoire du soleil tout au long de la journée. Pour y parvenir, on propose aux élèves de développer un système à servomoteur qui garde un panneau photovoltaïque toujours orienté face au soleil. On peut ainsi exploiter au mieux l'énergie solaire disponible.

Pour atteindre cet objectif, on mesure la quantité de lumière qui tombe sur le panneau solaire à différents moments de la journée. Ces mesures servent à contrôler le mouvement du panneau solaire, si nécessaire, pour maximiser la production d'énergie. Les élèves pourront installer des capteurs pour surveiller les conditions météorologiques, afin de prévoir les variations de la lumière solaire et d'adapter en conséquence la position du panneau photovoltaïque.

Grâce à cette activité, les élèves pourront apprendre plusieurs concepts de physique, comme la lumière et les transformations d'énergie, tout en développant leurs compétences en programmation (comprendre comment utiliser une carte électronique, des capteurs, programmer par blocs et comprendre un système technique). Ils exploreront également les enjeux liés aux énergies renouvelables et formuleront des hypothèses fondées sur une démarche scientifique structurée.

<figure style={{margin: '1rem auto', textAlign: 'center'}}>
  <img src="/img/ressources/thedexterlab/panneau-solaire-auto-orientable/DATA7_TDL.webp" alt="Schéma synthétique du protocole" style={{maxWidth: '100%', height: 'auto', margin: '0 auto'}} />
  <figcaption style={{margin: 0}}>Schéma synthétique du protocole</figcaption>
</figure>

## Compétences mobilisées

Ce protocole mobilise plusieurs disciplines scolaires, notamment :

- La physique : pour comprendre les principes scientifiques sous-jacents à la mesure de l'intensité lumineuse et à l'orientation d'un panneau solaire, ainsi que les principes de base de la programmation d'un servomoteur.
- Les sciences de l'ingénieur : pour concevoir et réaliser des prototypes, des circuits et des supports d'impression 3D pour les capteurs et les actionneurs, et intégrer différentes parties du système.
- L'informatique : pour écrire du code pour contrôler les capteurs et les actionneurs, créer des programmes pour collecter et afficher des données, et intégrer différentes parties du système.

Ce protocole peut être adapté à différents niveaux scolaires, de la fin du collège au lycée. Il peut être utilisé dans le cadre de projets de physique, de sciences de l'ingénieur ou de technologie.

## Étape 1 : Collecter des données

### Orientation

Les panneaux solaires sont généralement montés sur les toits et orientés autant que possible vers le sud. Dans l'hémisphère nord, le soleil étant incliné au sud (l'angle d'inclinaison vers le sud est lié à la latitude, plus on va vers le nord, plus le soleil sera bas dans le ciel) avec une trajectoire d'Est en Ouest, c'est l'orientation qui permet de maximiser la quantité de soleil reçu et donc de fournir le plus d'électricité. Malgré cela, il est possible d'améliorer le rendement du panneau solaire en l'orientant toujours dans la direction du soleil.

L'objectif de cette phase est donc d'identifier une mesure d'ensoleillement avec un capteur adapté et de définir une procédure pour sa mise en œuvre avec un microcontrôleur.

### Conceptualisation

Le paramètre à étudier est lié à l'ensoleillement. Il faut mesurer la quantité de lumière arrivant sur le panneau solaire. Il existe de nombreux capteurs de lumière tels que le luxmètre, le pyranomètre ou encore la photodiode. Pour cette expérience, le choix de la LDR (light dependent resistor) est suffisant car elle est très bon marché et simple à utiliser.

:::info
Pour aller plus loin :

1. Un **luxmètre**, aussi appelé mètre de lumière, est un instrument de mesure de la luminosité qui permet d'évaluer la quantité de lumière qui atteint une surface donnée. Il est utilisé pour mesurer l'intensité lumineuse de différentes sources de lumière, que ce soit pour les lampes, les écrans d'ordinateur ou même pour les panneaux solaires. Les professionnels de l'éclairage, les ingénieurs et les scientifiques qui travaillent avec la lumière et la luminosité y trouvent un outil très utile.
2. Une **photodiode** est un composant électronique semi-conducteur qui convertit la lumière en courant électrique. Elle est utilisée dans de nombreuses applications, notamment comme capteur de lumière pour détecter et mesurer la lumière, ou comme détecteur de rayonnement électromagnétique dans les télécommunications.
3. Un **pyranomètre** est un instrument de mesure de la radiation solaire globale. Il mesure la quantité totale de rayonnement solaire direct et diffus, généralement exprimée en watts par mètre carré (W/m²). Les pyranomètres sont utilisés pour mesurer l'énergie solaire disponible pour les panneaux solaires et pour les études météorologiques.
:::

La photorésistance (également appelée LDR ou cellule photoélectrique) est un composant électronique dont la résistance varie en fonction de la quantité de lumière incidente : plus elle est éclairée, plus sa résistance baisse.

Ainsi, en utilisant la loi d'Ohm et le principe du pont diviseur de tension, il est possible d'avoir un circuit électronique simple (uniquement une LDR et des résistances) dont la tension de sortie est proportionnelle à la quantité de lumière reçue. En lisant cette tension sur une entrée analogique d'un microcontrôleur, il est possible d'automatiser la relève des mesures de luminosité qui seront utiles pour déterminer l'orientation optimale de notre panneau solaire.

### Investigation

Cette étape peut être réalisée à l'aide d'un capteur de lumière de base facilement programmable sur une carte STM32. On y apprend à lire facilement le capteur et à afficher sa valeur.

| DARK | NATURAL LIGHT |
|---|---|
| LDR left = 1 | LDR left = 44 |
| LDR left = 1 | LDR left = 42 |
| LDR left = 0 | LDR left = 43 |
| LDR left = 0 | LDR left = 43 |
| LDR left = 1 | LDR left = 43 |

Une LDR est une résistance qui varie en fonction de la quantité de lumière reçue. Dans notre cas, elle permet d'optimiser l'éclairage en fonction de sa valeur.

**Câblage :** la manière la plus simple de mesurer un capteur résistif est d'utiliser un diviseur de tension avec une résistance fixe choisie. Avec une lecture analogique de la tension sur le point entre la résistance choisie et la LDR, on peut déterminer l'intensité lumineuse, car la tension dépend du rapport entre les résistances (fixe et LDR). La résistance de la LDR diminue lorsque l'intensité lumineuse augmente : la tension lue sur la broche analogique augmente donc directement avec l'intensité lumineuse.

- À mesure que l'intensité lumineuse augmente, la résistance d'une LDR diminue. Les valeurs typiques varient entre quelques centaines d'ohms (en plein soleil) et quelques centaines de kilo Ohms (dans l'obscurité totale).
- Bien que la résistance diminue avec l'intensité lumineuse, la disposition (GND - résistance - LDR - 5V) que nous avons choisie et la lecture analogique au point entre la résistance et la LDR sont telles que la valeur donnée par le microcontrôleur augmente avec l'éclairage.
- Une broche d'entrée analogique peut être utilisée pour lire une valeur comprise entre 0 et 1023. Cette valeur est proportionnelle à la tension appliquée à la broche, qui DOIT être comprise entre 0 V et 5 V (par rapport à GND). La valeur numérique ainsi obtenue est une mesure arbitraire correspondant à une tension (0 -> 0 Volt, 1023 -> 5 V), et n'est en aucun cas liée à une unité d'intensité lumineuse (lux, lumen ou candela). Pour la relier à une mesure physique réelle, il faudrait calibrer la mesure avec un instrument de mesure approprié.

**Capacité à mesurer l'intensité lumineuse :** on sait maintenant utiliser un capteur qui indique l'intensité lumineuse (dans une unité arbitraire). Cette mesure est indispensable pour déterminer la position du soleil, donc l'orientation à donner au panneau solaire.

### Débriefing

Grâce à cette étape, on sait maintenant mesurer l'intensité lumineuse. Cet instrument de mesure permet d'étudier un grand nombre de situations afin de mieux comprendre quels paramètres sont liés à l'éclairage ou à la lumière du soleil.

On peut ainsi comparer l'intensité lumineuse de plusieurs sources telles que le soleil, différentes lampes (incandescente, néon, LED, bougie, etc.) et l'intensité lumineuse de différents matériaux, et aussi étudier l'influence de la distance ou de l'inclinaison du capteur par rapport à une source définie.

Les élèves peuvent aussi tester la transparence (ou l'absorption) de différents matériaux et épaisseurs, ou éventuellement concentrer la lumière avec une lentille ou un miroir concave. Les pistes de recherche sont presque illimitées. Elles ne sont pas essentielles au projet, mais elles permettent de se familiariser avec la lumière et de se faire une idée de son intensité.

## Étape 2 : Afficher les données collectées

### Orientation

Maintenant que l'on sait mesurer l'intensité lumineuse, il faut pouvoir associer cette mesure au mouvement du soleil dans le ciel afin de le suivre ! En réalité, c'est nous qui bougeons et non le soleil mais c'est une autre histoire.

**Objectifs d'apprentissage** : identifier une méthode permettant de détecter la variation de l'ensoleillement.

### Conceptualisation

Pour mesurer un changement d'intensité lumineuse, il faut une mesure de "référence". Étant donné la simplicité et le faible coût du capteur LDR, une solution simple consiste à utiliser deux capteurs et à comparer leur valeur respective.

### Investigation

Le soleil se déplace dans le ciel d'est en ouest. La hauteur du soleil varie au cours de la journée et atteint son maximum à midi (heure solaire). Cette hauteur varie également en fonction de la latitude et des saisons. L'intensité lumineuse varie au cours de la journée et évolue au fil du temps, ce qui rend impossible l'établissement d'une intensité de référence fixe. Il est donc beaucoup plus simple de construire un système qui effectue deux mesures et les compare pour détecter le mouvement du soleil.

Avec un dispositif où les deux capteurs pointent dans des directions légèrement différentes (avec une différence de 10°), il est possible de détecter le mouvement du soleil :

- Situation 1 : le soleil est exactement devant le dispositif, l'intensité lumineuse reçue par les deux LDR est identique et le dispositif est bien positionné.
- Situation 2 : le soleil s'est déplacé, les rayons du soleil forment un angle plus proche de 90° pour le LDR2 que pour le LDR1, ce qui correspond à un ensoleillement plus intense. Le système n'est plus correctement positionné et doit tourner (dans le sens des aiguilles d'une montre) afin d'être aligné et de revenir à la situation 1.

Dans la situation 1, vérifier que les deux capteurs donnent presque la même valeur : les LDR ne sont pas des capteurs très précis et, pour un même éclairement, ils peuvent donner des valeurs différentes. Il faut donc les mesurer dans les mêmes conditions et les réajuster numériquement si nécessaire.

**Câblage** : pour effectuer des mesures comparatives, réaliser d'abord le montage sur une breadboard. Le programme de test des mesures de chaque LDR est affiché via le port série.

Grâce au programme, vous devriez pouvoir remplir le tableau suivant :

| Heure | Type de lumière | Position de la lumière | LDR Gauche | LDR Droite | Différence | Observation/Remarque |
|---|---|---|---|---|---|---|
| 01/03/2023 10:56:9 | Lampe | 0° | 1001 | 999 | 2 |  |
| 01/03/2023 10:57:11 | Lampe | 0° | 1003 | 997 | 6 |  |
| 01/03/2023 11:00:13 | Lampe | 5° à Gauche | 1000 | 950 | 50 |  |
| 01/03/2023 11:10:15 | Lampe | 10° à Gauche | 1000 | 920 | 70 |  |

En faisant varier la position de la lumière par rapport aux capteurs, essayez de formuler des hypothèses quant au déplacement du panneau à faire pour se retrouver dans la situation qui produit le plus d'électricité.

Pour affiner votre compréhension des limites du capteur, essayez-le dans des environnements avec des luminosités différentes (dans le noir, dans une salle de classe, en extérieur, etc.). Comment améliorer le capteur pour le rendre moins sensible aux lumières parasites ?

Comment se comporte votre capteur avec d'autres sources lumineuses (lampe de bureau, LED, bougie, etc.) ? Essayez de refaire l'expérience de cette étape avec des sources différentes pour voir si vous arrivez toujours à décider dans quel sens votre panneau devrait bouger.

### Débriefing

Avec deux capteurs, on peut comparer leurs mesures, une étape indispensable pour identifier la position du soleil.

Remarques :

- Les lumières parasites ou même l'éclairage ambiant peuvent altérer les mesures, c'est pourquoi les LDR doivent être enfermées dans un tube (de quelques centimètres de long) qui les protège de la lumière ambiante.
- Il y a toujours de petites différences entre les LDR gauche et droite, car on n'est pas sûr qu'elles soient exactement symétriques, et elles ne sont pas très précises.

## Étape 3 : Commander un servomoteur

### Orientation

**Contexte :** maintenant que l'on sait mesurer la position du soleil ou de la source de lumière, il faut imaginer un système qui tourne en même temps que le soleil pour maximiser la production d'énergie.

**Objectifs d'apprentissage :**

- Découvrir un nouveau composant actif et comment il fonctionne.
- Être capable de contrôler un mouvement, dans ce cas une rotation, en utilisant des données de capteur.

### Conceptualisation

Pour avoir un système d'orientation automatique de panneau solaire opérationnel, il faut comprendre le fonctionnement électromécanique et la programmation d'un moteur servomoteur. La solution utilise un servomoteur (un moteur qui peut déplacer son axe dans une position angulaire déterminée), et cette étape montre donc comment le contrôler.

### Investigation

Pour utiliser le servomoteur, il faut absolument se familiariser avec son fonctionnement. On propose pour cela une activité simple : réaliser un circuit avec le servomoteur et le programmer pour qu'il se positionne à différents angles.

En utilisant le code de l'étape précédente, faire en sorte que le servomoteur s'oriente pour se diriger vers la source de lumière en utilisant le circuit à deux LDR.

### Débriefing

Les élèves sont maintenant capables d'utiliser et de commander un servomoteur, qu'ils utiliseront dans la prochaine étape du système d'orientation d'un panneau solaire. Le servomoteur a été choisi parce qu'il ne nécessite pas d'autres accessoires (alimentation externe, transistor de puissance, relais, etc.) et que son utilisation est très simple.

En couplant le servomoteur avec la détection d'orientation lumineuse, il devient possible d'orienter un dispositif pour qu'il fasse toujours face à la lumière.

## Étape 4 : Réaliser le suiveur solaire

### Orientation

Les étapes précédentes ont montré comment mesurer la lumière du soleil, identifier la position du soleil avec deux mesures et faire tourner un servomoteur en fonction d'une mesure de luminosité. Il reste à assembler ces pièces pour obtenir un panneau solaire qui tourne en synchronisation avec le mouvement apparent du soleil.

### Conceptualisation

Le mouvement du soleil est un mouvement lent, le système d'orientation solaire doit bouger progressivement pour suivre le mouvement. L'utilisation du capteur à deux LDR permet de savoir quand le panneau doit tourner et aussi dans quelle direction.

Comme les LDR sont peu précises, il faut déterminer la valeur seuil à partir de laquelle il devient nécessaire de se réorienter. La détermination de cette valeur est à faire expérimentalement pour s'assurer que l'on ne bouge pas inutilement et aussi que l'on ne soit pas influencé par des parasites externes.

### Investigation

Nous avons créé un support qui inclut des LDR intégrées dans un tube, ainsi qu'un panneau solaire de 4 cm x 4 cm fixé sur un servomoteur. Le support a été créé avec une imprimante 3D.

Notez que les deux cylindres creux ne sont pas exactement perpendiculaires l'un à l'autre. Ils ont un angle de -10 et 10 degrés par rapport à la verticale, pour mieux détecter la différence d'orientation. Nous avons également créé un trou pour une goupille qui passera par une attache pour fixer le panneau solaire au moteur de servomoteur en collant la barre d'écartement.

Voici quelques étapes pour assembler le système :

- Le trou est conçu pour une goupille (une tige filetée avec des écrous de 4 mm de diamètre et 70 mm de longueur).
- Le système que nous proposons ne permet de mouvement que dans un plan azimutal, mais il est possible de changer l'orientation du panneau solaire par rapport à la verticale manuellement, grâce à la tige filetée et aux écrous.

Pour s'assurer de la production du panneau solaire, modifier le programme pour connaître la tension de sortie du panneau solaire.

Remplir le tableau suivant pour voir si la production électrique de votre panneau est bien améliorée avec la mise en œuvre du système d'orientation que vous avez développé :

| Heure | Tension à la sortie (en V) | Intensité en sortie (en A) | Puissance en sortie (en W) | Observation / Commentaire |
|---|---|---|---|---|
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |

Pour comparer, refaites l'expérience sans activer le suivi, que constatez-vous vis-à-vis de l'efficacité du panneau solaire ?

### Débriefing

Cette construction simple donne un système qui s'oriente à chaque instant face au soleil pour optimiser le rendement d'un panneau solaire. Elle a permis aux élèves de faire des mesures relatives, de comparer différentes situations et d'explorer différents concepts physiques tels que la résistance électrique, les diviseurs de tension, la puissance lumineuse et les LDR. Les élèves ont aussi acquis des connaissances sur des concepts algorithmiques de base tels que les entrées (capteurs) / sorties (actionneurs), les boucles et les conditions (si), et développé des compétences en câblage de circuits électriques et en connexion à un microcontrôleur.

Pour poursuivre ce projet et aller plus loin dans l'expérimentation, plusieurs activités sont possibles :

- Proposer des mesures alternatives avec des dispositifs adaptés (tels qu'un luxmètre ou un pyranomètre) pour calibrer la configuration.
- Pour l'instant, le montage ne suit le soleil que dans un seul plan. Pour l'améliorer, on peut ajouter une autre LDR et un servomoteur, ce qui permettrait de déplacer le panneau solaire dans les trois dimensions de l'espace.
- En enregistrant les valeurs des angles des deux servomoteurs dans un tableur, vous pouvez comparer les résultats du système avec les diagrammes solaires azimut/hauteur.
- Un wattmètre connecté au panneau solaire permet aussi d'effectuer des mesures et des calculs d'efficacité, par exemple pour comparer l'efficacité de la configuration avec un panneau solaire fixe sur une journée entière, afin d'estimer la pertinence du montage.

## Programmation

Les fiches techniques de programmation (câblage, code, extensions MakeCode) sont regroupées dans une fiche dédiée : [Programmation : Panneau solaire auto-orientable](/ressources/thedexterlab/programmation/programmation-panneau-solaire-auto-orientable).


---

*Cette fiche fait partie du projet [The Dexter Lab](/projets/the-dexter-lab), financé par le programme Erasmus+. Contenu sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr).*
