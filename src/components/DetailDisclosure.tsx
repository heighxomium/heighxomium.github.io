import type { ReactNode } from 'react'

interface DetailDisclosureProps {
  title: string
  children: ReactNode
}

export default function DetailDisclosure({ title, children }: DetailDisclosureProps) {
  return (
    <details className="detail-disclosure">
      <summary>
        {title}
        <span aria-hidden="true">+</span>
      </summary>
      <div className="detail-disclosure-content">{children}</div>
    </details>
  )
}
