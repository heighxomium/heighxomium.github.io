'use client'

import { useId, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react'
import { repos } from '@/data/repos'
import { filterRepos } from '@/utils/repos'
import { RepoCard } from '@/components/RepoCard'

const sortedRepos = [...repos].sort((a, b) => a.featured && !b.featured ? -1 : b.featured && !a.featured ? 1 : 0)
const topics = Array.from(new Set(repos.flatMap((repo) => repo.topics))).sort()

function getScrollBehavior(): ScrollBehavior {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
}

export function RepoShowcase() {
  const gridRef = useRef<HTMLUListElement>(null)
  const searchId = useId()
  const [query, setQuery] = useState('')
  const [topic, setTopic] = useState('All')
  const visibleRepos = useMemo(() => filterRepos(sortedRepos, query, topic), [query, topic])
  const hasMultipleVisible = visibleRepos.length > 1
  const hasFilters = query.trim().length > 0 || topic !== 'All'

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

  function clearFilters() {
    setQuery('')
    setTopic('All')
  }

  return (
    <section id="repositories" className="px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-primary">Public projects</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Repository showcase</h2>
            <p className="mt-4 max-w-2xl text-muted-foreground">Search and filter open source projects from the heighxomium organization.</p>
          </div>
          {hasMultipleVisible && (
            <div className="flex gap-2" role="group" aria-label="Repository carousel controls">
              <button type="button" onClick={() => scrollRepositories(-1)} aria-label="Scroll repositories left" className="grid size-11 place-items-center rounded-full border bg-card transition-colors hover:bg-muted"><ArrowLeftIcon aria-hidden className="size-4" /></button>
              <button type="button" onClick={() => scrollRepositories(1)} aria-label="Scroll repositories right" className="grid size-11 place-items-center rounded-full border bg-card transition-colors hover:bg-muted"><ArrowRightIcon aria-hidden className="size-4" /></button>
            </div>
          )}
        </div>
        <div className="mt-10 grid gap-4">
          <div>
            <label htmlFor={searchId} className="mb-2 block text-sm font-medium">Search repositories</label>
            <input id={searchId} type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by name, language, or topic" className="h-12 w-full rounded-xl border border-input bg-background px-4 outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring" />
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter repositories by topic">
            <button type="button" aria-pressed={topic === 'All'} onClick={() => setTopic('All')} className={`rounded-full border px-4 py-2 text-sm transition-colors ${topic === 'All' ? 'border-primary bg-primary/10 text-primary' : 'bg-card text-muted-foreground hover:text-foreground'}`}>All <span className="ml-1 text-xs">{sortedRepos.length}</span></button>
            {topics.map((item) => (
              <button key={item} type="button" aria-pressed={topic === item} onClick={() => setTopic(item)} className={`rounded-full border px-4 py-2 text-sm transition-colors ${topic === item ? 'border-primary bg-primary/10 text-primary' : 'bg-card text-muted-foreground hover:text-foreground'}`}>{item} <span className="ml-1 text-xs">{sortedRepos.filter((repo) => repo.topics.includes(item)).length}</span></button>
            ))}
          </div>
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground" aria-live="polite">Showing {visibleRepos.length} of {sortedRepos.length} repositories</p>
          {hasFilters && <button type="button" onClick={clearFilters} className="min-h-10 text-sm font-medium text-primary hover:underline">Clear filters</button>}
        </div>
        {hasMultipleVisible && <p id="repo-scroll-hint" className="mt-4 text-sm text-muted-foreground">Scroll, swipe, or use the arrow keys to explore more repositories.</p>}
        {visibleRepos.length > 0 ? (
          <ul ref={gridRef} className="no-scrollbar mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4" aria-label="Repository list" aria-describedby={hasMultipleVisible ? 'repo-scroll-hint' : undefined} aria-keyshortcuts="ArrowLeft ArrowRight Home End" tabIndex={0} onKeyDown={handleKeyDown}>
            {visibleRepos.map((repo) => <li key={repo.name} className="w-[85vw] max-w-sm shrink-0 snap-start sm:w-96"><RepoCard repo={repo} /></li>)}
          </ul>
        ) : (
          <div role="status" className="mt-5 rounded-2xl border border-dashed p-10 text-center">
            <h3 className="text-lg font-semibold">No repositories found</h3>
            <p className="mt-2 text-sm text-muted-foreground">Try another search or topic.</p>
            <button type="button" onClick={clearFilters} className="mt-5 min-h-10 text-sm font-medium text-primary hover:underline">Clear filters</button>
          </div>
        )}
      </div>
    </section>
  )
}
