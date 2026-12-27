# Tests et vérifications

Ce projet est principalement un **site de contenu** (Docusaurus). Il n'y a pas de tests unitaires classiques au sens applicatif, mais plusieurs niveaux de vérification garantissent la qualité du site, des fiches et de la cohérence éditoriale.

## Vue d'ensemble

| Niveau                          | Quand                            | Outil                               |
| ------------------------------- | -------------------------------- | ----------------------------------- |
| Validation du nom de branche    | À chaque commit (hook)           | `validate-branch-name`              |
| Détection FIXME/TODO/conflits   | À chaque commit (hook)           | `git-precommit-checks`              |
| Lint des fichiers stagés        | À chaque commit (hook)           | `lint-staged`                       |
| Validation du message de commit | À chaque commit (hook)           | `commitlint`                        |
| Formatage                       | Avant push, en CI                | `npm run format:check` (Prettier)   |
| Lint Markdown                   | Avant push, en CI                | `npm run lint:md` (markdownlint)    |
| Lint orthographique             | Avant push, en CI                | `npm run lint:spell` (cspell)       |
| Type-checking                   | Avant push, en CI                | `npm run site:typecheck`            |
| Build                           | Avant push, en CI                | `npm run site:build`                |
| Liens cassés (internes)         | À chaque build (Docusaurus)      | Sortie du build                     |
| Liens cassés (externes)         | Cron hebdomadaire (lundi 8h UTC) | `links.yml` (Lychee + Playwright)   |
| Vérification visuelle           | Avant PR                         | Navigateur sur `npm run site:start` |
| Lint des liens croisés          | À chaque PR (CI `build.yml`)     | `npm run lint:crosslinks`           |
| Images locales et signatures    | À chaque PR (CI `build.yml`)     | `npm run lint:assets`               |
| Audit firmware STeaMi           | Cron hebdomadaire (lundi 9h UTC) | `firmware-audit.yml`                |
| Déploiement Pages               | Auto sur push `main`             | `.github/workflows/deploy.yml`      |

## Vérifications côté contributeur

### À chaque commit (automatique via hooks)

Les hooks Git (installés par `npm ci` à la racine via husky) tournent automatiquement.

**`pre-commit`** :

1. `validate-branch-name` — bloque si le nom de branche ne respecte pas le format
2. `git-precommit-checks` — alerte sur `FIXME`/`TODO` (warning), bloque sur marqueurs de conflit
3. `lint-staged` — applique sur les fichiers stagés :
   - `*.md` → `prettier --check` + `markdownlint` + `cspell`
   - `*.{js,jsx,ts,tsx}` → `prettier --check`
   - `*.{json,css,yml,yaml}` → `prettier --check`

**`commit-msg`** :

1. `commitlint` — valide le message (Conventional Commits, scopes connus)

Si un hook échoue : corriger, `git add`, ré-essayer le commit.

### Avant de pousser

Faire passer la batterie complète depuis la racine :

```bash
npm run format:check
npm run lint:md
npm run lint:spell
npm run site:typecheck
npm run site:build
```

Astuce : utiliser `npm run format` et `npm run lint:md:fix` pour corriger automatiquement la majorité des problèmes.

## Détail des outils

### Type-checking (`npm run site:typecheck`)

Le catalogue (`site/src/data/resources.ts`) et les types associés sont typés strictement. Doit passer sans aucune erreur.

En cas d'erreur, c'est presque toujours :

- Un champ manquant dans une entrée `resources.ts`
- Une valeur en dehors des unions de types (`Discipline`, `Tool`, `Software`, `Project`, `Format`, `Category`)
- Un import cassé après refactor

### Tests du site (`npm test` dans `site/`)

```bash
cd site
npm ci
npm test            # = npm run test:js
npm run test:js     # node --test sur src/ et scripts/ (*.test.mjs), puis les contrôles du paquet commun
```

