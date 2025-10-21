const WasteChart = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="chart-container">
        <div className="chart-header">
          <h3>Food Waste Analysis</h3>
        </div>
        <div className="chart-loading">Loading chart data...</div>
      </div>
    )
  }

  const colors = ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-4)', 'var(--chart-5)']

  return (
    <div className="chart-container">
      <div className="chart-header">
        <h3>Food Waste Analysis</h3>
        <p className="chart-subtitle">Waste by category</p>
      </div>
      
      <div className="waste-chart-content">
        <div className="waste-bars">
          {data.map((item, index) => {
            const wastePercentage = (item.waste / item.total) * 100
            return (
              <div key={index} className="waste-bar-item">
                <div className="waste-bar-info">
                  <span className="waste-category">{item.category}</span>
                  <span className="waste-percentage">{wastePercentage.toFixed(1)}%</span>
                </div>
                <div className="waste-bar-track">
                  <div 
                    className="waste-bar-fill"
                    style={{ 
                      width: `${wastePercentage}%`,
                      backgroundColor: colors[index % colors.length]
                    }}
                  ></div>
                </div>
                <div className="waste-amounts">
                  <span className="waste-amount">{item.waste} / {item.total} units</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default WasteChart
