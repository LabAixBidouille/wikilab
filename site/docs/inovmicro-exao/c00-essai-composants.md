---
id: c00-essai-composants
title: Essai des composants du kit
sidebar_label: 'Essai des composants du kit'
draft: true
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import EssayerExemple from '@site/src/components/EssayerExemple';

# Essai des composants du kit

Cette page brouillon sert à vérifier, sur un même programme du kit cybersécurité, tous les composants repris de la documentation STeaMi. Elle n'apparaît qu'en développement (`npm start`) et sera retirée quand la première fiche du kit la remplacera.

## Les blocs

<Blocs sample="kit-cyber/ch03-premier-programme" alt="Blocs du premier programme du kit cybersécurité" />

## Le programme MicroPython

```python file=.external/micropython-steami-sample/examples/kit-cyber/ch03-premier-programme/main.py

```

## Selon la version de la carte

<ReleaseTabs>
  <Release releases="v1a v1b">

Sur une V1a ou une V1b, le programme se transfère par le bouton « Essayer sur la carte » ci-dessus.

  </Release>
  <Release releases="v1c">

Sur une V1c, le même programme s'exécute sans modification.

  </Release>
</ReleaseTabs>

## Le programme Arduino

```cpp file=.external/arduino-steami-sample/examples/kit-cyber/ch03-premier-programme/ch03-premier-programme.ino

```

<EssayerExemple id="kit-cyber/ch03-premier-programme" source="sample" />

---

_Cette page fait partie du projet [I-Novmicro #2 : Action EXAO](/projets/inovmicro-exao), sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr). Programmes adaptés du livret du kit cybersécurité Vittascience, sous licence [CC BY-NC-SA](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.fr)._
