const FootTrafficChart = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="chart-container">
        <div className="chart-header">
          <h3>Foot Traffic</h3>
        </div>
        <div className="chart-loading">Loading chart data...</div>
      </div>
    )
  }

  const maxValue = Math.max(...data.map(d => d.visitors))
  const minValue = Math.min(...data.map(d => d.visitors))
  
  const getBarHeight = (value) => {
    return ((value - minValue) / (maxValue - minValue)) * 200 + 20
  }

  return (
    <div className="chart-container">
      <div className="chart-header">
        <h3>Foot Traffic</h3>
        <p className="chart-subtitle">Hourly visitor count</p>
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
                  height: `${getBarHeight(item.visitors)}px`,
                  backgroundColor: 'var(--chart-1)'
                }}
                title={`${item.time}: ${item.visitors} visitors`}
              ></div>
              <span className="bar-label">{item.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default FootTrafficChart
