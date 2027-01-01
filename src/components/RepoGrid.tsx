import { useRef } from 'react'
import { repos } from '../data/repos'
import RepoCard from './RepoCard'

export default function RepoGrid() {
  const gridRef = useRef<HTMLUListElement>(null)
  const sorted = [...repos].sort((a, b) =>
    a.featured && !b.featured ? -1 : b.featured && !a.featured ? 1 : 0,
  )
  const hasMultipleRepos = sorted.length > 1

  function scrollRepositories(direction: number) {
    const grid = gridRef.current
    if (!grid) return
    grid.scrollBy({
      left: direction * grid.clientWidth * 0.8,
      behavior: 'smooth',
    })
  }

  return (
    <section id="repositories" className="section repo-showcase">
      <div className="container">
        <div className="section-heading-row repo-section-heading">
          <div>
            <p className="overview-tag">Public projects</p>
            <h2 className="section-title">Repository showcase</h2>
            <p className="section-subtitle">
              A focused collection of open source projects from the heighxomium organization.
            </p>
          </div>
          {hasMultipleRepos && (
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
          <p id="repo-scroll-hint" className="repo-scroll-hint">
            Scroll or swipe to explore more repositories.
          </p>
        )}
        <ul
          ref={gridRef}
          className="repo-grid"
          aria-label="Repository list"
          aria-describedby={hasMultipleRepos ? 'repo-scroll-hint' : undefined}
          tabIndex={0}
        >
          {sorted.map((repo) => (
            <li key={repo.name} className="repo-grid-item">
              <RepoCard repo={repo} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
