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
    name: 'repo.001',
    description:
      'MLBB Plus — an Android app (Kotlin + Jetpack Compose) built around Mobile Legends: Bang Bang.',
    url: 'https://github.com/heighxomium/repo.001',
    language: 'Kotlin',
    topics: ['android', 'jetpack-compose', 'gradle'],
    featured: true,
    detailsPath: '/repos/repo.001',
  },
]
