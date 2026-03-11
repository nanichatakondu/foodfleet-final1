import React from "react";
import "../../styles/DriverHistoryPage.css";

const historyOrders = [
{
id:1,
orderId:"ORD210",
restaurant:"Spice Garden",
customer:"Rahul Sharma",
address:"Hyderabad",
items:"Chicken Biryani x2",
earning:"₹120",
status:"Delivered",
date:"10 Mar 2026"
},
{
id:2,
orderId:"ORD211",
restaurant:"Pizza Palace",
customer:"John Doe",
address:"Warangal",
items:"Pizza x1",
earning:"₹90",
status:"Delivered",
date:"10 Mar 2026"
},
{
id:3,
orderId:"ORD212",
restaurant:"Burger Hub",
customer:"Anjali",
address:"Kazipet",
items:"Veg Burger x2",
earning:"₹70",
status:"Delivered",
date:"9 Mar 2026"
},
{
id:4,
orderId:"ORD213",
restaurant:"Chinese Wok",
customer:"Robert",
address:"Hanamkonda",
items:"Noodles x1",
earning:"₹80",
status:"Delivered",
date:"9 Mar 2026"
},
{
id:5,
orderId:"ORD214",
restaurant:"Cafe Latte",
customer:"Sophia",
address:"Hyderabad",
items:"Cold Coffee x2",
earning:"₹60",
status:"Delivered",
date:"8 Mar 2026"
}
];

const DriverHistoryPage = () => {

return (

<div className="history-page">

<div className="history-header">

<h1>📜 Delivery History</h1>
<p>Track your completed deliveries and earnings</p>

</div>


{/* SUMMARY */}

<div className="history-summary">

<div className="summary-card">
<h3>Total Deliveries</h3>
<p>128</p>
</div>

<div className="summary-card">
<h3>Total Earnings</h3>
<p>₹12,480</p>
</div>

<div className="summary-card">
<h3>Driver Rating</h3>
<p>⭐ 4.8</p>
</div>

</div>


{/* HISTORY LIST */}

<div className="history-container">

{historyOrders.map(order => (

<div key={order.id} className="history-card">

<div className="history-top">

<h3>Order #{order.orderId}</h3>

<span className="status">
{order.status}
</span>

</div>

<p>🍽 {order.restaurant}</p>
<p>👤 {order.customer}</p>
<p>📍 {order.address}</p>
<p>📦 {order.items}</p>
<p>💰 {order.earning}</p>

<div className="history-footer">

<span>{order.date}</span>

<button className="details-btn">
View Details
</button>

</div>

</div>

))}

</div>

</div>

);

};

export default DriverHistoryPage;