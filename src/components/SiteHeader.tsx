'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { CodeXmlIcon as GithubIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ResizableNavbar } from '@/components/velora/resizable-navbar'
import { ThemeSwitcher } from '@/components/ThemeSwitcher'

const items = [
  { label: 'Overview', href: '/#overview' },
  { label: 'Repositories', href: '/#repositories' },
  { label: 'Principles', href: '/#principles' },
]

export function SiteHeader() {
  const pathname = usePathname()

  return (
    <ResizableNavbar
      items={items}
      activeHref={pathname}
      label="Main navigation"
      logo={
        <Link href="/" className="flex items-center gap-2 rounded-full pr-1 font-semibold tracking-tight">
          <span aria-hidden className="grid size-8 place-items-center rounded-lg bg-linear-to-br from-brand-from via-brand-via to-brand-to text-brand-foreground">
            h
          </span>
          <span>heighxomium</span>
        </Link>
      }
      cta={
        <div className="flex items-center gap-2">
          <ThemeSwitcher />
          <Button variant="ghost" size="sm" className="rounded-full" asChild>
            <a href="https://github.com/heighxomium" target="_blank" rel="noopener noreferrer">
              GitHub <GithubIcon aria-hidden />
            </a>
          </Button>
        </div>
      }
    />
  )
}
