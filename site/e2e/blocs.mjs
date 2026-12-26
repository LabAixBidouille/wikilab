// Les blocs marqués `simuler`, trouvés dans les pages construites (build/).
import fs from 'node:fs';
import path from 'node:path';

const SITE = path.resolve(import.meta.dirname, '..');
const MARQUE = /^[ \t>]*(?:`{3,}|~{3,})[ \t]*python\b.*[ \t]simuler\b/gm;

function lire(dossier, extension) {
  const racine = path.join(SITE, dossier);
  if (!fs.existsSync(racine)) throw new Error(`${dossier}/ absent : lancer npm run build`);
  return fs
    .readdirSync(racine, { recursive: true })
    .filter((nom) => nom.endsWith(extension))
    .map((nom) => [
      nom.split(path.sep).join('/'),
      fs.readFileSync(path.join(racine, nom), 'utf-8'),
    ]);
}

/** [{ page, id, exemple, adresse }] ; exemple : `<page>/<exemple>` du sample, ou null. */
export function blocsSimuler() {
  const blocs = lire('build', '.html').flatMap(([nom, html]) =>
    // Le minificateur retire les guillemets qui ne servent pas.
    [...html.matchAll(/data-simuler=(?:"([^"]+)"|([^\s>]+))/g)].map((trouve) => {
      const id = trouve[1] ?? trouve[2];
      // Le lien « Ouvrir dans STeaMi Python » du bloc, déjà dans la page construite.
      const [, exemple = null] =
        html.slice(trouve.index).match(/^.*?\?(?:exemple=([^"'\s>&#]+)|[^"'\s>]*#projet)/s) ?? [];
      return {
        page: id.split('#')[0],
        ...{ id, exemple: exemple && decodeURIComponent(exemple) },
        adresse: `/${nom.replace(/(?:^|\/)index\.html$/, '').replace(/\.html$/, '')}`,
      };
    }),
  );
  // Un bloc que le build ne comprend pas comme il est écrit ne serait jamais essayé.
  const ecrits = lire('docs', '.md')
    .concat(lire('docs', '.mdx'))
    .reduce((n, [, texte]) => n + (texte.match(MARQUE) ?? []).length, 0);
  if (blocs.length !== ecrits) {
    throw new Error(`${ecrits} bloc(s) « simuler » écrits, ${blocs.length} dans build/`);
  }
  return blocs;
}
