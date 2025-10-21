const SalesChart = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="chart-container">
        <div className="chart-header">
          <h3>Sales Performance</h3>
        </div>
        <div className="chart-loading">Loading chart data...</div>
      </div>
    )
  }

  const maxValue = Math.max(...data.map(d => Math.max(d.sales, d.target)))
  const minValue = 0
  
  const getBarHeight = (value) => {
    return ((value - minValue) / (maxValue - minValue)) * 200 + 20
  }

  return (
    <div className="chart-container">
      <div className="chart-header">
        <h3>Sales Performance</h3>
        <p className="chart-subtitle">Daily sales vs target</p>
      </div>
      
      <div className="chart-content">
        <div className="chart-y-axis">
          <span>${(maxValue / 1000).toFixed(0)}k</span>
          <span>${(maxValue / 2000).toFixed(0)}k</span>
          <span>$0</span>
        </div>
        
        <div className="chart-bars">
          {data.map((item, index) => (
            <div key={index} className="bar-container">
              <div className="bar-group">
                <div 
                  className="bar sales-bar"
                  style={{ 
                    height: `${getBarHeight(item.sales)}px`,
                    backgroundColor: 'var(--chart-2)'
                  }}
                  title={`${item.day} Sales: $${item.sales.toLocaleString()}`}
                ></div>
                <div 
                  className="bar target-bar"
                  style={{ 
                    height: `${getBarHeight(item.target)}px`,
                    backgroundColor: 'var(--chart-3)',
                    opacity: 0.6
                  }}
                  title={`${item.day} Target: $${item.target.toLocaleString()}`}
                ></div>
              </div>
              <span className="bar-label">{item.day}</span>
            </div>
          ))}
        </div>
      </div>
      
      <div className="chart-legend">
        <div className="legend-item">
          <div className="legend-color" style={{ backgroundColor: 'var(--chart-2)' }}></div>
          <span>Sales</span>
        </div>
        <div className="legend-item">
          <div className="legend-color" style={{ backgroundColor: 'var(--chart-3)', opacity: 0.6 }}></div>
          <span>Target</span>
        </div>
      </div>
    </div>
  )
}

export default SalesChart
