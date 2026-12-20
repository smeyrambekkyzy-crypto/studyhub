import { footer } from '../data/siteContent'

export default function Footer() {
  return (
    <footer id="contacts" className="site-footer">
      <p>{footer.text}</p>
      <nav className="footer__nav" aria-label="Соцсети">
        {footer.links.map((link) => (
          <a key={link} href="https://github.com/smeyrambekkyzy-crypto" className="footer__link">
            {link}
          </a>
        ))}
      </nav>
    </footer>
  )
}
