const Sidebar = ({ isOpen, onClose }) => {
  const menuItems = [
    { icon: '📊', label: 'Dashboard', active: true },
    { icon: '👥', label: 'Users', active: false },
    { icon: '📦', label: 'Orders', active: false },
    { icon: '💰', label: 'Revenue', active: false },
    { icon: '📈', label: 'Analytics', active: false },
    { icon: '⚙️', label: 'Settings', active: false }
  ]

  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose}></div>}
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h2>Admin Panel</h2>
          <button className="close-button" onClick={onClose}>×</button>
        </div>
        
        <nav className="sidebar-nav">
          {menuItems.map((item, index) => (
            <a 
              key={index} 
              href="#" 
              className={`nav-item ${item.active ? 'active' : ''}`}
              onClick={(e) => e.preventDefault()}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </a>
          ))}
        </nav>
        
        <div className="sidebar-footer">
          <div className="upgrade-card">
            <h3>Upgrade to Pro</h3>
            <p>Get access to advanced features</p>
            <button className="upgrade-button">Upgrade Now</button>
          </div>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
