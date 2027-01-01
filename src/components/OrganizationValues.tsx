import { organization } from '@/data/organization'
import { BentoCard } from '@/components/velora/bento-grid'
import { Marquee } from '@/components/velora/marquee'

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
        <Marquee pauseOnHover repeat={2} className="mt-10 w-full [--duration:28s] [--gap:1rem]">
          {principles.values.map((value, index) => (
            <BentoCard
              key={value.name}
              name={value.name}
              description={value.description}
              icon={<span className="text-sm font-semibold tracking-widest">{String(index + 1).padStart(2, '0')}</span>}
              className="min-h-40 w-72 shrink-0"
            />
          ))}
        </Marquee>
      </div>
    </section>
  )
}
