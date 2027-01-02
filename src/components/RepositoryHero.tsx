import Link from 'next/link'
import { ArrowRightIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AuroraBackground } from '@/components/velora/aurora-background'
import { BlurFade } from '@/components/velora/blur-fade'
import { GridPattern } from '@/components/velora/grid-pattern'
import { SpotlightCard } from '@/components/velora/spotlight-card'

interface RepositoryHeroProps {
  eyebrow: string
  title: string
  description: string
  stats: { label: string; value: string | number }[]
  secondaryHref: string
  secondaryLabel: string
  tertiaryHref?: string
  tertiaryLabel?: string
  children?: React.ReactNode
}

export function RepositoryHero({ eyebrow, title, description, stats, secondaryHref, secondaryLabel, tertiaryHref, tertiaryLabel, children }: RepositoryHeroProps) {
  return (
    <section className="relative isolate overflow-hidden px-6 pb-20 pt-32 sm:pb-28 sm:pt-40 contrast-more:border-border">
      <AuroraBackground intensity="subtle" />
      <GridPattern width={48} height={48} aria-hidden className="fill-transparent stroke-border/60 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />
      <div className={`relative mx-auto grid max-w-7xl items-center gap-14 ${children ? 'lg:grid-cols-2 lg:gap-20' : 'lg:grid-cols-1'}`}>
        <div>
          <Button variant="outline" size="sm" className="h-11 rounded-full px-4" asChild>
            <Link href="/#repositories">← All repositories</Link>
          </Button>
          <p className="mt-6 text-sm font-medium text-primary">{eyebrow}</p>
          <h1 className="mt-4 text-5xl font-semibold tracking-tight text-balance sm:text-6xl">{title}</h1>
          <p className="mt-6 max-w-xl text-lg text-pretty text-muted-foreground">{description}</p>
          <BlurFade delay={0.15}>
            <div className={`mt-8 flex gap-3 ${tertiaryHref && tertiaryLabel ? 'flex-col items-start' : 'flex-wrap'}`}>
              <Button variant="outline" size="lg" className="h-12 rounded-full px-6" asChild>
                <Link href={secondaryHref}>{secondaryLabel} <ArrowRightIcon aria-hidden /></Link>
              </Button>
              {tertiaryHref && tertiaryLabel && (
                <Button variant="outline" size="lg" className="h-12 rounded-full px-6" asChild>
                  <a href={tertiaryHref}>{tertiaryLabel}</a>
                </Button>
              )}
            </div>
          </BlurFade>
          <dl className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((stat) => (
              <SpotlightCard key={stat.label} className="rounded-xl p-4 backdrop-blur">
                <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{stat.label}</dt>
                <dd className="mt-1 text-xl font-semibold tracking-tight">{stat.value}</dd>
              </SpotlightCard>
            ))}
          </dl>
        </div>
        {children && <div className="flex justify-center lg:justify-end">{children}</div>}
      </div>
    </section>
  )
}
