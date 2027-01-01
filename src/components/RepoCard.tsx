import { Link } from 'react-router'
import type { Repo } from '../data/repos'

export default function RepoCard({ repo }: { repo: Repo }) {
  const content = (
    <>
      <div className="repo-card-header">
        <h3 className="repo-name">{repo.name}</h3>
        {repo.featured && <span className="repo-badge">Featured</span>}
      </div>
      <p className="repo-description">{repo.description}</p>
      <div className="repo-meta">
        <span className="repo-language">{repo.language}</span>
        {repo.topics.map((topic) => (
          <span key={topic} className="repo-topic">
            {topic}
          </span>
        ))}
      </div>
    </>
  )

  if (repo.detailsPath) {
    return (
      <Link to={repo.detailsPath} className="repo-card">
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
    >
      {content}
    </a>
  )
}
