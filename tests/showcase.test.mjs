import assert from 'node:assert/strict'
import { after, test } from 'node:test'
import React from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'

const server = await createServer({
  appType: 'custom',
  logLevel: 'silent',
  server: { middlewareMode: true },
})

const { repo001Meta, repo001Heroes, repo001Items, guideLanes } = await server.ssrLoadModule('/src/data/repo001.ts')
const { repoCdnMeta, repoCdnSkills, repoCdnCategories } = await server.ssrLoadModule('/src/data/repoCdn.ts')
const { repos } = await server.ssrLoadModule('/src/data/repos.ts')
const { getSafeImageSource } = await server.ssrLoadModule('/src/utils/image.ts')
const { default: App } = await server.ssrLoadModule('/src/App.tsx')
const { default: ImageCarousel } = await server.ssrLoadModule('/src/components/repo001/ImageCarousel.tsx')
const { MemoryRouter } = await server.ssrLoadModule('/tests/router.ts')

after(async () => {
  await server.close()
})

test('repository metadata has one source for routes and showcase values', () => {
  const repo = repos.find((item) => item.name === repo001Meta.name)
  assert.equal(repo?.detailsPath, repo001Meta.detailsPath)
  assert.equal(repo001Meta.laneGuideCount, guideLanes.length)
  assert.ok(repo001Meta.heroCount >= repo001Heroes.length)
  assert.ok(repo001Meta.activeItemCount >= repo001Items.length)
  assert.match(repo001Meta.patch.version, /^\d+\.\d+\.\d+$/)
})

test('repo.cdn metadata covers the complete skill library and route', () => {
  const repo = repos.find((item) => item.name === repoCdnMeta.name)
  assert.equal(repo?.detailsPath, repoCdnMeta.detailsPath)
  assert.equal(repoCdnMeta.skillCount, repoCdnSkills.length)
  assert.ok(repoCdnSkills.length > 0)
  assert.equal(new Set(repoCdnSkills.map((skill) => skill.slug)).size, repoCdnSkills.length)
  for (const skill of repoCdnSkills) {
    assert.ok(repoCdnCategories.includes(skill.category))
  }
  assert.equal(repoCdnMeta.release.fallbackSourceCount, 0)
  const serializedMeta = JSON.stringify(repoCdnMeta)
  assert.ok(!serializedMeta.includes('apkUrl'))
  assert.ok(!serializedMeta.includes('apkSha256'))
  assert.ok(!serializedMeta.includes('signingCertSha256'))
})

test('image fallback preserves valid sources and creates a fallback on failure', () => {
  const source = 'repo-001/heroes/miya.webp'
  assert.equal(getSafeImageSource(source, false, 'Miya'), source)
  const fallback = getSafeImageSource(source, true, 'Miya')
  assert.match(fallback, /^data:image\/svg\+xml/)
  assert.notEqual(fallback, source)
})

test('image carousel renders empty and populated accessible states', () => {
  const emptyHtml = renderToString(React.createElement(ImageCarousel, { slides: [] }))
  assert.match(emptyHtml, /Screenshots coming soon/)

  const html = renderToString(React.createElement(ImageCarousel, {
    slides: [
      { src: 'repo-001/carousel/hero-explorer.png', alt: 'Hero Explorer', caption: 'Hero Explorer' },
      { src: 'repo-001/carousel/floating-guide.webp', alt: 'Floating Guide', caption: 'Floating Guide' },
    ],
  }))
  assert.match(html, /aria-roledescription="carousel"/)
  assert.match(html, /Previous screenshot/)
  assert.match(html, /Next screenshot/)
  assert.match(html, /1 \/ 2/)
  assert.match(html, /Hero Explorer/)
  assert.match(html, /Go to screenshot 2/)
})

test('home route renders the organization overview and repository showcase', () => {
  const html = renderToString(
    React.createElement(MemoryRouter, { initialEntries: ['/'] }, React.createElement(App)),
  )
  assert.match(html, /Organization overview/)
  assert.match(html, /Repository showcase/)
  assert.match(html, /repo\.001/)
  assert.match(html, /repo\.cdn/)
})

test('repo.cdn route renders release structure and the searchable skill library', () => {
  const html = renderToString(
    React.createElement(
      MemoryRouter,
      { initialEntries: [repoCdnMeta.detailsPath] },
      React.createElement(App),
    ),
  )
  assert.match(html, /repo\.cdn/)
  assert.match(html, /Full repository structure/)
  assert.match(html, /Release distribution/)
  assert.match(html, /Search skills/)
  assert.ok(html.includes(String(repoCdnMeta.skillCount)))
  assert.ok(html.includes(repoCdnSkills[0].slug))
})

test('repo.001 route renders the showcase and uses shared metadata', () => {
  const html = renderToString(
    React.createElement(
      MemoryRouter,
      { initialEntries: [repo001Meta.detailsPath] },
      React.createElement(App),
    ),
  )
  assert.ok(html.includes(repo001Meta.title))
  assert.match(html, /Interactive app preview/)
  assert.match(html, /Screenshots coming soon/)
  assert.match(html, /Guide display mode/)
  assert.ok(html.includes(String(repo001Meta.heroCount)))
  assert.ok(html.includes(repo001Meta.patch.version))
  assert.match(html, /Full/)
})
