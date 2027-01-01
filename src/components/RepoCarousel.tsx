import { ImageSlider } from '@/components/velora/image-slider'
import { repo001CarouselSlides } from '@/data/repo001Carousel'
import { repo001Content } from '@/data/repo001Content'

export function RepoCarousel() {
  const copy = repo001Content.carousel
  const images = repo001CarouselSlides.map((slide) => ({
    src: slide.src.startsWith('/') ? slide.src : `/${slide.src}`,
    alt: slide.alt,
    caption: slide.caption,
  }))

  return (
    <section id="screenshots" className="border-y bg-muted/20 px-6 py-20 sm:py-24" aria-labelledby="screenshots-title">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-medium text-primary">{copy.eyebrow}</p>
        <h2 id="screenshots-title" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{copy.title}</h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">{copy.description}</p>
        {images.length > 0 ? (
          <ImageSlider
            images={images}
            autoplay={false}
            label={copy.ariaLabel}
            previousLabel={copy.previousLabel}
            nextLabel={copy.nextLabel}
            goToLabel={copy.goToLabel}
            slideNavigationLabel={copy.slideNavigationLabel}
            keyboardLabel={copy.keyboardLabel}
            className="repo-slider mt-10 h-[28rem] rounded-2xl border sm:h-[36rem]"
          />
        ) : (
          <div role="status" className="mt-10 rounded-2xl border border-dashed p-10 text-center">
            <h3 className="text-lg font-semibold">{copy.emptyTitle}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{copy.emptyDescription}</p>
          </div>
        )}
      </div>
    </section>
  )
}
