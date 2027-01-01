import { repos } from '../data/repos'
import RepoCard from './RepoCard'

export default function RepoGrid() {
  const sorted = [...repos].sort((a, b) =>
    a.featured && !b.featured ? -1 : b.featured && !a.featured ? 1 : 0,
  )
  const hasMultipleRepos = sorted.length > 1

  return (
    <section id="repositories" className="section">
      <div className="container">
        <h2 className="section-title">Repository showcase</h2>
        <p className="section-subtitle">
          Public projects from the heighxomium organization.
        </p>
        {hasMultipleRepos && (
          <p id="repo-scroll-hint" className="repo-scroll-hint">
            Scroll horizontally to explore more repositories.
          </p>
        )}
        <ul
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
