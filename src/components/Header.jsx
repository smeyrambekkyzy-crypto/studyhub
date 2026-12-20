import { site } from '../data/siteContent'

export default function Header() {
  return (
    <header id="home" className="hero">
      <div className="hero__brand-block">
        <div className="brand-box">{site.brand}</div>
      </div>

      <nav className="top-nav" aria-label="Основная навигация">
        {site.nav.map((item, index) => (
          <a key={item} href={["#home", "#about", "#services", "#portfolio", "#contacts"][index]} className="top-nav__link">
            {item}
          </a>
        ))}
      </nav>

      <div className="hero__content">
        <p className="eyebrow">{site.hero.eyebrow}</p>
        <h1>{site.hero.title}</h1>
        <p className="hero__text">{site.hero.text}</p>
        <div className="hero__actions">
          <a href="#about" className="primary-btn">Подробнее</a>
          <a href="#contacts" className="secondary-btn">Связаться</a>
        </div>
      </div>
    </header>
  )
}
