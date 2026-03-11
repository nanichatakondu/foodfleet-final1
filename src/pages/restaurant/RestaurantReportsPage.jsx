import React from "react";
import "../../styles/RestaurantReportsPage.css";

const RestaurantReportsPage = () => {

  const topItems = [
    { name:"Chicken Biryani", orders:520 },
    { name:"Paneer Butter Masala", orders:430 },
    { name:"Veg Manchurian", orders:390 },
    { name:"Fried Rice", orders:310 }
  ];

  const dailyOrders = [
    { day:"Mon", orders:120 },
    { day:"Tue", orders:150 },
    { day:"Wed", orders:110 },
    { day:"Thu", orders:200 },
    { day:"Fri", orders:240 },
    { day:"Sat", orders:270 },
    { day:"Sun", orders:220 }
  ];

  return (

    <div className="reports-page">

      <div className="reports-header">
        <h1>📊 Restaurant Reports</h1>
        <p>Analyze restaurant performance and revenue insights</p>
      </div>


      {/* REPORT SUMMARY */}

      <div className="report-summary">

        <div className="report-card">
          <h2>₹1,24,580</h2>
          <p>Total Monthly Revenue</p>
        </div>

        <div className="report-card">
          <h2>2,845</h2>
          <p>Total Orders</p>
        </div>

        <div className="report-card">
          <h2>₹435</h2>
          <p>Average Order Value</p>
        </div>

        <div className="report-card">
          <h2>4.5 ⭐</h2>
          <p>Average Rating</p>
        </div>

      </div>



      {/* ORDER ANALYTICS */}

      <div className="analytics-section">

        <h2>📦 Weekly Orders</h2>

        <div className="analytics-bars">

          {dailyOrders.map((d,i)=>(
            <div className="analytics-bar" key={i}>

              <span style={{height:`${d.orders/3}%`}}></span>

              <p>{d.day}</p>

            </div>
          ))}

        </div>

      </div>



      {/* TOP SELLING ITEMS */}

      <div className="top-items-section">

        <h2>🔥 Top Selling Menu Items</h2>

        <div className="top-items-grid">

          {topItems.map((item,index)=>(
            <div className="item-card" key={index}>

              <h3>{item.name}</h3>

              <p>{item.orders} Orders</p>

            </div>
          ))}

        </div>

      </div>



      {/* PERFORMANCE INSIGHTS */}

      <div className="performance-section">

        <h2>📈 Performance Insights</h2>

        <div className="performance-grid">

          <div className="performance-card">
            <h3>Fastest Delivery</h3>
            <p>18 Minutes</p>
          </div>

          <div className="performance-card">
            <h3>Peak Order Time</h3>
            <p>7:00 PM – 9:00 PM</p>
          </div>

          <div className="performance-card">
            <h3>Most Active Day</h3>
            <p>Saturday</p>
          </div>

        </div>

      </div>



      {/* DOWNLOAD REPORTS */}

      <div className="download-section">

        <h2>📄 Download Reports</h2>

        <div className="download-grid">

          <div className="download-card">
            <p>Monthly Sales Report</p>
            <button>Download</button>
          </div>

          <div className="download-card">
            <p>Customer Analytics</p>
            <button>Download</button>
          </div>

          <div className="download-card">
            <p>Menu Performance</p>
            <button>Download</button>
          </div>

        </div>

      </div>

    </div>

  );

};

export default RestaurantReportsPage;