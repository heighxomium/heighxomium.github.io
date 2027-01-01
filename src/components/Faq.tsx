import { FaqAccordion } from '@/components/blocks/faq-accordion'

interface FaqProps {
  items: { question: string; answer: string }[]
  title?: string
}

export function Faq({ items, title = 'Frequently asked questions' }: FaqProps) {
  return <FaqAccordion items={items} title={title} />
}
