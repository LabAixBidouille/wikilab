---
id: ecouteur-radio
title: Écouteur radio du kit cybersécurité
sidebar_label: 'Écouteur radio'
sidebar_position: 21
---

# Écouteur radio

<div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
  <span className="badge badge--primary">Informatique</span>
  <span className="badge badge--primary">Technologie</span>
  <span className="badge badge--primary">Sciences</span>
  <span className="badge badge--info">STeaMi</span>
  <span className="badge badge--info">Radio</span>
  <span className="badge badge--info">Cybersécurité</span>
</div>

Cet outil observe en direct les messages radio échangés entre les cartes STeaMi du [kit cybersécurité](/ressources/inovmicro-exao/c00-kit-cybersecurite), tous groupes confondus. Il montre ce qui circule réellement dans l'air, sans rien émettre, sans rien interpréter et sans rien déchiffrer. Les autres appareils Bluetooth présents dans la salle sont ignorés.

## Mode d'emploi

- **Avec une carte STeaMi sonde en USB** : brancher une carte supplémentaire dans Chrome ou Edge, puis cliquer sur **Écouter avec une carte USB** (sonde MicroPython exécutée en mémoire sans effacer la carte, ou sonde Arduino précompilée installée sur la carte).
- **En classe** : laisser le filtre sur **tous** au vidéoprojecteur (mode **Grand écran**) pour voir l'ensemble des échanges, ou choisir un numéro de groupe sur un poste élève pour suivre une équipe. Le filtre ne cache rien à la radio : le compteur des messages masqués rappelle que le groupe ne protège pas la confidentialité.
- **Sans carte sonde** : une application d'analyse Bluetooth sur téléphone, comme nRF Connect, montre les mêmes annonces brutes. L'écoute par le navigateur seul (Web Bluetooth) n'est pas proposée pour l'instant : ce scan est encore expérimental dans Chrome, et il a échoué aux essais.
- **Version minimale pour la sonde** : la sonde MicroPython demande un firmware STeaMi **v0.72.0** ou plus récent (`Radio.sniff`). Si la carte utilise un firmware plus ancien, l'écouteur le signale et propose de mettre à jour le firmware ou d'utiliser la sonde Arduino précompilée.

<EcouteurRadio />

:::info[Cadre d'utilisation]
L'écoute se pratique uniquement sur les cartes de la séance, dans un cadre pédagogique. Intercepter des correspondances électroniques qui ne vous sont pas destinées est une infraction (article 226-15 du Code pénal). Aucune donnée n'est envoyée hors de cette page ; l'historique vit uniquement en mémoire jusqu'à sa fermeture ou son téléchargement explicite (CSV ou JSON).
:::

---

## Liens utiles

- **[Kit cybersécurité avec la STeaMi](/ressources/inovmicro-exao/c00-kit-cybersecurite)** : présentation et index complet des fiches.
- **[Écouter une conversation radio (c05)](/ressources/inovmicro-exao/c05-ecoute)** : séance consacrée à l'écoute passive (carte malveillante, écouteur radio et téléphone).
