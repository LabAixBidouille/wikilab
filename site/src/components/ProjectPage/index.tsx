import React, { useMemo } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { type ProjectInfo } from '../../data/projects';
import {
  resources,
  disciplineLabels,
  toolLabels,
  softwareLabels,
  difficultyLabels,
  type Resource,
} from '../../data/resources';

// `titleLevel` permet d'imbriquer correctement les titres de fiche sous
// un titre de section (h3) : on passe `h4` pour la navigation lecteur
// d'écran et l'outline du document. Quand les ressources sont en liste
// plate (sous le h2 « Ressources »), on garde `h3`.
function renderResourceCard(r: Resource, titleLevel: 'h3' | 'h4' = 'h3'): React.ReactElement {
  const TitleTag = titleLevel;
  return (
    <Link key={r.id} to={r.slug} className="card wikilab-project-resource-card">
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          marginBottom: '0.5rem',
        }}
      >
        {r.thumbnail && (
          <img
            src={r.thumbnail}
            alt=""
            style={{
              width: '45px',
              height: '45px',
              objectFit: 'contain',
              flexShrink: 0,
            }}
          />
        )}
        <TitleTag style={{ margin: 0 }}>{r.title}</TitleTag>
      </div>
      <p>{r.summary}</p>
      <div className="wikilab-project-resource-card__meta">
        {r.ageMin}–{r.ageMax} ans · {r.durationMinutes} min · {difficultyLabels[r.difficulty]}
      </div>
      <div className="wikilab-project-resource-card__badges">
        {r.disciplines.map((d) => (
          <span key={d} className="badge badge--primary">
            {disciplineLabels[d]}
          </span>
        ))}
        {r.tools.map((t) => (
          <span key={t} className="badge badge--info">
            {toolLabels[t]}
          </span>
        ))}
        {r.software.map((s) => (
          <span key={s} className="badge badge--warning">
            {softwareLabels[s]}
          </span>
        ))}
      </div>
    </Link>
  );
}

