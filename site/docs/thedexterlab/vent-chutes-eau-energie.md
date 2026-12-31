---
id: vent-chutes-eau-energie
title: "Étudier l'énergie du vent et de l'eau"
sidebar_label: "Étudier l'énergie du vent et de l'eau"
sidebar_position: 4
---

<div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2rem', marginBottom: '1.5rem'}}>

<div style={{flex: 1}}>

# Étudier l'énergie du vent et de l'eau

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Physique</span>
  <span className="badge badge--primary">SVT</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--info">LED / moteur</span>
  <span className="badge badge--info">Turbine</span>
</div>

| Projet | Durée | Difficulté | Âge |
|---|---|---|---|
| The Dexter Lab | 2-3 heures | Débutant | 10-14 ans |

**Problématique :** Comment pouvons-nous récolter de l'énergie pour produire de l'électricité à partir de sources renouvelables ?

## Matériel

- LED
- Moteur
- Pile
- Matériel pour construire une manivelle pour le moteur (papier, tiges en bois…)

*Optionnel : accès à une imprimante 3D pour imprimer une turbine*

<PdfLink href="https://makecode.steami.cc/docs/static/thedexterlab/TDL_PR04_Vent_Eau_FR_STeaMi.pdf">Télécharger la fiche STeaMi en PDF</PdfLink>

</div>

<img src="/img/ressources/thedexterlab/vent-chutes-eau-energie/icone.png" alt="Énergie du vent et de l'eau" style={{width: '225px', height: '225px', objectFit: 'contain', flexShrink: 0}} />

</div>

---

:::info
L'énergie contenue dans le vent et les chutes d'eau peut être convertie en énergie électrique utilisable pour alimenter les foyers et les entreprises. Les éoliennes sont utilisées pour capter l'énergie du vent, tandis que les centrales hydroélectriques utilisent l'énergie potentielle des chutes d'eau pour produire de l'électricité. Cette forme d'énergie qui utilise des phénomènes naturels est appelée énergie renouvelable. Elle est considérée comme une alternative plus durable aux sources d'énergies carbonées telles que le pétrole et le charbon. Mettre au point des technologies plus efficaces pour capter, transformer et utiliser ces formes d'énergie compte beaucoup dans le passage à une économie à faible émission de carbone.
:::

:::info[Une version avec la carte STeaMi]
Le PDF de cette fiche est sa version pour la carte **STeaMi** : déroulé pour l'enseignant·e, programmes MakeCode, repères scientifiques et feuille à imprimer pour l'élève. Le texte de cette page est celui de la fiche d'origine, écrite pour la carte STM32 IoT Node.
:::

## Déroulé de l'activité

Dans ce protocole, on fabrique un appareil simple en connectant différents composants, pour comprendre la notion physique d'énergie, ses formes et la façon dont elle peut passer d'une forme à une autre.

Dans ce cas particulier, la question scientifique étudiée est la suivante : "Le vent et les chutes d'eau ont-ils de l'énergie ?". On construit un dispositif simple avec une turbine éolienne et un petit moteur connecté à une LED. Les élèves apprennent qu'à l'aide d'une turbine et d'un moteur, utilisé comme générateur, on capte l'énergie de la lumière du vent ou des chutes d'eau et on la transforme en électricité, qui alimente ensuite la LED. L'expérience démontre ainsi que le vent et les chutes d'eau transportent de l'énergie, que l'on peut utiliser de différentes manières. Ce sera l'occasion de discuter et de réfléchir aux défis du développement durable (en particulier l'objectif de développement durable n° 7, ou ODD 7) liés aux sources d'énergies durables et propres.

Un protocole TheDexterLab aborde des questions similaires à celui-ci autour des transformations de l'énergie. Il est disponible dans les ressources du projet et il est intitulé "La lumière a-t-elle de l'énergie ?". Ces deux protocoles peuvent venir nourrir une séquence pédagogique autour des énergies renouvelables.

<figure style={{margin: '1rem auto', textAlign: 'center'}}>
  <img src="/img/ressources/thedexterlab/vent-chutes-eau-energie/DATA4_TDL.webp" alt="Schéma synthétique du protocole" style={{maxWidth: '100%', height: 'auto', margin: '0 auto'}} />
  <figcaption style={{margin: 0}}>Schéma synthétique du protocole</figcaption>
</figure>

## Compétences mobilisées

Ce projet peut être relié à plusieurs compétences du programme scolaire, telles que :

