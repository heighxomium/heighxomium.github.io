import { organization } from '../data/organization'

export default function OrganizationValues() {
  const { principles } = organization

  return (
    <section className="section values-section" aria-labelledby="values-title">
      <div className="container">
        <div className="section-heading-row principles-heading">
          <div>
            <p className="overview-tag">{principles.eyebrow}</p>
            <h2 id="values-title" className="section-title">{principles.title}</h2>
          </div>
          <p className="principles-note">{principles.note}</p>
        </div>
        <ul className="values-grid" aria-labelledby="values-title">
          {principles.values.map((value, index) => (
            <li key={value.name}>
              <div className="value-card-top">
                <span className="value-number">{String(index + 1).padStart(2, '0')}</span>
                <span className="value-mark" aria-hidden="true">✓</span>
              </div>
              <h3>{value.name}</h3>
              <p>{value.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
