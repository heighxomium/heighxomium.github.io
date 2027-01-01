import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { test } from 'node:test'

const indexPath = new URL('../out/index.html', import.meta.url)
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')

test('production export contains hashed assets and both repository routes', (context) => {
  if (!existsSync(indexPath)) {
    context.skip('Run npm run build before the export test')
    return
  }

  const home = read('out/index.html')
  assert.match(home, /_next\/static\/chunks\//)
  assert.doesNotMatch(home, /\/src\/main\.tsx/)
  assert.match(home, /Repository showcase/)
  assert.match(home, /repo-001\/card-background\.jpg/)
  assert.doesNotMatch(home, /Explore repositories/)
  assert.doesNotMatch(home, /Search repositories|Filter repositories by topic|Clear filters/)
  assert.doesNotMatch(home, /data-slot="browser-mockup"/)
  assert.match(home, /data-slot="marquee"/)
  assert.match(home, /data-slot="expandable-card"/)
  assert.match(home, /aria-haspopup="dialog"/)
  assert.match(home, /Our principles/)
  for (const value of ['Efficient', 'Robust', 'Future proof', 'Flexible', 'Quality']) {
    assert.match(home, new RegExp(value))
  }

  for (const route of ['repos/repo.001/index.html', 'repos/repo.cdn/index.html']) {
    assert.ok(existsSync(new URL(`../out/${route}`, import.meta.url)), route)
  }

  const repo001 = read('out/repos/repo.001/index.html')
  const repo001Meta = read('src/data/repo001Meta.ts')
  const repo001ApkUrl = repo001Meta.match(/"downloadUrl": "([^"]+)"/)?.[1]
  assert.ok(repo001ApkUrl)
  assert.match(repo001, /MLBB Plus/)
  assert.match(repo001, /repo-001\/hero-background\.jpg/)
  assert.match(repo001, /data-slot="image-slider"/)
  assert.doesNotMatch(repo001, /Select a screen|id="app-preview"/)
  assert.doesNotMatch(repo001, /Explore the source|See the app, datasets/)
  assert.doesNotMatch(repo001, /Floating guide overlay|Guidance without leaving the game|id="guide-role"/)
  assert.match(repo001, /Hero explorer/)
  assert.ok(repo001.includes(`href="${repo001ApkUrl}"`))
  assert.match(repo001, />Download</)
  assert.match(repo001, /About MLBB Plus/)
  assert.match(repo001, /Use left and right arrow keys to change screenshots/)
  assert.match(repo001, /aria-label="Previous screenshot"/)
  for (const image of ['heroes', 'items', 'patch', 'game-draft']) {
    assert.match(repo001, new RegExp(`background-image:[^>]*repo-001/carousel/${image}\.jpg`))
  }
  assert.doesNotMatch(repo001, /<img[^>]+repo-001\/carousel\/(?:heroes|items|patch|game-draft)\.jpg/)

  const repoCdn = read('out/repos/repo.cdn/index.html')
  assert.doesNotMatch(repoCdn, /test\.com/)
  assert.match(repoCdn, /Full repository structure/)
  assert.match(repoCdn, /Search skills/)

  for (const html of [home, repo001, repoCdn]) {
    assert.doesNotMatch(html, /View on GitHub|GitHub organization|View skill|View release history/)
  }
  for (const html of [home, repoCdn]) {
    assert.doesNotMatch(html, /href="https?:\/\/[^"]*github\.com/i)
  }
  const repo001GithubHrefs = [...repo001.matchAll(/href="([^"]*github\.com[^"]*)"/gi)].map((match) => match[1])
  assert.deepEqual(repo001GithubHrefs, [repo001ApkUrl])
})
