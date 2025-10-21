const DataTable = ({ orders }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed': return '#10b981'
      case 'Pending': return '#f59e0b'
      case 'Processing': return '#3b82f6'
      default: return '#6b7280'
    }
  }

  return (
    <div className="data-table-container">
      <div className="table-header">
        <h3>Recent Orders</h3>
        <button className="view-all-button">View All</button>
      </div>
      
      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Product</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td className="order-id">{order.id}</td>
                <td className="customer-name">{order.customer}</td>
                <td className="product-name">{order.product}</td>
                <td className="amount">${order.amount}</td>
                <td>
                  <span 
                    className="status-badge"
                    style={{ 
                      backgroundColor: `${getStatusColor(order.status)}20`,
                      color: getStatusColor(order.status)
                    }}
                  >
                    {order.status}
                  </span>
                </td>
                <td className="order-date">{order.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default DataTable
