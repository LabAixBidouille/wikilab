// Chaque programme à simuler du site, comme un lecteur l'essaie : le déroulé est dans le paquet
// partagé avec le wiki STeaMi, les gestes dans scenarios.mjs.
import { expect, test } from '@playwright/test';
import { essayerDemos } from '@steamicc/docusaurus-steami/essais';
import { blocsSimuler } from './blocs.mjs';
import { SCENARIOS } from './scenarios.mjs';

essayerDemos({
  ...{ test, expect },
  blocs: blocsSimuler(),
  scenarios: SCENARIOS,
  deblocage:
    'Pour débloquer une PR, retirer le mot « simuler » et la consigne du bloc de cette page ' +
    '(TESTING.md, « Simuler un programme »).',
});
