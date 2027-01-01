import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import type { Repo001CarouselSlide } from '../../data/repo001Carousel'
import { repo001Content } from '../../data/repo001Content'
import SafeImage from '../SafeImage'

interface ImageCarouselProps {
  slides: Repo001CarouselSlide[]
}

export default function ImageCarousel({ slides }: ImageCarouselProps) {
  const [index, setIndex] = useState(0)
  const startX = useRef<number | null>(null)
  const copy = repo001Content.carousel
  const currentIndex = slides.length ? Math.min(index, slides.length - 1) : 0
  const currentSlide = slides[currentIndex]
  const hasPrevious = currentIndex > 0
  const hasNext = currentIndex < slides.length - 1

  function showPrevious() {
    if (hasPrevious) setIndex(currentIndex - 1)
  }

  function showNext() {
    if (hasNext) setIndex(currentIndex + 1)
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      showPrevious()
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      showNext()
    } else if (event.key === 'Home') {
      event.preventDefault()
      setIndex(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      setIndex(slides.length - 1)
    }
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'mouse') return
    startX.current = event.clientX
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
    if (startX.current === null) return
    const distance = event.clientX - startX.current
    startX.current = null
    if (Math.abs(distance) < 40) return
    if (distance < 0) showNext()
    else showPrevious()
  }

  function handlePointerCancel() {
    startX.current = null
  }

  return (
    <section id="screenshots" className="section image-carousel-section" aria-labelledby="image-carousel-title">
      <div className="container">
        <p className="overview-tag">{copy.eyebrow}</p>
        <h2 id="image-carousel-title" className="section-title">{copy.title}</h2>
        <p className="section-subtitle">{copy.description}</p>
        {currentSlide ? (
          <div className="image-carousel" role="region" aria-roledescription="carousel" aria-label={copy.ariaLabel}>
            <div className="carousel-frame">
              <div className="carousel-browser-bar" aria-hidden="true">
                <span className="carousel-browser-dots">
                  <span className="carousel-browser-dot" />
                  <span className="carousel-browser-dot" />
                  <span className="carousel-browser-dot" />
                </span>
                <span className="carousel-browser-label">{copy.ariaLabel}</span>
              </div>
              <div
                className="carousel-viewport"
                role="group"
                tabIndex={0}
                onKeyDown={handleKeyDown}
                onPointerDown={handlePointerDown}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerCancel}
                aria-label={copy.keyboardLabel}
                aria-keyshortcuts="ArrowLeft ArrowRight Home End"
              >
                <SafeImage
                  key={currentSlide.src}
                  className="carousel-image"
                  src={currentSlide.src}
                  alt={currentSlide.alt}
                  fallbackLabel={currentSlide.caption}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
            <div className="carousel-controls">
              <button type="button" className="button button-secondary" onClick={showPrevious} disabled={!hasPrevious}>
                {copy.previousLabel}
              </button>
              <span className="carousel-count">
                {`${currentIndex + 1} / ${slides.length}`}
              </span>
              <button type="button" className="button button-secondary" onClick={showNext} disabled={!hasNext}>
                {copy.nextLabel}
              </button>
            </div>
            <p className="carousel-caption" aria-live="polite" aria-atomic="true">{currentSlide.caption}</p>
            <div className="carousel-dots" role="group" aria-label={copy.slideNavigationLabel}>
              {slides.map((slide, slideIndex) => (
                <button
                  key={slide.src}
                  type="button"
                  className={slideIndex === currentIndex ? 'active' : ''}
                  aria-label={`${copy.goToLabel} ${slideIndex + 1}`}
                  aria-current={slideIndex === currentIndex ? 'true' : undefined}
                  onClick={() => setIndex(slideIndex)}
                >
                  {slideIndex + 1}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="carousel-empty" role="status">
            <h3>{copy.emptyTitle}</h3>
            <p>{copy.emptyDescription}</p>
          </div>
        )}
      </div>
    </section>
  )
}
