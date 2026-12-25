import program from '../data/program.js'
import FeatureCard from './FeatureCard.jsx'
import SectionTitle from './SectionTitle.jsx'

function Program() {
  return (
    <section className="program section-space" id="programme" aria-labelledby="program-heading">
      <div className="container">
        <div className="program-heading">
          <SectionTitle
            id="program-heading"
            kicker="Le programme"
            title="Apprendre, pratiquer, livrer."
            text="Trois temps forts, un même objectif : rendre chaque étudiant autonome."
          />
          <p className="program-note"><span>LA MÉTHODE NAJM</span><br />Du premier concept<br />au projet en ligne.</p>
        </div>
        <div className="feature-grid">
          {program.map((item) => <FeatureCard key={item.id} {...item} />)}
        </div>
        <div className="section-index"><span>UN APPRENTISSAGE CONCRET</span><span>01 — 03</span></div>
      </div>
    </section>
  )
}

export default Program
