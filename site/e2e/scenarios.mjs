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

const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const led = (carte, couleur) => expect(carte.led).toHaveAttribute('data-couleur', couleur);

/** L'écran change après cette action. */
async function change(carte, action) {
  await carte.dessine();
  const avant = await carte.image();
  await action();
  await expect.poll(carte.image).not.toBe(avant);
}

/** Un appui de la durée d'un doigt : le programme ne lit les boutons que de temps en temps. */
const appuyer = (carte, name) => carte.bouton(name).click({ delay: 100 });

const regler = (carte, name, valeur) =>
  carte.cadre.getByRole('slider', { name, exact: true }).fill(valeur);

export const SCENARIOS = {
  'inovmicro/i01-led': {
    async jouer({ carte }) {
      await led(carte, 'bleue');
      await led(carte, 'eteinte');
      await led(carte, 'bleue');
    },
  },

  // Tenir A allume la LED, relâcher l'éteint.
  'inovmicro/i03-boutons': {
    async jouer({ page, carte }) {
      await expect(carte.led).toHaveAttribute('data-couleur', 'eteinte');
      await carte.bouton('Bouton A').hover();
      await page.mouse.down();
      await expect(carte.led).toHaveAttribute('data-couleur', 'rouge');
      await page.mouse.up();
      await expect(carte.led).toHaveAttribute('data-couleur', 'eteinte');
    },
  },

  'inovmicro/i06-code-morse': {
    async jouer({ carte }) {
      await expect(carte.texte).toContainText('Émetteur Morse prêt');
      await carte.bouton('Activer le son').click();
      await appuyer(carte, 'Bouton A');
      await appuyer(carte, 'Bouton B');
      await expect(carte.texte).toContainText('.-');
    },
  },

  'inovmicro/i07-musique': {
    async jouer({ carte }) {
      await carte.bouton('Activer le son').click();
      await expect(carte.bouton('Couper le son')).toBeVisible();
    },
  },

  'inovmicro/i08-theremine-ecran': {
    async jouer({ carte }) {
      await change(carte, () => regler(carte, 'Distance', '100'));
      await change(carte, () => regler(carte, 'Distance', '400'));
    },
  },

  'inovmicro/i09-inclinaison': {
    async jouer({ carte }) {
      await change(carte, () => regler(carte, 'Inclinaison gauche / droite', '60'));
      await change(carte, () => carte.bouton('Retourner').click());
    },
  },

  'inovmicro/i10-texte-ecran': { finit: true, jouer: ({ carte }) => carte.dessine() },

  // Le curseur à 5 °C change l'écran.
  'inovmicro/i11-thermometre': {
    async jouer({ carte }) {
      await carte.dessine();
      const avant = await carte.image();
      await carte.cadre.getByRole('slider', { name: 'Température' }).fill('5');
      await expect.poll(carte.image).not.toBe(avant);
    },
  },

  // Objets.
  'inovmicro/i12-alarme-mouvement': {
    async jouer({ carte }) {
      await expect(carte.texte).toContainText('Alarme prête');
      await regler(carte, 'Distance', '1000');
      await appuyer(carte, 'Bouton MENU');
      await expect(carte.texte).toContainText('Alarme ARMÉE');
      await pause(1500);
      await regler(carte, 'Distance', '100');
      await expect(carte.texte).toContainText('Présence détectée !');
    },
  },

  'inovmicro/i14-minuteur': {
    async jouer({ carte }) {
      await change(carte, () => appuyer(carte, 'Bouton A'));
      await change(carte, () => pause(1000));
    },
  },

  // Un son long de plus de 200 ms, puis le silence : un trait, la lettre T.
  'projets/morse-micro': {
    async jouer({ carte }) {
      await expect(carte.texte).toContainText("J'écoute");
      await regler(carte, 'Bruit', '90');
      await pause(600);
      await regler(carte, 'Bruit', '40');
      await expect(carte.texte).toContainText('Lettre : T');
    },
  },

  'inovmicro/t06-bases-micropython': {
    async jouer({ carte }) {
      await expect(carte.texte).toContainText('Rouge (A) ou bleu (B) ?');
      await appuyer(carte, 'Bouton A');
      await expect(carte.texte).toContainText(/Gagné !|Perdu !/);
    },
  },
};
