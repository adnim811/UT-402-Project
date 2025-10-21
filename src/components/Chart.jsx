import { useState } from 'react'

const Chart = ({ data }) => {
  const [activeMetric, setActiveMetric] = useState('revenue')
  
  if (!data || data.length === 0) {
    return (
      <div className="chart-container">
        <div className="chart-header">
          <h3>Analytics Overview</h3>
        </div>
        <div className="chart-loading">Loading chart data...</div>
      </div>
    )
  }

  const maxValue = Math.max(...data.map(d => d[activeMetric]))
  const minValue = Math.min(...data.map(d => d[activeMetric]))
  
  const getBarHeight = (value) => {
    return ((value - minValue) / (maxValue - minValue)) * 200 + 20
  }

  const metrics = [
    { key: 'revenue', label: 'Revenue', color: '#3b82f6' },
    { key: 'users', label: 'Users', color: '#10b981' },
    { key: 'orders', label: 'Orders', color: '#f59e0b' }
  ]

  return (
    <div className="chart-container">
      <div className="chart-header">
        <h3>Analytics Overview</h3>
        <div className="chart-controls">
          {metrics.map(metric => (
            <button
              key={metric.key}
              className={`metric-button ${activeMetric === metric.key ? 'active' : ''}`}
              onClick={() => setActiveMetric(metric.key)}
              style={{ '--color': metric.color }}
            >
              {metric.label}
            </button>
          ))}
        </div>
      </div>
      
      <div className="chart-content">
        <div className="chart-y-axis">
          <span>{maxValue.toLocaleString()}</span>
          <span>{Math.round((maxValue + minValue) / 2).toLocaleString()}</span>
          <span>{minValue.toLocaleString()}</span>
        </div>
        
        <div className="chart-bars">
          {data.map((item, index) => (
            <div key={index} className="bar-container">
              <div 
                className="bar"
                style={{ 
                  height: `${getBarHeight(item[activeMetric])}px`,
                  backgroundColor: metrics.find(m => m.key === activeMetric)?.color
                }}
                title={`${item.date}: ${item[activeMetric].toLocaleString()}`}
              ></div>
              <span className="bar-label">{item.date}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Chart
