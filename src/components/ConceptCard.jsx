function ConceptCard({ title, description, icon: Icon }) {
  return (
    <div className="concept-card">
      {Icon && <Icon className="concept-icon" size={32} />}
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  )
}

export default ConceptCard
