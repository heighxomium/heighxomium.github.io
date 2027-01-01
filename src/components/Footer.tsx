import { organization } from '../data/organization'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <span className="footer-brand">{organization.name}</span>
          <p>{organization.tagline}</p>
        </div>
        <a
          href="https://github.com/heighxomium"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub <span aria-hidden="true">↗</span>
        </a>
        <p className="footer-copy">© {new Date().getFullYear()} {organization.name}</p>
      </div>
    </footer>
  )
}
