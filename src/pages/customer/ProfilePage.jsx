import React, { useState } from "react";
import "../../styles/Profile.css";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const ProfilePage = () => {

const { user, logout } = useAuth();
const navigate = useNavigate();

const [editMode, setEditMode] = useState(false);

const [username, setUsername] = useState(user?.username || "");
const [email, setEmail] = useState(user?.email || "");


/* =========================
EDIT PROFILE
========================= */

const handleSave = () => {

const updatedUser = {
...user,
username: username,
email: email
};

localStorage.setItem("user", JSON.stringify(updatedUser));

alert("Profile updated successfully");

setEditMode(false);

};


/* =========================
ORDER HISTORY
========================= */

const handleOrderHistory = () => {
navigate("/track-orders");
};


/* =========================
LOGOUT
========================= */

const handleLogout = () => {

logout();

navigate("/login");

};


return (

<div className="profile-container">

{/* HERO SECTION */}

<div className="profile-hero">

<img
className="profile-banner"
src="https://images.unsplash.com/photo-1492724441997-5dc865305da7"
alt="banner"
/>

<div className="profile-card">

<div className="avatar">
{username?.charAt(0).toUpperCase()}
</div>

{editMode ? (
<>
<input
className="profile-input"
value={username}
onChange={(e)=>setUsername(e.target.value)}
/>

<input
className="profile-input"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<button className="save-btn" onClick={handleSave}>
Save
</button>
</>
) : (
<>
<h2>{username}</h2>
<p>{email}</p>
</>
)}

<div className="profile-stats">

<div>
<h3>32</h3>
<p>Orders</p>
</div>

<div>
<h3>12</h3>
<p>Favorites</p>
</div>

<div>
<h3>4.8⭐</h3>
<p>Rating</p>
</div>

</div>

</div>

</div>


{/* RECENT ORDERS */}

<h2 className="section-title">Recent Orders</h2>

<div className="orders-grid">

<div className="order-card">
<img src="https://t4.ftcdn.net/jpg/09/83/57/01/360_F_983570166_1SQBbVXE7MKiglTMq1XTM0WYtj47ykCC.jpg"/>
<h4>Veg Noodles</h4>
<p>₹180</p>
</div>

<div className="order-card">
<img src="https://t4.ftcdn.net/jpg/12/36/95/09/360_F_1236950902_WdmHKltisVpaQ3aJnfN5ag0IcAuKDNqs.jpg"/>
<h4>Chicken Biryani</h4>
<p>₹220</p>
</div>

<div className="order-card">
<img src="https://images.unsplash.com/photo-1550547660-d9450f859349"/>
<h4>Burger Combo</h4>
<p>₹150</p>
</div>

<div className="order-card">
<img src="https://img.freepik.com/free-photo/side-view-pizza-with-slices-bell-pepper-pizza-slices-flour-board-cookware_176474-3185.jpg?semt=ais_hybrid&w=740&q=80"/>
<h4>Pizza</h4>
<p>₹250</p>
</div>

</div>


{/* FAVORITE FOODS */}

<h2 className="section-title">Favorite Foods</h2>

<div className="favorites-grid">

<div className="fav-card">
<img src="https://images.unsplash.com/photo-1550547660-d9450f859349"/>
<p>Burger</p>
</div>

<div className="fav-card">
<img src="https://img.freepik.com/free-photo/side-view-pizza-with-slices-bell-pepper-pizza-slices-flour-board-cookware_176474-3185.jpg?semt=ais_hybrid&w=740&q=80"/>
<p>Pizza</p>
</div>

<div className="fav-card">
<img src="https://img.freepik.com/free-photo/egg-noodle-with-red-roasted-pork-wonton-table_1150-13422.jpg?semt=ais_hybrid&w=740&q=80"/>
<p>Noodles</p>
</div>

<div className="fav-card">
<img src="https://t4.ftcdn.net/jpg/05/70/58/65/360_F_570586537_TnIgWdCnaTYpgg9gsTyloz5bnvfCtdLl.jpg"/>
<p> Veg Biryani</p>
</div>

</div>


{/* PROFILE ACTIONS */}

<div className="profile-actions">

<button onClick={handleOrderHistory}>
Order History
</button>

<button onClick={handleLogout}>
Logout
</button>

</div>

</div>

);

};

export default ProfilePage;