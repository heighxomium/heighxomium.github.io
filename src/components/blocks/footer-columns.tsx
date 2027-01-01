import Link from 'next/link'
import SafeImage from '@/components/SafeImage'

interface FooterLink {
  label: string
  href: string
}

interface FooterColumn {
  title: string
  links: FooterLink[]
}

interface FooterColumnsProps {
  brand: string
  tagline: string
  columns: FooterColumn[]
}

export function FooterColumns({ brand, tagline, columns }: FooterColumnsProps) {
  return (
    <footer className="border-t bg-background px-6 pt-16 pb-8 sm:pt-20">
      <h2 className="sr-only">Footer</h2>
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
          <div className="max-w-xs">
            <Link href="/" className="inline-flex items-center gap-2.5 text-lg font-semibold tracking-tight">
              <span aria-hidden className="size-8 overflow-hidden rounded-[0.6rem] bg-muted">
                <SafeImage src="organization-avatar.png" alt="" fallbackLabel="h" className="size-full object-cover" />
              </span>
              {brand}
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-pretty text-muted-foreground">{tagline}</p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title}>
                <h3 className="text-sm font-semibold">{column.title}</h3>
                <ul className="mt-4 space-y-3 text-sm">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="text-muted-foreground transition-colors hover:text-foreground">{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-12 border-t pt-6 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} {brand}</p>
        </div>
      </div>
    </footer>
  )
}
