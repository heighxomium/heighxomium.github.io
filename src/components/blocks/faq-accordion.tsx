import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { BlurFade } from '@/components/velora/blur-fade'
import { DotPattern } from '@/components/velora/grid-pattern'

interface FaqAccordionProps {
  items: { question: string; answer: string }[]
  title?: string
  description?: string
}

export function FaqAccordion({ items, title = 'Questions, answered', description = 'Everything you need to know about the project and its source.' }: FaqAccordionProps) {
  return (
    <section className="relative isolate overflow-hidden px-6 py-20 sm:py-24" aria-labelledby="faq-title">
      <DotPattern aria-hidden className="absolute inset-0 -z-10 size-full fill-foreground/10 [mask-image:radial-gradient(ellipse_at_top,black,transparent_55%)]" />
      <div className="relative mx-auto max-w-3xl">
        <BlurFade className="text-center">
          <p className="text-sm font-medium text-primary">FAQ</p>
          <h2 id="faq-title" className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">{description}</p>
        </BlurFade>
        <BlurFade delay={0.1} className="mt-10">
          <Accordion type="single" collapsible className="rounded-2xl border bg-card/80 px-6 shadow-sm">
            {items.map((item, index) => (
              <AccordionItem key={item.question} value={`item-${index}`}>
                <AccordionTrigger className="py-5 text-base hover:no-underline hover:text-primary">{item.question}</AccordionTrigger>
                <AccordionContent className="pb-5 pr-8 leading-relaxed text-muted-foreground">{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </BlurFade>
      </div>
    </section>
  )
}
