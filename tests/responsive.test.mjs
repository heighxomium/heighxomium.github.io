import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

const indexCss = readFileSync(new URL('../src/index.css', import.meta.url), 'utf8')
const repoCss = readFileSync(new URL('../src/repo001.css', import.meta.url), 'utf8')
const carouselCss = readFileSync(new URL('../src/carousel.css', import.meta.url), 'utf8')
const cdnCss = readFileSync(new URL('../src/repoCdn.css', import.meta.url), 'utf8')

test('global layout uses fluid spacing and wrapping touch-friendly navigation', () => {
  assert.match(indexCss, /\.container\s*\{[^}]*padding:\s*0 clamp\(16px, 4vw, 24px\)/s)
  assert.match(indexCss, /\.section\s*\{[^}]*padding:\s*clamp\(/s)
  assert.match(indexCss, /\.nav\s*\{[^}]*flex-wrap:\s*wrap/s)
  assert.match(indexCss, /\.nav a\s*\{[^}]*min-height:\s*48px/s)
  assert.doesNotMatch(`${repoCss}${cdnCss}`, /min-height:\s*44px/)
})

test('phone preview supports narrow screens and enlarged content', () => {
  assert.match(repoCss, /\.phone-content\s*\{[^}]*overflow-y:\s*auto/s)
  assert.match(repoCss, /\.phone-screen\s*\{[^}]*height:\s*clamp\(/s)
  assert.match(repoCss, /@media \(max-width: 480px\)/)
})

test('image carousel supports wrapping controls and narrow screens', () => {
  assert.match(carouselCss, /\.carousel-controls\s*\{[^}]*flex-wrap:\s*wrap/s)
  assert.match(carouselCss, /\.carousel-dots button\s*\{[^}]*min-height:\s*48px/s)
  assert.match(carouselCss, /\.carousel-image\s*\{[^}]*height:\s*clamp\(/s)
  assert.match(carouselCss, /\.carousel-swiper\s*\{[^}]*width:\s*100%/s)
  assert.match(carouselCss, /\.carousel-swiper \.swiper-slide\s*\{[^}]*height:\s*auto/s)
  assert.match(repoCss, /\.feature-image\s*\{[^}]*object-fit:\s*contain/s)
  assert.match(carouselCss, /@media \(max-width: 480px\)/)
})

test('theme, disclosure, and touch interaction styles are covered', () => {
  assert.match(indexCss, /:root\[data-theme='dark'\]/)
  assert.match(indexCss, /\.repo-card:focus-visible/)
  assert.match(indexCss, /\.detail-disclosure summary/)
  assert.match(carouselCss, /touch-action:\s*pan-y/)
  assert.match(indexCss, /\.project-preview-image/)
  assert.match(indexCss, /\.project-preview-image\s*\{[^}]*object-fit:\s*contain/s)
  assert.doesNotMatch(indexCss, /\.footer-inner > a\s*\{[^}]*min-height:\s*40px/s)
  assert.match(indexCss, /\.repo-controls/)
  assert.match(indexCss, /\.values-section/)
  assert.match(repoCss, /\.workflow-grid/)
  assert.match(repoCss, /\.faq-list/)
})
