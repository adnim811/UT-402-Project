const InsightsPanel = ({ insights }) => {
  const getInsightIcon = (type) => {
    switch (type) {
      case 'success': return '✅'
      case 'info': return 'ℹ️'
      case 'warning': return '⚠️'
      default: return '📝'
    }
  }

  const getInsightColor = (type) => {
    switch (type) {
      case 'success': return 'var(--chart-4)'
      case 'info': return 'var(--chart-2)'
      case 'warning': return 'var(--chart-1)'
      default: return 'var(--muted-foreground)'
    }
  }

  return (
    <div className="insights-panel">
      <div className="insights-header">
        <h3>Key Insights</h3>
        <p className="insights-subtitle">AI-powered recommendations</p>
      </div>
      
      <div className="insights-list">
        {insights.map((insight, index) => (
          <div key={index} className="insight-item">
            <div 
              className="insight-icon"
              style={{ 
                backgroundColor: `${getInsightColor(insight.type)}20`,
                color: getInsightColor(insight.type)
              }}
            >
              {getInsightIcon(insight.type)}
            </div>
            <div className="insight-content">
              <h4 className="insight-title">{insight.title}</h4>
              <p className="insight-description">{insight.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default InsightsPanel
