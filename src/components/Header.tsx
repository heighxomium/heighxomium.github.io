import { Link } from 'react-router'

export default function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo">
          heighxomium
        </Link>
        <nav className="nav" aria-label="Main navigation">
          <Link to="/?section=overview">Overview</Link>
          <Link to="/?section=repositories">Repositories</Link>
          <a
            href="https://github.com/heighxomium"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </nav>
      </div>
    </header>
  )
}
