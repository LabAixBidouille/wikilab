import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';
import { resources, type Project } from './src/data/resources';
import { projectsInfo } from './src/data/projects';

// Ordre d'affichage des projets dans la sidebar — même ordre que la
// page /projets : projets-du-lab d'abord, puis chronologique selon
// l'ancienneté / la maturité des contenus dans le wiki.
const PROJECT_ORDER: Project[] = [
  'projets-du-lab',
  'lets-steam',
  'magnetics',
  'unplugged',
  'thedexterlab',
  'mimesis',
  'steamcity',
  'robots-meet-arts',
  'jeditrack',
  'inovmicro-exao',
  'youth-ai-lab',
];

// Construit les sections de la sidebar à partir des fiches groupées
// par projet. Le label de chaque section est de la forme :
//   "Nom du projet : Sous-titre verbe-début"
// (cf. champ `subtitle` dans projects.ts). Cela donne du contexte
// d'entrée au lecteur quand il navigue d'un projet à l'autre.
//
// Tri intra-projet : on suit l'ordre du tableau `resources.ts`
// (le même que la page /catalogue). Le tri par `sidebarOrder` seul
// est stable, donc l'ordre source est préservé ; `sidebarOrder` ne
// sert que d'exception pour forcer une position (ex. `depannage: 99`
// reste en bas malgré sa place dans le tableau).
// Sections imbriquées : une fiche qui porte `section` (chemin séparé par
// « / », ex. « Kit cybersécurité/I. Découverte ») est rangée dans une
// sous-catégorie par niveau du chemin, créée à la première fiche qui la
// cite (donc à cette position dans la liste). Les fiches sans `section`
// gardent leur place et leur ordre. Une fiche `sectionIndex: true` est
// le lien de clic de la catégorie (type `doc`) et n'est pas répétée
// parmi ses enfants. Les sous-catégories sont repliées ; Docusaurus
// déplie celle qui contient la page affichée. La pagination
// précédent/suivant suit l'ordre de la sidebar.
type SidebarNode =
  | string
  | {
      type: 'category';
      label: string;
      collapsed: boolean;
      link?: { type: 'doc'; id: string };
      items: SidebarNode[];
    };

function buildItems(proj: Project): SidebarNode[] {
  const top: SidebarNode[] = [];
  resources
    .filter((r) => r.project === proj)
    .map((r) => ({ r, order: r.sidebarOrder ?? 0 }))
    .sort((a, b) => a.order - b.order)
    .forEach(({ r }) => {
      const id = r.slug.replace(/^\/ressources\//, '');
      if (!r.section) {
        top.push(id);
        return;
      }
      let items = top;
      let node: Extract<SidebarNode, object> | undefined;
      for (const label of r.section.split('/').map((x) => x.trim())) {
        node = items.find(
          (x): x is Extract<SidebarNode, object> => typeof x !== 'string' && x.label === label,
        );
        if (!node) {
          node = { type: 'category', label, collapsed: true, items: [] };
          items.push(node);
        }
        items = node.items;
      }
      if (r.sectionIndex && node) node.link = { type: 'doc', id };
      else items.push(id);
    });
  return top;
}

const projectSections = PROJECT_ORDER.map((proj) => {
  const items = buildItems(proj);
  const info = projectsInfo[proj];
  return {
    type: 'category' as const,
    label: `${info.name} : ${info.subtitle}`,
    collapsed: true,
    items,
  };
}).filter((section) => section.items.length > 0);

const sidebars: SidebarsConfig = {
  ressourcesSidebar: ['intro', ...projectSections],
};

export default sidebars;
