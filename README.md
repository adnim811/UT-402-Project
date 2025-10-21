# Interactive React Dashboard

A modern, responsive dashboard built with React and Vite featuring real-time data visualization and interactive components.

## 🚀 Features

### Dashboard Components

- **📊 Interactive Charts**: Dynamic bar charts with switchable metrics (Revenue, Users, Orders)
- **📈 Statistics Cards**: Key performance indicators with trend indicators
- **📋 Data Table**: Recent orders with status badges and sorting
- **🔔 Activity Feed**: Real-time activity notifications
- **🎛️ Sidebar Navigation**: Collapsible sidebar with menu items
- **⚙️ Header Controls**: Time frame selector and user profile

### Interactive Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Dynamic Data**: Auto-generated sample data that updates based on timeframe
- **Hover Effects**: Interactive elements with smooth animations
- **Mobile-First**: Touch-friendly interface with collapsible sidebar
- **Real-time Updates**: Data refreshes when changing time periods

### Technical Features

- **React Hooks**: Modern React with useState and useEffect
- **Component Architecture**: Modular, reusable components
- **CSS Grid & Flexbox**: Modern layout techniques
- **Animations**: Smooth transitions and hover effects
- **Accessibility**: Keyboard navigation and screen reader friendly

## 🛠️ Installation & Setup

1. **Clone and Navigate**:

   ```bash
   cd ut-402-project
   ```

2. **Install Dependencies**:

   ```bash
   npm install
   ```

3. **Start Development Server**:

   ```bash
   npm run dev
   ```

4. **Open in Browser**:
   Navigate to `http://localhost:5173`

## 📱 Dashboard Sections

### 1. Statistics Overview

- Total Users with growth percentage
- Revenue tracking with monetary values
- Order count with trend indicators
- Conversion rate monitoring

### 2. Analytics Chart

- Interactive bar chart visualization
- Switch between Revenue, Users, and Orders metrics
- Responsive to different time periods (7d, 30d, 90d)
- Hover tooltips for detailed information

### 3. Recent Orders Table

- Customer information and order details
- Product names and amounts
- Status indicators (Completed, Pending, Processing)
- Sortable columns and responsive design

### 4. Activity Feed

- Real-time activity notifications
- Color-coded activity types (success, info, warning)
- Timestamp tracking
- Refresh functionality

## 🎨 Design Features

### Color Scheme

- Primary: Blue (#3b82f6)
- Success: Green (#10b981)
- Warning: Amber (#f59e0b)
- Background: Light Gray (#f8fafc)

### Typography

- System fonts for optimal performance
- Consistent font weights and sizes
- Proper contrast ratios for accessibility

### Layout

- CSS Grid for main dashboard layout
- Flexbox for component internal layouts
- Responsive breakpoints at 1024px, 768px, and 640px

## 📊 Sample Data

The dashboard includes auto-generated sample data:

- **User Statistics**: Random user counts and growth metrics
- **Revenue Data**: Simulated financial data with trends
- **Order Information**: Mock customer orders with realistic details
- **Activity Logs**: Simulated system activities and notifications

## 🔧 Customization

### Adding New Metrics

1. Update the `dashboardData` state in `Dashboard.jsx`
2. Add new metric buttons in `Chart.jsx`
3. Update the data generation functions

### Styling Changes

- Main styles in `src/App.css`
- Component-specific styles are organized by section
- CSS custom properties for easy theme customization

### New Components

1. Create component in `src/components/`
2. Import and use in `Dashboard.jsx`
3. Add corresponding styles in `App.css`

## 🚀 Performance

- **Fast Refresh**: Vite's hot module replacement
- **Optimized Rendering**: React hooks prevent unnecessary re-renders
- **Efficient Animations**: CSS transitions instead of JavaScript
- **Responsive Images**: Optimized for different screen sizes

## 📱 Mobile Experience

- Touch-friendly interface
- Collapsible sidebar overlay
- Responsive grid layouts
- Optimized font sizes and spacing
- Swipe gestures support

## 🔮 Future Enhancements

- Real API integration
- User authentication
- Dark mode toggle
- Export functionality
- Advanced filtering
- Real-time WebSocket updates
- Drag-and-drop dashboard customization

---

Built with ❤️ using React, Vite, and modern CSS
