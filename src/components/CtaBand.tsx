import Link from 'next/link'
import { ArrowRightIcon, CodeXmlIcon as GithubIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AuroraBackground } from '@/components/velora/aurora-background'
import { Particles } from '@/components/velora/particles'

interface CtaBandProps {
  title: string
  description: string
  href: string
  action: string
  external?: boolean
}

export function CtaBand({ title, description, href, action, external = false }: CtaBandProps) {
  const link = external ? (
    <a href={href} target="_blank" rel="noopener noreferrer">{action} <GithubIcon aria-hidden /></a>
  ) : (
    <Link href={href}>{action} <ArrowRightIcon aria-hidden /></Link>
  )

  return (
    <section className="relative isolate overflow-hidden px-6 py-20 sm:py-24">
      <AuroraBackground intensity="subtle" />
      <Particles quantity={24} />
      <div className="relative mx-auto flex max-w-5xl flex-col gap-8 rounded-3xl border bg-card/75 p-8 shadow-xl backdrop-blur sm:p-12 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h2>
          <p className="mt-4 max-w-xl text-muted-foreground">{description}</p>
        </div>
        <Button size="lg" className="h-12 shrink-0 rounded-full px-6" asChild>{link}</Button>
      </div>
    </section>
  )
}