Sans fichier `*.test.mjs` correspondant, `node --test` ne lance rien et réussit (Node 24). Les scripts de téléchargement du `prebuild` viennent du paquet `@steamicc/docusaurus-steami`, partagé avec le wiki STeaMi : leurs tests (faux `curl`, faux `git`, sans réseau) sont dans le dépôt de ce paquet, `steamicc/micropython-steami-editor`.

### Téléchargements du `prebuild` (exemples et firmwares STeaMi)

`npm run build` et `npm start` lancent d'abord `prebuild`, qui télécharge depuis GitHub les versions épinglées dans `site/` :

| Fichier d'épinglage                | Contenu récupéré                                   | Destination                                                           |
| ---------------------------------- | -------------------------------------------------- | --------------------------------------------------------------------- |
| `exemples-micropython-sample.json` | programmes MicroPython (micropython-steami-sample) | `.external/micropython-steami-sample/`                                |
| `exemples-arduino-sample.json`     | croquis et `.bin` Arduino (arduino-steami-sample)  | `.external/arduino-steami-sample/`, `static/exemples-arduino-sample/` |
| `micropython.json`, `daplink.json` | MicroPython et DAPLink pour la carte               | `static/micropython/`, `static/daplink/`                              |
| `pile-radio.json`                  | pile radio (fichiers `.hex`)                       | `static/pile-radio/`                                                  |
| `demo.json`                        | carte simulée (micropython-steami-editor)          | `static/demo/`, `.external/steami-demo/`                              |

Les destinations sont ignorées par git. Le `prebuild` a besoin d'un accès à `github.com` et à `raw.githubusercontent.com`, et ne retélécharge rien quand la version épinglée est déjà présente (`FORCER_PROGRAMMES_MICROPYTHON=1`, `FORCER_EXEMPLES_ARDUINO=1`, `FORCER_FIRMWARES=1` pour forcer). En cas d'échec de téléchargement, le message invite à vérifier le réseau (github.com) et la version épinglée dans le fichier d'épinglage concerné. Le `prebuild` échoue aussi si un croquis des sources Arduino (`examples/<page>/<exemple>/<exemple>.ino`) n'a pas d'entrée dans l'`index.json` de la release, en listant les identifiants manquants. Pour travailler hors ligne, lancer d'abord `npm run prebuild` une fois, puis `npx docusaurus start`.

Avec le firmware, le `prebuild` récupère dans `static/micropython/lib/` ce qui n'est pas dans le firmware : la bibliothèque `jacdac` et les pilotes des capteurs des cartes V1a et V1b. Leur liste est dans `site/plugins/bibliotheques.cjs` ; ils viennent de la même release que le firmware et leurs empreintes sont vérifiées. Le bouton « Essayer sur la carte » les copie dans `/flash/lib` quand ils manquent : les pilotes sur une V1a ou une V1b seulement, `jacdac` seulement pour un programme qui la déclare. Cette déclaration est le `package.json` du dossier du programme, dans micropython-steami-sample. Un programme qui importe `jacdac` sans la déclarer, ou l'inverse, fait échouer le build : corriger le programme dans ce dépôt, ou ajouter `norun` au bloc.

### Simuler un programme

Le mot `simuler` et une consigne, sur un bloc de code MicroPython qui a déjà le bouton « Essayer sur la carte », ajoutent le bouton « Simuler » : le programme tourne dans une carte simulée, dans la page.

````markdown
```python file=.external/micropython-steami-sample/examples/inovmicro/i03-boutons/main.py simuler consigne="Garder le doigt sur A."

```
````

- La consigne, une ou deux phrases courtes, dit quoi faire et quoi observer.
- La carte est seule : ni montage, ni seconde carte. Sinon, ne pas mettre le bouton.
- Ajouter ce que fait le lecteur, et l'effet attendu, dans `site/e2e/scenarios.mjs`. La CI essaie chaque programme dans Chromium :

```bash
cd site
npm run build
npx playwright install chromium   # la première fois
npm run test:simuler              # NAVIGATEUR=firefox ou webkit pour les autres
node e2e/servir.mjs 4610          # pour voir le bouton : `npm run serve` ne charge pas la carte
```

