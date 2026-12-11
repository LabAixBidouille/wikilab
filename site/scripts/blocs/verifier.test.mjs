// Contrôle des produits des blocs dans le build.
// Lancer : npm run test:js
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { controlerSite, verifier } from './verifier.mjs';

const COMMIT = 'a'.repeat(40);
const programmes = [
  {
    sample: 'carte/version',
    fichier: 'carte__version',
    page: 'inovmicro-exao/carte.md',
    source: 'main.py',
    code: 'print(1)',
    empreinte: 'e1',
  },
];
const entree = {
  page: 'inovmicro-exao/carte.md',
  source: 'main.py',
  empreinte: 'e1',
  interfaces: COMMIT,
};
const tousPresents = () => true;

test('tout concorde → aucune erreur', () => {
  assert.deepEqual(verifier(programmes, { 'carte/version': entree }, COMMIT, tousPresents), []);
});

test('aucun sample cité → aucune erreur', () => {
  assert.deepEqual(verifier([], {}, COMMIT, tousPresents), []);
});

test('sample sans entrée → lancer le workflow Blocs', () => {
  const erreurs = verifier(programmes, {}, COMMIT, tousPresents);
  assert.equal(erreurs.length, 1);
  assert.match(erreurs[0], /carte\/version/);
  assert.match(erreurs[0], /lancer le workflow Blocs/);
});

test('empreinte différente → message avec le sample et la page', () => {
  const manifeste = { 'carte/version': { ...entree, empreinte: 'autre' } };
  const erreurs = verifier(programmes, manifeste, COMMIT, tousPresents);
  assert.equal(erreurs.length, 1);
  assert.match(erreurs[0], /carte\/version\/main\.py/);
  assert.match(erreurs[0], /inovmicro-exao\/carte\.md/);
  assert.match(erreurs[0], /lancer le workflow Blocs/);
});

test('interfaces ≠ commit épinglé par le sample → lancer le workflow Blocs', () => {
  const manifeste = { 'carte/version': { ...entree, interfaces: 'b'.repeat(40) } };
  const erreurs = verifier(programmes, manifeste, COMMIT, tousPresents);
  assert.equal(erreurs.length, 1);
  assert.match(erreurs[0], /interfaces/);
  assert.match(erreurs[0], /lancer le workflow Blocs/);
});

test('<page>__<exemple>.svg ou .py manquant → message nommant le fichier', () => {
  const erreurs = verifier(
    programmes,
    { 'carte/version': entree },
    COMMIT,
    (fichier, ext) => ext !== 'svg',
  );
  assert.equal(erreurs.length, 1);
  assert.match(erreurs[0], /static\/blocs\/carte__version\.svg/);
  assert.match(erreurs[0], /lancer le workflow Blocs/);
  const deux = verifier(programmes, { 'carte/version': entree }, COMMIT, () => false);
  assert.equal(deux.length, 2);
});

test('entrée dont le sample n’est plus cité → ignorée', () => {
  assert.deepEqual(
    verifier([], { 'x/orphelin': entree }, COMMIT, () => false),
    [],
  );
});

// Site factice : un programme du sample et une page qui le cite, sans SVG publié.
function creerSite(fichiers) {
  const site = fs.mkdtempSync(path.join(os.tmpdir(), 'blocs-verifier-'));
  for (const [relatif, contenu] of Object.entries(fichiers)) {
    const absolu = path.join(site, relatif);
    fs.mkdirSync(path.dirname(absolu), { recursive: true });
    fs.writeFileSync(absolu, contenu);
  }
  return site;
}
const SAMPLE = '.external/micropython-steami-sample';

test('page qui cite un programme sans SVG publié → erreur claire', async () => {
  const site = creerSite({
    [`${SAMPLE}/interfaces.json`]: JSON.stringify({ commit: COMMIT }),
    [`${SAMPLE}/examples/kit-cyber/ch03-premier-programme/main.py`]: 'print(1)\n',
    'docs/inovmicro-exao/ch03.md':
      '# Ch03\n\n<Blocs sample="kit-cyber/ch03-premier-programme" alt="Blocs" />\n',
  });
  try {
    const { erreurs } = await controlerSite(site);
    assert.equal(erreurs.length, 1);
    assert.match(erreurs[0], /kit-cyber\/ch03-premier-programme/);
    assert.match(erreurs[0], /inovmicro-exao\/ch03\.md/);
    assert.match(erreurs[0], /absent du manifeste, lancer le workflow Blocs/);
  } finally {
    fs.rmSync(site, { recursive: true, force: true });
  }
});

test('aucune page ne cite <Blocs> → aucune erreur, même sans archive du sample', async () => {
  const site = creerSite({ 'docs/inovmicro-exao/a.md': '# A\n' });
  try {
    const { programmes, erreurs } = await controlerSite(site);
    assert.deepEqual([programmes, erreurs], [[], []]);
  } finally {
    fs.rmSync(site, { recursive: true, force: true });
  }
});
