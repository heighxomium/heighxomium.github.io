import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

interface FaqProps {
  items: { question: string; answer: string }[]
  title?: string
}

export function Faq({ items, title = 'Frequently asked questions' }: FaqProps) {
  return (
    <section className="px-6 py-20 sm:py-24" aria-labelledby="faq-title">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm font-medium text-primary">Good to know</p>
        <h2 id="faq-title" className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h2>
        <Accordion type="single" collapsible className="mt-10 rounded-2xl border bg-card/80 px-6 shadow-sm">
          {items.map((item, index) => (
            <AccordionItem key={item.question} value={`item-${index}`}>
              <AccordionTrigger className="py-5 text-base hover:no-underline hover:text-primary">{item.question}</AccordionTrigger>
              <AccordionContent className="pb-5 pr-8 leading-relaxed text-muted-foreground">{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
