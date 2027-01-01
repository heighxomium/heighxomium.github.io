import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')

test('Next.js static export is configured for GitHub Pages', () => {
  const config = read('next.config.ts')
  assert.match(config, /output: 'export'/)
  assert.match(config, /trailingSlash: true/)
  assert.match(config, /unoptimized: true/)
  assert.match(read('.github/workflows/pages.yml'), /path: out/)
})

test('the rewrite uses Velora and removes the previous router and carousel stack', () => {
  const home = read('src/app/page.tsx')
  const carousel = read('src/components/RepoCarousel.tsx')
  const packageJson = read('package.json')
  assert.match(home, /AuroraBackground/)
  assert.match(home, /AnimatedGradientText/)
  assert.match(carousel, /ImageSlider/)
  assert.match(carousel, /autoplay=\{false\}/)
  assert.ok(!packageJson.includes('react-router'))
  assert.ok(!packageJson.includes('"swiper"'))
})

test('repository discovery retains filtering, keyboard navigation, and reduced-motion behavior', () => {
  const showcase = read('src/components/RepoShowcase.tsx')
  assert.match(showcase, /filterRepos/)
  assert.match(showcase, /Search repositories/)
  assert.match(showcase, /aria-keyshortcuts="ArrowLeft ArrowRight Home End"/)
  assert.match(showcase, /prefers-reduced-motion: reduce/)
})
