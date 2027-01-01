import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { test } from 'node:test'

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
const carousel = read('src/data/repo001Carousel.ts')
const content = read('src/data/repo001Content.ts')
const cdn = read('src/data/repoCdn.ts')
const meta = read('src/data/repo001Meta.ts')

test('repository showcase data preserves all local carousel and feature images', () => {
  const carouselSources = [...carousel.matchAll(/"src": "([^"]+)"/g)].map((match) => match[1])
  assert.equal(carouselSources.length, 24)
  for (const source of carouselSources) {
    assert.ok(existsSync(new URL(`../public/${source.replace(/^\//, '')}`, import.meta.url)), source)
  }

  const featureImages = [...content.matchAll(/image: ["']([^"']+)["']/g)].map((match) => match[1])
  assert.equal(featureImages.length, 4)
  for (const source of featureImages) {
    assert.ok(existsSync(new URL(`../public/${source.replace(/^\//, '')}`, import.meta.url)), source)
  }
})

test('repo.cdn metadata covers the complete skill library without release secrets', () => {
  const skillCount = Number(cdn.match(/"skillCount": (\d+)/)?.[1])
  const slugs = [...cdn.matchAll(/"slug": "/g)]
  assert.ok(skillCount > 0)
  assert.equal(slugs.length, skillCount)
  assert.match(meta, /"downloadUrl": "https:\/\//)
  for (const key of ['apkUrl', 'apkSha256', 'signingCertSha256']) {
    assert.ok(!cdn.includes(key), key)
    assert.ok(!meta.includes(key), key)
  }
})

test('organization values and repository routes remain available', () => {
  const organization = read('src/data/organization.ts')
  for (const value of ['Efficient', 'Robust', 'Future proof', 'Flexible', 'Quality']) {
    assert.ok(organization.includes(value), value)
  }
  for (const route of ['src/app/page.tsx', 'src/app/repos/repo.001/page.tsx', 'src/app/repos/repo.cdn/page.tsx']) {
    assert.ok(existsSync(new URL(`../${route}`, import.meta.url)), route)
  }
})
