import { useEffect } from 'react'
import { Link } from 'react-router'
import OrganizationOverview from '../components/OrganizationOverview'
import RepoGrid from '../components/RepoGrid'
import { organization } from '../data/organization'

export default function HomePage() {
  useEffect(() => {
    document.title = 'heighxomium'
  }, [])

  const cta = organization.cta

  return (
    <>
      <OrganizationOverview />
      <RepoGrid />
      <section className="home-cta" aria-labelledby="home-cta-title">
        <div className="container home-cta-inner">
          <div>
            <p className="overview-tag">{cta.eyebrow}</p>
            <h2 id="home-cta-title">{cta.title}</h2>
            <p>{cta.description}</p>
          </div>
          <div className="home-cta-actions">
            <Link to="/?section=repositories" className="overview-cta">
              {cta.primaryAction} <span aria-hidden="true">→</span>
            </Link>
            <a
              href="https://github.com/heighxomium"
              target="_blank"
              rel="noopener noreferrer"
              className="overview-link"
            >
              {cta.secondaryAction} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
