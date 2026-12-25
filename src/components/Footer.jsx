function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <a className="brand footer-brand" href="#accueil" aria-label="NAJM Sprint Hub — retour en haut">
          <span className="brand-icon" aria-hidden="true">✳</span>
          <span className="brand-text"><strong>NAJM</strong><small>Sprint Hub</small></span>
        </a>
        <p className="footer-message">Apprendre le web.<br />Construire le prochain.</p>
        <nav className="footer-nav" aria-label="Navigation de pied de page">
          <a href="#programme">Programme</a>
          <a href="#projet">Projet</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
      <div className="container footer-bottom"><span>© {year} NAJM — Formation web G1 &amp; G2</span><span>FAIT POUR APPRENDRE. FAIT POUR DURER.</span></div>
    </footer>
  )
}

export default Footer
