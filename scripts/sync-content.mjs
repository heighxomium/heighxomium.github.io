import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const argument = (name) => {
  const index = process.argv.indexOf(name)
  return index >= 0 ? process.argv[index + 1] : undefined
}
const repo001Root = path.resolve(argument('--repo001') ?? process.env.REPO_001_PATH ?? path.join(root, '../github__heighxomium__repo.001'))
const repoCdnRoot = path.resolve(argument('--repocdn') ?? process.env.REPO_CDN_PATH ?? path.join(root, '../github__heighxomium__repo.cdn'))
const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8'))
const write = (file, content) => fs.writeFileSync(path.join(root, file), content)

const heroes = readJson(path.join(repo001Root, 'mlbb/src/main/assets/catalog/heroes.json'))
const items = readJson(path.join(repo001Root, 'mlbb/src/main/assets/catalog/items.json'))
const patch = readJson(path.join(repo001Root, 'mlbb/src/main/assets/patches/latest.json'))
const readmeLines = fs.readFileSync(path.join(repo001Root, '.github/README.md'), 'utf8')
  .split('\n')
  .map((line) => line.trim())
  .filter(Boolean)
const title = readmeLines.find((line) => line.startsWith('# '))?.slice(2) ?? 'MLBB Plus'
const description = readmeLines
  .filter((line) => !line.startsWith('#') && !line.startsWith('!'))
  .at(-1) ?? 'An Android companion app for Mobile Legends: Bang Bang.'
const knowledgeSource = fs.readFileSync(
  path.join(repo001Root, 'mlbb/src/main/java/com/mlbb/plus/ui/model/KnowledgeBase.kt'),
  'utf8',
)
const knowledgeBaseCount = (knowledgeSource.match(/^\s+KnowledgeEntry\s*\(/gm) ?? []).length
if (!knowledgeBaseCount) throw new Error('Could not determine the Knowledge Base entry count')
const guidesRoot = path.join(repo001Root, 'mlbb/src/main/assets/guides')
const laneGuideCount = fs.readdirSync(guidesRoot, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && fs.existsSync(path.join(guidesRoot, entry.name, 'meta.json')))
  .length
const patchTitle = patch.title.includes('—')
  ? patch.title.split('—').slice(1).join('—').trim()
  : patch.title
const repo001Meta = {
  name: 'repo.001',
  title,
  description,
  url: 'https://github.com/heighxomium/repo.001',
  detailsPath: '/repos/repo.001',
  language: 'Kotlin',
  topics: ['android', 'jetpack-compose', 'gradle'],
  featured: true,
  heroCount: heroes.totalHeroes ?? heroes.heroes.length,
  activeItemCount: items.totalActiveItems ?? items.items.filter((item) => item.status === 'active').length,
  knowledgeBaseCount,
  laneGuideCount,
  patch: {
    version: patch.version,
    title: patchTitle,
    server: patch.server,
    season: patch.season,
  },
}
const carouselRoot = path.join(root, 'public/repo-001/carousel')
const carouselExtensions = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.avif'])
const carouselManifestPath = path.join(carouselRoot, 'manifest.json')
const carouselManifest = fs.existsSync(carouselManifestPath) ? readJson(carouselManifestPath) : {}
const carouselFiles = fs.existsSync(carouselRoot)
  ? fs.readdirSync(carouselRoot, { withFileTypes: true })
    .filter((entry) => entry.isFile() && carouselExtensions.has(path.extname(entry.name).toLowerCase()))
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b))
  : []
