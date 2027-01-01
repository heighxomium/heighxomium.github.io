import { repos } from '../data/repos'
import RepoCard from './RepoCard'

export default function RepoGrid() {
  const sorted = [...repos].sort((a, b) =>
    a.featured && !b.featured ? -1 : b.featured && !a.featured ? 1 : 0,
  )

  return (
    <section id="repositories" className="section">
      <div className="container">
        <h2 className="section-title">Repository showcase</h2>
        <p className="section-subtitle">
          Public projects from the heighxomium organization.
        </p>
        <div
          className="repo-grid"
          role="region"
          aria-label="Repository list"
          tabIndex={0}
        >
          {sorted.map((repo) => (
            <RepoCard key={repo.name} repo={repo} />
          ))}
        </div>
      </div>
    </section>
  )
}