Le bouton, la carte simulée et le déroulé de l'essai viennent du paquet [`@steamicc/docusaurus-steami`](https://github.com/steamicc/micropython-steami-editor/tree/main/packages/docusaurus-steami), partagé avec le wiki STeaMi. `demo.json` épingle la version de la carte.

### Isolation des pages

Le simulateur demande une page isolée, donc deux en-têtes que GitHub Pages ne peut pas envoyer. Au premier clic sur « Simuler », un service worker (`site/static/isolation.js`, copie de celui du paquet) est installé pour les ajouter, et la page se recharge une fois. Toutes les pages du site sont ensuite isolées pour ce lecteur : un contenu incorporé d'un autre site (cadre, image) n'y apparaît plus. Pour une vidéo, utiliser `<VideoYouTube>`. Le contrôle `site.mjs` du paquet le vérifie (`npm test` dans `site/`) ; les deux sites dont l'affichage reste permis (polices de Google, vignettes de YouTube, essayés dans Chromium, Firefox et WebKit le 2026-12-26) sont notés dans `site/package.json`, champ `steami.isolation`.

**Ne jamais supprimer ni déplacer `site/static/isolation.js`** : les navigateurs qui l'ont reçu le garderaient, et tout le site y resterait isolé.

#### Retirer l'isolation

1. Remplacer `site/static/isolation.js` par `isolation-retrait-1.js` (dossier `src/service-worker` du paquet), retirer les mots `simuler`, et noter `"fichier": "isolation-retrait-1"` dans `steami.isolation` (`site/package.json`) : le contrôle compare alors à cette version.
2. Quelques semaines plus tard, le remplacer par `isolation-retrait-2.js` (et `"fichier": "isolation-retrait-2"`), et le laisser en ligne pour toujours : il se désinstalle tout seul.

### Build complet (`npm run site:build`)

Le build Docusaurus :

- Compile toutes les pages
- Vérifie la cohérence des liens internes (`onBrokenLinks: 'warn'` actuellement, à passer à `throw` à terme)
- Génère les pages de catégories
- Optimise les assets

**Vérifications dans la sortie du build** :

- [ ] Aucun nouveau warning « Docusaurus found broken links »
- [ ] Aucune erreur TypeScript
- [ ] Toutes les pages référencées dans `resources.ts` sont bien générées

### Vérification visuelle (golden path)

```bash
npm run site:start
# ouvre http://localhost:3000
```

Pour toute fiche modifiée ou ajoutée :

- [ ] **Header** : flex layout, icône à droite, badges visibles, tableau aligné, bouton PDF si applicable
- [ ] **Callouts** rendus correctement :
  - `:::tip` (vert, icône imprimante) → ressources imprimables uniquement
  - `:::info` (bleu) → conseils, notes
  - `:::caution` (rose) → phases d'activité
  - `:::note` (gris) → notes diverses
  - `:::question` / `:::hypothese` (custom, voir `custom.css`)
- [ ] **Images** :
  - Alignées à gauche par défaut
  - Centrées + légende italique si `<figure>` avec `<figcaption>`
  - Tailles préservées en flex côte à côte
- [ ] **Catalogue** (`/catalogue`) : la fiche apparaît avec ses filtres correctement appliqués
- [ ] **Sidebar** : ordre cohérent (`sidebar_position`), label correct
- [ ] **Page projet** correspondante : la nouvelle fiche apparaît
- [ ] **Recherche** : la fiche est indexée et trouvable

### Cas particuliers

- **Liens externes** : ouvrir au moins un par fiche pour vérifier qu'il n'est pas mort.
- **PDF** : si présent, le bouton télécharge bien le fichier et il s'ouvre.
- **Sous-pages** (ex. `borne-arcade`, `programmation/`) : `_category_.json` correctement configuré, label et collapse cohérents.
- **Footer Erasmus+** : présent en bas de chaque fiche concernée.

