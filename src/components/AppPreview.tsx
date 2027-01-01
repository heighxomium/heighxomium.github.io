'use client'

import { useState } from 'react'
import { previewTabs, repo001Meta, type PreviewTab } from '@/data/repo001'
import { IphoneMockup } from '@/components/velora/iphone-mockup'
import { Button } from '@/components/ui/button'
import SafeImage from '@/components/SafeImage'

const previewImages: Record<PreviewTab, string> = {
  home: 'repo-001/carousel/home.jpg',
  heroes: 'repo-001/carousel/heroes.jpg',
  items: 'repo-001/carousel/items.jpg',
  patch: 'repo-001/carousel/patch.jpg',
  guide: 'repo-001/carousel/game-draft.jpg',
}

export function AppPreview() {
  const [activeTab, setActiveTab] = useState<PreviewTab>('home')
  const activeLabel = previewTabs.find((tab) => tab.id === activeTab)?.label ?? 'Home'

  return (
    <div id="app-preview" className="w-full max-w-sm scroll-mt-28">
      <IphoneMockup className="w-64 sm:w-72">
        <div className="flex h-full flex-col bg-background text-foreground">
          <div className="flex items-center justify-between px-5 pt-4 text-[10px] text-muted-foreground"><span>9:41</span><span>● ●</span></div>
          <div className="flex items-center justify-between border-b px-4 py-3">
            <strong className="text-sm">{repo001Meta.title}</strong>
            <span className="rounded-full border px-2 py-0.5 text-[10px] text-muted-foreground">{repo001Meta.patch.version}</span>
          </div>
          <div className="min-h-0 flex-1 p-3">
            <SafeImage src={previewImages[activeTab]} alt={`${repo001Meta.title} ${activeLabel} preview`} fallbackLabel={activeLabel} className="h-full w-full rounded-xl object-contain" />
          </div>
          <div className="grid grid-cols-5 border-t bg-card" role="group" aria-label="Preview app sections">
            {previewTabs.map((tab) => (
              <Button key={tab.id} type="button" variant={activeTab === tab.id ? 'default' : 'ghost'} size="sm" aria-pressed={activeTab === tab.id} onClick={() => setActiveTab(tab.id)} className="min-h-12 rounded-none px-1 text-[10px] leading-tight">{tab.label}</Button>
            ))}
          </div>
        </div>
      </IphoneMockup>
      <p className="mt-4 text-center text-xs text-muted-foreground">Select a screen to explore the main app surfaces.</p>
    </div>
  )
}
