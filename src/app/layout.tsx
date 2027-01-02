import type { Metadata } from 'next'
import './globals.css'
import './site.css'
import { organization } from '@/data/organization'
import { ThemeProvider } from '@/components/theme-provider'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { ScrollProgress } from '@/components/velora/scroll-progress'

export const metadata: Metadata = {
  metadataBase: new URL('https://heighxomium.github.io'),
  title: {
    default: 'heighxomium — Open source, built with purpose.',
    template: '%s — heighxomium',
  },
  description: `heighxomium ${organization.description}`,
  keywords: ['heighxomium', 'open source', 'Android', 'developer tools', 'repositories'],
  openGraph: {
    type: 'website',
    url: 'https://heighxomium.github.io',
    siteName: organization.name,
    title: 'heighxomium — Open source, built with purpose.',
    description: `heighxomium ${organization.description}`,
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-lg focus:outline-none focus:outline-2 focus:outline-offset-2">
            Skip to content
          </a>
          <ScrollProgress />
          <SiteHeader />
          <main id="content">{children}</main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  )
}
