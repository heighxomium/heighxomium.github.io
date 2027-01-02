import { SparklesIcon } from 'lucide-react'
import { organization } from '@/data/organization'
import { repos } from '@/data/repos'
import { AuroraBackground } from '@/components/velora/aurora-background'
import { GridPattern } from '@/components/velora/grid-pattern'
import { BlurFade } from '@/components/velora/blur-fade'
import { AnimatedGradientText } from '@/components/velora/animated-gradient-text'
import { RepoShowcase } from '@/components/RepoShowcase'
import { OrganizationValues } from '@/components/OrganizationValues'
import { CtaBand } from '@/components/CtaBand'
import { Faq } from '@/components/Faq'
import { CdnSkills } from '@/components/CdnSkills'

const faqs = [
  {
    question: 'What does heighxomium build?',
    answer: 'Open source software for developers and enthusiasts — from Android applications to developer tools — built with purpose and released under transparent licenses.',
  },
  {
    question: 'Where can I find the projects?',
    answer: 'All public projects are listed in the Repository showcase and linked in the organization’s GitHub account.',
  },
  {
    question: 'How do I report an issue or suggest a change?',
    answer: 'Open an issue or pull request on the relevant project repository. Each project tracks its own issues, discussions, and contribution guidance.',
  },
]

export default function HomePage() {
  const hero = organization.hero

  return (
    <>
      <section id="overview" className="relative isolate overflow-hidden px-6 pb-24 pt-36 sm:pb-32 sm:pt-44">
        <AuroraBackground intensity="subtle" />
        <GridPattern width={48} height={48} aria-hidden className="fill-transparent stroke-border/60 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />
        <div className="relative mx-auto max-w-7xl">
          <div>
            <BlurFade>
              <span className="inline-flex items-center gap-2 rounded-full border bg-card/60 px-4 py-1.5 text-sm text-muted-foreground backdrop-blur"><SparklesIcon aria-hidden className="size-4 text-primary" />{hero.eyebrow}</span>
            </BlurFade>
            <h1 className="mt-8 text-5xl font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl">{hero.title}<br /><AnimatedGradientText>{hero.titleAccent}</AnimatedGradientText></h1>
            <p className="mt-6 max-w-xl text-lg text-pretty text-muted-foreground"><strong className="text-foreground">{organization.name}</strong> {organization.description}</p>
            <dl className="mt-10 flex flex-wrap gap-8">
              <div><dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Public projects</dt><dd className="mt-1 text-2xl font-semibold">{repos.length}</dd></div>
              <div><dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Focus</dt><dd className="mt-1 text-sm font-semibold">{organization.focus}</dd></div>
            </dl>
            <CtaBand
              title={organization.cta.title}
              description={organization.cta.description}
              href="/#repositories"
              action={organization.cta.primaryAction}
            />
          </div>
        </div>
      </section>
      <RepoShowcase />
      <OrganizationValues />
      <CdnSkills />
      <Faq items={faqs} />
    </>
  )
}
