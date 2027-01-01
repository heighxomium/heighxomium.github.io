import { repo001Meta } from './repo001'
import { repoCdnMeta } from './repoCdn'

export interface Repo {
  name: string
  description: string
  url: string
  language: string
  topics: string[]
  featured?: boolean
  detailsPath?: string
}

export const repos: Repo[] = [
  {
    name: repo001Meta.name,
    description: repo001Meta.description,
    url: repo001Meta.url,
    language: 'Kotlin',
    topics: ['android', 'jetpack-compose', 'gradle'],
    featured: true,
    detailsPath: repo001Meta.detailsPath,
  },
  {
    name: repoCdnMeta.name,
    description: repoCdnMeta.description,
    url: repoCdnMeta.url,
    language: 'Markdown / JSON',
    topics: ['releases', 'agent-skills', 'ci-cd', 'android'],
    detailsPath: repoCdnMeta.detailsPath,
  },
]
