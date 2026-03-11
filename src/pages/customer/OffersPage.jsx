import React from "react";
import "../../styles/Offers.css";

const offers = [
{
id:1,
title:"50% OFF",
desc:"On orders above ₹299",
code:"SAVE50",
img:"https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
},
{
id:2,
title:"Free Delivery",
desc:"On orders above ₹199",
code:"FREEDEL",
img:"https://images.unsplash.com/photo-1540189549336-e6e99c3679fe"
},
{
id:3,
title:"Buy 1 Get 1",
desc:"On Pizza Orders",
code:"BOGO",
img:"https://images.unsplash.com/photo-1594007654729-407eedc4be65"
},
{
id:4,
title:"30% OFF",
desc:"On Veg Items",
code:"VEG30",
img:"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38"
}
];

const OffersPage = () => {

return (

<div className="offers-page">

{/* HERO BANNER */}

<div className="offers-hero">

<img
src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
alt="banner"
/>

<div className="hero-content">

<h1>🔥 FoodFleet Mega Deals</h1>

<p>Discover amazing discounts on your favorite meals</p>



</div>

</div>


{/* COUPONS */}

<h2 className="offers-title">Popular Coupons</h2>

<div className="offers-grid">

{offers.map((offer)=>(
<div key={offer.id} className="offer-card">

<img src={offer.img} alt={offer.title}/>

<div className="offer-content">

<h3>{offer.title}</h3>

<p>{offer.desc}</p>

<div className="coupon-box">
<span>{offer.code}</span>
</div>

</div>

</div>
))}

</div>


{/* FEATURED DEALS */}

<h2 className="offers-title">Featured Deals</h2>

<div className="featured-grid">

<div className="featured-card">

<img src="https://images.unsplash.com/photo-1550547660-d9450f859349"/>

<div className="featured-info">

<h3>Burger Combo</h3>

<p>Starting from ₹149</p>

</div>

</div>


<div className="featured-card">

<img src="https://images.unsplash.com/photo-1604908176997-431b4b53f66d"/>

<div className="featured-info">

<h3>Chinese Specials</h3>

<p>Up to 40% OFF</p>

</div>

</div>


<div className="featured-card">

<img src="https://images.unsplash.com/photo-1562967914-608f82629710"/>

<div className="featured-info">

<h3>Biryani Festival</h3>

<p>Flat ₹120 OFF</p>

</div>

</div>

</div>


{/* WHY CHOOSE US */}

<h2 className="offers-title">Why FoodFleet?</h2>

<div className="features-grid">

<div className="feature-box">
<h3>⚡ Fast Delivery</h3>
<p>Hot food delivered to your doorstep within minutes.</p>
</div>

<div className="feature-box">
<h3>🍽 Premium Restaurants</h3>
<p>Choose from hundreds of top rated restaurants.</p>
</div>

<div className="feature-box">
<h3>💸 Exclusive Discounts</h3>
<p>Enjoy exciting offers every day.</p>
</div>

</div>


{/* APP PROMOTION */}

<div className="app-promo">

<h2>📱 Download FoodFleet App</h2>

<p>Get exclusive mobile app offers and lightning fast ordering.</p>

<button className="promo-btn">Download Now</button>

</div>


</div>

);

};

export default OffersPage;