const MetricCard = ({ title, value, change, icon, description }) => {
  const isPositive = change > 0
  const changeColor = isPositive ? '#10b981' : '#ef4444'
  const changeSymbol = isPositive ? '+' : ''

  return (
    <div className="metric-card">
      <div className="metric-card-header">
        <div className="metric-icon">
          {icon}
        </div>
        <div className={`metric-change ${isPositive ? 'positive' : 'negative'}`}>
          {changeSymbol}{change}%
        </div>
      </div>
      
      <div className="metric-content">
        <h3 className="metric-value">{value}</h3>
        <p className="metric-title">{title}</p>
        <p className="metric-description">{description}</p>
      </div>
    </div>
  )
}

export default MetricCard
