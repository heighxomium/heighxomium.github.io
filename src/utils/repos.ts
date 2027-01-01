import type { Repo } from '../data/repos'

export function filterRepos(repos: Repo[], query: string, topic: string) {
  const term = query.trim().toLowerCase()

  return repos.filter((repo) => {
    const matchesTopic = topic === 'All' || repo.topics.includes(topic)
    const searchable = `${repo.name} ${repo.description} ${repo.language} ${repo.topics.join(' ')}`.toLowerCase()
    return matchesTopic && (!term || searchable.includes(term))
  })
}
