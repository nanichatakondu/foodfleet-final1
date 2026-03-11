import React from "react";
import "../../styles/RestaurantRatingsPage.css";

const RestaurantRatingsPage = () => {

  const ratings = [
    { name:"Rahul", rating:5, review:"Amazing food and fast delivery!", item:"Chicken Biryani" },
    { name:"Anjali", rating:4, review:"Taste was great but delivery slightly late.", item:"Paneer Butter Masala" },
    { name:"Ravi", rating:5, review:"One of the best meals I had!", item:"Veg Manchurian" },
    { name:"Sneha", rating:3, review:"Food was good but packaging could improve.", item:"Fried Rice" },
    { name:"Kiran", rating:4, review:"Loved the taste and presentation.", item:"Butter Naan" },
    { name:"Divya", rating:5, review:"Perfect experience!", item:"Cold Coffee" }
  ];

  return (

    <div className="ratings-page">

      <div className="ratings-header">
        <h1>⭐ Restaurant Ratings</h1>
        <p>See what customers are saying about your food</p>
      </div>


      {/* Rating Overview */}

      <div className="ratings-overview">

        <div className="rating-box">
          <h2>4.5 ⭐</h2>
          <p>Average Rating</p>
        </div>

        <div className="rating-box">
          <h2>1,284</h2>
          <p>Total Reviews</p>
        </div>

        <div className="rating-box">
          <h2>92%</h2>
          <p>Positive Feedback</p>
        </div>

      </div>



      {/* Rating Analytics */}

      <div className="rating-analytics">

        <h2>📊 Rating Breakdown</h2>

        <div className="rating-bars">

          <div className="rating-row">
            <span>5 ⭐</span>
            <div className="bar"><span style={{width:"80%"}}></span></div>
          </div>

          <div className="rating-row">
            <span>4 ⭐</span>
            <div className="bar"><span style={{width:"60%"}}></span></div>
          </div>

          <div className="rating-row">
            <span>3 ⭐</span>
            <div className="bar"><span style={{width:"35%"}}></span></div>
          </div>

          <div className="rating-row">
            <span>2 ⭐</span>
            <div className="bar"><span style={{width:"15%"}}></span></div>
          </div>

          <div className="rating-row">
            <span>1 ⭐</span>
            <div className="bar"><span style={{width:"5%"}}></span></div>
          </div>

        </div>

      </div>



      {/* Customer Reviews */}

      <div className="reviews-section">

        <h2>💬 Customer Reviews</h2>

        <div className="reviews-grid">

          {ratings.map((r,index)=>(
            <div className="review-card" key={index}>

              <h3>{r.name}</h3>

              <p className="review-item">🍽 {r.item}</p>

              <p className="review-rating">
                {"⭐".repeat(r.rating)}
              </p>

              <p className="review-text">
                {r.review}
              </p>

            </div>
          ))}

        </div>

      </div>



      {/* Feedback Insights */}

      <div className="feedback-section">

        <h2>📈 Feedback Insights</h2>

        <div className="feedback-cards">

          <div className="feedback-card">
            <h3>🔥 Most Loved Dish</h3>
            <p>Chicken Biryani</p>
          </div>

          <div className="feedback-card">
            <h3>⚡ Fastest Delivery Time</h3>
            <p>18 Minutes</p>
          </div>

          <div className="feedback-card">
            <h3>🍔 Most Ordered Item</h3>
            <p>Paneer Butter Masala</p>
          </div>

        </div>

      </div>

    </div>
  );

};

export default RestaurantRatingsPage;