- En sciences physiques : l'énergie (formes et transferts), les circuits électriques simples, les sources d'énergie renouvelables
- En sciences de la nature : les interactions avec le milieu physique et chimique, la production et l'utilisation d'énergie
- En technologie : la compréhension et l'utilisation de dispositifs technologiques, la résolution de problèmes technologiques

Comme pour l'ensemble des ressources TheDexterLab, les compétences abordées peuvent être adaptées par l'enseignant en fonction de la discipline, du niveau scolaire des élèves et des objectifs d'apprentissage spécifiques.

## Étape 1 : Collecter des données

### Orientation

Pour démontrer que le vent ou les chutes d'eau ont de l'énergie, il faut d'abord trouver un moyen de collecter cette énergie, puis de la transférer pour alimenter un dispositif connu qui nécessite de l'énergie pour fonctionner. Le dispositif retenu est une LED, car ce composant est peu coûteux, facile à trouver et simple à utiliser.

### Conceptualisation

Une pile ou une batterie sont des dispositifs de stockage d'électricité qui vont se comporter comme une source d'énergie quand on les connecte à un circuit. Par exemple si l'on connecte une batterie à un moteur (par exemple de jouet), celui-ci se met immédiatement à tourner. L'énergie électrique contenue dans la batterie a été transformée en énergie mécanique par le moteur. À l'inverse, si on fait tourner un moteur "manuellement", au lieu de consommer l'énergie électrique, il va en produire. Dans ce cas, en faisant tourner l'axe du moteur, on lui donne de l'énergie cinétique qui est transformée en électricité. La manière la plus simple de le faire est de fixer une manivelle ou une roue sur l'axe du moteur. En le connectant correctement, on peut alors allumer une LED. Si l'on ne fait pas tourner le moteur, la LED est éteinte. Lorsque le moteur sera actionné lentement la LED s'allumera faiblement. De même, si la manivelle est activée rapidement, la LED s'éclaire vivement.

On peut donc raisonner de la même manière en remplaçant la manivelle par une hélice. S'il est possible de faire tourner l'axe du moteur avec ces hélices avec du vent ou de l'eau, il sera possible de produire de l'énergie. C'est ce que l'on fait avec une **turbine**.

### Investigation

Commencer par se familiariser ou jouer avec les composants simples : des LED, moteurs, piles et fils. Créer d'abord un circuit simple, par exemple pile + moteur ou pile + résistance + LED.

Connecter ensuite un moteur et une LED, sans pile. Il s'agit de les connecter correctement pour que le moteur serve de générateur d'électricité et allume la LED. D'abord, avec des bâtonnets de bois, **construire une manivelle et la fixer à l'axe du moteur**. Construire ensuite une turbine d'éolienne. Pour avoir une maquette d'éolienne réaliste, vous pouvez utiliser une imprimante 3D avec un modèle disponible en ligne (par exemple : Wind Turbine by me2space sur Thingiverse).

Si vous ne disposez pas d'une imprimante 3D, vous pouvez aussi faire une maquette avec du carton en vous inspirant de tutoriels vidéo disponibles en ligne.

L'éolienne simple est prête à être testée pour voir ce qui se passe. Y a-t-il assez de vent pour faire tourner la turbine et le moteur ? La LED s'allume-t-elle ? On peut étudier ce qui se passe à l'extérieur par temps venteux. Si vous êtes en intérieur, le vent peut facilement être simulé avec un ventilateur de table.

Les mêmes principes s'appliquent lorsque c'est un courant d'eau qui fait tourner la turbine au lieu du vent. On peut réaliser des expériences similaires avec un jet d'eau du robinet, dans la cuisine ou la salle de bains. C'est à vous de décider ce qui est le plus amusant à essayer ! Dans la suite, pour simplifier, la fiche se concentre sur le vent.

### Débriefing

Dans cette phase, les élèves ont abordé les sujets suivants :

- Comprendre comment collecter de l'énergie à partir de sources renouvelables telles que le vent ou l'eau.
- Comprendre comment utiliser un moteur comme générateur en le faisant tourner à l'aide d'une manivelle ou d'une turbine.
- Connecter correctement un moteur et une LED pour que le moteur allume la LED.
- Construire une turbine simple à l'aide d'une imprimante 3D ou de matériaux simples tels que du papier, du carton, des tiges en bois, etc.
- Comprendre comment tester l'éolienne et les turbines, et étudier ce qui se passe dans différentes conditions de vent ou de courant d'eau.

