function SectionTitle({ id, kicker, title, text, theme = 'light' }) {
  return (
    <div className={`section-title section-title-${theme}`}>
      <p className="section-kicker">{kicker}</p>
      <h2 id={id}>{title}</h2>
      {text && <p className="section-description">{text}</p>}
    </div>
  )
}

export default SectionTitle
