import { Link } from 'react-router'
import { repos } from '../data/repos'

const values = [
  { name: 'Efficient', description: 'Purposeful tools that reduce friction.' },
  { name: 'Robust', description: 'Reliable foundations, not quick fixes.' },
  { name: 'Future proof', description: 'Extensible decisions that age well.' },
  { name: 'Flexible', description: 'Adaptable systems for different needs.' },
  { name: 'Quality', description: 'Care in every detail and interaction.' },
] as const

export default function OrganizationOverview() {
  return (
    <section id="overview" className="section overview">
      <div className="container overview-grid">
        <div className="overview-copy">
          <p className="overview-tag">Organization overview</p>
          <h1 className="overview-title">
            Open source.
            <br />
            <span>Built with purpose.</span>
          </h1>
          <p className="overview-description">
            <strong>heighxomium</strong> builds open source software for developers and
            enthusiasts, from Android applications to developer tools.
          </p>
          <div className="overview-actions">
            <Link to="/?section=repositories" className="overview-cta">
              Explore repositories <span aria-hidden="true">→</span>
            </Link>
            <a
              href="https://github.com/heighxomium"
              target="_blank"
              rel="noopener noreferrer"
              className="overview-link"
            >
              GitHub organization <span aria-hidden="true">↗</span>
            </a>
          </div>
          <dl className="overview-meta">
            <div>
              <dt>Public projects</dt>
              <dd>{repos.length}</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>Android & developer tools</dd>
            </div>
          </dl>
        </div>
        <aside className="values-card" aria-labelledby="values-title">
          <div className="values-card-header">
            <div>
              <p>Our principles</p>
              <h2 id="values-title">How we build</h2>
            </div>
            <span aria-hidden="true">05</span>
          </div>
          <ul className="values-list">
            {values.map((value, index) => (
              <li key={value.name}>
                <span className="value-number">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <strong>{value.name}</strong>
                  <p>{value.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  )
}
