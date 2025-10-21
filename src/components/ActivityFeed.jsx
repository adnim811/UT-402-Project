const ActivityFeed = ({ activities }) => {
  const getActivityIcon = (type) => {
    switch (type) {
      case 'success': return '✅'
      case 'info': return 'ℹ️'
      case 'warning': return '⚠️'
      default: return '📝'
    }
  }

  const getActivityColor = (type) => {
    switch (type) {
      case 'success': return '#10b981'
      case 'info': return '#3b82f6'
      case 'warning': return '#f59e0b'
      default: return '#6b7280'
    }
  }

  return (
    <div className="activity-feed">
      <div className="activity-header">
        <h3>Recent Activity</h3>
        <button className="refresh-button">🔄</button>
      </div>
      
      <div className="activity-list">
        {activities.map((activity) => (
          <div key={activity.id} className="activity-item">
            <div 
              className="activity-icon"
              style={{ backgroundColor: `${getActivityColor(activity.type)}20` }}
            >
              {getActivityIcon(activity.type)}
            </div>
            <div className="activity-content">
              <p className="activity-message">{activity.message}</p>
              <span className="activity-time">{activity.time}</span>
            </div>
          </div>
        ))}
      </div>
      
      <button className="view-all-activity">View All Activity</button>
    </div>
  )
}

export default ActivityFeed
