function Hero() {
  return (
    <section className="hero" id="accueil" aria-labelledby="hero-heading">
      <div className="container hero-layout">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-mark" /> Formation web <span className="eyebrow-separator">/</span> 2026—2027</p>
          <h1 id="hero-heading">Une semaine.<br /><em>Un sprint.</em><br />Un projet.</h1>
          <p className="hero-description">Apprenez en faisant : cinq jours pour découvrir React, construire une vraie page et la partager avec le monde.</p>
          <div className="hero-actions">
            <a className="button button-lime" href="#programme">Découvrir le programme <span aria-hidden="true">↓</span></a>
            <a className="button button-quiet" href="#projet">Voir le projet React <span aria-hidden="true">↗</span></a>
          </div>
          <div className="hero-stats" aria-label="Les chiffres du sprint">
            <div><strong>07</strong><span>sprints</span></div>
            <div><strong>05</strong><span>jours / sprint</span></div>
            <div><strong>02</strong><span>groupes</span></div>
          </div>
        </div>

        <div className="hero-visual" role="img" aria-label="Illustration graphique du sprint 02">
          <div className="visual-header"><span>CARNET DE SPRINT</span><span>NO. 02 / 07</span></div>
          <div className="visual-grid" />
          <div className="visual-orbit visual-orbit-a" />
          <div className="visual-orbit visual-orbit-b" />
          <div className="visual-sun">✳</div>
          <span className="visual-tag visual-tag-a"><i /> APPRENDRE</span>
          <span className="visual-tag visual-tag-b"><i /> CODER</span>
          <span className="visual-tag visual-tag-c"><i /> LIVRER</span>
          <div className="visual-caption"><span /> La pratique avant tout.</div>
        </div>
      </div>
      <div className="container hero-index"><span>APPRENDRE EN FAISANT</span><a href="#programme">LE PARCOURS <b aria-hidden="true">↓</b></a></div>
    </section>
  )
}

export default Hero
