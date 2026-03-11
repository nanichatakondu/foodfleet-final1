import React from 'react';

const STATUSES = ['PLACED', 'CONFIRMED', 'PREPARING', 'OUT_FOR_DELIVERY', 'DELIVERED'];
const STATUS_LABELS = ['Placed', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered'];

const OrderStatusPipeline = ({ currentStatus }) => {
  const currentIndex = STATUSES.indexOf(currentStatus);

  return (
    <div className="status-pipeline">
      {STATUSES.map((status, index) => {
        let stepClass = 'status-step';
        if (index < currentIndex) stepClass += ' completed';
        else if (index === currentIndex) stepClass += ' active';

        return (
          <div key={status} className={stepClass}>
            <div className="status-dot">
              {index < currentIndex ? '✓' : index + 1}
            </div>
            <span className="status-label">{STATUS_LABELS[index]}</span>
          </div>
        );
      })}
    </div>
  );
};

export default OrderStatusPipeline;
