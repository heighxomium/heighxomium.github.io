import { Link } from 'react-router'
import { organization } from '../data/organization'
import { repos, type Repo } from '../data/repos'
import SafeImage from './SafeImage'

function ProjectIndexLink({ repo }: { repo: Repo }) {
  const content = (
    <>
      <span className="project-index-name">{repo.name}</span>
      <span className="project-index-language">{repo.language}</span>
      <span className="project-index-arrow" aria-hidden="true">{repo.detailsPath ? '→' : '↗'}</span>
    </>
  )

  if (repo.detailsPath) {
    return <Link to={repo.detailsPath}>{content}</Link>
  }

  return (
    <a href={repo.url} target="_blank" rel="noopener noreferrer">
      {content}
    </a>
  )
}

export default function OrganizationOverview() {
  const { hero, principles, featuredProject } = organization
  const featuredRepo = repos.find((repo) => repo.name === featuredProject.repoName)
  const featuredPath = featuredRepo?.detailsPath

  return (
    <section id="overview" className="section overview">
      <div className="container overview-grid">
        <div className="overview-copy">
          <p className="overview-tag">{hero.eyebrow}</p>
          <h1 className="overview-title">
            {hero.title}
            <br />
            <span>{hero.titleAccent}</span>
          </h1>
          <p className="overview-description">
            <strong>{organization.name}</strong> {organization.description}
          </p>
          <div className="overview-actions">
            <Link to="/?section=repositories" className="overview-cta">
              {hero.primaryAction} <span aria-hidden="true">→</span>
            </Link>
            <a
              href="https://github.com/heighxomium"
              target="_blank"
              rel="noopener noreferrer"
              className="overview-link"
            >
              {hero.secondaryAction} <span aria-hidden="true">↗</span>
            </a>
          </div>
          <dl className="overview-meta">
            <div>
              <dt>Public projects</dt>
              <dd>{repos.length}</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>{organization.focus}</dd>
            </div>
          </dl>
        </div>
        <aside className="project-index project-showcase" aria-labelledby="project-index-title">
          <div className="project-index-header">
            <div>
              <p>{featuredRepo ? 'Featured project' : 'Project index'}</p>
              <h2 id="project-index-title">{featuredRepo?.name ?? 'Current repositories'}</h2>
            </div>
            <span>{repos.length}</span>
          </div>
          {featuredRepo && featuredPath && (
            <Link to={featuredPath} className="project-preview">
              <div className="project-preview-browser" aria-hidden="true">
                <span className="project-preview-dot" />
                <span className="project-preview-dot" />
                <span className="project-preview-dot" />
              </div>
              <SafeImage
                className="project-preview-image"
                src={featuredProject.image}
                alt={featuredProject.imageAlt}
                fallbackLabel={featuredRepo.name}
                width={576}
                height={1166}
                loading="eager"
                decoding="async"
              />
              <span className="project-preview-cta">
                View {featuredRepo.name} <span aria-hidden="true">→</span>
              </span>
            </Link>
          )}
          <ul className="project-index-list project-index-list-compact">
            {repos.map((repo) => (
              <li key={repo.name}>
                <ProjectIndexLink repo={repo} />
              </li>
            ))}
          </ul>
          <p className="project-index-footer">
            <span className="status-dot" aria-hidden="true" />
            Public repository index
          </p>
        </aside>
      </div>
      <div className="container principles-section">
        <div className="section-heading-row principles-heading">
          <div>
            <p className="overview-tag">{principles.eyebrow}</p>
            <h2 id="values-title" className="section-title">{principles.title}</h2>
          </div>
          <p className="principles-note">{principles.note}</p>
        </div>
        <ul className="values-grid" aria-labelledby="values-title">
          {principles.values.map((value, index) => (
            <li key={value.name}>
              <div className="value-card-top">
                <span className="value-number">{String(index + 1).padStart(2, '0')}</span>
                <span className="value-mark" aria-hidden="true">✓</span>
              </div>
              <h3>{value.name}</h3>
              <p>{value.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
