import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import "../styles/Navbar.css";

const Navbar = () => {

const { user, logout, isLoggedIn } = useAuth();
const { itemCount } = useCart();
const [menuOpen, setMenuOpen] = useState(false);
const location = useLocation();

const isActive = (path) => location.pathname === path ? 'active' : '';

if (!isLoggedIn) return null;


/* CUSTOMER NAV LINKS */

const customerLinks = (
  <>
    <li><Link to="/restaurants" className={isActive('/restaurants')}>🍽 Restaurants</Link></li>
    <li><Link to="/track-orders" className={isActive('/track-orders')}>📦 My Orders</Link></li>
    <li><Link to="/rate-order" className={isActive('/rate-order')}>⭐ Rate</Link></li>
    <li><Link to="/offers" className={isActive('/offers')}>🔥 Offers</Link></li>
    <li><Link to="/support" className={isActive('/support')}>🎧 Support</Link></li>
    <li><Link to="/profile" className={isActive('/profile')}>👤 Profile</Link></li>
  </>
);


/* RESTAURANT NAV LINKS */

/* RESTAURANT NAV LINKS */

const restaurantLinks = (
<>
<li><Link to="/restaurant-dashboard" className={isActive('/restaurant-dashboard')}>📊 Dashboard</Link></li>
<li><Link to="/menu-management" className={isActive('/menu-management')}>📋 Menu</Link></li>
<li><Link to="/add-menu-item" className={isActive('/add-menu-item')}>➕ Add Item</Link></li>
<li><Link to="/restaurant-orders" className={isActive('/restaurant-orders')}>📦 Orders</Link></li>
<li><Link to="/restaurant-ratings" className={isActive('/restaurant-ratings')}>⭐ Ratings</Link></li>
<li><Link to="/restaurant-reports" className={isActive('/restaurant-reports')}>📑 Reports</Link></li>
<li><Link to="/restaurant-profile" className={isActive('/restaurant-profile')}>🏪 Profile</Link></li>
</>
);


/* DRIVER NAV LINKS */

const driverLinks = (
<>
<li><Link to="/deliveries" className={isActive('/deliveries')}>🚗 Deliveries</Link></li>


<li>
<Link to="/pickup">📦 Pickup</Link>
</li>

<li>
<Link to="/update">📍 Update</Link>
</li>


<li>
<Link to="/history">History</Link>

</li>
<li>
<Link to="/earnings">Earnings</Link>
</li>


<li>
<Link to="/driver-map">Map</Link>
</li>
<li>
<Link to="/driver-profile">Profile</Link>
</li>
</>
);


return (
<nav className="navbar">

<Link to="/" className="navbar-brand">
🍔 FoodFleet
</Link>

<button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
{menuOpen ? "✕" : "☰"}
</button>

<ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>

{user?.role === 'customer' && customerLinks}
{user?.role === 'restaurant' && restaurantLinks}
{user?.role === 'driver' && driverLinks}

{user?.role === 'customer' && itemCount > 0 && (
<li>
<Link to="/cart" className={isActive('/cart')}>
🛒 Cart ({itemCount})
</Link>
</li>
)}

<li className="username">
Hi, {user?.username}
</li>

<li>
<button className="btn-logout" onClick={logout}>
Logout
</button>
</li>

</ul>

</nav>
);

};

export default Navbar;