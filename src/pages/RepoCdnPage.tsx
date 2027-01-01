import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router'
import {
  repoCdnCategories,
  repoCdnMeta,
  repoCdnSkills,
} from '../data/repoCdn'
import '../repo001.css'
import '../repoCdn.css'

const categoryCounts = repoCdnCategories.map((category) => ({
  category,
  count: repoCdnSkills.filter((skill) => skill.category === category).length,
}))

const releaseSteps = [
  'Source commit',
  'Build & validate',
  'Signed artifact',
  'Release metadata',
  'Rollback-safe delivery',
]

export default function RepoCdnPage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const release = repoCdnMeta.release

  useEffect(() => {
    document.title = `${repoCdnMeta.title} — heighxomium`
  }, [])

  const filteredSkills = useMemo(() => {
    const term = query.trim().toLowerCase()
    return repoCdnSkills.filter((skill) => {
      const matchesCategory = category === 'All' || skill.category === category
      const matchesQuery = !term || `${skill.name} ${skill.slug} ${skill.category} ${skill.description}`.toLowerCase().includes(term)
      return matchesCategory && matchesQuery
    })
  }, [category, query])

  function clearFilters() {
    setQuery('')
    setCategory('All')
  }

  return (
    <>
      <section className="repo-detail-hero cdn-hero">
        <div className="container repo-detail-hero-grid">
          <div className="repo-detail-copy">
            <Link to="/?section=repositories" className="back-link">← All repositories</Link>
            <p className="overview-tag">Repository spotlight</p>
            <h1 className="repo-detail-title">{repoCdnMeta.title}</h1>
            <p className="repo-detail-description">{repoCdnMeta.description}</p>
            <div className="repo-detail-actions">
              <a
                className="button button-primary"
                href={repoCdnMeta.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                View on GitHub
              </a>
              <Link className="button button-secondary" to={`${repoCdnMeta.detailsPath}?section=skills`}>
                Browse skills
              </Link>
            </div>
            <dl className="repo-stats">
              <div><dt>Skills</dt><dd>{repoCdnMeta.skillCount}</dd></div>
              <div><dt>Published releases</dt><dd>{repoCdnMeta.releaseCount}</dd></div>
              <div><dt>Min SDK</dt><dd>{repoCdnMeta.minSdk}</dd></div>
              <div><dt>Target SDK</dt><dd>{repoCdnMeta.targetSdk}</dd></div>
            </dl>
          </div>
          <div className="cdn-structure-card">
            <p className="preview-label">Full repository structure</p>
            <div className="cdn-tree">
              <div>
                <span>releases/</span>
                <p>APK metadata, tags, source revisions, release notes, and rollback policy.</p>
                <strong>repo.001 · repo.002 placeholder</strong>
              </div>
              <div>
                <span>skills/</span>
                <p>{repoCdnMeta.skillCount} focused SKILL.md guides across Android, engineering, delivery, security, and quality.</p>
                <strong>One directory per skill</strong>
              </div>
              <div>
                <span>README.md</span>
                <p>Empty placeholder; this showcase uses the complete tree and release metadata.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="release" className="section cdn-release-section">
        <div className="container">
          <p className="overview-tag">Release distribution</p>
          <h2 className="section-title">Traceable from source to artifact</h2>
          <p className="section-subtitle">
            repo.cdn distributes the repo.001 Android release with version, source, signing,
            integrity, and rollback metadata kept alongside the artifact.
          </p>
          <div className="cdn-release-grid">
            <div className="cdn-release-card">
              <span>Latest tag</span>
              <strong>{release.tag}</strong>
              <p>Version {release.versionName} · Code {release.versionCode}</p>
            </div>
            <div className="cdn-release-card">
              <span>Source revision</span>
              <strong>{release.sourceRepository} · {release.sourceCommit.slice(0, 7)}</strong>
              <p>{release.primarySource} · schema v{release.schemaVersion}</p>
            </div>
            <div className="cdn-release-card">
              <span>Android compatibility</span>
              <strong>SDK {repoCdnMeta.minSdk} → {repoCdnMeta.targetSdk}</strong>
              <p>Minimum and target SDK values from the release details.</p>
            </div>
            <div className="cdn-release-card">
              <span>Rollback policy</span>
              <strong>Keep previous · {release.rollbackMaxRetries} retries</strong>
              <p>{release.rollbackKeepPrevious ? 'Previous artifacts are retained.' : 'Previous artifacts are not retained.'}</p>
            </div>
          </div>
          <div className="cdn-pipeline" aria-label="Release flow">
            {releaseSteps.map((step, index) => (
              <div key={step}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <p>{step}</p>
              </div>
            ))}
          </div>
          <div className="cdn-release-footer">
            <p>
              {release.releaseNotesAvailable
                ? 'Release notes are available.'
                : 'Changelog unavailable in this release record; the source commit is recorded.'}
              {' '}Fallback sources recorded: {release.fallbackSourceCount}.
            </p>
            <a
              className="text-button"
              href={repoCdnMeta.releasesUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              View release history ↗
            </a>
          </div>
        </div>
      </section>

      <section id="skills" className="section cdn-skills-section">
        <div className="container">
          <p className="overview-tag">Agent skill library</p>
          <h2 className="section-title">{repoCdnMeta.skillCount} focused skills, one discoverable structure</h2>
          <p className="section-subtitle">
            Every skill has its own SKILL.md file with a purpose, usage guidance, invariants,
            verification checklist, and failure recovery notes.
          </p>
          <div className="cdn-skill-controls">
            <div className="cdn-search-field">
              <label htmlFor="cdn-skill-search">Search skills</label>
              <input
                id="cdn-skill-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by name, topic, or description"
              />
            </div>
            <div className="cdn-filter-chips" role="group" aria-label="Filter skills by category">
              <button
                type="button"
                className={category === 'All' ? 'active' : ''}
                aria-pressed={category === 'All'}
                onClick={() => setCategory('All')}
              >
                All <span>{repoCdnMeta.skillCount}</span>
              </button>
              {categoryCounts.map((item) => (
                <button
                  key={item.category}
                  type="button"
                  className={category === item.category ? 'active' : ''}
                  aria-pressed={category === item.category}
                  onClick={() => setCategory(item.category)}
                >
                  {item.category} <span>{item.count}</span>
                </button>
              ))}
            </div>
          </div>
          <p className="cdn-results-count" aria-live="polite">
            Showing {filteredSkills.length} of {repoCdnMeta.skillCount} skills
          </p>
          {filteredSkills.length > 0 ? (
            <ul className="cdn-skill-grid">
              {filteredSkills.map((skill) => (
                <li key={skill.slug} className="cdn-skill-card">
                  <div className="cdn-skill-card-header">
                    <span className="cdn-category-badge">{skill.category}</span>
                    <span className="cdn-skill-slug">{skill.slug}</span>
                  </div>
                  <h3>{skill.name}</h3>
                  <p>{skill.description}</p>
                  <a
                    href={`${repoCdnMeta.url}/tree/main/skills/${skill.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${skill.name} skill on GitHub`}
                  >
                    View skill ↗
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <div className="cdn-empty-state" role="status">
              <h3>No matching skills</h3>
              <p>Try another search or category.</p>
              <button type="button" className="button button-secondary" onClick={clearFilters}>
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="repo-detail-cta">
        <div className="container">
          <div>
            <h2>Explore repo.cdn</h2>
            <p>Browse release artifacts and skill instructions on GitHub.</p>
          </div>
          <a
            className="button button-primary"
            href={repoCdnMeta.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open repo.cdn
          </a>
        </div>
      </section>
      <p className="asset-credit">
        Built from the complete repo.cdn tree, including all {repoCdnMeta.skillCount} SKILL.md files
        and release metadata. README.md is empty.
      </p>
    </>
  )
}
