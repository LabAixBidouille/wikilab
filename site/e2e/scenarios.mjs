// Ce que le lecteur fait dans chaque démo du bouton « Simuler », et l'effet attendu. Un scénario par
// programme, sous l'identifiant du sample (`<page>/<exemple>`), ou sous celui du bloc
// (`inovmicro-exao/….md#<rang>`) pour un programme écrit dans la page. Un bloc `simuler` sans
// scénario fait échouer le contrôle.
//
//   avant({ page })          dès que la carte a le clavier, pendant le chargement (facultatif)
//   jouer({ page, carte })   le programme est en marche
//   finit: true              le programme se termine seul, pendant ou après jouer (facultatif)
//
// carte : creerCarte(), dans @steamicc/docusaurus-steami (src/essais/index.mjs).
import { expect } from '@playwright/test';

const led = (carte, couleur) => expect(carte.led).toHaveAttribute('data-couleur', couleur);

export const SCENARIOS = {
  // Tenir A allume la LED, relâcher l'éteint.
  'inovmicro/i03-boutons': {
    async jouer({ page, carte }) {
      await led(carte, 'eteinte');
      await carte.bouton('Bouton A').hover();
      await page.mouse.down();
      await led(carte, 'rouge');
      await page.mouse.up();
      await led(carte, 'eteinte');
    },
  },
};
