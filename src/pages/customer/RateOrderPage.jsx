import React, { useState } from 'react';
import StarRating from '../../components/StarRating';
import "../../styles/RateOrderPage.css";

const RateOrderPage = () => {
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (rating === 0) return;
    setSubmitted(true);
  };

  return (
    <div className="page-container">

      {/* HEADER */}

      <div className="page-header">
        <h1>⭐ Rate Your Order</h1>
        <p>Help us improve with your feedback</p>
      </div>


      {/* RATE CARD */}

      <div className="rate-card">

        {submitted ? (
          <div className="thank-box">
            <p style={{ fontSize: '3rem' }}>🎉</p>
            <h3>Thank you!</h3>
            <p>Your rating of {rating} stars has been submitted</p>
          </div>
        ) : (
          <>
            <h3>How was your experience?</h3>

            <StarRating onRate={setRating} />

            <textarea
              placeholder="Write a review (optional)..."
              value={review}
              onChange={e => setReview(e.target.value)}
            />

            <button
              className="btn-primary"
              onClick={handleSubmit}
              disabled={rating === 0}
            >
              Submit Rating
            </button>
          </>
        )}

      </div>


      {/* RATING GUIDE */}

      <div className="rating-guide">

        <h2>Rating Guide</h2>

        <div className="guide-grid">

          <div className="guide-card">
            <h4>⭐ 1 Star</h4>
            <p>Very poor experience with food or delivery.</p>
          </div>

          <div className="guide-card">
            <h4>⭐⭐ 2 Stars</h4>
            <p>Below average service or food quality.</p>
          </div>

          <div className="guide-card">
            <h4>⭐⭐⭐ 3 Stars</h4>
            <p>Average experience with acceptable quality.</p>
          </div>

          <div className="guide-card">
            <h4>⭐⭐⭐⭐ 4 Stars</h4>
            <p>Good service and tasty food.</p>
          </div>

          <div className="guide-card">
            <h4>⭐⭐⭐⭐⭐ 5 Stars</h4>
            <p>Excellent food and fast delivery.</p>
          </div>

        </div>

      </div>


      {/* CUSTOMER TIPS */}

      <div className="rating-tips">

        <h2>Tips for Writing Helpful Reviews</h2>

        <ul>
          <li>✔ Mention food quality and taste.</li>
          <li>✔ Share your delivery experience.</li>
          <li>✔ Talk about packaging and freshness.</li>
          <li>✔ Suggest improvements for restaurants.</li>
        </ul>

      </div>


      {/* SAMPLE REVIEWS */}

      <div className="sample-reviews">

        <h2>Recent Customer Reviews</h2>

        <div className="reviews-grid">

          <div className="review-card">
            <h4>⭐⭐⭐⭐⭐</h4>
            <p>Food was amazing and delivery was super fast!</p>
          </div>

          <div className="review-card">
            <h4>⭐⭐⭐⭐</h4>
            <p>Great taste but packaging could improve.</p>
          </div>

          <div className="review-card">
            <h4>⭐⭐⭐⭐⭐</h4>
            <p>One of the best food delivery experiences.</p>
          </div>

        </div>

      </div>

    </div>
  );
};

export default RateOrderPage;