'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ResizableNavbar } from '@/components/velora/resizable-navbar'
import { ThemeSwitcher } from '@/components/ThemeSwitcher'
import SafeImage from '@/components/SafeImage'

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
          <span aria-hidden className="size-8 overflow-hidden rounded-lg bg-muted">
            <SafeImage src="organization-avatar.png" alt="" fallbackLabel="h" className="size-full object-cover" />
          </span>
          <span>heighxomium</span>
        </Link>
      }
      cta={<ThemeSwitcher />}
    />
  )
}
