import type { Metadata } from 'next'
import { ArrowUpRightIcon } from 'lucide-react'
import { repoCdnMeta } from '@/data/repoCdn'
import { repoCdnContent } from '@/data/repoCdnContent'
import { RepositoryHero } from '@/components/RepositoryHero'
import { BrowserMockup } from '@/components/velora/browser-mockup'
import { SpotlightCard } from '@/components/velora/spotlight-card'
import { CdnSkills } from '@/components/CdnSkills'
import { Faq } from '@/components/Faq'
import { CtaBand } from '@/components/CtaBand'

export const metadata: Metadata = {
  title: repoCdnMeta.title,
  description: repoCdnMeta.description,
}

const structureCopy = repoCdnContent.structure
const releaseCopy = repoCdnContent.release
const ctaCopy = repoCdnContent.cta
const release = repoCdnMeta.release
const faqs = [
  { question: 'What is repo.cdn?', answer: repoCdnMeta.description },
  { question: 'Is README.md the documentation?', answer: 'No. This showcase uses the complete repository tree and release metadata; README.md is an empty placeholder.' },
  { question: 'Where can I browse the skills?', answer: `Use the searchable skill library above to explore all ${repoCdnMeta.skillCount} skills, or open the repository on GitHub.` },
  { question: 'Which release is shown?', answer: `The showcase currently displays ${release.tag} (${release.versionName}) with its source and compatibility metadata.` },
]

export default function RepoCdnPage() {
  const releaseCards = [
    { label: releaseCopy.latestTagLabel, value: release.tag, detail: `${releaseCopy.versionLabel} ${release.versionName} · ${releaseCopy.codeLabel} ${release.versionCode}` },
    { label: releaseCopy.sourceRevisionLabel, value: `${release.sourceRepository} · ${release.sourceCommit.slice(0, 7)}`, detail: `${release.primarySource} · ${releaseCopy.schemaLabel}${release.schemaVersion}` },
    { label: releaseCopy.compatibilityLabel, value: `${releaseCopy.sdkLabel} ${repoCdnMeta.minSdk} → ${repoCdnMeta.targetSdk}`, detail: releaseCopy.compatibilityDescription },
    { label: releaseCopy.rollbackLabel, value: `${releaseCopy.keepPreviousLabel} · ${release.rollbackMaxRetries} ${releaseCopy.retriesLabel}`, detail: release.rollbackKeepPrevious ? releaseCopy.previousRetained : releaseCopy.previousNotRetained },
  ]

  return (
    <>
      <RepositoryHero
        eyebrow="Repository spotlight"
        title={repoCdnMeta.title}
        description={repoCdnMeta.description}
        url={repoCdnMeta.url}
        stats={[
          { label: 'Skills', value: repoCdnMeta.skillCount },
          { label: 'Published releases', value: repoCdnMeta.releaseCount },
          { label: 'Min SDK', value: repoCdnMeta.minSdk },
          { label: 'Target SDK', value: repoCdnMeta.targetSdk },
        ]}
        secondaryHref="#skills"
        secondaryLabel="Browse skills"
      >
        <BrowserMockup url="github.com/heighxomium/repo.cdn" className="w-full max-w-lg">
          <div className="p-5">
            <p className="text-xs font-medium uppercase tracking-wide text-primary">Full repository structure</p>
            <ul className="mt-4 space-y-3">
              {structureCopy.map((item) => <li key={item.path} className="rounded-xl border bg-background/60 p-3"><div className="flex items-center justify-between gap-3"><span className="font-mono text-xs">{item.path}</span>{item.meta && <strong className="text-xs text-primary">{item.meta}</strong>}</div><p className="mt-1 text-xs text-muted-foreground">{item.description}</p></li>)}
            </ul>
          </div>
        </BrowserMockup>
      </RepositoryHero>
      <section id="release" className="scroll-mt-24 border-y bg-muted/20 px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-medium text-primary">{releaseCopy.eyebrow}</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{releaseCopy.title}</h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">{releaseCopy.subtitle}</p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {releaseCards.map((card) => (
              <SpotlightCard key={card.label} className="p-5">
                <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{card.label}</span>
                <strong className="mt-3 block break-words text-lg tracking-tight">{card.value}</strong>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{card.detail}</p>
              </SpotlightCard>
            ))}
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" aria-label="Release flow">
            {releaseCopy.steps.map((step, index) => <div key={step} className="rounded-xl border bg-card/70 p-4"><span className="text-xs font-semibold text-primary">{String(index + 1).padStart(2, '0')}</span><p className="mt-2 text-sm text-muted-foreground">{step}</p></div>)}
          </div>
          <div className="mt-6 flex flex-col gap-4 rounded-2xl border bg-card p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">{release.releaseNotesAvailable ? releaseCopy.notesAvailable : releaseCopy.notesUnavailable} {releaseCopy.fallbackLabel} {release.fallbackSourceCount}.</p>
            <a href={repoCdnMeta.releasesUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-primary hover:underline">{releaseCopy.historyLabel}<ArrowUpRightIcon aria-hidden className="size-4" /></a>
          </div>
        </div>
      </section>
      <section id="skills" className="scroll-mt-24 px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-medium text-primary">{repoCdnContent.skills.eyebrow}</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{repoCdnContent.skills.title}</h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">{repoCdnContent.skills.subtitle}</p>
          <div className="mt-10"><CdnSkills /></div>
        </div>
      </section>
      <Faq items={faqs} />
      <CtaBand title={ctaCopy.title} description={ctaCopy.description} href={repoCdnMeta.url} action={ctaCopy.action} external />
      <p className="px-6 pb-10 text-center text-xs text-muted-foreground">{repoCdnContent.assetCredit}</p>
    </>
  )
}
