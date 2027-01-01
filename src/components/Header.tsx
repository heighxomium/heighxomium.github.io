export default function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#overview" className="logo">
          heighxomium
        </a>
        <nav className="nav">
          <a href="#overview">Overview</a>
          <a href="#repositories">Repositories</a>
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
