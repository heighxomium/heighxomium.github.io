import { Link } from 'react-router'
import type { Repo } from '../data/repos'

export default function RepoCard({ repo }: { repo: Repo }) {
  const monogram = repo.name.replace(/[^a-z0-9]/gi, '').slice(0, 2).toUpperCase()
  const actionLabel = repo.detailsPath ? 'View showcase' : 'View on GitHub'
  const actionIcon = repo.detailsPath ? '→' : '↗'
  const content = (
    <>
      <div className="repo-card-header">
        <span className="repo-monogram" aria-hidden="true">{monogram}</span>
        {repo.featured && <span className="repo-badge">Featured</span>}
      </div>
      <h3 className="repo-name">{repo.name}</h3>
      <p className="repo-description">{repo.description}</p>
      <div className="repo-meta">
        <span className="repo-language">{repo.language}</span>
        {repo.topics.map((topic) => (
          <span key={topic} className="repo-topic">{topic}</span>
        ))}
      </div>
      <span className="repo-card-action">
        {actionLabel} <span aria-hidden="true">{actionIcon}</span>
      </span>
    </>
  )

  if (repo.detailsPath) {
    return (
      <Link to={repo.detailsPath} className="repo-card" aria-label={`${repo.name}: ${actionLabel}`}>
        {content}
      </Link>
    )
  }

  return (
    <a
      href={repo.url}
      target="_blank"
      rel="noopener noreferrer"
      className="repo-card"
      aria-label={`${repo.name}: ${actionLabel}`}
    >
      {content}
    </a>
  )
}
