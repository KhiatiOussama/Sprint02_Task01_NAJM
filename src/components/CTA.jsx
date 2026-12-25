function CTA({ title, text, email }) {
  return (
    <section className="contact section-space" id="contact" aria-labelledby="contact-heading">
      <div className="container contact-layout">
        <div className="contact-symbol" aria-hidden="true">✳</div>
        <div className="contact-copy">
          <p className="section-kicker">À vous de jouer</p>
          <h2 id="contact-heading">{title}</h2>
          <p>{text}</p>
        </div>
        <a className="button button-forest contact-button" href={`mailto:${email}`}>Rejoindre la formation <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  )
}

export default CTA
