import { useState } from 'react'
import Header from './Header'
import MetricCard from './MetricCard'
import FootTrafficChart from './FootTrafficChart'
import SalesChart from './SalesChart'
import WasteChart from './WasteChart'
import InsightsPanel from './InsightsPanel'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './Tabs'
import { Users, DollarSign, TrendingUp, Trash2, User, Building2 } from './Icons'
import {
  footTrafficData,
  salesData,
  wasteData,
  marketWideFootTrafficData,
  marketWideSalesData,
  marketWideWasteData,
  vendorInsights,
  marketInsights,
} from '../lib/mockData'

const Dashboard = () => {
  const [view, setView] = useState('personal')
  const vendorName = "Fresh Farm Co."

  // Calculate metrics based on view
  const isPersonal = view === 'personal'
  
  const totalVisitors = isPersonal ? 2230 : 22340
  const visitorsChange = isPersonal ? 12.3 : 8.5
  
  const totalSales = isPersonal ? "$14,480" : "$469,200"
  const salesChange = isPersonal ? 18.2 : 15.4
  
  const avgTransaction = isPersonal ? "$32.45" : "$28.90"
  const transactionChange = isPersonal ? 5.7 : 3.2
  
  const wastePercentage = isPersonal ? "6.2%" : "8.2%"
  const wasteChange = isPersonal ? -2.1 : -1.5

  const handleTabChange = (newView) => {
    setView(newView)
  }

  return (
    <div className="dashboard">
      <Header vendorName={vendorName} />
      
      <main className="dashboard-main">
        <div className="dashboard-container">
          {/* View Toggle */}
          <Tabs value={view} onValueChange={handleTabChange} className="dashboard-tabs">
            <div className="tabs-header">
              <TabsList className="tabs-list-container">
                <TabsTrigger 
                  value="personal" 
                  className={`tab-trigger ${view === 'personal' ? 'active' : ''}`}
                  onClick={handleTabChange}
                >
                  <User className="tab-icon" />
                  My Metrics
                </TabsTrigger>
                <TabsTrigger 
                  value="market" 
                  className={`tab-trigger ${view === 'market' ? 'active' : ''}`}
                  onClick={handleTabChange}
                >
                  <Building2 className="tab-icon" />
                  Market-Wide
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="personal" className={`tab-content ${view === 'personal' ? 'active' : ''}`}>
              {/* Metrics Grid */}
              <div className="metrics-grid">
                <MetricCard
                  title="Total Visitors"
                  value={totalVisitors.toLocaleString()}
                  change={visitorsChange}
                  icon={<Users className="metric-icon-svg" />}
                  description="Today's foot traffic"
                />
                <MetricCard
                  title="Total Sales"
                  value={totalSales}
                  change={salesChange}
                  icon={<DollarSign className="metric-icon-svg" />}
                  description="Last 7 days"
                />
                <MetricCard
                  title="Avg Transaction"
                  value={avgTransaction}
                  change={transactionChange}
                  icon={<TrendingUp className="metric-icon-svg" />}
                  description="Per customer"
                />
                <MetricCard
                  title="Food Waste"
                  value={wastePercentage}
                  change={wasteChange}
                  icon={<Trash2 className="metric-icon-svg" />}
                  description="Of total inventory"
                />
              </div>

              {/* Charts Grid */}
              <div className="charts-grid">
                <FootTrafficChart data={footTrafficData} />
                <SalesChart data={salesData} />
              </div>

              <div className="charts-grid">
                <WasteChart data={wasteData} />
                <InsightsPanel insights={vendorInsights} />
              </div>
            </TabsContent>

            <TabsContent value="market" className={`tab-content ${view === 'market' ? 'active' : ''}`}>
              {/* Market Metrics Grid */}
              <div className="metrics-grid">
                <MetricCard
                  title="Total Visitors"
                  value={totalVisitors.toLocaleString()}
                  change={visitorsChange}
                  icon={<Users className="metric-icon-svg" />}
                  description="Today's foot traffic"
                />
                <MetricCard
                  title="Total Sales"
                  value={totalSales}
                  change={salesChange}
                  icon={<DollarSign className="metric-icon-svg" />}
                  description="Last 7 days"
                />
                <MetricCard
                  title="Avg Transaction"
                  value={avgTransaction}
                  change={transactionChange}
                  icon={<TrendingUp className="metric-icon-svg" />}
                  description="Per customer"
                />
                <MetricCard
                  title="Food Waste"
                  value={wastePercentage}
                  change={wasteChange}
                  icon={<Trash2 className="metric-icon-svg" />}
                  description="Of total inventory"
                />
              </div>

              {/* Market Charts Grid */}
              <div className="charts-grid">
                <FootTrafficChart data={marketWideFootTrafficData} />
                <SalesChart data={marketWideSalesData} />
              </div>

              <div className="charts-grid">
                <WasteChart data={marketWideWasteData} />
                <InsightsPanel insights={marketInsights} />
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}

export default Dashboard