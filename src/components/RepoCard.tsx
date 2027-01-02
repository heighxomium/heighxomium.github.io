import Link from 'next/link'
import { ArrowRightIcon } from 'lucide-react'
import type { Repo } from '@/data/repos'
import { ExpandableCard } from '@/components/velora/expandable-card'
import { Button } from '@/components/ui/button'

export function RepoCard({ repo }: { repo: Repo }) {
  const monogram = repo.name.replace(/[^a-z0-9]/gi, '').slice(0, 2).toUpperCase()
  const actionLabel = repo.detailsPath ? 'View showcase' : 'Showcase coming soon'

  return (
    <ExpandableCard
      title={repo.name}
      subtitle={repo.description}
      className="h-full border-border/70 bg-card/80 contrast-more:border-border"
      backgroundImage={repo.backgroundImage}
      media={
        <div className="flex items-center justify-between gap-3 rounded-xl border bg-muted/40 p-4">
          <span aria-hidden className="grid size-11 place-items-center rounded-xl bg-primary/10 text-sm font-bold text-primary">{monogram}</span>
          {repo.featured && <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">Featured</span>}
        </div>
      }
    >
      <div className="space-y-5">
        <p className="leading-relaxed">{repo.description}</p>
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full border px-3 py-1 text-xs">{repo.language}</span>
          {repo.topics.map((topic) => <span key={topic} className="rounded-full bg-muted px-3 py-1 text-xs">{topic}</span>)}
        </div>
        {repo.detailsPath ? (
          <Button variant="outline" size="sm" className="h-10 rounded-full px-4" asChild>
            <Link href={repo.detailsPath}>
              {actionLabel} <ArrowRightIcon aria-hidden className="size-4" />
            </Link>
          </Button>
        ) : (
          <span className="text-sm">{actionLabel}</span>
        )}
      </div>
    </ExpandableCard>
  )
}
