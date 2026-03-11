import React from "react";
import "../../styles/DriverEarningsPage.css";

const earningsHistory = [
{
id:1,
order:"ORD220",
restaurant:"Spice Garden",
date:"10 Mar 2026",
earning:"₹120"
},
{
id:2,
order:"ORD221",
restaurant:"Pizza Palace",
date:"10 Mar 2026",
earning:"₹90"
},
{
id:3,
order:"ORD222",
restaurant:"Burger Hub",
date:"9 Mar 2026",
earning:"₹75"
},
{
id:4,
order:"ORD223",
restaurant:"Chinese Wok",
date:"9 Mar 2026",
earning:"₹80"
},
{
id:5,
order:"ORD224",
restaurant:"Cafe Latte",
date:"8 Mar 2026",
earning:"₹65"
}
];

const DriverEarningsPage = () => {

return (

<div className="earnings-page">

{/* HEADER */}

<div className="earnings-header">

<h1>💰 Driver Earnings</h1>
<p>Track your delivery income and performance</p>

</div>


{/* SUMMARY */}

<div className="earnings-summary">

<div className="earn-card">
<h3>Today</h3>
<p>₹680</p>
</div>

<div className="earn-card">
<h3>This Week</h3>
<p>₹4,250</p>
</div>

<div className="earn-card">
<h3>This Month</h3>
<p>₹17,820</p>
</div>

<div className="earn-card">
<h3>Total Earnings</h3>
<p>₹1,24,300</p>
</div>

</div>


{/* PERFORMANCE */}

<div className="performance-section">

<h2>Driver Performance</h2>

<div className="performance-grid">

<div className="perf-box">
<h4>Deliveries</h4>
<p>128</p>
</div>

<div className="perf-box">
<h4>Rating</h4>
<p>⭐ 4.8</p>
</div>

<div className="perf-box">
<h4>Completion Rate</h4>
<p>97%</p>
</div>

</div>

</div>


{/* EARNINGS HISTORY */}

<div className="earnings-history">

<h2>Earnings History</h2>

<div className="history-grid">

{earningsHistory.map(item => (

<div key={item.id} className="history-card">

<div className="history-top">

<h3>{item.order}</h3>

<span className="earn-amount">
{item.earning}
</span>

</div>

<p>🍽 {item.restaurant}</p>
<p>📅 {item.date}</p>

<button className="details-btn">
View Details
</button>

</div>

))}

</div>

</div>

</div>

);

};

export default DriverEarningsPage;