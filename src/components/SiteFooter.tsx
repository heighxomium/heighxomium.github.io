import Link from 'next/link'
import { CodeXmlIcon as GithubIcon } from 'lucide-react'
import { organization } from '@/data/organization'
import { repos } from '@/data/repos'

export function SiteFooter() {
  return (
    <footer className="border-t bg-background px-6 py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link href="/" className="text-lg font-semibold tracking-tight">heighxomium</Link>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">{organization.tagline}</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
          <Link href="/#repositories" className="transition-colors hover:text-foreground">Repositories</Link>
          <Link href="/#principles" className="transition-colors hover:text-foreground">Principles</Link>
          <a href="https://github.com/heighxomium" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground">
            GitHub <GithubIcon aria-hidden className="size-4" />
          </a>
        </nav>
      </div>
      <div className="mx-auto mt-8 flex max-w-7xl flex-col gap-2 border-t pt-6 text-xs text-muted-foreground sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} {organization.name}</p>
        <p>{repos.length} public projects · Open source, built with purpose.</p>
      </div>
    </footer>
  )
}
