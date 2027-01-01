import Link from 'next/link'
import { ArrowRightIcon, ArrowUpRightIcon } from 'lucide-react'
import type { Repo } from '@/data/repos'
import { SpotlightCard } from '@/components/velora/spotlight-card'

export function RepoCard({ repo }: { repo: Repo }) {
  const monogram = repo.name.replace(/[^a-z0-9]/gi, '').slice(0, 2).toUpperCase()
  const actionLabel = repo.detailsPath ? 'View showcase' : 'View on GitHub'
  const content = (
    <div className="flex h-full min-h-72 flex-col p-6">
      <div className="flex items-center justify-between gap-3">
        <span aria-hidden className="grid size-11 place-items-center rounded-xl bg-primary/10 text-sm font-bold text-primary">{monogram}</span>
        {repo.featured && <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">Featured</span>}
      </div>
      <h3 className="mt-6 text-xl font-semibold tracking-tight">{repo.name}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{repo.description}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        <span className="rounded-full border px-3 py-1 text-xs text-muted-foreground">{repo.language}</span>
        {repo.topics.map((topic) => <span key={topic} className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">{topic}</span>)}
      </div>
      <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium text-primary">
        {actionLabel} {repo.detailsPath ? <ArrowRightIcon aria-hidden className="size-4" /> : <ArrowUpRightIcon aria-hidden className="size-4" />}
      </span>
    </div>
  )

  return (
    <SpotlightCard className="h-full border-border/70 bg-card/80">
      {repo.detailsPath ? (
        <Link href={repo.detailsPath} aria-label={`${repo.name}: ${actionLabel}`} className="block h-full rounded-2xl">{content}</Link>
      ) : (
        <a href={repo.url} target="_blank" rel="noopener noreferrer" aria-label={`${repo.name}: ${actionLabel}`} className="block h-full rounded-2xl">{content}</a>
      )}
    </SpotlightCard>
  )
}
