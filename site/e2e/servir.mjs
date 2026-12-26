// Sert build/ comme GitHub Pages, sur le port donné : node e2e/servir.mjs 4610
//
// Pas `docusaurus serve` : avec trailingSlash: false (docusaurus.config.ts), il retire la barre
// oblique finale de /demo/<version>/, et la carte simulée ne trouve plus ses fichiers.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';

const BUILD = path.resolve(import.meta.dirname, '../build');
const TYPES = {
  ...{ '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.svg': 'image/svg+xml' },
  ...{ '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json' },
  ...{ '.wasm': 'application/wasm', '.png': 'image/png', '.jpg': 'image/jpeg' },
  ...{ '.webp': 'image/webp', '.woff2': 'font/woff2' },
};
const estFichier = (chemin) => fs.statSync(chemin, { throwIfNoEntry: false })?.isFile();

const port = Number(process.argv[2]);
if (!estFichier(path.join(BUILD, 'index.html'))) throw new Error('build/ absent : npm run build');

http
  .createServer((demande, reponse) => {
    const { pathname } = new URL(demande.url, 'http://localhost');
    const chemin = path.join(BUILD, path.normalize(decodeURIComponent(pathname)));
    const trouve = [chemin, `${chemin}.html`].find(estFichier);
    const accueil = path.join(chemin, 'index.html');
    if (!trouve && !pathname.endsWith('/') && estFichier(accueil)) {
      reponse.writeHead(301, { location: `${pathname}/` }).end();
      return;
    }
    const fichier = trouve ?? (estFichier(accueil) ? accueil : null);
    const type = TYPES[path.extname(fichier ?? '.html')] ?? 'application/octet-stream';
    reponse.writeHead(fichier ? 200 : 404, { 'content-type': type });
    fs.createReadStream(fichier ?? path.join(BUILD, '404.html')).pipe(reponse);
  })
  .listen(port, 'localhost');
