import React from "react";
import "../../styles/RestaurantProfilePage.css";

const RestaurantProfilePage = () => {

  const gallery = [
    "Dining Area",
    "Chef Special Dish",
    "Kitchen",
    "Signature Meal",
    "Restaurant Interior",
    "Customer Dining"
  ];

  return (

    <div className="restaurant-profile-page">

      {/* HEADER */}

      <div className="profile-header">

        <div className="restaurant-banner">

          <div className="restaurant-logo">
            🍽
          </div>

          <div className="restaurant-info">
            <h1>Spice Garden Restaurant</h1>
            <p>Authentic Indian Cuisine • Since 2018</p>
          </div>

        </div>

      </div>



      {/* STATS */}

      <div className="stats-section">

        <div className="stat-card">
          <h2>4.6 ⭐</h2>
          <p>Average Rating</p>
        </div>

        <div className="stat-card">
          <h2>12,540</h2>
          <p>Total Orders</p>
        </div>

        <div className="stat-card">
          <h2>₹18L+</h2>
          <p>Total Revenue</p>
        </div>

        <div className="stat-card">
          <h2>5 Years</h2>
          <p>Experience</p>
        </div>

      </div>



      {/* RESTAURANT DETAILS */}

      <div className="details-section">

        <h2>🏪 Restaurant Details</h2>

        <div className="details-grid">

          <div className="detail-card">
            <h3>📍 Location</h3>
            <p>Hyderabad, Telangana</p>
          </div>

          <div className="detail-card">
            <h3>📞 Contact</h3>
            <p>+91 9876543210</p>
          </div>

          <div className="detail-card">
            <h3>🍴 Cuisine</h3>
            <p>Indian • Chinese • Tandoori</p>
          </div>

          <div className="detail-card">
            <h3>🚚 Delivery Radius</h3>
            <p>10 KM</p>
          </div>

        </div>

      </div>



      {/* OPENING HOURS */}

      <div className="hours-section">

        <h2>🕒 Opening Hours</h2>

        <div className="hours-grid">

          <div className="hour-card">Mon - Fri : 10 AM - 11 PM</div>
          <div className="hour-card">Saturday : 10 AM - 12 AM</div>
          <div className="hour-card">Sunday : 11 AM - 11 PM</div>

        </div>

      </div>



      {/* GALLERY */}

      <div className="gallery-section">

        <h2>📸 Restaurant Gallery</h2>

        <div className="gallery-grid">

          {gallery.map((item,index)=>(
            <div className="gallery-card" key={index}>
              {item}
            </div>
          ))}

        </div>

      </div>



      {/* EDIT PROFILE */}

      <div className="edit-section">

        <h2>✏ Manage Profile</h2>

        <div className="edit-grid">

          <button>Edit Restaurant Info</button>
          <button>Update Menu</button>
          <button>Change Banner</button>
          <button>Update Contact</button>

        </div>

      </div>

    </div>

  );

};

export default RestaurantProfilePage;