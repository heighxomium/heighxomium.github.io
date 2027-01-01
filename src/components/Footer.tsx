export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <span className="footer-brand">heighxomium</span>
          <p>Open source software, built with purpose.</p>
        </div>
        <a
          href="https://github.com/heighxomium"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub <span aria-hidden="true">↗</span>
        </a>
        <p className="footer-copy">© {new Date().getFullYear()} heighxomium</p>
      </div>
    </footer>
  )
}