export default function ProjectPage({ project }: { project: ProjectInfo }): React.ReactElement {
  const { siteConfig } = useDocusaurusContext();
  const assetsBaseUrl = (siteConfig.customFields?.assetsBaseUrl as string) ?? '';

  const projectResources = useMemo<Resource[]>(
    () => resources.filter((r) => r.project === project.id),
    [project.id],
  );

  // Si au moins une ressource du projet porte un champ `section`, on
  // groupe par section au lieu d'afficher une liste plate. L'ordre des
  // sections nommées est celui de leur première apparition dans
  // `resources` ; les ressources sans section sont collectées dans une
  // catégorie « Autres ressources » qui est forcée en dernier, quel
  // que soit l'ordre d'apparition (cas migration partielle : une fiche
  // sans `section` peut précéder une fiche avec `section` dans la
  // liste). Une section peut être un chemin « Niveau 1/Niveau 2 » : la
  // clé de groupe reste le chemin complet, affiché « Niveau 1 : Niveau 2 ».
  const sectionedResources = useMemo<{ name: string; items: Resource[] }[] | null>(() => {
    const hasSections = projectResources.some((r) => r.section);
    if (!hasSections) return null;
    const FALLBACK = 'Autres ressources';
    const namedOrder: string[] = [];
    const buckets = new Map<string, Resource[]>();
    for (const r of projectResources) {
      const key = r.section ?? FALLBACK;
      if (!buckets.has(key)) {
        buckets.set(key, []);
        if (key !== FALLBACK) namedOrder.push(key);
      }
      buckets.get(key)!.push(r);
    }
    const order = buckets.has(FALLBACK) ? [...namedOrder, FALLBACK] : namedOrder;
    return order.map((name) => ({ name, items: buckets.get(name)! }));
  }, [projectResources]);

  const countries = useMemo(() => {
    const set = new Set(project.partners.map((p) => p.country));
    return set.size;
  }, [project.partners]);

  return (
    <Layout title={project.name} description={project.summary}>
      <header
        className={`wikilab-project-hero${project.headerLight ? ' wikilab-project-hero--light' : ''}`}
        style={{
          ...(project.header
            ? {
                backgroundImage: `url(${project.header})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }
            : { backgroundColor: project.color }),
          '--project-color-accent': project.colorAccent,
          '--project-color-logo-border': project.colorLogoBorder || project.colorAccent,
        }}
      >
        <div className="container">
          <div className="wikilab-project-hero__inner">
            {project.logo && (
              <img src={project.logo} alt={project.name} className="wikilab-project-hero__logo" />
            )}
            <div>
              <h1 className="wikilab-project-hero__title">{project.name}</h1>
              <p className="wikilab-project-hero__summary">{project.summary}</p>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                {project.externalUrl && (
                  <a
                    href={project.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button button--outline button--sm wikilab-project-hero__link"
                  >
                    {project.id === 'projets-du-lab' ? 'Site du L.A.B' : 'Site du projet'}
                  </a>
                )}
                {project.guidePdf && (
                  <a
                    href={`${assetsBaseUrl}${project.guidePdf}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button button--sm wikilab-project-hero__link"
                    style={{ backgroundColor: '#e83e8c', borderColor: '#e83e8c', color: '#fff' }}
                  >
                    Télécharger le guide (PDF)
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      <main
        className="container margin-vert--lg"
        style={{
          '--project-color': project.color,
          '--project-color-secondary': project.colorSecondary,
          '--project-color-accent': project.colorAccent,
        }}
      >
        {/* ── En bref ── */}
        {project.id !== 'projets-du-lab' && (
          <section className="wikilab-project-stats">
            <div className="wikilab-project-stat">
              <span className="wikilab-project-stat__value">{project.partners.length}</span>
              <span className="wikilab-project-stat__label">
                partenaire{project.partners.length > 1 ? 's' : ''}
              </span>
            </div>
            <div className="wikilab-project-stat">
              <span className="wikilab-project-stat__value">{countries}</span>
              <span className="wikilab-project-stat__label">pay{countries > 1 ? 's' : 's'}</span>
            </div>
            {project.duration && (
              <div className="wikilab-project-stat">
                <span className="wikilab-project-stat__value">{project.duration}</span>
                <span className="wikilab-project-stat__label">période</span>
              </div>
            )}
            <div className="wikilab-project-stat">
              <span className="wikilab-project-stat__value">{projectResources.length}</span>
              <span className="wikilab-project-stat__label">
                ressource{projectResources.length > 1 ? 's' : ''} dispo
              </span>
            </div>
          </section>
        )}

        {/* ── Présentation ── */}
        <section className="wikilab-project-section">
          <h2>Présentation</h2>
          <p className="wikilab-project-description">{project.description}</p>

          {project.objectives.length > 0 && (
            <>
              <h3>Objectifs</h3>
              <ul className="wikilab-project-objectives">
                {project.objectives.map((o, i) => (
                  <li key={i}>{o}</li>
                ))}
              </ul>
            </>
          )}

          {project.results.length > 0 && project.id !== 'projets-du-lab' && (
            <>
              <h3>Résultats</h3>
              <ul className="wikilab-project-objectives">
                {project.results.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </>
          )}

          {project.id !== 'projets-du-lab' && (
            <div className="wikilab-project-info-grid">
              <div className="wikilab-project-info-card">
                <strong>Financement</strong>
                <span>{project.funding}</span>
              </div>
              {project.projectNumber && (
                <div className="wikilab-project-info-card">
                  <strong>N° de projet</strong>
                  <span>{project.projectNumber}</span>
                </div>
              )}
            </div>
          )}

          {project.fundingNote && (
            <div className="wikilab-funders__block wikilab-project-funding">
              {project.funders && project.funders.length > 0 && (
                <div className="wikilab-funders__logos-row">
                  {project.funders.map((f) => (
                    <a
                      key={f.name}
                      href={f.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="wikilab-funders__logo-link"
                    >
                      <img src={f.logo} alt={f.name} className="wikilab-funders__logo" />
                    </a>
                  ))}
                </div>
              )}
              <p className="wikilab-project-funding__note">{project.fundingNote}</p>
            </div>
          )}
        </section>

        {/* ── Photos ── */}
        {project.photos && project.photos.length > 0 && (
          <div
            className={`wikilab-gallery${project.photos.length === 1 ? ' wikilab-gallery--1' : project.photos.length === 2 ? ' wikilab-gallery--2' : ' wikilab-gallery--3'}`}
            style={
              project.photos.length > 4 ? { gridTemplateColumns: 'repeat(3, 1fr)' } : undefined
            }
          >
            {project.photos.map((photo, i) => (
              <img key={i} src={photo} alt={`${project.name}`} />
            ))}
          </div>
        )}

        {/* ── Partenaires ── */}
        {project.partners.length > 0 && project.id !== 'projets-du-lab' && (
          <section className="wikilab-project-section">
            <h2>Partenaires</h2>
            <div className="wikilab-project-partners">
              {project.partners.map((p) => (
                <div key={p.name} className="wikilab-partner-card">
                  {p.logo ? (
                    <img src={p.logo} alt={p.name} className="wikilab-partner-card__logo" />
                  ) : (
                    <div className="wikilab-partner-card__placeholder">{p.name.charAt(0)}</div>
                  )}
                  <div className="wikilab-partner-card__info">
                    <strong>
                      {p.url ? (
                        <a href={p.url} target="_blank" rel="noopener noreferrer">
                          {p.name}
                        </a>
                      ) : (
                        p.name
                      )}
                    </strong>
                    <span className="wikilab-partner-card__country">{p.country}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── Ressources ── */}
        <section className="wikilab-project-section">
          <h2>
            Ressources
            <span className="wikilab-project-count">{projectResources.length}</span>
          </h2>

          {projectResources.length === 0 ? (
            <div className="wikilab-project-empty">
              Les ressources de ce projet seront bientôt disponibles.
            </div>
          ) : sectionedResources ? (
            sectionedResources.map((s) => (
              <div key={s.name} className="wikilab-project-section-group">
                <h3 className="wikilab-project-section-group__title">
                  {s.name
                    .split('/')
                    .map((x) => x.trim())
                    .join(' : ')}
                </h3>
                <div className="wikilab-project-resources">
                  {s.items.map((r) => renderResourceCard(r, 'h4'))}
                </div>
              </div>
            ))
          ) : (
            <div className="wikilab-project-resources">
              {projectResources.map((r) => renderResourceCard(r))}
            </div>
          )}

          <div
            style={{
              marginTop: '2rem',
              display: 'flex',
              gap: '1rem',
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}
          >
            <Link
              to={`/catalogue?projet=${project.id}`}
              className="button wikilab-project-btn-catalogue"
              style={{ backgroundColor: project.color, borderColor: project.color }}
            >
              Voir dans le catalogue
            </Link>
            <Link to="/" className="button wikilab-project-btn-home">
              Retour à la page d'accueil
            </Link>
          </div>
        </section>
      </main>
    </Layout>
  );
}