const carouselSlides = carouselFiles.map((file) => {
  const label = file
    .replace(/\.[^.]+$/, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  const caption = label.replace(/\b\w/g, (character) => character.toUpperCase()) || 'In-game screenshot'
  const metadata = carouselManifest?.[file] ?? {}
  const alt = typeof metadata?.alt === 'string' && metadata.alt.trim() ? metadata.alt : caption
  const slideCaption = typeof metadata?.caption === 'string' && metadata.caption.trim() ? metadata.caption : caption
  return {
    src: `repo-001/carousel/${encodeURIComponent(file)}`,
    alt,
    caption: slideCaption,
  }
})
write('src/data/repo001Carousel.ts', `export interface Repo001CarouselSlide {
  src: string
  alt: string
  caption: string
}

export const repo001CarouselSlides: Repo001CarouselSlide[] = ${JSON.stringify(carouselSlides, null, 2)}
`)

const categoryBySlug = {
  'agent-editing-discipline': 'Delivery & Operations',
  'allowlist-aware-web-access': 'Security & Privacy',
  'analytics-crash-and-privacy': 'Security & Privacy',
  'app-quality-ui-ux': 'Android & UI',
  'background-work-and-notifications': 'Android & UI',
  'brainstorming-and-planning': 'Planning & Quality',
  'branch-and-pr-flow': 'Delivery & Operations',
  'build-and-release': 'Delivery & Operations',
  'ci-secrets-and-tokens': 'Security & Privacy',
  'code-style-lint-detekt': 'Engineering & Data',
  compactness: 'Engineering & Data',
  'data-modeling-and-json': 'Engineering & Data',
  'debugging-and-logging': 'Engineering & Data',
  'dependency-and-gradle-management': 'Engineering & Data',
  'design-system-and-theming': 'Android & UI',
  'docs-management': 'Delivery & Operations',
  'error-handling-and-user-feedback': 'Android & UI',
  'feature-flags-and-remote-config': 'Engineering & Data',
  'git-workflow-and-code-review': 'Delivery & Operations',
  'image-asset-fidelity': 'Android & UI',
  'issues-and-tasks': 'Planning & Quality',
  'iterative-micro-edits': 'Engineering & Data',
  'jetpack-compose-ui': 'Android & UI',
  json: 'Engineering & Data',
  'knowledge-base-navigation': 'Android & UI',
  'kotlin-android-architecture': 'Android & UI',
  'kotlin-codebase-optimization': 'Engineering & Data',
  'license-and-code-protection': 'Security & Privacy',
  'localization-and-strings': 'Android & UI',
  'local-storage-room-datastore': 'Android & UI',
  'media-and-image-loading': 'Android & UI',
  'networking-and-offline-data': 'Engineering & Data',
  'offline-sync-and-conflict': 'Engineering & Data',
  'performance-and-accessibility': 'Android & UI',
  'private-repo-access': 'Security & Privacy',
  python: 'Engineering & Data',
  'refactor-loop': 'Engineering & Data',
  'refactoring-and-migration': 'Engineering & Data',
  'release-and-changelog': 'Delivery & Operations',
  'repo-directory-tree-maintainability': 'Delivery & Operations',
  'repo-operations': 'Delivery & Operations',
  'runner-and-ci': 'Delivery & Operations',
  'secrets-and-private-data-access': 'Security & Privacy',
  'security-hardening': 'Security & Privacy',
  'shell-bash': 'Engineering & Data',
  'skill-authoring-and-maintenance': 'Delivery & Operations',
  'state-management': 'Android & UI',
  testing: 'Planning & Quality',
}
const baseCategories = ['Android & UI', 'Engineering & Data', 'Delivery & Operations', 'Security & Privacy', 'Planning & Quality']
const specialWords = { ui: 'UI', ux: 'UX', ci: 'CI', json: 'JSON', python: 'Python', bash: 'Bash', kotlin: 'Kotlin', android: 'Android', gradle: 'Gradle', detekt: 'Detekt', repo: 'Repo', pr: 'PR', api: 'API', sdk: 'SDK' }

function parseDescription(source) {
  const match = source.match(/^description:[ \t]*(.*)$/m)
  if (!match) throw new Error('Missing skill description')
  const value = match[1].trim()
  if (value === '>-' || value === '>' || value === '>|') {
    const folded = []
    for (const line of source.slice(match.index + match[0].length).split('\n')) {
      if (line.trim() === '---') break
      if (/^\s+\S/.test(line)) folded.push(line.trim())
      else if (!line.trim()) continue
      else break
    }
    return folded.join(' ')
  }
  if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
    return value.slice(1, -1)
  }
  return value
}

