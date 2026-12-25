function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#accueil" aria-label="NAJM Sprint Hub — accueil">
          <span className="brand-icon" aria-hidden="true">✳</span>
          <span className="brand-text"><strong>NAJM</strong><small>Sprint Hub</small></span>
        </a>

        <nav className="main-nav" aria-label="Navigation principale">
          <a href="#programme">Programme</a>
          <a href="#projet">Projet</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="button button-forest header-join" href="#contact">
          Rejoindre <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  )
}

export default Header
