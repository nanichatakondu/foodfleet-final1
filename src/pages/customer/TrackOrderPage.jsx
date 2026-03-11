import React from 'react';
import { sampleOrders } from '../../data/sampleData';
import OrderStatusPipeline from '../../components/OrderStatusPipeline';
import "../../styles/TrackOrderPage.css";

const TrackOrderPage = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>📦 My Orders</h1>
        <p>Track your order status in real-time</p>
      </div>
      {sampleOrders.map(order => (
        <div key={order.id} className="order-track-card">
          <div className="order-track-header">
            <div>
              <h4>{order.restaurantName}</h4>
              <span className="order-id">Order #{order.id}</span>
            </div>
            <div>
              <span className={`status-badge ${order.status.toLowerCase().replace(/_/g, '-')}`}>
                {order.status.replace(/_/g, ' ')}
              </span>
            </div>
          </div>
          <OrderStatusPipeline currentStatus={order.status} />
          <div className="order-items-summary">
            {order.items.map((item, i) => (
              <span key={i} className="order-item-tag">{item.name} × {item.qty}</span>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.8rem', fontSize: '0.9rem' }}>
            <span style={{ color: '#7e808c' }}>{new Date(order.createdAt).toLocaleString()}</span>
            <span style={{ fontWeight: 700 }}>₹{order.total}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TrackOrderPage;
