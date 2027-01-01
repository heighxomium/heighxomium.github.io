import Link from 'next/link'
import { ArrowUpRightIcon } from 'lucide-react'

interface FooterLink {
  label: string
  href: string
  external?: boolean
}

interface FooterColumn {
  title: string
  links: FooterLink[]
}

interface FooterColumnsProps {
  brand: string
  tagline: string
  columns: FooterColumn[]
  githubUrl: string
}

export function FooterColumns({ brand, tagline, columns, githubUrl }: FooterColumnsProps) {
  return (
    <footer className="border-t bg-background px-6 pt-16 pb-8 sm:pt-20">
      <h2 className="sr-only">Footer</h2>
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
          <div className="max-w-xs">
            <Link href="/" className="inline-flex items-center gap-2.5 text-lg font-semibold tracking-tight">
              <span aria-hidden className="grid size-8 place-items-center rounded-[0.6rem] bg-linear-to-br from-brand-from to-brand-to text-brand-foreground">h</span>
              {brand}
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-pretty text-muted-foreground">{tagline}</p>
            <a href={githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`${brand} on GitHub`} className="mt-6 grid size-10 place-items-center rounded-full border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
              <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className="size-4"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 8.07 3.633 7.7 3.633 7.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /></svg>
            </a>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title}>
                <h3 className="text-sm font-semibold">{column.title}</h3>
                <ul className="mt-4 space-y-3 text-sm">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {link.external ? (
                        <a href={link.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground">{link.label}<ArrowUpRightIcon aria-hidden className="size-3.5" /></a>
                      ) : (
                        <Link href={link.href} className="text-muted-foreground transition-colors hover:text-foreground">{link.label}</Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {brand}</p>
          <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-1.5 text-primary hover:underline">GitHub <ArrowUpRightIcon aria-hidden className="size-4" /></a>
        </div>
      </div>
    </footer>
  )
}
