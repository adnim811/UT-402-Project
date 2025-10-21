import { useState, useEffect } from 'react'
import Sidebar from './Sidebar'
import Header from './Header'
import StatsCards from './StatsCards'
import Chart from './Chart'
import DataTable from './DataTable'
import ActivityFeed from './ActivityFeed'

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [selectedTimeframe, setSelectedTimeframe] = useState('7d')
  const [dashboardData, setDashboardData] = useState({
    stats: {
      totalUsers: 12543,
      revenue: 89432,
      orders: 1234,
      conversion: 3.2
    },
    chartData: [],
    recentOrders: [],
    activities: []
  })

  // Generate sample data
  useEffect(() => {
    const generateChartData = () => {
      const data = []
      const days = selectedTimeframe === '7d' ? 7 : selectedTimeframe === '30d' ? 30 : 90
      
      for (let i = days - 1; i >= 0; i--) {
        const date = new Date()
        date.setDate(date.getDate() - i)
        data.push({
          date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
          revenue: Math.floor(Math.random() * 5000) + 2000,
          users: Math.floor(Math.random() * 200) + 50,
          orders: Math.floor(Math.random() * 50) + 10
        })
      }
      return data
    }

    const generateRecentOrders = () => {
      const customers = ['John Doe', 'Jane Smith', 'Bob Johnson', 'Alice Brown', 'Charlie Wilson']
      const products = ['Premium Plan', 'Basic Plan', 'Enterprise Plan', 'Starter Pack', 'Pro Bundle']
      
      return Array.from({ length: 8 }, (_, i) => ({
        id: `ORD-${1000 + i}`,
        customer: customers[Math.floor(Math.random() * customers.length)],
        product: products[Math.floor(Math.random() * products.length)],
        amount: Math.floor(Math.random() * 500) + 50,
        status: ['Completed', 'Pending', 'Processing'][Math.floor(Math.random() * 3)],
        date: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toLocaleDateString()
      }))
    }

    const generateActivities = () => {
      const activities = [
        'New user registered',
        'Order completed',
        'Payment received',
        'Product updated',
        'Customer support ticket',
        'System backup completed',
        'New review posted',
        'Inventory updated'
      ]
      
      return Array.from({ length: 6 }, (_, i) => ({
        id: i,
        message: activities[Math.floor(Math.random() * activities.length)],
        time: `${Math.floor(Math.random() * 60)} minutes ago`,
        type: ['success', 'info', 'warning'][Math.floor(Math.random() * 3)]
      }))
    }

    setDashboardData(prev => ({
      ...prev,
      chartData: generateChartData(),
      recentOrders: generateRecentOrders(),
      activities: generateActivities()
    }))
  }, [selectedTimeframe])

  return (
    <div className="dashboard">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <div className={`dashboard-main ${sidebarOpen ? 'sidebar-open' : ''}`}>
        <Header 
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          selectedTimeframe={selectedTimeframe}
          onTimeframeChange={setSelectedTimeframe}
        />
        
        <main className="dashboard-content">
          <StatsCards stats={dashboardData.stats} />
          
          <div className="dashboard-grid">
            <div className="chart-section">
              <Chart data={dashboardData.chartData} />
            </div>
            
            <div className="activity-section">
              <ActivityFeed activities={dashboardData.activities} />
            </div>
            
            <div className="table-section">
              <DataTable orders={dashboardData.recentOrders} />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default Dashboard
