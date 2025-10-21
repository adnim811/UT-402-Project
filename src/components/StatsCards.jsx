const StatsCards = ({ stats }) => {
  const cards = [
    {
      title: 'Total Users',
      value: stats.totalUsers.toLocaleString(),
      change: '+12%',
      changeType: 'positive',
      icon: '👥'
    },
    {
      title: 'Revenue',
      value: `$${stats.revenue.toLocaleString()}`,
      change: '+8%',
      changeType: 'positive',
      icon: '💰'
    },
    {
      title: 'Orders',
      value: stats.orders.toLocaleString(),
      change: '+23%',
      changeType: 'positive',
      icon: '📦'
    },
    {
      title: 'Conversion Rate',
      value: `${stats.conversion}%`,
      change: '-0.5%',
      changeType: 'negative',
      icon: '📈'
    }
  ]

  return (
    <div className="stats-cards">
      {cards.map((card, index) => (
        <div key={index} className="stat-card">
          <div className="stat-header">
            <span className="stat-icon">{card.icon}</span>
            <span className={`stat-change ${card.changeType}`}>
              {card.change}
            </span>
          </div>
          <div className="stat-content">
            <h3 className="stat-value">{card.value}</h3>
            <p className="stat-title">{card.title}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export default StatsCards
