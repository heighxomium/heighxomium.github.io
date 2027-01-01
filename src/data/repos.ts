import { repo001Meta } from './repo001'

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
]
