import React, { useState } from "react";
import "../../styles/DriverDeliveriesPage.css";

const initialDeliveries = [
{
id:1,
orderId:"ORD003",
restaurantName:"Spice Garden",
customerName:"Mike Wilson",
deliveryAddress:"789 Pine Rd, Village",
items:["Chicken Biryani x2"],
status:"OUT_FOR_DELIVERY"
},
{
id:2,
orderId:"ORD001",
restaurantName:"Pizza Palace",
customerName:"John Doe",
deliveryAddress:"123 Main St, City",
items:["Margherita Pizza x2","Garlic Bread x1"],
status:"PREPARING"
},
{
id:3,
orderId:"ORD004",
restaurantName:"Pasta House",
customerName:"Emma Watson",
deliveryAddress:"456 River Rd",
items:["Creamy Pasta x1"],
status:"DELIVERED"
},
{
id:4,
orderId:"ORD005",
restaurantName:"Burger Hub",
customerName:"Chris Evans",
deliveryAddress:"78 Market Street",
items:["Veg Burger x2","Fries"],
status:"OUT_FOR_DELIVERY"
},
{
id:5,
orderId:"ORD006",
restaurantName:"Chinese Wok",
customerName:"Scarlett",
deliveryAddress:"22 Lake View",
items:["Hakka Noodles x1"],
status:"OUT_FOR_DELIVERY"
},
{
id:6,
orderId:"ORD007",
restaurantName:"Hyderabadi Biryani",
customerName:"Robert",
deliveryAddress:"77 Hill Road",
items:["Mutton Biryani x1"],
status:"PICKED_UP"
},
{
id:7,
orderId:"ORD008",
restaurantName:"Cafe Latte",
customerName:"Sophia",
deliveryAddress:"44 Central Park",
items:["Cold Coffee x2"],
status:"PREPARING"
},
{
id:8,
orderId:"ORD009",
restaurantName:"Tandoori Nights",
customerName:"Daniel",
deliveryAddress:"99 Sunset Blvd",
items:["Paneer Tikka x1"],
status:"OUT_FOR_DELIVERY"
}
];

const DriverDeliveriesPage = () => {

const [deliveries,setDeliveries] = useState(initialDeliveries);

const updateStatus = (id,newStatus)=>{
setDeliveries(prev =>
prev.map(order =>
order.id === id ? {...order,status:newStatus} : order
)
);
};

return (

<div className="driver-page">

{/* HEADER */}

<div className="driver-header">

<h1>🚗 My Deliveries</h1>
<p>Manage your assigned deliveries</p>

</div>


{/* DELIVERY GRID */}

<div className="delivery-grid">

{deliveries.map(order => {

const statusClass = order.status
.toLowerCase()
.replace(/_/g,"-");

return(

<div key={order.id} className="delivery-card">


{/* TOP SECTION */}

<div className="delivery-top">

<h3>Order #{order.orderId}</h3>

<span className={`status ${statusClass}`}>
{order.status.replace(/_/g," ")}
</span>

</div>


{/* ORDER DETAILS */}

<div className="delivery-info">

<p>🍽 {order.restaurantName}</p>

<p>👤 {order.customerName}</p>

<p>📍 {order.deliveryAddress}</p>

<p>📦 {order.items.join(", ")}</p>

</div>


{/* ACTION BUTTONS */}

<div className="delivery-actions">

<button
className="pickup-btn"
disabled={order.status !== "OUT_FOR_DELIVERY"}
onClick={()=>updateStatus(order.id,"PICKED_UP")}
>
📦 Picked Up
</button>

<button
className="deliver-btn"
disabled={order.status !== "PICKED_UP"}
onClick={()=>updateStatus(order.id,"DELIVERED")}
>
✅ Delivered
</button>

</div>

</div>

);

})}

</div>

</div>

);

};

export default DriverDeliveriesPage;