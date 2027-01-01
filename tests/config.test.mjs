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
  assert.doesNotMatch(home, /Find your next open source project/)
  assert.match(carousel, /ImageSlider/)
  assert.match(carousel, /autoplay=\{false\}/)
  assert.ok(!packageJson.includes('react-router'))
  assert.ok(!packageJson.includes('"swiper"'))
})

test('repository discovery retains keyboard navigation and reduced-motion behavior', () => {
  const showcase = read('src/components/RepoShowcase.tsx')
  assert.doesNotMatch(showcase, /Search repositories|Filter repositories by topic|filterRepos|Clear filters/)
  assert.match(showcase, /aria-keyshortcuts="ArrowLeft ArrowRight Home End"/)
  assert.match(showcase, /prefers-reduced-motion: reduce/)
})

test('repo.001 places app previews after the inside-app features', () => {
  const page = read('src/app/repos/repo.001/page.tsx')
  const featuresIndex = page.indexOf('<section id="features"')
  const previewsIndex = page.indexOf('<RepoCarousel />')
  assert.ok(featuresIndex >= 0 && previewsIndex > featuresIndex)
})

test('custom controls and sections use Velora or shadcn primitives', () => {
  const customFiles = [
    'src/components/RepoShowcase.tsx',
    'src/components/CdnSkills.tsx',
    'src/components/GuideWidget.tsx',
    'src/components/SiteFooter.tsx',
    'src/components/Faq.tsx',
  ]
  for (const file of customFiles) {
    assert.doesNotMatch(read(file), /<(?:button|input|select|footer)\b/, file)
  }
  assert.doesNotMatch(read('src/components/RepoShowcase.tsx'), /Input/)
  assert.match(read('src/components/RepoShowcase.tsx'), /Button/)
  assert.match(read('src/components/CdnSkills.tsx'), /SpotlightCard/)
  assert.match(read('src/components/GuideWidget.tsx'), /Select/)
  assert.match(read('src/components/SiteFooter.tsx'), /FooterColumns/)
  assert.match(read('src/components/Faq.tsx'), /FaqAccordion/)
  assert.match(read('src/components/RepositoryHero.tsx'), /SpotlightCard/)
})
