import React, { useState } from 'react';

const StarRating = ({ onRate, initialRating = 0 }) => {
  const [rating, setRating] = useState(initialRating);
  const [hover, setHover] = useState(0);

  return (
    <div className="star-rating">
      {[1, 2, 3, 4, 5].map(star => (
        <button
          key={star}
          className={star <= (hover || rating) ? 'filled' : ''}
          onClick={() => { setRating(star); onRate(star); }}
          onMouseEnter={() => setHover(star)}
          onMouseLeave={() => setHover(0)}
          type="button"
        >
          ★
        </button>
      ))}
    </div>
  );
};

export default StarRating;
