import React, { useState } from 'react';
import { sampleOrders } from '../../data/sampleData';
import "../../styles/RestaurantOrdersPage.css";

const RestaurantOrdersPage = () => {
  const [orders, setOrders] = useState(sampleOrders);

  const updateStatus = (orderId, newStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>📦 Incoming Orders</h1>
        <p>Manage and update order statuses</p>
      </div>
      <div className="orders-table-wrapper">
        <table className="orders-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Items</th>
              <th>Total</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order.id}>
                <td><strong>{order.id}</strong></td>
                <td>{order.customerName}</td>
                <td>
                  {order.items.map((item, i) => (
                    <span key={i} className="order-item-tag" style={{ marginRight: '0.3rem' }}>
                      {item.name} ×{item.qty}
                    </span>
                  ))}
                </td>
                <td><strong>₹{order.total}</strong></td>
                <td>
                  <span className={`status-badge ${order.status.toLowerCase().replace(/_/g, '-')}`}>
                    {order.status.replace(/_/g, ' ')}
                  </span>
                </td>
                <td>
                  {order.status === 'PLACED' && (
                    <button className="status-btn confirm" onClick={() => updateStatus(order.id, 'CONFIRMED')}>✓ Confirm</button>
                  )}
                  {order.status === 'CONFIRMED' && (
                    <button className="status-btn preparing" onClick={() => updateStatus(order.id, 'PREPARING')}>🍳 Preparing</button>
                  )}
                  {order.status === 'PREPARING' && (
                    <button className="status-btn out-for-delivery" onClick={() => updateStatus(order.id, 'OUT_FOR_DELIVERY')}>🚗 Out for Delivery</button>
                  )}
                  {order.status === 'DELIVERED' && <span style={{ color: '#7e808c', fontSize: '0.8rem' }}>Completed</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RestaurantOrdersPage;
