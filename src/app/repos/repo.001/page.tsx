import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckIcon } from 'lucide-react'
import { repo001Meta } from '@/data/repo001Meta'
import { repo001Content, repo001Features } from '@/data/repo001Content'
import { RepositoryHero } from '@/components/RepositoryHero'
import { AppPreview } from '@/components/AppPreview'
import { RepoCarousel } from '@/components/RepoCarousel'
import { GuideWidget } from '@/components/GuideWidget'
import { Faq } from '@/components/Faq'
import { CtaBand } from '@/components/CtaBand'
import { SpotlightCard } from '@/components/velora/spotlight-card'
import SafeImage from '@/components/SafeImage'

export const metadata: Metadata = {
  title: repo001Meta.title,
  description: repo001Meta.description,
}

const sections = repo001Content.sections
const faqs = [
  { question: 'What is MLBB Plus?', answer: repo001Meta.description },
  { question: 'Is MLBB Plus affiliated with Moonton?', answer: 'No. MLBB Plus is a fan-made project and is not affiliated with or endorsed by Moonton.' },
  { question: 'Where can I find the source code?', answer: 'Use the View on GitHub button to open the repository and its documentation.' },
  { question: 'How current is the reference data?', answer: `The showcase uses a bundled snapshot aligned to patch ${repo001Meta.patch.version}, rather than live game data.` },
]

export default function Repo001Page() {
  return (
    <>
      <RepositoryHero
        eyebrow="Repository spotlight"
        title={repo001Meta.title}
        description={repo001Meta.description}
        url={repo001Meta.url}
        stats={[
          { label: 'Heroes', value: repo001Meta.heroCount },
          { label: 'Active items', value: repo001Meta.activeItemCount },
          { label: 'Lane guides', value: repo001Meta.laneGuideCount },
          { label: 'Patch', value: repo001Meta.patch.version },
        ]}
        secondaryHref="#features"
        secondaryLabel="Explore features"
      >
        <AppPreview />
      </RepositoryHero>
      <RepoCarousel />
      <section id="features" className="scroll-mt-24 px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-medium text-primary">Inside the app</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{sections.featuresTitle}</h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">{sections.featuresSubtitle}</p>
          <ul className="mt-12 grid gap-5 md:grid-cols-2">
            {repo001Features.map((feature, index) => (
              <li key={feature.tab}>
                <SpotlightCard className="h-full">
                  <div className="p-6">
                    <SafeImage src={feature.image} alt={feature.imageAlt} fallbackLabel={feature.title} loading="lazy" decoding="async" className="h-56 w-full rounded-xl border bg-muted object-contain" />
                    <div className="mt-6 flex items-center gap-3">
                      <span className="rounded-lg bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">0{index + 1}</span>
                      <h3 className="text-xl font-semibold tracking-tight">{feature.title}</h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
                    <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                      {feature.points.map((point) => <li key={point} className="flex items-start gap-2"><CheckIcon aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />{point}</li>)}
                    </ul>
                    <Link href="#app-preview" className="mt-6 inline-flex min-h-10 items-center text-sm font-medium text-primary hover:underline">{feature.previewLabel} →</Link>
                  </div>
                </SpotlightCard>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="border-y bg-muted/20 px-6 py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="text-sm font-medium text-primary">Floating guide overlay</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{sections.guideTitle}</h2>
            <p className="mt-4 text-muted-foreground">{sections.guideSubtitle}</p>
            <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
              {sections.guidePoints.map((point) => <li key={point} className="flex items-start gap-2"><CheckIcon aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />{point}</li>)}
            </ul>
          </div>
          <GuideWidget />
        </div>
      </section>
      <section className="px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div><p className="text-sm font-medium text-primary">Reference library</p><h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{sections.referenceTitle}</h2></div>
            <span className="w-fit rounded-full border px-4 py-2 text-xs text-muted-foreground">Bundled snapshot · Patch {repo001Meta.patch.version}</span>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {[sections.heroPanel, sections.itemPanel].map((panel) => (
              <article key={panel.title} className="rounded-2xl border bg-card p-6 shadow-sm">
                <div className="flex items-center justify-between gap-4"><h3 className="text-xl font-semibold tracking-tight">{panel.title}</h3><span className="text-xs text-primary">{panel.title === 'Hero details' ? `${repo001Meta.heroCount} heroes` : `${repo001Meta.activeItemCount} active items`}</span></div>
                <p className="mt-3 text-sm text-muted-foreground">{panel.description}</p>
                <details className="group mt-6 rounded-xl border">
                  <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-3 px-4 text-sm font-medium text-primary">Explore {panel.title.toLowerCase()}<span aria-hidden className="transition-transform group-open:rotate-45">+</span></summary>
                  <ul className="space-y-3 border-t px-4 py-4">
                    {panel.tabs.map((tab) => <li key={tab.title} className="flex flex-col gap-1"><strong className="text-sm">{tab.title}</strong><span className="text-xs text-muted-foreground">{tab.description}</span></li>)}
                  </ul>
                </details>
              </article>
            ))}
          </div>
          <div className="mt-5 grid gap-6 rounded-2xl border border-amber-500/30 bg-amber-500/5 p-6 sm:grid-cols-2">
            <div><span className="text-xs font-medium uppercase tracking-wide text-amber-600 dark:text-amber-400">{sections.provenanceLabel}</span><h3 className="mt-2 text-xl font-semibold">Patch {repo001Meta.patch.version}</h3><p className="mt-2 text-sm text-muted-foreground">{repo001Meta.patch.title} · {repo001Meta.patch.server} · {repo001Meta.patch.season}</p></div>
            <p className="self-center text-sm leading-relaxed text-muted-foreground">{sections.accessNote}</p>
          </div>
        </div>
      </section>
      <section className="border-y bg-muted/20 px-6 py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2">
          <div><p className="text-sm font-medium text-primary">Under the hood</p><h2 className="mt-3 text-3xl font-semibold tracking-tight">{sections.techTitle}</h2><p className="mt-4 text-muted-foreground">{sections.techSubtitle}</p></div>
          <div className="flex flex-wrap gap-2" aria-label="Technology stack">{sections.techStack.map((tech) => <span key={tech} className="rounded-full border bg-card px-4 py-2 text-sm">{tech}</span>)}</div>
        </div>
      </section>
      <Faq items={faqs} />
      <CtaBand title={sections.ctaTitle} description={sections.ctaDescription} href={repo001Meta.url} action={`Open ${repo001Meta.name}`} external />
      <p className="px-6 pb-10 text-center text-xs text-muted-foreground">{sections.assetCredit}</p>
    </>
  )
}
