const Header = ({ vendorName }) => {
  return (
    <header className="dashboard-header">
      <div className="header-content">
        <div className="header-left">
          <h1>Vendor Analytics</h1>
          <p className="vendor-name">{vendorName}</p>
        </div>
        
        <div className="header-right">
          <div className="header-actions">
            <button className="header-button">Export Data</button>
            <button className="header-button primary">Settings</button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