## Vérifications en CI

### Workflow `build.yml` (sur push et PR)

Sur chaque push `main` et chaque pull request :

1. Lint des messages de commit (commitlint, sur PR uniquement)
2. `npm run format:check` (Prettier)
3. `npm run lint:md` (markdownlint)
4. `npm run lint:spell` (cspell)
5. `npm run lint:crosslinks` (réciprocité Let's STEAM ↔ I-NOVMICRO)
6. `npm run lint:assets` (images référencées présentes, extension conforme au contenu)
7. `npm test` dans `site/` (tests du site : `node --test`)
8. `npm run site:typecheck` (TypeScript)
9. `npm run site:build` (Docusaurus, qui lance d'abord le `prebuild`)

**Si la CI échoue** : ne pas merger avant correction. Logs dans l'onglet Actions.

### Workflow `deploy.yml` (sur push `main`)

Build + déploiement vers GitHub Pages → <https://wiki.labaixbidouille.com>.

### Workflow `links.yml` (cron hebdomadaire, lundi 8h UTC)

Vérification des liens externes en deux étapes. Lançable manuellement via `workflow_dispatch`. Le workflow ouvre (ou met à jour, cf. #91) une issue intitulée « Liens externes cassés détectés » uniquement si des cassures sont **confirmées** par les deux étapes.

#### Pipeline

1. **[Lychee](https://github.com/lycheeverse/lychee)** balaye les fiches et sort un JSON des erreurs (~3 min). Rapide mais incapable de distinguer une vraie 404 d'un blocage anti-bot (Cloudflare Turnstile, WAF, JA3 fingerprint, IP du runner CI sur Azure pénalisée par les CDN).
2. **[`site/scripts/verify-broken-links.mjs`](site/scripts/verify-broken-links.mjs)** rejoue chaque erreur via Chromium headless avec [`puppeteer-extra-plugin-stealth`](https://github.com/berstend/puppeteer-extra/tree/master/packages/puppeteer-extra-plugin-stealth). Seules les URLs où lychee **et** Playwright échouent sont conservées dans le rapport final (concurrency 1, ~10 min sur ~100 erreurs lychee).

Codes de sortie du script :

- `0` — aucune cassure confirmée (toutes les erreurs lychee étaient des faux positifs anti-bot). L'issue existante n'est pas modifiée.
- `1` — cassures confirmées, le rapport est posté sur l'issue.
- `2+` — erreur inattendue, le workflow remonte l'échec.

Pour préserver le quota d'exécution CI, Node + Chromium ne sont installés que si lychee remonte des erreurs (cas le plus fréquent : tout est propre, on s'arrête après l'étape 1).

#### Reproduire localement

```bash
# 1. Lychee en mode JSON. Soit avec le binaire natif :
lychee --config .lychee.toml --format json --output /tmp/lychee.json site/docs/**/*.md

# Soit via Docker (cf. `npm run lint:links` plus haut) :
docker run --rm -v "$PWD:/input" lycheeverse/lychee \
  --config /input/.lychee.toml --format json --output /input/lychee.json \
  '/input/site/docs/**/*.md'

# 2. Filtrage navigateur (+ option curl-fallback recommandée en local)
npm run verify-broken-links -- /tmp/lychee.json --report=/tmp/report.md --curl-fallback
```

Pré-requis :

- Lychee installé en binaire (`cargo install lychee` ou `brew install lychee`) OU Docker (la commande `lint:links` du `package.json` utilise déjà Docker).
- Chromium pour Playwright : `npx playwright install chromium` (~150 Mo, à faire une fois). Le binaire n'est pas tiré par `npm ci` ; il faut le télécharger explicitement. Le workflow CI fait pareil et le met en cache (cf. [`.github/workflows/links.yml`](.github/workflows/links.yml)).

#### Option `--curl-fallback`

Quand Playwright échoue toujours sur une URL (par exemple parce que le site bloque les User-Agents headless mais répond à un `curl` standard), `--curl-fallback` ajoute une 3e tentative via `fetch` avec en-têtes navigateur. Utile :

- **En local** : oui, l'IP résidentielle est généralement bien notée par les CDN. Permet d'écarter plus de faux positifs.
- **En CI** : peu utile. Les runners GitHub Actions sont sur Azure et de nombreux CDN (Cloudflare en tête) bloquent ces plages d'IP indépendamment du User-Agent. L'option est passée dans le workflow par cohérence, mais on n'attend pas qu'elle change beaucoup l'issue.

#### Faux positifs reconnus (mai 2026)

Quelques liens restent classés "cassés" par Playwright sur le runner CI alors qu'ils sont vivants depuis un navigateur ordinaire. Ces résidus sont identifiables visuellement dans le rapport hebdomadaire :

- `geoconfluences.ens-lyon.fr/*` — Cloudflare bloque l'IP du runner Azure quel que soit le UA.
- `roobopoli.org/*` — idem (3 occurrences).

Ne pas les "corriger" en supprimant le lien : ils sont valides. Si la liste s'allonge ou qu'un nouveau pattern apparaît, ouvrir une issue dédiée.

#### Triage d'une cassure réelle

Quand le rapport remonte une URL qui est vraiment morte, l'ordre de préférence pour la correction est :

1. **URL alternative officielle** — le contenu a peut-être bougé chez le même éditeur. Chercher avec le titre de la page.
2. **Archive.org (Wayback Machine)** — `https://web.archive.org/web/<date>/<url>`. Indiquer dans le texte « la page d'origine n'est plus en ligne, snapshot archivé » pour rester transparent.
3. **Reformulation textuelle** — mentionner la source par son nom + domaine sans lien (ex. « atelier _Animate a Shape_ de l'Exploratorium (exploratorium.edu) »). Préférable quand le lien était purement illustratif.
4. **Suppression** — seulement si le contenu n'apporte rien d'essentiel à la fiche.

Une PR par projet (cf. l'historique des PR #115-#125) garde la revue lisible et le diff serré.

### Lint des liens croisés Let's STEAM ↔ I-NOVMICRO (`npm run lint:crosslinks`)

Le script [`site/scripts/lint-crosslinks.mjs`](site/scripts/lint-crosslinks.mjs) :

- vérifie que chaque fiche I-NOVMICRO portée pointe vers sa source Let's STEAM (footer documenté dans `CONVENTIONS.md` §Fiches indépendantes de l'éditeur) ;
- vérifie que la fiche Let's STEAM source pointe à son tour vers la version I-NOVMICRO (callout `:::info[Version STeaMi / MicroPython]` en haut de fiche) ;
- détecte les liens cassés (cibles inexistantes).

Lancé en CI via [`build.yml`](.github/workflows/build.yml) sur chaque PR. Sort en code 1 si désynchronisation, ce qui fait échouer la CI.

### Images locales (`npm run lint:assets`)

Le script `check-local-assets.mjs` du paquet `@steamicc/docusaurus-steami`, partagé avec le wiki STeaMi, fait deux vérifications :

- **références** : chaque image citée dans `site/docs` ou `site/src` (`<img src>`, `![](...)`, champs `image`, `thumbnail`, `icon` du catalogue) existe sous `site/static`. Le build Docusaurus ne vérifie pas les `<img src>` : sans ce script, une image renommée donne un 404 silencieux en production. Les cas connus et suivis dans une issue vont dans `KNOWN_MISSING` ;
- **signatures** : chaque image du dépôt, suivie ou nouvelle (`git ls-files`, fichiers ignorés exclus), porte l'extension de son contenu (PNG, JPEG, GIF, WebP, AVIF, ICO, PDF, SVG). Un SVG doit avoir `svg` pour élément racine ; il peut être en UTF-8 ou en UTF-16. Un PNG enregistré en `.svg` est traité comme du texte par `.gitattributes` : git convertit le CRLF de sa signature et l'image se corrompt au prochain `git add` (#279).

Lancé en CI via [`build.yml`](.github/workflows/build.yml) sur chaque PR. Sort en code 1 sur une référence cassée ou une signature non conforme.

### Fins de ligne (`.gitattributes`)

Le dépôt stocke et extrait tout fichier texte en LF (`* text=auto eol=lf`), quel que soit le réglage `core.autocrlf` du poste. Les formats binaires y sont déclarés avec des motifs insensibles à la casse (`*.[jJ][pP][gG]`). Pour un nouveau format binaire, l'ajouter à `.gitattributes` ; pour vérifier l'index :

```bash
git ls-files --eol | grep 'i/crlf'   # doit ne rien afficher
```

### Workflow `firmware-audit.yml` (cron hebdomadaire, lundi 9h UTC)

Compare la dernière release publiée du firmware MicroPython STeaMi (source : `steamicc/micropython-steami-lib`) avec les versions effectivement testées dans les fiches I-NOVMICRO (convention : ligne `# Testée avec firmware STeaMi X.Y.Z` en début de bloc Python, cf. [`CONVENTIONS.md`](CONVENTIONS.md) §Code MicroPython sur STeaMi).

Ouvre (ou met à jour) une issue listant les fiches à retester si désynchronisation détectée. Lançable manuellement via `workflow_dispatch`.

### Workflow `auto-assign.yml`

À l'ouverture d'une issue ou PR, assigne automatiquement un mainteneur.

## Audit périodique manuel

En plus des vérifications automatiques, prévoir une revue manuelle régulière :

| Cadence                 | Action                                                                           |
| ----------------------- | -------------------------------------------------------------------------------- |
| À chaque PR             | Revue par un autre membre de l'équipe Wiki                                       |
| Mensuel                 | Vérification d'un échantillon de fiches en prod                                  |
| Trimestriel             | Audit du catalogue (entrées orphelines, métadonnées obsolètes, PDFs trop lourds) |
| Avant releases majeures | Test complet du parcours catalogue + une fiche de chaque projet                  |

## Dictionnaire d'orthographe (cspell)

Les termes techniques et noms propres du projet sont dans [`.cspell/wikilab.txt`](.cspell/wikilab.txt). Ajouter un nouveau terme : éditer ce fichier puis re-tester avec `npm run lint:spell`.

Mots à éviter (équivalents accentués préférés) listés dans `cspell.json` (`flagWords`) — ex. les termes sans accent doivent être remplacés par leur version correctement accentuée (`développement`, `mémoire`, `système`, etc.).

## En cas de problème

- **Le build échoue en local** : `rm -rf node_modules .docusaurus && npm ci && npm run site:build`
- **Le hook pre-commit bloque inutilement** : ne **pas** utiliser `--no-verify` ; corriger le souci, ou poser la question dans une issue si la règle pose un problème.
- **Le build échoue en CI mais marche en local** : vérifier la version Node (`node --version` doit être ≥ 24), refaire `npm ci` propre.
- **Le build affiche `Duplicate routes found` en local** : c'est typiquement dû à des artefacts `.js` laissés par un IDE/`tsc` à côté des `.tsx` source dans `site/src/`. Lancer `npm run site:clean` à la racine pour les nettoyer (le build CI n'est pas affecté car ces fichiers ne sont pas commités).
- **Une fiche n'apparaît pas dans le catalogue** : vérifier l'entrée dans `resources.ts` (id unique, slug correct), redémarrer `npm run site:start`.
- **Un lien interne casse** : vérifier la sortie du build, mettre à jour les références.

## Ressources

- [Documentation Docusaurus v3](https://docusaurus.io/docs)
- [Conventions de contenu](CONVENTIONS.md)
- [Workflow de contribution](CONTRIBUTING.md)
- [Issues outillage CI](https://github.com/LabAixBidouille/wikilab/issues?q=is%3Aissue+label%3Aoutillage)
