import { Link } from 'react-router'
import { organization } from '../data/organization'
import ThemeToggle from './ThemeToggle'

export default function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo" aria-label={`${organization.name} home`}>
          <span className="logo-mark" aria-hidden="true">h</span>
          <span>{organization.name}</span>
        </Link>
        <nav className="nav" aria-label="Main navigation">
          <Link to="/?section=overview">Overview</Link>
          <Link to="/?section=repositories">Repositories</Link>
          <a
            href="https://github.com/heighxomium"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-github"
          >
            GitHub <span aria-hidden="true">↗</span>
          </a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
