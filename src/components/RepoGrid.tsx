import { useId, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { repos } from '../data/repos'
import { filterRepos } from '../utils/repos'
import RepoCard from './RepoCard'

const sortedRepos = [...repos].sort((a, b) =>
  a.featured && !b.featured ? -1 : b.featured && !a.featured ? 1 : 0,
)
const topics = Array.from(new Set(repos.flatMap((repo) => repo.topics))).sort()

function getScrollBehavior(): ScrollBehavior {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
}

export default function RepoGrid() {
  const gridRef = useRef<HTMLUListElement>(null)
  const searchId = useId()
  const [query, setQuery] = useState('')
  const [topic, setTopic] = useState('All')
  const hasMultipleRepos = sortedRepos.length > 1

  const visibleRepos = useMemo(
    () => filterRepos(sortedRepos, query, topic),
    [query, topic],
  )

  const hasMultipleVisible = visibleRepos.length > 1
  const hasFilters = query.trim().length > 0 || topic !== 'All'

  function scrollRepositories(direction: number) {
    const grid = gridRef.current
    if (!grid) return
    grid.scrollBy({
      left: direction * grid.clientWidth * 0.8,
      behavior: getScrollBehavior(),
    })
  }

  function handleKeyDown(event: KeyboardEvent<HTMLUListElement>) {
    if (!hasMultipleVisible) return
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      scrollRepositories(event.key === 'ArrowLeft' ? -1 : 1)
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault()
      const grid = gridRef.current
      if (!grid) return
      grid.scrollTo({
        left: event.key === 'Home' ? 0 : grid.scrollWidth,
        behavior: getScrollBehavior(),
      })
    }
  }

  function clearFilters() {
    setQuery('')
    setTopic('All')
  }

  return (
    <section id="repositories" className="section repo-showcase">
      <div className="container">
        <div className="section-heading-row repo-section-heading">
          <div>
            <p className="overview-tag">Public projects</p>
            <h2 className="section-title">Repository showcase</h2>
            <p className="section-subtitle">
              Search and filter a focused collection of open source projects from the heighxomium organization.
            </p>
          </div>
          {hasMultipleVisible && (
            <div className="repo-scroll-controls" role="group" aria-label="Repository carousel controls">
              <button type="button" onClick={() => scrollRepositories(-1)} aria-label="Scroll repositories left">
                <span aria-hidden="true">←</span>
              </button>
              <button type="button" onClick={() => scrollRepositories(1)} aria-label="Scroll repositories right">
                <span aria-hidden="true">→</span>
              </button>
            </div>
          )}
        </div>
        {hasMultipleRepos && (
          <div className="repo-controls">
            <div className="repo-search-field">
              <label htmlFor={searchId}>Search repositories</label>
              <input
                id={searchId}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by name, language, or topic"
              />
            </div>
            <div className="repo-filter-chips" role="group" aria-label="Filter repositories by topic">
              <button
                type="button"
                className={topic === 'All' ? 'active' : ''}
                aria-pressed={topic === 'All'}
                onClick={() => setTopic('All')}
              >
                All <span>{sortedRepos.length}</span>
              </button>
              {topics.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={topic === item ? 'active' : ''}
                  aria-pressed={topic === item}
                  onClick={() => setTopic(item)}
                >
                  {item} <span>{sortedRepos.filter((repo) => repo.topics.includes(item)).length}</span>
                </button>
              ))}
            </div>
          </div>
        )}
        <div className="repo-results-meta">
          <p className="repo-results-count" aria-live="polite">
            Showing {visibleRepos.length} of {sortedRepos.length} repositories
          </p>
          {hasFilters && (
            <button type="button" className="repo-clear-filters" onClick={clearFilters}>
              Clear filters
            </button>
          )}
        </div>
        {hasMultipleVisible && (
          <p id="repo-scroll-hint" className="repo-scroll-hint">
            Scroll or swipe to explore more repositories.
          </p>
        )}
        {visibleRepos.length > 0 ? (
          <ul
            ref={gridRef}
            className="repo-grid"
            aria-label="Repository list"
            aria-describedby={hasMultipleVisible ? 'repo-scroll-hint' : undefined}
            aria-keyshortcuts="ArrowLeft ArrowRight Home End"
            tabIndex={0}
            onKeyDown={handleKeyDown}
          >
            {visibleRepos.map((repo) => (
              <li key={repo.name} className="repo-grid-item">
                <RepoCard repo={repo} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="repo-empty" role="status">
            <h3>No repositories found</h3>
            <p>Try another search or topic.</p>
            <button type="button" className="repo-clear-filters" onClick={clearFilters}>
              Clear filters
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
