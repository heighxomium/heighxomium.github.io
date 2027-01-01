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
const { repos } = await server.ssrLoadModule('/src/data/repos.ts')
const { getSafeImageSource } = await server.ssrLoadModule('/src/utils/image.ts')
const { default: App } = await server.ssrLoadModule('/src/App.tsx')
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

test('image fallback preserves valid sources and creates a fallback on failure', () => {
  const source = 'repo-001/heroes/miya.webp'
  assert.equal(getSafeImageSource(source, false, 'Miya'), source)
  const fallback = getSafeImageSource(source, true, 'Miya')
  assert.match(fallback, /^data:image\/svg\+xml/)
  assert.notEqual(fallback, source)
})

test('home route renders the organization overview and repository showcase', () => {
  const html = renderToString(
    React.createElement(MemoryRouter, { initialEntries: ['/'] }, React.createElement(App)),
  )
  assert.match(html, /Organization overview/)
  assert.match(html, /Repository showcase/)
  assert.match(html, /repo\.001/)
})

test('repo.001 route renders the showcase and uses shared metadata', () => {
  const html = renderToString(
    React.createElement(
      MemoryRouter,
      { initialEntries: [repo001Meta.detailsPath] },
      React.createElement(App),
    ),
  )
  assert.match(html, /MLBB Plus/)
  assert.match(html, /Interactive app preview/)
  assert.match(html, /Guide display mode/)
  assert.ok(html.includes(String(repo001Meta.heroCount)))
  assert.ok(html.includes(repo001Meta.patch.version))
  assert.match(html, /Full/)
})
