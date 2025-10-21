// Mock data for vendor analytics dashboard

export const footTrafficData = [
  { time: '9:00', visitors: 45, day: 'Mon' },
  { time: '10:00', visitors: 78, day: 'Mon' },
  { time: '11:00', visitors: 120, day: 'Mon' },
  { time: '12:00', visitors: 185, day: 'Mon' },
  { time: '13:00', visitors: 210, day: 'Mon' },
  { time: '14:00', visitors: 165, day: 'Mon' },
  { time: '15:00', visitors: 140, day: 'Mon' },
  { time: '16:00', visitors: 95, day: 'Mon' },
  { time: '17:00', visitors: 60, day: 'Mon' },
]

export const salesData = [
  { day: 'Mon', sales: 2400, target: 2000 },
  { day: 'Tue', sales: 1398, target: 2000 },
  { day: 'Wed', sales: 9800, target: 2000 },
  { day: 'Thu', sales: 3908, target: 2000 },
  { day: 'Fri', sales: 4800, target: 2000 },
  { day: 'Sat', sales: 3800, target: 2000 },
  { day: 'Sun', sales: 4300, target: 2000 },
]

export const wasteData = [
  { category: 'Vegetables', waste: 12, total: 200 },
  { category: 'Fruits', waste: 8, total: 150 },
  { category: 'Dairy', waste: 5, total: 100 },
  { category: 'Meat', waste: 15, total: 80 },
  { category: 'Bakery', waste: 10, total: 120 },
]

export const marketWideFootTrafficData = [
  { time: '9:00', visitors: 450, day: 'Mon' },
  { time: '10:00', visitors: 780, day: 'Mon' },
  { time: '11:00', visitors: 1200, day: 'Mon' },
  { time: '12:00', visitors: 1850, day: 'Mon' },
  { time: '13:00', visitors: 2100, day: 'Mon' },
  { time: '14:00', visitors: 1650, day: 'Mon' },
  { time: '15:00', visitors: 1400, day: 'Mon' },
  { time: '16:00', visitors: 950, day: 'Mon' },
  { time: '17:00', visitors: 600, day: 'Mon' },
]

export const marketWideSalesData = [
  { day: 'Mon', sales: 24000, target: 20000 },
  { day: 'Tue', sales: 13980, target: 20000 },
  { day: 'Wed', sales: 98000, target: 20000 },
  { day: 'Thu', sales: 39080, target: 20000 },
  { day: 'Fri', sales: 48000, target: 20000 },
  { day: 'Sat', sales: 38000, target: 20000 },
  { day: 'Sun', sales: 43000, target: 20000 },
]

export const marketWideWasteData = [
  { category: 'Vegetables', waste: 120, total: 2000 },
  { category: 'Fruits', waste: 80, total: 1500 },
  { category: 'Dairy', waste: 50, total: 1000 },
  { category: 'Meat', waste: 150, total: 800 },
  { category: 'Bakery', waste: 100, total: 1200 },
]

export const vendorInsights = [
  {
    title: "Peak Hours",
    description: "Your busiest time is 12-2 PM with 60% of daily traffic",
    type: "info"
  },
  {
    title: "Waste Reduction",
    description: "Food waste decreased by 15% this week compared to last week",
    type: "success"
  },
  {
    title: "Low Stock Alert",
    description: "Organic tomatoes running low - consider restocking",
    type: "warning"
  },
  {
    title: "Customer Trend",
    description: "Customers prefer locally sourced products (+23% sales)",
    type: "info"
  }
]

export const marketInsights = [
  {
    title: "Market Trends",
    description: "Overall market foot traffic increased by 8.5% this month",
    type: "success"
  },
  {
    title: "Seasonal Demand",
    description: "Winter produce showing 25% higher demand than last year",
    type: "info"
  },
  {
    title: "Vendor Performance",
    description: "Top 20% of vendors generate 60% of total market revenue",
    type: "info"
  },
  {
    title: "Sustainability",
    description: "Market-wide waste reduction of 12% achieved this quarter",
    type: "success"
  }
]
