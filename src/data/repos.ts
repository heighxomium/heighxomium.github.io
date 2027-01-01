import { repo001Meta } from './repo001Meta'
import { repoCdnMeta } from './repoCdn'

export interface Repo {
  name: string
  description: string
  url: string
  language: string
  topics: readonly string[]
  featured?: boolean
  detailsPath?: string
  backgroundImage?: string
}

export const repos: Repo[] = [
  {
    name: repo001Meta.name,
    description: repo001Meta.description,
    url: repo001Meta.url,
    language: repo001Meta.language,
    topics: repo001Meta.topics,
    featured: repo001Meta.featured,
    detailsPath: repo001Meta.detailsPath,
    backgroundImage: 'repo-001/card-background.jpg',
  },
  {
    name: repoCdnMeta.name,
    description: repoCdnMeta.description,
    url: repoCdnMeta.url,
    language: repoCdnMeta.language,
    topics: repoCdnMeta.topics,
    featured: repoCdnMeta.featured,
    detailsPath: repoCdnMeta.detailsPath,
  },
]
