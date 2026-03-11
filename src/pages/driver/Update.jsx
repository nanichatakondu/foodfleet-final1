import React, { useState } from "react";
import "../../styles/Update.css";

const ordersData = [
{
id:1,
orderId:"ORD300",
customer:"John Doe",
restaurant:"Pizza Palace",
status:"OUT_FOR_DELIVERY"
},
{
id:2,
orderId:"ORD301",
customer:"Mike Wilson",
restaurant:"Spice Garden",
status:"PICKED_UP"
},
{
id:3,
orderId:"ORD302",
customer:"Emma Watson",
restaurant:"Pasta House",
status:"PREPARING"
},
{
id:4,
orderId:"ORD303",
customer:"Sophia",
restaurant:"Cafe Latte",
status:"OUT_FOR_DELIVERY"
}
];

const Update = () => {

const [orders,setOrders] = useState(ordersData);

const changeStatus = (id,status)=>{

setOrders(prev =>
prev.map(order =>
order.id === id ? {...order,status} : order
)
);

};

return(

<div className="update-page">


{/* HEADER */}

<div className="update-header">

<h1>📍 Order Status Update</h1>

<p>Update delivery progress and manage orders</p>

</div>


{/* DRIVER SUMMARY */}

<div className="driver-summary">

<div className="summary-card">
<h3>Active Orders</h3>
<p>6</p>
</div>

<div className="summary-card">
<h3>Completed Today</h3>
<p>14</p>
</div>

<div className="summary-card">
<h3>Driver Rating</h3>
<p>⭐ 4.8</p>
</div>

</div>


{/* ORDER UPDATE SECTION */}

<div className="update-container">

{orders.map(order=>{

const statusClass = order.status
.toLowerCase()
.replace(/_/g,"-");

return(

<div key={order.id} className="update-card">

<div className="update-top">

<h3>Order #{order.orderId}</h3>

<span className={`status ${statusClass}`}>
{order.status.replace(/_/g," ")}
</span>

</div>

<p>🍽 {order.restaurant}</p>

<p>👤 {order.customer}</p>


<div className="update-actions">

<button
onClick={()=>changeStatus(order.id,"PREPARING")}
>
Preparing
</button>

<button
onClick={()=>changeStatus(order.id,"PICKED_UP")}
>
Picked Up
</button>

<button
onClick={()=>changeStatus(order.id,"OUT_FOR_DELIVERY")}
>
Out For Delivery
</button>

<button
onClick={()=>changeStatus(order.id,"DELIVERED")}
>
Delivered
</button>

</div>

</div>

);

})}

</div>

</div>

);

};

export default Update;