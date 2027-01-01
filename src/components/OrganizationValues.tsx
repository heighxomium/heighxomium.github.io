import { organization } from '@/data/organization'
import { BentoCard, BentoGrid } from '@/components/velora/bento-grid'

export function OrganizationValues() {
  const { principles } = organization

  return (
    <section id="principles" className="border-y bg-muted/20 px-6 py-20 sm:py-24" aria-labelledby="values-title">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-primary">{principles.eyebrow}</p>
            <h2 id="values-title" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{principles.title}</h2>
          </div>
          <p className="max-w-md text-sm text-muted-foreground">{principles.note}</p>
        </div>
        <BentoGrid className="mt-10 auto-rows-[13rem] md:grid-cols-5">
          {principles.values.map((value, index) => (
            <BentoCard
              key={value.name}
              name={value.name}
              description={value.description}
              icon={<span className="text-sm font-semibold tracking-widest">{String(index + 1).padStart(2, '0')}</span>}
            />
          ))}
        </BentoGrid>
      </div>
    </section>
  )
}
