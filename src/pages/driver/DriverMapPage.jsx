import React from "react";
import "../../styles/DriverMapPage.css";

const DriverMapPage = () => {

return (

<div className="map-page">

{/* HEADER */}

<div className="map-header">

<h1>🗺 Driver Navigation</h1>
<p>View your delivery route and destination</p>

</div>


{/* MAIN LAYOUT */}

<div className="map-layout">


{/* MAP SECTION */}

<div className="map-container">

<iframe
title="Google Map"
className="map-frame"
src="https://maps.google.com/maps?q=hyderabad&t=&z=13&ie=UTF8&iwloc=&output=embed"
/>

</div>



{/* DELIVERY PANEL */}

<div className="delivery-panel">


{/* CURRENT DELIVERY */}

<div className="delivery-card">

<h2>Current Delivery</h2>

<p><strong>Order:</strong> ORD305</p>
<p><strong>Restaurant:</strong> Spice Garden</p>
<p><strong>Customer:</strong> Rahul Sharma</p>
<p><strong>Pickup:</strong> Hyderabad Center</p>
<p><strong>Destination:</strong> Warangal City</p>

<button className="nav-btn">
Start Navigation
</button>

</div>


{/* DRIVER STATUS */}

<div className="status-card">

<h3>Driver Status</h3>

<p>🚗 Active Delivery</p>
<p>📦 Orders Today: 7</p>
<p>⭐ Rating: 4.8</p>

</div>

</div>

</div>

</div>

);

};

export default DriverMapPage;