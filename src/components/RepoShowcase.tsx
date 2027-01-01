'use client'

import { useRef, type KeyboardEvent } from 'react'
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react'
import { repos } from '@/data/repos'
import { Button } from '@/components/ui/button'
import { RepoCard } from '@/components/RepoCard'

const sortedRepos = [...repos].sort((a, b) => a.featured && !b.featured ? -1 : b.featured && !a.featured ? 1 : 0)

function getScrollBehavior(): ScrollBehavior {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
}

export function RepoShowcase() {
  const gridRef = useRef<HTMLUListElement>(null)
  const hasMultipleVisible = sortedRepos.length > 1

  function scrollRepositories(direction: number) {
    const grid = gridRef.current
    if (!grid) return
    grid.scrollBy({ left: direction * grid.clientWidth * 0.8, behavior: getScrollBehavior() })
  }

  function handleKeyDown(event: KeyboardEvent<HTMLUListElement>) {
    if (!hasMultipleVisible) return
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      scrollRepositories(event.key === 'ArrowLeft' ? -1 : 1)
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault()
      const grid = gridRef.current
      if (!grid) return
      grid.scrollTo({ left: event.key === 'Home' ? 0 : grid.scrollWidth, behavior: getScrollBehavior() })
    }
  }

  return (
    <section id="repositories" className="px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-primary">Public projects</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Repository showcase</h2>
            <p className="mt-4 max-w-2xl text-muted-foreground">Browse open source projects from the heighxomium organization.</p>
          </div>
          {hasMultipleVisible && (
            <div className="flex gap-2" role="group" aria-label="Repository carousel controls">
              <Button type="button" variant="outline" size="icon" onClick={() => scrollRepositories(-1)} aria-label="Scroll repositories left" className="size-11 rounded-full"><ArrowLeftIcon aria-hidden className="size-4" /></Button>
              <Button type="button" variant="outline" size="icon" onClick={() => scrollRepositories(1)} aria-label="Scroll repositories right" className="size-11 rounded-full"><ArrowRightIcon aria-hidden className="size-4" /></Button>
            </div>
          )}
        </div>
        {hasMultipleVisible && <p id="repo-scroll-hint" className="mt-4 text-sm text-muted-foreground">Scroll, swipe, or use the arrow keys to explore more repositories.</p>}
        {sortedRepos.length > 0 ? (
          <ul ref={gridRef} className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4" aria-label="Repository list" aria-describedby={hasMultipleVisible ? 'repo-scroll-hint' : undefined} aria-keyshortcuts="ArrowLeft ArrowRight Home End" tabIndex={0} onKeyDown={handleKeyDown}>
            {sortedRepos.map((repo) => <li key={repo.name} className="w-[85vw] max-w-sm shrink-0 snap-start sm:w-96"><RepoCard repo={repo} /></li>)}
          </ul>
        ) : (
          <div role="status" className="mt-10 rounded-2xl border border-dashed p-10 text-center">
            <h3 className="text-lg font-semibold">No repositories found</h3>
            <p className="mt-2 text-sm text-muted-foreground">Check back soon for new projects.</p>
          </div>
        )}
      </div>
    </section>
  )
}