## Étape 2 : Afficher les données collectées

### Orientation

À l'étape précédente, on a construit un générateur d'énergie éolienne simple avec une turbine, un moteur comme générateur et une LED, afin de démontrer que le vent transporte de l'énergie. Dans cette étape, on étudie ce qui se passe dans différentes conditions de vent. On peut aussi essayer de construire des turbines de différentes tailles et voir ce qui se passe dans les mêmes conditions de vent.

### Conceptualisation

L'objectif est de voir ce qui se passe dans différentes conditions de vent tout au long de la journée, par exemple le matin, à midi ou l'après-midi, lors d'une journée venteuse par rapport à une journée normale.

### Investigation

À ce stade, décider quand mener l'enquête, par exemple toutes les 3 heures à partir de 9 heures du matin. Créer ensuite un tableau de trois colonnes :

| Heure | Conditions de vent | Observations/Commentaires |
|---|---|---|
|  |  |  |
|  |  |  |
|  |  |  |

Voici un exemple :

| Heure | Conditions de vent | Observations/Commentaires |
|---|---|---|
| 9h00 | Vent fort | L'éolienne tourne rapidement et la LED est brillante |
| 12h00 | Vent modéré | L'éolienne tourne plus lentement et la LED brille plus faiblement |
| 15h00 | Pas de vent | L'éolienne ne tourne pas et la LED est éteinte |

Si les conditions de vent de la région sont moins favorables, on peut essayer de construire des turbines de petit, de moyen et de grand diamètre et refaire l'enquête. Les fixer une par une sur l'axe et noter les observations pour des conditions de vent relativement identiques. Voici un exemple :

- Vent faible ou léger : la petite turbine tourne... et la LED est...
- Vent faible ou léger : la turbine moyenne tourne... et la LED est...
- Vent faible ou léger : la grande turbine tourne... et la LED est...

### Débriefing

Dans cette étape, les élèves ont appris à tester l'éolienne et les turbines dans différentes conditions de vent ou de courant d'eau. Ils ont mis en place une méthode pour collecter des données, afin de mieux comprendre les phénomènes étudiés et d'en tirer des conclusions, et ont appris à organiser et enregistrer ces données dans un tableau. Ils ont aussi compris l'importance de mener une enquête qualitative pour essayer de répondre à une question de recherche précise.

## Étape 3 : Analyser les données

### Orientation

À l'étape précédente, on a rempli un tableau d'observations : ce sont les données. Il s'agit d'en tirer des enseignements en essayant de répondre aux questions suivantes : les conditions de vent changent-elles au cours de la journée ? Cela affecte-t-il la quantité d'énergie que nous pouvons obtenir ? La taille de l'éolienne est-elle importante ?

### Conceptualisation

L'analyse est qualitative : elle ne donne qu'une réponse approximative à une question de recherche. Pour des réponses plus précises, il faut collecter des données quantitatives et les analyser. Ce peut être l'objectif d'un projet de suivi qui essaie de mesurer et d'enregistrer, par exemple, la vitesse de rotation de l'éolienne, ou l'intensité du vent avec un anémomètre et la tension en sortie de la turbine avec un multimètre.

### Investigation

Passer en revue le tableau d'observations, par jour ou par taille d'éolienne, puis, pour chaque cas, essayer de répondre par oui/non/peut-être aux questions :

- Les conditions de vent changent-elles au cours de la journée ?
- Cela affecte-t-il la quantité d'énergie que nous pouvons obtenir ?
- La taille de l'éolienne a-t-elle de l'importance ?

Enfin, écrire les conclusions et en discuter en classe, et réfléchir aussi à l'ensemble du processus, du début à la fin du projet. La discussion peut alors porter sur les énergies renouvelables/vertes, telles que l'énergie solaire, éolienne ou hydraulique, et sur divers sujets connexes qui posent des défis à la société, comme la production, le stockage et la consommation d'énergie, la durabilité et l'utilisation de sources renouvelables.

### Débriefing

Dans cette phase, les élèves ont appris à tirer des conclusions des données collectées en répondant à des questions sur les observations. Ils ont aussi appris à discuter en classe de manière construite à partir de ces observations, pour aborder des sujets connexes tels que les énergies renouvelables et les défis qu'elles posent à la société.

---

*Cette fiche fait partie du projet [The Dexter Lab](/projets/the-dexter-lab), financé par le programme Erasmus+. Contenu sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr).*
