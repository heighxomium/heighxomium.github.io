'use client'

import { useState } from 'react'
import { guideLanes } from '@/data/repo001'
import { repo001Content } from '@/data/repo001Content'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { SpotlightCard } from '@/components/velora/spotlight-card'
import SafeImage from '@/components/SafeImage'

type GuideMode = 'full' | 'simplified' | 'mini'

const modes: { id: GuideMode; label: string }[] = [
  { id: 'full', label: 'Full' },
  { id: 'simplified', label: 'Simplified' },
  { id: 'mini', label: 'Mini' },
]

export function GuideWidget() {
  const [mode, setMode] = useState<GuideMode>('full')
  const [selectedRole, setSelectedRole] = useState('Roam')
  const guide = repo001Content.guide

  return (
    <SpotlightCard className="p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="grid gap-2 text-sm font-medium">
          <label htmlFor="guide-role">Role</label>
          <Select value={selectedRole} onValueChange={setSelectedRole}>
            <SelectTrigger id="guide-role" className="h-11 w-full rounded-xl sm:w-48"><SelectValue /></SelectTrigger>
            <SelectContent>
              {guideLanes.map((lane) => <SelectItem key={lane.id} value={lane.name}>{lane.name}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Guide display mode">
          {modes.map((item) => <Button key={item.id} type="button" variant={mode === item.id ? 'default' : 'outline'} size="sm" aria-pressed={mode === item.id} onClick={() => setMode(item.id)} className="min-h-10 rounded-full px-4">{item.label}</Button>)}
        </div>
      </div>
      {mode === 'mini' ? (
        <div className="mt-6 rounded-2xl bg-muted/60 p-5 text-center">
          <span className="mx-auto grid size-12 place-items-center rounded-full bg-primary text-primary-foreground">◆</span>
          <p className="mt-3 font-semibold">{selectedRole} guide</p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">{guideLanes.map((lane) => <span key={lane.id} className="rounded-lg bg-card px-3 py-2 text-xs">{lane.name} · {lane.cooldown}</span>)}</div>
        </div>
      ) : (
        <div className="mt-6 rounded-2xl border bg-background p-5">
          <div className="flex items-start justify-between gap-4">
            <div><p className="text-xs font-medium uppercase tracking-wide text-primary">{selectedRole} guide</p><h3 className="mt-1 text-xl font-semibold">{guide.plan}</h3></div>
            <span className="rounded-full bg-primary/10 px-3 py-1 text-sm text-primary">{guide.objective}</span>
          </div>
          {mode === 'full' && <div className="mt-5 grid gap-3 sm:grid-cols-2"><div className="rounded-xl bg-muted/60 p-4"><p className="text-xs text-muted-foreground">Turtle</p><strong>{guide.turtle}</strong></div><div className="rounded-xl bg-muted/60 p-4"><p className="text-xs text-muted-foreground">Lord</p><strong>{guide.lord}</strong></div></div>}
          <div className="mt-5 flex gap-3 rounded-xl border p-4"><span className="font-mono text-sm text-primary">{guide.stepTime}</span><p className="text-sm text-muted-foreground">{guide.step}</p></div>
          {mode === 'full' && <div className="mt-5 grid grid-cols-5 gap-2">{guideLanes.map((lane) => <div key={lane.id} className="text-center"><SafeImage src={lane.image} alt="" fallbackLabel={lane.name} className="mx-auto size-10 rounded-lg object-contain" /><span className="mt-1 block text-[10px] text-muted-foreground">{lane.name}</span><strong className="text-xs">{lane.cooldown}</strong></div>)}</div>}
        </div>
      )}
      <p className="mt-4 text-xs text-muted-foreground">{guide.note}</p>
    </SpotlightCard>
  )
}
