'use client'

import { useMemo, useState } from 'react'
import { repoCdnCategories, repoCdnMeta, repoCdnSkills } from '@/data/repoCdn'
import { repoCdnContent } from '@/data/repoCdnContent'

const categoryCounts = repoCdnCategories.map((category) => ({
  category,
  count: repoCdnSkills.filter((skill) => skill.category === category).length,
}))

export function CdnSkills() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const copy = repoCdnContent.skills
  const filteredSkills = useMemo(() => {
    const term = query.trim().toLowerCase()
    return repoCdnSkills.filter((skill) => {
      const matchesCategory = category === 'All' || skill.category === category
      const matchesQuery = !term || `${skill.name} ${skill.slug} ${skill.category} ${skill.description}`.toLowerCase().includes(term)
      return matchesCategory && matchesQuery
    })
  }, [category, query])

  function clearFilters() {
    setQuery('')
    setCategory('All')
  }

  return (
    <div>
      <div className="grid gap-4">
        <div>
          <label htmlFor="cdn-skill-search" className="mb-2 block text-sm font-medium">{copy.searchLabel}</label>
          <input id="cdn-skill-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={copy.searchPlaceholder} className="h-12 w-full rounded-xl border border-input bg-background px-4 outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring" />
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter skills by category">
          <button type="button" aria-pressed={category === 'All'} onClick={() => setCategory('All')} className={`rounded-full border px-4 py-2 text-sm ${category === 'All' ? 'border-primary bg-primary/10 text-primary' : 'bg-card text-muted-foreground'}`}>All <span className="ml-1 text-xs">{repoCdnMeta.skillCount}</span></button>
          {categoryCounts.map((item) => (
            <button key={item.category} type="button" aria-pressed={category === item.category} onClick={() => setCategory(item.category)} className={`rounded-full border px-4 py-2 text-sm ${category === item.category ? 'border-primary bg-primary/10 text-primary' : 'bg-card text-muted-foreground'}`}>{item.category} <span className="ml-1 text-xs">{item.count}</span></button>
          ))}
        </div>
      </div>
      <p className="mt-5 text-sm text-muted-foreground" aria-live="polite">{copy.resultsPrefix} {filteredSkills.length} of {repoCdnMeta.skillCount} {copy.resultsSuffix}</p>
      {filteredSkills.length > 0 ? (
        <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredSkills.map((skill) => (
            <li key={skill.slug} className="flex flex-col rounded-2xl border bg-card p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs text-primary">{skill.category}</span>
                <span className="font-mono text-xs text-muted-foreground">{skill.slug}</span>
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-tight">{skill.name}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{skill.description}</p>
              <a href={`${repoCdnMeta.url}/tree/main/skills/${skill.slug}`} target="_blank" rel="noopener noreferrer" aria-label={`View ${skill.name} skill on GitHub`} className="mt-5 inline-flex min-h-10 items-center text-sm font-medium text-primary hover:underline">View skill ↗</a>
            </li>
          ))}
        </ul>
      ) : (
        <div role="status" className="mt-6 rounded-2xl border border-dashed p-10 text-center">
          <h3 className="text-lg font-semibold">{copy.emptyTitle}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{copy.emptyDescription}</p>
          <button type="button" onClick={clearFilters} className="mt-5 min-h-10 text-sm font-medium text-primary hover:underline">{copy.clearLabel}</button>
        </div>
      )}
    </div>
  )
}
