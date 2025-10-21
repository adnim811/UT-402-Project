const Header = ({ selectedTimeframe, onTimeframeChange }) => {
  return (
    <header className="dashboard-header">
      <div className="header-left">
        <h1>Analytics Dashboard</h1>
      </div>
      
      <div className="header-right">
        <div className="timeframe-selector">
          <select 
            value={selectedTimeframe} 
            onChange={(e) => onTimeframeChange(e.target.value)}
            className="timeframe-select"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
        </div>
      </div>
    </header>
  )
}

export default Header
