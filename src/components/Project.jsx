import SectionTitle from './SectionTitle.jsx'

const projectPoints = ['Vite + React', 'JSX & props', 'CSS responsive', 'Livraison GitHub']

function Project() {
  return (
    <section className="project section-space" id="projet" aria-labelledby="project-heading">
      <div className="container project-layout">
        <div className="project-copy">
          <SectionTitle
            id="project-heading"
            kicker="Projet du sprint 02"
            title="Une landing page en React."
            text="Une vraie page, pensée de A à Z. Assemblez des composants, transmettez le contenu avec des props et adaptez votre création à tous les écrans."
            theme="dark"
          />
          <ul className="project-list" aria-label="Compétences du projet">
            {projectPoints.map((point, index) => (
              <li key={point}><span>0{index + 1}</span><strong>{point}</strong><i aria-hidden="true">↗</i></li>
            ))}
          </ul>
        </div>

        <div className="editor" aria-label="Aperçu de code React">
          <div className="editor-bar"><span className="editor-dots"><i /><i /><i /></span><span>src / App.jsx</span><span className="editor-lang">JSX</span></div>
          <div className="editor-code" aria-hidden="true">
            <div><span>01</span><b>function</b> <em>App</em>() {'{'}</div>
            <div><span>02</span>  <b>return</b> (</div>
            <div><span>03</span>    &lt;<i>main</i>&gt;</div>
            <div><span>04</span>      &lt;<i>Hero</i> /&gt;</div>
            <div><span>05</span>      &lt;<i>Program</i> /&gt;</div>
            <div><span>06</span>      &lt;<i>Project</i> /&gt;</div>
            <div><span>07</span>    &lt;/<i>main</i>&gt;</div>
            <div><span>08</span>  )</div>
            <div><span>09</span>{'}'}</div>
          </div>
          <div className="editor-badge"><span>SPRINT</span><strong>02</strong></div>
          <div className="editor-foot"><span><i /> Prêt à livrer</span><span>NAJM / 2026</span></div>
        </div>
      </div>
      <div className="container section-index project-index"><span>DU JSX AU PROJET LIVRÉ</span><span>SPRINT 02 — 2026</span></div>
    </section>
  )
}

export default Project
