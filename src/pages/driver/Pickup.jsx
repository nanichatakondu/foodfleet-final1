import React from "react";
import "../../styles/Pickup.css";

const pickupOrders = [
{
id:1,
restaurant:"Spice Garden",
orderId:"ORD120",
items:["Chicken Biryani","Coke"],
address:"789 Pine Rd",
time:"10 mins"
},
{
id:2,
restaurant:"Pizza Palace",
orderId:"ORD121",
items:["Veg Pizza","Garlic Bread"],
address:"123 Main Street",
time:"5 mins"
},
{
id:3,
restaurant:"Burger Hub",
orderId:"ORD122",
items:["Veg Burger","Fries"],
address:"Market Road",
time:"12 mins"
},
{
id:4,
restaurant:"Chinese Wok",
orderId:"ORD123",
items:["Hakka Noodles"],
address:"Lake View",
time:"8 mins"
},
{
id:5,
restaurant:"Tandoori Nights",
orderId:"ORD124",
items:["Paneer Tikka"],
address:"Sunset Blvd",
time:"15 mins"
}
];

const Pickup = () => {

return(

<div className="pickup-page">


{/* HEADER */}

<div className="pickup-header">

<h1>📦 Pickup Orders</h1>

<p>Collect orders from restaurants and deliver them to customers</p>

</div>


{/* DRIVER STATS */}

<div className="driver-stats">

<div className="stat-card">
<h3>Today's Pickups</h3>
<p>12 Orders</p>
</div>

<div className="stat-card">
<h3>Completed</h3>
<p>8 Orders</p>
</div>

<div className="stat-card">
<h3>Earnings</h3>
<p>₹540</p>
</div>

</div>


{/* PICKUP LIST */}

<div className="pickup-container">

{pickupOrders.map(order => (

<div key={order.id} className="pickup-card">

<div className="pickup-top">

<h3>Order #{order.orderId}</h3>

<span className="time-badge">{order.time}</span>

</div>

<p>🍽 {order.restaurant}</p>

<p>📍 {order.address}</p>

<p>📦 {order.items.join(", ")}</p>

<div className="pickup-actions">

<button className="accept-btn">Accept</button>

<button className="map-btn">View Map</button>

</div>

</div>

))}

</div>

</div>

);

};

export default Pickup;