import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router'
import DetailDisclosure from '../components/DetailDisclosure'
import {
  repoCdnCategories,
  repoCdnMeta,
  repoCdnSkills,
} from '../data/repoCdn'
import { repoCdnContent } from '../data/repoCdnContent'
import '../repo001.css'
import '../repoCdn.css'

const categoryCounts = repoCdnCategories.map((category) => ({
  category,
  count: repoCdnSkills.filter((skill) => skill.category === category).length,
}))

const structureCopy = repoCdnContent.structure
const releaseCopy = repoCdnContent.release
const skillCopy = repoCdnContent.skills
const ctaCopy = repoCdnContent.cta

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

  const faqs = [
    { question: 'What is repo.cdn?', answer: repoCdnMeta.description },
    {
      question: 'Is README.md the documentation?',
      answer: 'No. This showcase uses the complete repository tree and release metadata; README.md is an empty placeholder.',
    },
    {
      question: 'Where can I browse the skills?',
      answer: `Use the searchable skill library above to explore all ${repoCdnMeta.skillCount} skills, or open the repository on GitHub.`,
    },
    {
      question: 'Which release is shown?',
      answer: `The showcase currently displays ${release.tag} (${release.versionName}) with its source and compatibility metadata.`,
    },
  ]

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
              {structureCopy.map((item) => (
                <div key={item.path}>
                  <span>{item.path}</span>
                  <p>{item.description}</p>
                  {item.meta && <strong>{item.meta}</strong>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="release" className="section cdn-release-section">
        <div className="container">
          <p className="overview-tag">{releaseCopy.eyebrow}</p>
          <h2 className="section-title">{releaseCopy.title}</h2>
          <p className="section-subtitle">{releaseCopy.subtitle}</p>
          <div className="cdn-release-grid">
            <div className="cdn-release-card">
              <span>{releaseCopy.latestTagLabel}</span>
              <strong>{release.tag}</strong>
              <p>{releaseCopy.versionLabel} {release.versionName} · {releaseCopy.codeLabel} {release.versionCode}</p>
            </div>
            <div className="cdn-release-card">
              <span>{releaseCopy.sourceRevisionLabel}</span>
              <strong>{release.sourceRepository} · {release.sourceCommit.slice(0, 7)}</strong>
              <p>{release.primarySource} · {releaseCopy.schemaLabel}{release.schemaVersion}</p>
            </div>
            <div className="cdn-release-card">
              <span>{releaseCopy.compatibilityLabel}</span>
              <strong>{releaseCopy.sdkLabel} {repoCdnMeta.minSdk} → {repoCdnMeta.targetSdk}</strong>
              <p>{releaseCopy.compatibilityDescription}</p>
            </div>
            <div className="cdn-release-card">
              <span>{releaseCopy.rollbackLabel}</span>
              <strong>{releaseCopy.keepPreviousLabel} · {release.rollbackMaxRetries} {releaseCopy.retriesLabel}</strong>
              <p>{release.rollbackKeepPrevious ? releaseCopy.previousRetained : releaseCopy.previousNotRetained}</p>
            </div>
          </div>
          <div className="cdn-pipeline" aria-label="Release flow">
            {releaseCopy.steps.map((step, index) => (
              <div key={step}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <p>{step}</p>
              </div>
            ))}
          </div>
          <div className="cdn-release-footer">
            <p>
              {release.releaseNotesAvailable ? releaseCopy.notesAvailable : releaseCopy.notesUnavailable}
              {' '}{releaseCopy.fallbackLabel} {release.fallbackSourceCount}.
            </p>
            <a
              className="text-button"
              href={repoCdnMeta.releasesUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {releaseCopy.historyLabel}
            </a>
          </div>
        </div>
      </section>

      <section id="skills" className="section cdn-skills-section">
        <div className="container">
          <p className="overview-tag">{skillCopy.eyebrow}</p>
          <h2 className="section-title">{skillCopy.title}</h2>
          <p className="section-subtitle">{skillCopy.subtitle}</p>
          <div className="cdn-skill-controls">
            <div className="cdn-search-field">
              <label htmlFor="cdn-skill-search">{skillCopy.searchLabel}</label>
              <input
                id="cdn-skill-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={skillCopy.searchPlaceholder}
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
            {skillCopy.resultsPrefix} {filteredSkills.length} of {repoCdnMeta.skillCount} {skillCopy.resultsSuffix}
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
              <h3>{skillCopy.emptyTitle}</h3>
              <p>{skillCopy.emptyDescription}</p>
              <button type="button" className="button button-secondary" onClick={clearFilters}>
                {skillCopy.clearLabel}
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="section faq-showcase" aria-labelledby="cdn-faq-title">
        <div className="container faq-container">
          <p className="overview-tag">Good to know</p>
          <h2 id="cdn-faq-title" className="section-title">Frequently asked questions</h2>
          <div className="faq-list">
            {faqs.map((faq) => (
              <DetailDisclosure key={faq.question} title={faq.question}>
                <p>{faq.answer}</p>
              </DetailDisclosure>
            ))}
          </div>
        </div>
      </section>

      <section className="repo-detail-cta">
        <div className="container">
          <div>
            <h2>{ctaCopy.title}</h2>
            <p>{ctaCopy.description}</p>
          </div>
          <a
            className="button button-primary"
            href={repoCdnMeta.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {ctaCopy.action}
          </a>
        </div>
      </section>
      <p className="asset-credit">{repoCdnContent.assetCredit}</p>
    </>
  )
}
