import React from "react";
import "../../styles/DriverProfilePage.css";

const DriverProfilePage = () => {

return (

<div className="profile-page">

{/* HEADER */}

<div className="profile-header">

<h1>👤 Driver Profile</h1>
<p>Manage your personal details and driver information</p>

</div>


{/* PROFILE SECTION */}

<div className="profile-container">


{/* LEFT PROFILE CARD */}

<div className="profile-card">

<div className="profile-avatar">

<img
src="https://i.pravatar.cc/150?img=12"
alt="driver"
/>

</div>

<h2>Subbarayudu</h2>
<p className="driver-role">Delivery Driver</p>

<div className="profile-stats">

<div>
<h4>Deliveries</h4>
<p>128</p>
</div>

<div>
<h4>Rating</h4>
<p>⭐ 4.8</p>
</div>

<div>
<h4>Experience</h4>
<p>2 Years</p>
</div>

</div>

<button className="edit-btn">
Edit Profile
</button>

</div>


{/* RIGHT INFO PANEL */}

<div className="info-panel">


{/* PERSONAL INFO */}

<div className="info-card">

<h3>Personal Information</h3>

<p><strong>Name:</strong> Subbarayudu</p>
<p><strong>Email:</strong> driver@foodfleet.com</p>
<p><strong>Phone:</strong> +91 9876543210</p>
<p><strong>City:</strong> Hyderabad</p>

</div>


{/* VEHICLE DETAILS */}

<div className="info-card">

<h3>Vehicle Information</h3>

<p><strong>Vehicle Type:</strong> Bike</p>
<p><strong>Vehicle Number:</strong> TS09 AB 1234</p>
<p><strong>License Number:</strong> DL12345678</p>

</div>


{/* ACCOUNT SETTINGS */}

<div className="info-card">

<h3>Account Settings</h3>

<button className="setting-btn">Change Password</button>
<button className="setting-btn">Update Phone</button>
<button className="setting-btn">Logout</button>

</div>

</div>

</div>

</div>

);

};

export default DriverProfilePage;