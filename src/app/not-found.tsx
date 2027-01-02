import Link from 'next/link'
import { ArrowLeftIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <section className="px-6 py-32 text-center contrast-more:border-border">
      <p className="text-sm font-medium text-primary">404</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight">Page not found</h1>
      <p className="mx-auto mt-4 max-w-md text-muted-foreground">The page you requested does not exist. Return to the organization homepage to explore the repositories.</p>
      <Button className="mt-8 rounded-full" asChild><Link href="/"><ArrowLeftIcon aria-hidden /> Back to homepage</Link></Button>
    </section>
  )
}
