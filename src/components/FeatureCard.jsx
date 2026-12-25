function FeatureCard({ number, title, description, id }) {
  return (
    <article className="feature-card">
      <div className="feature-card-meta"><span>{number}</span><span aria-hidden="true">{id === 'practice' ? '</>' : id === 'ship' ? '↗' : '✳'}</span></div>
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="feature-progress" aria-hidden="true"><span /></div>
    </article>
  )
}

export default FeatureCard
