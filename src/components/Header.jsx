const Header = ({ onMenuClick, selectedTimeframe, onTimeframeChange }) => {
  return (
    <header className="dashboard-header">
      <div className="header-left">
        <button className="menu-button" onClick={onMenuClick}>
          <span className="hamburger"></span>
          <span className="hamburger"></span>
          <span className="hamburger"></span>
        </button>
        <h1>Dashboard</h1>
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
        
        <div className="user-profile">
          <div className="avatar">
            <span>AD</span>
          </div>
          <span className="user-name">Admin User</span>
        </div>
      </div>
    </header>
  )
}

export default Header
