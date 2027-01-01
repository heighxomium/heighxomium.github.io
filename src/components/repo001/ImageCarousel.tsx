import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import type { Swiper as SwiperInstance } from 'swiper'
import { A11y, Keyboard } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/a11y'
import type { Repo001CarouselSlide } from '../../data/repo001Carousel'
import { repo001Content } from '../../data/repo001Content'
import SafeImage from '../SafeImage'

interface ImageCarouselProps {
  slides: Repo001CarouselSlide[]
}

export default function ImageCarousel({ slides }: ImageCarouselProps) {
  const swiperRef = useRef<SwiperInstance | null>(null)
  const [index, setIndex] = useState(0)
  const copy = repo001Content.carousel
  const currentIndex = slides.length ? Math.min(index, slides.length - 1) : 0
  const currentSlide = slides[currentIndex]
  const hasPrevious = currentIndex > 0
  const hasNext = currentIndex < slides.length - 1

  useEffect(() => {
    const swiper = swiperRef.current
    if (!swiper || !slides.length) return
    const nextIndex = Math.min(swiper.activeIndex, slides.length - 1)
    if (swiper.activeIndex !== nextIndex) swiper.slideTo(nextIndex, 0)
  }, [slides.length])

  function showPrevious() {
    swiperRef.current?.slidePrev()
  }

  function showNext() {
    swiperRef.current?.slideNext()
  }

  function goToSlide(slideIndex: number) {
    swiperRef.current?.slideTo(slideIndex)
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Home') {
      event.preventDefault()
      goToSlide(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      goToSlide(slides.length - 1)
    }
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
                aria-label={copy.keyboardLabel}
                aria-keyshortcuts="ArrowLeft ArrowRight Home End"
              >
                <Swiper
                  className="carousel-swiper"
                  modules={[Keyboard, A11y]}
                  keyboard={{ enabled: true, onlyInViewport: true }}
                  a11y={{
                    enabled: true,
                    containerMessage: copy.ariaLabel,
                    containerRole: 'group',
                    slideLabelMessage: '{{index}} / {{slidesLength}}',
                  }}
                  onSwiper={(swiper) => {
                    swiperRef.current = swiper
                    setIndex(swiper.activeIndex)
                  }}
                  onSlideChange={(swiper) => setIndex(swiper.activeIndex)}
                  role="group"
                  aria-label={copy.ariaLabel}
                >
                  {slides.map((slide, slideIndex) => (
                    <SwiperSlide key={slide.src}>
                      <SafeImage
                        className="carousel-image"
                        src={slide.src}
                        alt={slide.alt}
                        fallbackLabel={slide.caption}
                        loading={slideIndex === 0 ? 'eager' : 'lazy'}
                        decoding="async"
                      />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
            <div className="carousel-controls">
              <button type="button" className="button button-secondary" onClick={showPrevious} disabled={!hasPrevious}>
                {copy.previousLabel}
              </button>
              <span className="carousel-count" aria-live="polite">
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
                  onClick={() => goToSlide(slideIndex)}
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
