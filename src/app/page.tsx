import Link from 'next/link'
import { ArrowRightIcon, SparklesIcon } from 'lucide-react'
import { organization } from '@/data/organization'
import { repos } from '@/data/repos'
import { Button } from '@/components/ui/button'
import { AuroraBackground } from '@/components/velora/aurora-background'
import { AnimatedGradientText } from '@/components/velora/animated-gradient-text'
import { BlurFade } from '@/components/velora/blur-fade'
import { BrowserMockup } from '@/components/velora/browser-mockup'
import { GridPattern } from '@/components/velora/grid-pattern'
import { RepoShowcase } from '@/components/RepoShowcase'
import { OrganizationValues } from '@/components/OrganizationValues'
import { CtaBand } from '@/components/CtaBand'
import SafeImage from '@/components/SafeImage'

export default function HomePage() {
  const featuredRepo = repos.find((repo) => repo.name === organization.featuredProject.repoName) ?? repos[0]
  const hero = organization.hero
  const featuredUrl = featuredRepo?.detailsPath
    ? `heighxomium.github.io${featuredRepo.detailsPath}`
    : 'heighxomium.github.io'

  return (
    <>
      <section id="overview" className="relative isolate overflow-hidden px-6 pb-24 pt-36 sm:pb-32 sm:pt-44">
        <AuroraBackground intensity="subtle" />
        <GridPattern width={48} height={48} aria-hidden className="fill-transparent stroke-border/60 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />
        <div className={`relative mx-auto grid max-w-7xl items-center gap-14 ${featuredRepo ? 'lg:grid-cols-[1.05fr_.95fr] lg:gap-20' : 'lg:grid-cols-1'}`}>
          <div>
            <BlurFade>
              <span className="inline-flex items-center gap-2 rounded-full border bg-card/60 px-4 py-1.5 text-sm text-muted-foreground backdrop-blur"><SparklesIcon aria-hidden className="size-4 text-primary" />{hero.eyebrow}</span>
            </BlurFade>
            <h1 className="mt-8 text-5xl font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl">{hero.title}<br /><AnimatedGradientText>{hero.titleAccent}</AnimatedGradientText></h1>
            <p className="mt-6 max-w-xl text-lg text-pretty text-muted-foreground"><strong className="text-foreground">{organization.name}</strong> {organization.description}</p>
            <BlurFade delay={0.15}>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button size="lg" className="h-12 rounded-full px-6" asChild><Link href="#repositories">{hero.primaryAction} <ArrowRightIcon aria-hidden /></Link></Button>
              </div>
            </BlurFade>
            <dl className="mt-10 flex flex-wrap gap-8">
              <div><dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Public projects</dt><dd className="mt-1 text-2xl font-semibold">{repos.length}</dd></div>
              <div><dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Focus</dt><dd className="mt-1 text-sm font-semibold">{organization.focus}</dd></div>
            </dl>
          </div>
          {featuredRepo && (
            <div className="relative mx-auto w-full max-w-lg">
              <div aria-hidden className="absolute -inset-6 -z-10 rounded-full bg-brand/10 blur-3xl" />
              <BrowserMockup url={featuredUrl} className="relative">
                <SafeImage src={organization.featuredProject.image} alt={organization.featuredProject.imageAlt} fallbackLabel={featuredRepo.name} className="h-80 w-full bg-muted object-contain sm:h-96" />
              </BrowserMockup>
              {featuredRepo.detailsPath && <Link href={featuredRepo.detailsPath} className="mt-4 flex min-h-12 items-center justify-between rounded-xl border bg-card/80 px-4 text-sm font-medium backdrop-blur transition-colors hover:border-primary">View {featuredRepo.name}<ArrowRightIcon aria-hidden className="size-4 text-primary" /></Link>}
            </div>
          )}
        </div>
      </section>
      <RepoShowcase />
      <OrganizationValues />
      <CtaBand title={organization.cta.title} description={organization.cta.description} href="#repositories" action={organization.cta.primaryAction} />
    </>
  )
}