function humanize(slug) {
  if (slug === 'app-quality-ui-ux') return 'App Quality & UI/UX'
  return slug.split('-').map((word) => specialWords[word] ?? word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
}

const skillsRoot = path.join(repoCdnRoot, 'skills')
const skills = fs.readdirSync(skillsRoot, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && fs.existsSync(path.join(skillsRoot, entry.name, 'SKILL.md')))
  .map((entry) => entry.name)
  .sort()
  .map((slug) => {
    const source = fs.readFileSync(path.join(skillsRoot, slug, 'SKILL.md'), 'utf8')
    return {
      slug,
      name: humanize(slug),
      category: categoryBySlug[slug] ?? 'Uncategorized',
      description: parseDescription(source),
    }
  })
const categories = [...baseCategories, ...new Set(skills.map((skill) => skill.category).filter((category) => !baseCategories.includes(category)))]

const releasesRoot = path.join(repoCdnRoot, 'releases')
const releases = fs.readdirSync(releasesRoot, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => {
    const releaseRoot = path.join(releasesRoot, entry.name)
    const detailsRoot = path.join(releaseRoot, 'details')
    if (!fs.existsSync(detailsRoot)) return null
    const detailFiles = fs.readdirSync(detailsRoot).filter((file) => file.endsWith('.json')).sort()
    if (!detailFiles.length) return null
    const detail = detailFiles
      .map((file) => ({ file, details: readJson(path.join(detailsRoot, file)) }))
      .sort((a, b) => b.details.versionCode - a.details.versionCode)[0]
    const details = detail.details
    const releaseId = detail.file.replace(/\.details\.json$/, '')
    const appPointer = path.join(releaseRoot, 'app', `${releaseId}.apk.url`)
    const downloadUrl = fs.existsSync(appPointer) ? fs.readFileSync(appPointer, 'utf8').trim() : undefined
    const tagRoot = path.join(releaseRoot, 'latest.tag')
    const tagFile = fs.existsSync(tagRoot) ? fs.readdirSync(tagRoot).sort()[0] : undefined
    const sourceRoot = path.join(releaseRoot, 'source')
    const sourceFile = fs.existsSync(sourceRoot) ? fs.readdirSync(sourceRoot).filter((file) => file.endsWith('.json')).sort()[0] : undefined
    const notesRoot = path.join(releaseRoot, 'release.notes')
    const notesFile = fs.existsSync(notesRoot) ? fs.readdirSync(notesRoot).filter((file) => file.endsWith('.md')).sort()[0] : undefined
    return {
      repository: entry.name,
      details,
      downloadUrl,
      tag: tagFile ? fs.readFileSync(path.join(tagRoot, tagFile), 'utf8').trim() : details.versionName,
      source: sourceFile ? readJson(path.join(sourceRoot, sourceFile)) : {},
      notes: notesFile ? fs.readFileSync(path.join(notesRoot, notesFile), 'utf8') : '',
    }
  })
  .filter(Boolean)
  .sort((a, b) => b.details.versionCode - a.details.versionCode)
if (!releases.length) throw new Error('No published repo.cdn release metadata found')
const latest = releases[0]
const details = latest.details
const repo001Release = releases.find((release) => release.repository === 'repo.001')
if (!repo001Release?.downloadUrl?.startsWith('https://')) {
  throw new Error('Expected a valid HTTPS APK pointer for repo.001 in repo.cdn')
}
repo001Meta.downloadUrl = repo001Release.downloadUrl
write('src/data/repo001Meta.ts', `export const repo001Meta = ${JSON.stringify(repo001Meta, null, 2)} as const\n`)
const releasePaths = fs.readdirSync(releasesRoot, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort()
const placeholderReleasePaths = releasePaths.filter((name) => !fs.existsSync(path.join(releasesRoot, name, 'details')))
const repoCdnMeta = {
  name: 'repo.cdn',
  title: 'repo.cdn',
  description: 'A release distribution and discoverable agent-skill library for heighxomium projects, with versioned Android artifacts and focused engineering guidance.',
  url: 'https://github.com/heighxomium/repo.cdn',
  releasesUrl: 'https://github.com/heighxomium/repo.cdn/releases',
  detailsPath: '/repos/repo.cdn',
  language: 'Markdown / JSON',
  topics: ['releases', 'agent-skills', 'ci-cd', 'android'],
  featured: false,
  skillCount: skills.length,
  releaseCount: releases.length,
  releasePaths,
  placeholderReleasePaths,
  minSdk: details.minSdk,
  targetSdk: details.targetSdk,
  release: {
    tag: latest.tag,
    versionName: details.versionName,
    versionCode: details.versionCode,
    sourceCommit: latest.source.sourceCommit ?? '',
    sourceRepository: latest.repository,
    primarySource: details.primarySource ?? 'github',
    schemaVersion: details.schemaVersion ?? 1,
    rollbackKeepPrevious: details.rollbackPolicy?.keepPrevious ?? false,
    rollbackMaxRetries: details.rollbackPolicy?.maxRetries ?? 0,
    releaseNotesAvailable: !/changelog unavailable/i.test(latest.notes),
    fallbackSourceCount: Array.isArray(details.fallbackSources) ? details.fallbackSources.length : 0,
  },
}

const content = `export interface CdnSkill {
  slug: string
  name: string
  category: string
  description: string
}

export const repoCdnCategories = ${JSON.stringify(categories, null, 2)} as const

export const repoCdnSkills: CdnSkill[] = ${JSON.stringify(skills, null, 2)}

export const repoCdnMeta = ${JSON.stringify(repoCdnMeta, null, 2)} as const
`
write('src/data/repoCdn.ts', content)
console.log(`Synced ${repo001Meta.heroCount} heroes, ${repo001Meta.activeItemCount} active items, ${skills.length} skills, ${releases.length} release(s), and ${carouselSlides.length} screenshot(s)`)
