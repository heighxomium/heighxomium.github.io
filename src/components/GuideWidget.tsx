'use client'

import { useState } from 'react'
import { guideLanes } from '@/data/repo001'
import { repo001Content } from '@/data/repo001Content'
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
    <div className="rounded-2xl border bg-card p-5 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <label className="grid gap-2 text-sm font-medium">Role
          <select value={selectedRole} onChange={(event) => setSelectedRole(event.target.value)} className="h-11 rounded-xl border border-input bg-background px-3 outline-none focus-visible:ring-2 focus-visible:ring-ring">
            {guideLanes.map((lane) => <option key={lane.id}>{lane.name}</option>)}
          </select>
        </label>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Guide display mode">
          {modes.map((item) => <button key={item.id} type="button" aria-pressed={mode === item.id} onClick={() => setMode(item.id)} className={`min-h-10 rounded-full border px-4 text-sm ${mode === item.id ? 'border-primary bg-primary/10 text-primary' : 'text-muted-foreground'}`}>{item.label}</button>)}
        </div>
      </div>
      {mode === 'mini' ? (
        <div className="mt-6 rounded-2xl bg-muted/60 p-5 text-center">
          <span className="mx-auto grid size-12 place-items-center rounded-full bg-primary text-primary-foreground">◆</span>
          <p className="mt-3 font-semibold">{selectedRole} guide</p>
          <div className="mt-4 flex justify-center gap-3">{guideLanes.map((lane) => <span key={lane.id} className="rounded-lg bg-card px-3 py-2 text-xs">{lane.name} · {lane.cooldown}</span>)}</div>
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
    </div>
  )
}
