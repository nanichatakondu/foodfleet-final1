import React from "react";
import { Link } from "react-router-dom";
import "../styles/Footer.css";

const Footer = () => {

return (

<footer className="footer">

<div className="footer-container">

{/* LOGO + ABOUT */}

<div className="footer-section">

<h2 className="footer-logo">🍔 FoodFleet</h2>

<p>
Delivering delicious food from your favorite restaurants
straight to your doorstep. Fast, fresh and reliable.
</p>

<div className="social-icons">
<a href="#">🌐</a>
<a href="#">📘</a>
<a href="#">📸</a>
<a href="#">🐦</a>
</div>

</div>


{/* QUICK LINKS */}

<div className="footer-section">

<h3>Quick Links</h3>

<ul>

<li>
<Link to="/profile">Profile</Link>
</li>

<li>
<Link to="/restaurants">Restaurants</Link>
</li>

<li>
<Link to="/track-orders">Track Order</Link>
</li>

<li>
<Link to="/offers">Offers</Link>
</li>

<li>
<Link to="/support">Support</Link>
</li>

</ul>

</div>


{/* SERVICES */}

<div className="footer-section">

<h3>Services</h3>

<ul>
<li>Food Delivery</li>
<li>Online Payments</li>
<li>Restaurant Partners</li>
<li>Driver Delivery</li>
<li>24/7 Support</li>
</ul>

</div>


{/* CONTACT */}

<div className="footer-section">

<h3>Contact</h3>

<p>📍 Warangal, India</p>
<p>📞 +91 9876543210</p>
<p>✉ support@foodfleet.com</p>

</div>

</div>


{/* COPYRIGHT */}

<div className="footer-bottom">

<p>© 2026 FoodFleet. All rights reserved.</p>

</div>

</footer>

);

};

export default Footer;