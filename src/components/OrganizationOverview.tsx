import { Link } from 'react-router'

export default function OrganizationOverview() {
  return (
    <section id="overview" className="section overview">
      <div className="container">
        <p className="overview-tag">Organization overview</p>
        <h1 className="overview-title">heighxomium</h1>
        <p className="overview-description">
          We build open source software for developers and enthusiasts, from
          Android applications to developer tools.
        </p>
        <div className="overview-actions">
          <Link to="/?section=repositories" className="overview-cta">
            Explore repositories
          </Link>
          <a
            href="https://github.com/heighxomium"
            target="_blank"
            rel="noopener noreferrer"
            className="overview-link"
          >
            View GitHub organization
          </a>
        </div>
      </div>
    </section>
  )
}
